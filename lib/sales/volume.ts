import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { getSetting, setSetting } from "@/lib/social/store";

// 営業の「量」を1行で見るための数（2026-12-10 じゅんさん「量で圧倒する営業」）。読むだけ。送信はしない。
//   - 新しく見つけた「送れる先」（メールあり／フォームだけ）：sales_leads.discovered_at が期間内で、除外されていないもの
//   - 送った数：sales_outreach の status=sent（メール）と、フォームの送信済み（manual_sent）
//   - 見直しで戻った数（「連絡先なし」→ 連絡先が見つかった）：reinspectNoContact が日ごとに数える（app_settings）

const DAY = 86_400_000;
/** 日本時間のきょうの0時（UTC の ISO 文字列） */
function jstStartOfToday(now = new Date()): Date {
  const j = new Date(now.getTime() + 9 * 3_600_000);
  return new Date(Date.UTC(j.getUTCFullYear(), j.getUTCMonth(), j.getUTCDate()) - 9 * 3_600_000);
}
const jstDate = (d: Date) => new Date(d.getTime() + 9 * 3_600_000).toISOString().slice(0, 10);
const revivedKey = (date: string) => `sales_revived:${date}`;

/** 見直しで戻った数を、日本時間の日付ごとに足す */
export async function addRevived(n: number, now = new Date()): Promise<void> {
  if (n <= 0) return;
  const k = revivedKey(jstDate(now));
  const cur = Number((await getSetting(k).catch(() => null)) ?? 0) || 0;
  await setSetting(k, String(cur + n)).catch(() => undefined);
}

export interface VolumeWindow {
  newEmail: number;
  newFormOnly: number;
  sentEmail: number;
  sentForm: number;
  revived: number;
}
export interface SalesVolume {
  today: VolumeWindow;
  week: VolumeWindow;
  /** 日本時間のきのう（0時〜24時。2026-12-11 S99） */
  yesterday: VolumeWindow;
}

async function windowStats(since: Date, days: number, until?: Date): Promise<VolumeWindow> {
  const supabase = getSupabaseAdmin();
  const iso = since.toISOString();
  const end = (until ?? new Date(Date.now() + 365 * DAY)).toISOString(); // until がなければ、いまより先までぜんぶ
  const n = async (q: PromiseLike<{ count: number | null }>) => (await q).count ?? 0;
  const [newEmail, newFormOnly, sentEmail, sentForm] = await Promise.all([
    n(supabase.from("sales_leads").select("id", { count: "exact", head: true }).gte("discovered_at", iso).lt("discovered_at", end).neq("status", "excluded").not("contact_email", "is", null)),
    n(supabase.from("sales_leads").select("id", { count: "exact", head: true }).gte("discovered_at", iso).lt("discovered_at", end).neq("status", "excluded").is("contact_email", null).not("contact_form_url", "is", null)),
    n(supabase.from("sales_outreach").select("id", { count: "exact", head: true }).eq("status", "sent").eq("method", "email").gte("sent_at", iso).lt("sent_at", end)),
    // フォームは、自動送信が送れたときに status が manual_sent になる（lib/sales/forms.ts）
    n(supabase.from("sales_outreach").select("id", { count: "exact", head: true }).in("status", ["sent", "manual_sent"]).eq("method", "form").gte("sent_at", iso).lt("sent_at", end)),
  ]);
  let revived = 0;
  for (let i = 0; i < days; i++) {
    revived += Number((await getSetting(revivedKey(jstDate(new Date(since.getTime() + i * DAY)))).catch(() => null)) ?? 0) || 0;
  }
  return { newEmail, newFormOnly, sentEmail, sentForm, revived };
}

export async function salesVolume(now = new Date()): Promise<SalesVolume> {
  const today = jstStartOfToday(now);
  const weekStart = new Date(today.getTime() - 6 * DAY);
  const [t, w, y] = await Promise.all([windowStats(today, 1), windowStats(weekStart, 7), windowStats(new Date(today.getTime() - DAY), 1, today)]);
  return { today: t, week: w, yesterday: y };
}

// ------------------------------------------------------------------
// メールの送信数と、Resend の無料プランの枠（2026-12-11 S32）。
//   無料プラン：1日100通・月3,000通。1日の区切りは UTC の0時（日本時間9時）。受信したメールも数に入る。
//   （出典：https://resend.com/docs/knowledge-base/account-quotas-and-limits 、https://resend.com/pricing 2026-12-11 に確認）
//   有料のいちばん下は Pro（月20ドル・月50,000通・1日の上限なし）。どのプランかは、じゅんさんが Resend の画面で確かめる。
//   ここで数えるのは、このアプリが送った営業メールだけ（ほかの送信や受信は入らない）。送る数は変えない。読むだけ。
// ------------------------------------------------------------------
export const RESEND_FREE_DAILY = 100;
export const RESEND_FREE_MONTHLY = 3000;

export async function mailQuota(now = new Date()): Promise<{ todayUtc: number; monthUtc: number }> {
  const supabase = getSupabaseAdmin();
  const dayStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())).toISOString();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
  const n = async (since: string) =>
    (await supabase.from("sales_outreach").select("id", { count: "exact", head: true }).eq("status", "sent").eq("method", "email").gte("sent_at", since)).count ?? 0;
  const [todayUtc, monthUtc] = await Promise.all([n(dayStart), n(monthStart)]);
  return { todayUtc, monthUtc };
}

// ------------------------------------------------------------------
// フォーム送信の結果を、日本時間の日付ごとに数える（2026-12-11 S46）。朝の確認で「きのうの結果」を見るため。
// ------------------------------------------------------------------
const formResultKey = (date: string, status: string) => `sales_form_results:${date}:${status}`;

export async function addFormResult(status: "sent" | "skipped" | "failed", now = new Date()): Promise<void> {
  const k = formResultKey(jstDate(now), status);
  const cur = Number((await getSetting(k).catch(() => null)) ?? 0) || 0;
  await setSetting(k, String(cur + 1)).catch(() => undefined);
}

/** 日本時間のきのうの、フォーム送信の結果（送れた・見送り・失敗） */
export async function formResultsYesterday(now = new Date()): Promise<{ date: string; sent: number; skipped: number; failed: number }> {
  const date = jstDate(new Date(jstStartOfToday(now).getTime() - DAY));
  const get = async (st: string) => Number((await getSetting(formResultKey(date, st)).catch(() => null)) ?? 0) || 0;
  const [sent, skipped, failed] = await Promise.all([get("sent"), get("skipped"), get("failed")]);
  return { date, sent, skipped, failed };
}

// ------------------------------------------------------------------
// ご案内メールを送らなかった数（2026-12-11 S91）。きのうのまとめ（/internal/sales/today）に出す。
//   sameDomain：同じドメインへその日もう送ったので、あとまわし。deadDomain：メールの受け口がないドメイン。
// ------------------------------------------------------------------
const mailSkipKey = (date: string, kind: string) => `sales_mail_skips:${date}:${kind}`;

export async function addMailSkips(kind: "sameDomain" | "deadDomain", n: number, now = new Date()): Promise<void> {
  if (!n) return;
  const k = mailSkipKey(jstDate(now), kind);
  const cur = Number((await getSetting(k).catch(() => null)) ?? 0) || 0;
  await setSetting(k, String(cur + n)).catch(() => undefined);
}

export async function mailSkipsYesterday(now = new Date()): Promise<{ date: string; sameDomain: number; deadDomain: number }> {
  const date = jstDate(new Date(jstStartOfToday(now).getTime() - DAY));
  const get = async (kind: string) => Number((await getSetting(mailSkipKey(date, kind)).catch(() => null)) ?? 0) || 0;
  const [sameDomain, deadDomain] = await Promise.all([get("sameDomain"), get("deadDomain")]);
  return { date, sameDomain, deadDomain };
}

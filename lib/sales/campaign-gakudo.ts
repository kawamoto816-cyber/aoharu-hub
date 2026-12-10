import { addMailSkips } from "./volume";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { getSetting, setSetting } from "@/lib/social/store";
import { jstNow } from "@/lib/social/queue";
import { AUTO_MAX, FREE_MAIL_DOMAIN, getCampaignAuto, todaysSentDomains } from "./campaign";
import { emailDomainAcceptsMail } from "./mx";
import { isUsableEmail } from "./contact";
import { looksPublicGakudo } from "./leads";
import { getSalesControls, isResendConfigured, markLeadContacted, recordOutreach, sendEmail, type OutreachItem } from "./outreach";

// 民間の学童・放課後の教室むけのご案内（アオハルラーン）。見込み先リストの「gakudo」で、メールアドレスのある宛先へ、1通ずつ送る。
// 文面は 2026-12-09 に代表が確認したもの（Docs「営業の対象を広げる案」の「文面の案」）。一字も変えていない。変えるときは id も変える。
// 塾むけのご案内（lib/sales/campaign.ts）とは別のスイッチ。はじめはオフ。
// 送る道は、ふだんの営業送信と同じ（送信停止リスト・バウンス時の自動停止・開封の記録が効く）。
// 外す：送信停止の宛先、バウンス・苦情があった宛先、返信をくれた宛先、もう営業メールを送った宛先、公立らしい学童。
// メールだけ（お問い合わせフォームには送らない）。

export const GAKUDO = {
  id: "gakudo-learn-2026-12",
  name: "学童むけご案内（アオハルラーン）",
  subject: "宿題の時間に使える、小学生の学び直し教材のご案内",
} as const;
const SOURCE = `campaign-${GAKUDO.id}`;
const AUTO_KEY = `sales_campaign_auto:${GAKUDO.id}`;

export const GAKUDO_BODY = `突然のご連絡失礼いたします。学習サービス「アオハルラーン」を運営している、株式会社ブルースプリングの川本です。貴教室のホームページに掲載されている連絡先へ、ご案内をお送りしています。

アオハルラーンは、小学校から高校まで848単元を、図解の授業・問題・単元模試で学び直せる教材です。登録なしで、無料で始められます（一部の機能は有料です）。まちがえた問題から、前の学年の単元まで戻れる作りになっています。

宿題の時間や、早く終わったお子さんの学習に、教室のタブレットやパソコンでそのままお試しいただけます。
app.bluespring.co.jp/learn

ご関心があれば、このメールにご返信ください。資料をお送りします。

株式会社ブルースプリング　川本潤／pr@bluespring.co.jp
本メールが不要な場合は、その旨ご返信ください。以後お送りしません。`;

/** 1日に送る数（新しい文面なので、少なく始める）。塾むけと合わせて、全体の天井（AUTO_MAX）もこえない。 */
export const GAKUDO_DAILY = 30;

export interface GakudoTarget {
  email: string;
  company: string;
}

export interface GakudoStatus {
  /** gakudo で、メールアドレスのある見込み先（除外ずみをのぞく） */
  base: number;
  eligible: GakudoTarget[];
  sent: number;
  excluded: { suppressed: number; bounced: number; replied: number; unusable: number; publicLike: number; contactedOther: number };
}

const chunk = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

export async function gakudoStatus(): Promise<GakudoStatus> {
  const db = getSupabaseAdmin();
  const leads = new Map<string, string>();
  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await db
      .from("sales_leads")
      .select("name,contact_email,status")
      .eq("pattern_key", "gakudo")
      .in("status", ["new", "queued", "contacted"])
      .not("contact_email", "is", null)
      .order("id", { ascending: true })
      .range(from, from + 999);
    if (error) throw new Error(`sales_leads select: ${error.message}`);
    for (const r of (data ?? []) as { name: string; contact_email: string }[]) {
      const e = r.contact_email.trim().toLowerCase();
      if (e && !leads.has(e)) leads.set(e, r.name);
    }
    if ((data?.length ?? 0) < 1000) break;
  }
  const emails = [...leads.keys()];
  const excluded = { suppressed: 0, bounced: 0, replied: 0, unusable: 0, publicLike: 0, contactedOther: 0 };

  const done = new Set<string>();
  const other = new Set<string>();
  const bad = new Set<string>();
  const replied = new Set<string>();
  for (const part of chunk(emails, 100)) {
    const { data, error } = await db.from("sales_outreach").select("recipient,source,bounced_at,complained_at,replied_at").eq("method", "email").eq("status", "sent").in("recipient", part);
    if (error) throw new Error(`sales_outreach select: ${error.message}`);
    for (const r of (data ?? []) as { recipient: string; source: string | null; bounced_at: string | null; complained_at: string | null; replied_at: string | null }[]) {
      if (r.source === SOURCE) done.add(r.recipient);
      else other.add(r.recipient);
      if (r.bounced_at || r.complained_at) bad.add(r.recipient);
      if (r.replied_at) replied.add(r.recipient);
    }
  }

  const patterns = new Set<string>();
  for (const e of emails) {
    patterns.add(e);
    const d = e.split("@")[1];
    if (d) patterns.add(`@${d}`);
  }
  const hit = new Set<string>();
  for (const part of chunk([...patterns], 100)) {
    const { data, error } = await db.from("sales_suppression").select("pattern").in("pattern", part);
    if (error) throw new Error(`sales_suppression select: ${error.message}`);
    for (const r of (data ?? []) as { pattern: string }[]) hit.add(r.pattern);
  }

  const eligible: GakudoTarget[] = [];
  for (const email of emails) {
    const company = leads.get(email) ?? "";
    if (done.has(email)) continue;
    if (!isUsableEmail(email)) excluded.unusable++;
    else if (looksPublicGakudo(company, email)) excluded.publicLike++;
    else if (hit.has(email) || hit.has(`@${email.split("@")[1]}`)) excluded.suppressed++;
    else if (bad.has(email)) excluded.bounced++;
    else if (replied.has(email)) excluded.replied++;
    else if (other.has(email)) excluded.contactedOther++; // ほかの営業メールをもう送った宛先には、重ねて送らない
    else eligible.push({ email, company });
  }
  return { base: emails.length, eligible, sent: done.size, excluded };
}

const item = (to: string, company: string): OutreachItem => ({ method: "email", to, company, subject: GAKUDO.subject, body: GAKUDO_BODY });

export interface GakudoRun {
  sent: number;
  failed: number;
  left: number;
  note?: string;
}

/** まだ送っていない宛先へ、1通ずつ送る（max 件まで）。 */
export async function runGakudo(max: number): Promise<GakudoRun> {
  const controls = await getSalesControls();
  const st = await gakudoStatus();
  if (controls.paused) return { sent: 0, failed: 0, left: st.eligible.length, note: `送信は止まっています：${controls.pausedReason ?? "理由の記録なし"}` };
  if (!isResendConfigured()) return { sent: 0, failed: 0, left: st.eligible.length, note: "メール送信（Resend）の設定がありません" };
  const started = Date.now();
  let sent = 0;
  let failed = 0;
  // 2026-12-11 S90：同じ日に同じドメインへ2通以上送らない（塾向け・学童むけを合わせて。だれでも使えるメールは別の人なので除く）。
  //   受け口のないドメインにも送らない（バウンスをへらす）。どちらも「送らない」にはせず、次の回にまた候補になる
  const sentDomainsToday = await todaysSentDomains([SOURCE]).catch(() => new Set<string>());
  let skipSame = 0;
  let skipDead = 0;
  for (const t of st.eligible.slice(0, Math.max(0, max))) {
    if (Date.now() - started > 40_000) break;
    const dom = t.email.split("@")[1]?.toLowerCase() ?? "";
    if (dom && !FREE_MAIL_DOMAIN.test(dom) && sentDomainsToday.has(dom)) {
      skipSame += 1;
      continue;
    }
    if (!(await emailDomainAcceptsMail(t.email))) {
      skipDead += 1;
      continue;
    }
    const it = item(t.email, t.company);
    try {
      const r = await sendEmail(it);
      await recordOutreach({ ...it, recipient: it.to, status: "sent", external_id: r.id, source: SOURCE });
      await markLeadContacted(it.to).catch(() => undefined);
      if (dom) sentDomainsToday.add(dom);
      sent++;
    } catch (e) {
      failed++;
      await recordOutreach({ ...it, recipient: it.to, status: "failed", error: e instanceof Error ? e.message : String(e), source: SOURCE }).catch(() => undefined);
    }
  }
  await addMailSkips("sameDomain", skipSame).catch(() => undefined);
  await addMailSkips("deadDomain", skipDead).catch(() => undefined);
  return { sent, failed, left: st.eligible.length - sent - failed };
}

export interface GakudoAutoState {
  on: boolean;
  date: string | null;
  sentToday: number;
  note: string | null;
}

export async function getGakudoAuto(): Promise<GakudoAutoState> {
  const init: GakudoAutoState = { on: false, date: null, sentToday: 0, note: null };
  try {
    const v = JSON.parse((await getSetting(AUTO_KEY)) ?? "null") as Partial<GakudoAutoState> | null;
    if (!v || typeof v !== "object") return init;
    return { on: v.on === true, date: typeof v.date === "string" ? v.date : null, sentToday: Number(v.sentToday) || 0, note: typeof v.note === "string" ? v.note : null };
  } catch {
    return init;
  }
}

export async function setGakudoAutoOn(on: boolean): Promise<void> {
  const cur = await getGakudoAuto();
  await setSetting(AUTO_KEY, JSON.stringify({ ...cur, on, note: on ? "自動送信をオンにしました" : "自動送信をオフにしました" }));
}

/** きょう、まだ送ってよい数（学童の1日の数と、塾むけと合わせた全体の天井の、小さいほう） */
export async function gakudoRoom(date: string, sentToday: number): Promise<number> {
  const juku = await getCampaignAuto().catch(() => null);
  const jukuToday = juku && juku.date === date ? juku.sentToday : 0;
  return Math.max(0, Math.min(GAKUDO_DAILY - sentToday, AUTO_MAX - jukuToday - sentToday));
}

async function health(): Promise<{ sent: number; bounced: number; complained: number }> {
  const db = getSupabaseAdmin();
  const since = new Date(Date.now() - 7 * 86400_000).toISOString();
  const q = () => db.from("sales_outreach").select("id", { count: "exact", head: true }).eq("source", SOURCE).eq("status", "sent").gte("sent_at", since);
  const [a, b, c] = await Promise.all([q(), q().not("bounced_at", "is", null), q().not("complained_at", "is", null)]);
  return { sent: a.count ?? 0, bounced: b.count ?? 0, complained: c.count ?? 0 };
}

export interface GakudoAutoRun extends GakudoRun {
  on: boolean;
  sentToday: number;
}

/** 自動送信を1回ぶん進める。スイッチがオフなら何もしない。平日・日本時間9〜17時台だけ。 */
export async function runGakudoAuto(now = new Date()): Promise<GakudoAutoRun> {
  const state = await getGakudoAuto();
  const stop = (note: string): GakudoAutoRun => ({ sent: 0, failed: 0, left: 0, note, on: state.on, sentToday: state.sentToday });
  if (!state.on) return stop("自動送信はオフです");
  const { date, hour } = jstNow(now);
  const dow = new Date(`${date}T00:00:00Z`).getUTCDay();
  if (dow === 0 || dow === 6) return stop("土日は送りません");
  if (hour < 9 || hour > 17) return stop("日本時間の9〜17時台だけ送ります");
  const sentToday = state.date === date ? state.sentToday : 0;
  const save = (n: number, note: string) => setSetting(AUTO_KEY, JSON.stringify({ on: true, date, sentToday: n, note }));

  // 直近7日に苦情が1件でもあるか、届かなかった割合が2%をこえたら、その日は送らない（スイッチはそのまま）
  const h = await health().catch(() => null);
  if (!h) {
    await save(sentToday, "送信の記録を読めなかったので、きょうは送りません");
    return { ...stop("送信の記録を読めなかったので、きょうは送りません"), on: true, sentToday };
  }
  if (h.complained > 0 || (h.sent >= 20 && h.bounced / h.sent > 0.02)) {
    const note = h.complained > 0 ? `直近7日に苦情が${h.complained}件あったので、送りません` : "直近7日に届かなかった割合が2%をこえたので、送りません";
    await save(sentToday, note);
    return { ...stop(note), on: true, sentToday };
  }
  const room = await gakudoRoom(date, sentToday);
  if (room <= 0) {
    await save(sentToday, "きょうの上限まで送りました");
    return { ...stop("きょうの上限まで送りました"), on: true, sentToday };
  }
  const r = await runGakudo(room);
  const total = sentToday + r.sent;
  const note = r.note ?? `${r.sent}通を送りました（きょう${total}・残り${r.left}件）`;
  await save(total, note);
  return { ...r, note, on: true, sentToday: total };
}

/** 文面の確認用に、自分あてへ1通だけ送る（送信の記録には入れない） */
export async function sendGakudoTest(to: string): Promise<void> {
  if (!isResendConfigured()) throw new Error("メール送信（Resend）の設定がありません");
  await sendEmail({ ...item(to, "（確認用）"), subject: `【確認用】${GAKUDO.subject}` });
}

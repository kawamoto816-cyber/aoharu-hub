import { withWinter } from "@/lib/sales/winter";
import { addMailSkips } from "./volume";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { jstNow } from "@/lib/social/queue";
import { getSetting, setSetting } from "@/lib/social/store";
import { AUTO_MAX, CAMPAIGN, FREE_MAIL_DOMAIN, getCampaignAuto, getCampaignSkips, todaysSentDomains } from "./campaign";
import { getGakudoAuto } from "./campaign-gakudo";
import { emailDomainAcceptsMail } from "./mx";
import { getSalesControls, isResendConfigured, recordOutreach, sendEmail, type OutreachItem } from "./outreach";

// 塾向けご案内の「2通目のひと押し」（2026-12-10 じゅんさん「量で圧倒する営業」）。
// 塾向けご案内（メール）を送って14日以上たち、返信・苦情・届かなかった記録・送信停止・「送らない」がない塾へ、1回だけ短く送る。
// ・文面（FOLLOWUP_BODY）は、2026-12-11 じゅんさんのOK済み（「このまま使ってください」）。文面を変えるときは、またOKをもらう。
// ・スイッチがオンでも、平日・日本時間9〜17時台だけ。1日の数は、塾向け・学童むけのご案内と合わせて AUTO_MAX をこえない。
// ・送信が止まっているとき（sales_controls.paused）は送らない。

export const FOLLOWUP = {
  id: "juku-os-2026-11b-followup",
  name: "塾向けご案内の2通目（ひと押し）",
  subject: "「アオハルOS」30日無料お試しのご案内（先日のメールの補足）",
} as const;
const SOURCE = `campaign-${FOLLOWUP.id}`;
const FIRST_SOURCE = `campaign-${CAMPAIGN.id}`;
const AUTO_KEY = `sales_campaign_auto:${FOLLOWUP.id}`;
export const FOLLOWUP_AFTER_DAYS = 14;
export const FOLLOWUP_DAILY = 30;

// 文面（前回のご案内に書いたことだけを、短くまとめた。新しい約束や数字は足していない。2026-12-11 じゅんさんOK）
export const FOLLOWUP_BODY = `学習塾の先生へ

先日、塾向けの学習サービス「アオハルOS」のご案内をお送りした、株式会社ブルースプリングの川本です。重ねてのご連絡、失礼いたします。

前回のご案内の要点だけ、短くお送りします。
・小学生から高校生までの5教科848単元を、図解の授業・問題・単元模試で学びなおせます
・先生用のページで、生徒さんごとの利用状況（最後に使った日、回数、解いた問題の数）を一覧できます
・生徒10人＋先生1人で、30日間無料でお試しいただけます。お支払いの登録は要りません

ご関心があれば、このメールに「試す」と一言ご返信ください。招待コードと先生用のページをお送りします。
ご案内（PDF・2ページ）
${CAMPAIGN.flyer}

このご案内は、これで最後です。今後のご案内が不要な場合は、「不要」とご返信ください。

株式会社ブルースプリング　代表取締役社長　川本 潤
岡山県岡山市北区磨屋町7-2
pr@bluespring.co.jp
https://app.bluespring.co.jp/juku`;

const chunk = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

export interface FollowupStatus {
  /** これから送れる宛先 */
  eligible: { email: string; company: string }[];
  /** 2通目を送った数 */
  sent: number;
  /** 1通目から14日たっていない数 */
  waiting: number;
}

export async function followupStatus(now = new Date()): Promise<FollowupStatus> {
  const db = getSupabaseAdmin();
  const cutoff = new Date(now.getTime() - FOLLOWUP_AFTER_DAYS * 86400_000).toISOString();
  // 1. 1通目（塾向けご案内のメール）を送った宛先
  const first = new Map<string, { company: string; sentAt: string; bad: boolean }>();
  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await db
      .from("sales_outreach")
      .select("recipient,company,sent_at,replied_at,bounced_at,complained_at")
      .eq("source", FIRST_SOURCE)
      .eq("method", "email")
      .eq("status", "sent")
      .order("id", { ascending: true })
      .range(from, from + 999);
    if (error) throw new Error(`sales_outreach select (followup): ${error.message}`);
    for (const r of (data ?? []) as { recipient: string; company: string | null; sent_at: string; replied_at: string | null; bounced_at: string | null; complained_at: string | null }[]) {
      const e = r.recipient.toLowerCase();
      const bad = Boolean(r.replied_at || r.bounced_at || r.complained_at);
      const prev = first.get(e);
      first.set(e, { company: r.company ?? prev?.company ?? "", sentAt: prev && prev.sentAt > r.sent_at ? prev.sentAt : r.sent_at, bad: bad || Boolean(prev?.bad) });
    }
    if ((data?.length ?? 0) < 1000) break;
  }
  const emails = [...first.keys()];

  // 2. ほかの記録（どこかで返信・苦情・届かなかったがある、もう2通目を送った）
  const anyBad = new Set<string>();
  const done = new Set<string>();
  for (const part of chunk(emails, 100)) {
    const { data, error } = await db
      .from("sales_outreach")
      .select("recipient,source,status,replied_at,bounced_at,complained_at")
      .eq("method", "email")
      .in("recipient", part);
    if (error) throw new Error(`sales_outreach select (followup2): ${error.message}`);
    for (const r of (data ?? []) as { recipient: string; source: string | null; status: string; replied_at: string | null; bounced_at: string | null; complained_at: string | null }[]) {
      if (r.replied_at || r.bounced_at || r.complained_at) anyBad.add(r.recipient);
      if (r.source === SOURCE && r.status === "sent") done.add(r.recipient);
    }
  }
  // 3. 送信停止（アドレスそのもの、または同じドメイン）
  const patterns = [...new Set(emails.flatMap((e) => [e, `@${e.split("@")[1]}`]))];
  const hit = new Set<string>();
  for (const part of chunk(patterns, 100)) {
    const { data, error } = await db.from("sales_suppression").select("pattern").in("pattern", part);
    if (error) throw new Error(`sales_suppression select (followup): ${error.message}`);
    for (const r of (data ?? []) as { pattern: string }[]) hit.add(r.pattern);
  }
  const skips = new Set((await getCampaignSkips().catch(() => [] as string[])).map((s) => s.toLowerCase()));

  const eligible: { email: string; company: string }[] = [];
  let waiting = 0;
  for (const [email, v] of first) {
    if (v.bad || anyBad.has(email) || done.has(email) || skips.has(email) || hit.has(email) || hit.has(`@${email.split("@")[1]}`)) continue;
    if (v.sentAt > cutoff) {
      waiting += 1;
      continue;
    }
    eligible.push({ email, company: v.company });
  }
  return { eligible, sent: done.size, waiting };
}

export interface FollowupAutoState {
  on: boolean;
  date: string | null;
  sentToday: number;
  note: string | null;
}

export async function getFollowupAuto(): Promise<FollowupAutoState> {
  const init: FollowupAutoState = { on: false, date: null, sentToday: 0, note: null };
  try {
    return { ...init, ...(JSON.parse((await getSetting(AUTO_KEY)) ?? "null") ?? {}) };
  } catch {
    return init;
  }
}

export async function setFollowupAutoOn(on: boolean): Promise<void> {
  const s = await getFollowupAuto();
  await setSetting(AUTO_KEY, JSON.stringify({ ...s, on }));
}

/** 塾向け・学童むけのご案内と合わせて、きょうまだ送ってよい数 */
async function followupRoom(date: string, sentToday: number): Promise<number> {
  const [juku, gakudo] = await Promise.all([getCampaignAuto().catch(() => null), getGakudoAuto().catch(() => null)]);
  const others = (juku && juku.date === date ? juku.sentToday : 0) + (gakudo && gakudo.date === date ? gakudo.sentToday : 0);
  return Math.max(0, Math.min(FOLLOWUP_DAILY - sentToday, AUTO_MAX - others - sentToday));
}

/** 自動送信を1回ぶん進める。スイッチがオフなら何もしない */
export async function runFollowupAuto(now = new Date()): Promise<{ sent: number; failed: number; left: number; note: string; on: boolean }> {
  const state = await getFollowupAuto();
  if (!state.on) return { sent: 0, failed: 0, left: 0, note: "2通目の自動送信はオフです", on: false };
  const { date, hour } = jstNow(now);
  const dow = new Date(`${date}T00:00:00Z`).getUTCDay();
  if (dow === 0 || dow === 6) return { sent: 0, failed: 0, left: 0, note: "土日は送りません", on: true };
  if (hour < 9 || hour > 17) return { sent: 0, failed: 0, left: 0, note: "日本時間の9〜17時台だけ送ります", on: true };
  const controls = await getSalesControls();
  if (controls.paused) return { sent: 0, failed: 0, left: 0, note: `送信は止まっています：${controls.pausedReason ?? "理由の記録なし"}`, on: true };
  if (!isResendConfigured()) return { sent: 0, failed: 0, left: 0, note: "メール送信（Resend）の設定がありません", on: true };

  let sentToday = state.date === date ? state.sentToday : 0;
  const room = await followupRoom(date, sentToday);
  const st = await followupStatus(now);
  let sent = 0;
  let failed = 0;
  const started = Date.now();
  // 2026-12-11 S89：同じ日に同じドメインへ2通以上送らない（塾向けご案内の1通目・2通目を合わせて。だれでも使えるメールは別の人なので除く）
  const sentDomainsToday = await todaysSentDomains([SOURCE]).catch(() => new Set<string>());
  let skipSame = 0;
  let skipDead = 0;
  for (const t of st.eligible.slice(0, room)) {
    if (Date.now() - started > 80_000) break;
    const dom = t.email.split("@")[1]?.toLowerCase() ?? "";
    if (dom && !FREE_MAIL_DOMAIN.test(dom) && sentDomainsToday.has(dom)) {
      skipSame += 1;
      continue; // あとまわし（次の日以降にまた候補）
    }
    if (!(await emailDomainAcceptsMail(t.email))) {
      skipDead += 1;
      continue;
    }
    const it: OutreachItem = { method: "email", to: t.email, company: t.company, subject: FOLLOWUP.subject, body: withWinter(FOLLOWUP_BODY, "followup") };
    try {
      const r = await sendEmail(it);
      await recordOutreach({ ...it, recipient: it.to, status: "sent", external_id: r.id, source: SOURCE });
      if (dom) sentDomainsToday.add(dom);
      sent += 1;
    } catch (e) {
      failed += 1;
      await recordOutreach({ ...it, recipient: it.to, status: "failed", error: e instanceof Error ? e.message : String(e), source: SOURCE }).catch(() => undefined);
    }
  }
  await addMailSkips("sameDomain", skipSame).catch(() => undefined);
  await addMailSkips("deadDomain", skipDead).catch(() => undefined);
  sentToday += sent;
  const note = `${sent}通を送りました（きょう${sentToday}・残り${Math.max(0, st.eligible.length - sent - failed)}件）`;
  await setSetting(AUTO_KEY, JSON.stringify({ on: true, date, sentToday, note }));
  return { sent, failed, left: Math.max(0, st.eligible.length - sent - failed), note, on: true };
}

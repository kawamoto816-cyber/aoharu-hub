import { withWinter } from "@/lib/sales/winter";
import { addMailSkips } from "./volume";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { getSetting, setSetting } from "@/lib/social/store";
import { jstNow } from "@/lib/social/queue";
import {
  formKey,
  isUsableEmail,
  isUsableFormUrl,
  looksNonContactFormUrl,
  looksNonJuku,
} from "./contact";
import { emailDomainAcceptsMail } from "./mx";
import { buildProposal } from "./patterns";
import {
  getSalesControls,
  isResendConfigured,
  markLeadContacted,
  recordOutreach,
  sendEmail,
  type OutreachItem,
} from "./outreach";

// 塾向けのご案内（学びのOS・先生用ダッシュボード・無料お試し）を、過去に営業メールを送った学習塾へ、1通ずつ送る。
// BCC の一斉送信ではなく、ふだんの営業送信と同じ道を通す（送信停止リスト・バウンス時の自動停止・開封とクリックの記録が効く）。
// 送るのは、/admin/sales/campaign で「送る」を押したとき（1回に sales_controls.max_per_run 件まで）と、自動送信のスイッチがオンのとき（下の「自動送信」。2026-12-08 から。はじめはオフ）。
//
// 対象：見込み先リスト (sales_leads) の「学習塾」で、メールアドレスのある宛先。送信済みの塾に加えて、まだ送っていない塾（承認待ち・未着手）にも、書き出しを「はじめてご連絡します」に変えて送る（2026-11-24 じゅんさんの指示で広げた）。
// 外す：送信停止の宛先、バウンス・苦情があった宛先、返信をくれた宛先（個別にやりとり中）、このご案内をもう送った宛先。
// 文面とPDFは 2026-11-24 に代表が確認したもの（同日、スライドのリンクを足して id を 11b にした。11 では1通も送っていない）。変えるときは、id も変える（同じ id だと「もう送った」と数えるため）。

export const CAMPAIGN = {
  id: "juku-os-2026-11b",
  name: "塾向けご案内（学びのOS・無料お試し）",
  flyer: "https://app.bluespring.co.jp/docs/aoharu-os-juku-flyer.pdf",
  slides: "https://app.bluespring.co.jp/docs/aoharu-os-juku-slides.pdf",
  subject:
    "先生お一人でも、生徒ひとりひとりに目が届く｜5教科848単元を30日無料でお試し",
} as const;
const SOURCE = `campaign-${CAMPAIGN.id}`;
// 管理画面で「この宛先には送らない」にした宛先（個別にやりとり中の塾など。返信の記録が無くても外せるように）
const SKIP_KEY = `sales_campaign_skip:${CAMPAIGN.id}`;

export async function getCampaignSkips(): Promise<string[]> {
  try {
    const v = JSON.parse((await getSetting(SKIP_KEY)) ?? "[]");
    return Array.isArray(v)
      ? v.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export async function setCampaignSkip(
  email: string,
  skip: boolean,
): Promise<void> {
  const e = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))
    throw new Error("メールアドレスの形ではありません");
  const cur = new Set(await getCampaignSkips());
  if (skip) cur.add(e);
  else cur.delete(e);
  await setSetting(SKIP_KEY, JSON.stringify([...cur]));
}

const OPEN_BEFORE =
  "以前、志望理由書の添削についてご連絡した、株式会社ブルースプリング「アオハルOS」の川本です。";
// まだ一度もご連絡していない学習塾（見込み先リストで、承認待ち・未着手のもの）には、書き出しだけを変える
export const OPEN_FIRST =
  "はじめてご連絡します。学習サービス「アオハルOS」を運営している、株式会社ブルースプリングの川本です。貴塾のホームページに掲載されている連絡先へ、ご案内をお送りしています。";

export const CAMPAIGN_BODY = `学習塾の先生へ

${OPEN_BEFORE}

先生お一人、または少ない人数で教室を回されている塾の助けになりたいと考え、アオハルOSを作ってきました。教材づくり、添削、生徒ひとりひとりの進み具合の確認。どれも大切ですが、全部を先生だけで担うのは大変です。その部分を引き受ける道具として、お使いいただけるところまで来ましたので、ご案内します。

■ できること
・小学生から高校生まで、学校の単元ごとに学びなおし（図解の授業・問題・単元模試）
・公立高校入試・共通テスト・大学別の模試と、本物の過去問を使った自己採点
・志望理由書・小論文の添削と、面接練習
・先生用のページで、生徒さんごとの利用状況を一覧（最後に使った日、回数、解いた問題の数）

■ はじめ方
塾ごとに招待コードを1つお出しします。生徒さんが自分のスマホで無料登録し、コードを入れるだけです。名簿のご提出は要りません。

■ 無料お試し
生徒10人＋先生1人で、30日間、すべての機能をお使いいただけます。お支払いの登録は要らず、期限後に請求することもありません。

お試しをご希望の場合は、このメールに「試す」と一言ご返信ください。招待コードと先生用のページをお送りします。くわしい内容は、こちらの資料をご覧ください。

・画面つきのご案内スライド（PDF・8ページ）
${CAMPAIGN.slides}
・ご案内（PDF・2ページ）
${CAMPAIGN.flyer}

今後このようなご案内が不要な場合は、「不要」とご返信ください。以後お送りしません。

株式会社ブルースプリング　代表取締役社長　川本 潤
岡山県岡山市北区磨屋町7-2
pr@bluespring.co.jp
https://app.bluespring.co.jp/juku`;

export const campaignBody = (first: boolean) =>
  first ? CAMPAIGN_BODY.replace(OPEN_BEFORE, OPEN_FIRST) : CAMPAIGN_BODY;

export interface CampaignTarget {
  email: string;
  company: string;
  /** まだ一度もご連絡していない宛先（書き出しが「はじめてご連絡します」になる） */
  first?: boolean;
}

export interface CampaignStatus {
  /** 学習塾で、送信済み・メールあての宛先 */
  base: number;
  /** これから送れる宛先（以前に送った塾が先、はじめての塾があと） */
  eligible: CampaignTarget[];
  /** eligible のうち、はじめてご連絡する宛先の数 */
  firstCount: number;
  /** このご案内を送った数 */
  sent: number;
  excluded: {
    suppressed: number;
    bounced: number;
    replied: number;
    unusable: number;
    skipped: number;
    sameDomain: number;
  };
  /** 「送らない」にした宛先 */
  skips: CampaignTarget[];
  /** 「はじめて」がどの段で減っているか（2026-12-11。少ないときに管理画面に1行で出す） */
  firstFunnel: {
    freshLeads: number;
    alreadySent: number;
    excluded: number;
    eligible: number;
  };
  /** eligible のうち、名前から学習塾ではなさそうな先（2026-12-11 S30。外さず、数を出すだけ） */
  nonJuku: number;
}

const chunk = <T>(a: T[], n: number) =>
  Array.from({ length: Math.ceil(a.length / n) }, (_, i) =>
    a.slice(i * n, i * n + n),
  );

export async function campaignStatus(): Promise<CampaignStatus> {
  const db = getSupabaseAdmin();
  // 1. 学習塾・メールあり（送信済み。それに、まだ送っていない承認待ち・未着手）
  const leads = new Map<string, string>();
  const fresh = new Set<string>();
  const contactedLead = new Set<string>();
  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await db
      .from("sales_leads")
      .select("name,contact_email,status")
      .eq("pattern_key", "juku")
      .in("status", ["contacted", "queued", "new"])
      .not("contact_email", "is", null)
      .order("id", { ascending: true })
      .range(from, from + 999);
    if (error) throw new Error(`sales_leads select: ${error.message}`);
    for (const r of (data ?? []) as {
      name: string;
      contact_email: string;
      status: string;
    }[]) {
      const e = r.contact_email.trim().toLowerCase();
      if (!e) continue;
      if (!leads.has(e)) leads.set(e, r.name);
      if (r.status === "contacted") contactedLead.add(e);
      else fresh.add(e);
    }
    if ((data?.length ?? 0) < 1000) break;
  }
  const emails = [...leads.keys()];
  const excluded = {
    suppressed: 0,
    bounced: 0,
    replied: 0,
    unusable: 0,
    skipped: 0,
    sameDomain: 0,
  };
  const skipSet = new Set(await getCampaignSkips());
  const skips: CampaignTarget[] = [];

  // 2. これまでの送信の記録
  const sentBefore = new Set<string>();
  const bad = new Set<string>();
  const replied = new Set<string>();
  const done = new Set<string>();
  for (const part of chunk(emails, 100)) {
    const { data, error } = await db
      .from("sales_outreach")
      .select("recipient,source,bounced_at,complained_at,replied_at")
      .eq("method", "email")
      .eq("status", "sent")
      .in("recipient", part);
    if (error) throw new Error(`sales_outreach select: ${error.message}`);
    for (const r of (data ?? []) as {
      recipient: string;
      source: string | null;
      bounced_at: string | null;
      complained_at: string | null;
      replied_at: string | null;
    }[]) {
      if (r.source === SOURCE) done.add(r.recipient);
      else sentBefore.add(r.recipient);
      if (r.bounced_at || r.complained_at) bad.add(r.recipient);
      if (r.replied_at) replied.add(r.recipient);
    }
  }

  // 3. 送信停止（アドレスそのもの、または @ドメイン）
  const patterns = new Set<string>();
  for (const e of emails) {
    patterns.add(e);
    const d = e.split("@")[1];
    if (d) patterns.add(`@${d}`);
  }
  const hit = new Set<string>();
  for (const part of chunk([...patterns], 100)) {
    const { data, error } = await db
      .from("sales_suppression")
      .select("pattern")
      .in("pattern", part);
    if (error) throw new Error(`sales_suppression select: ${error.message}`);
    for (const r of (data ?? []) as { pattern: string }[]) hit.add(r.pattern);
  }

  const eligible: CampaignTarget[] = [];
  let base = 0;
  const firstFunnel = {
    freshLeads: fresh.size,
    alreadySent: 0,
    excluded: 0,
    eligible: 0,
  };
  for (const email of fresh)
    if (sentBefore.has(email) || done.has(email) || contactedLead.has(email))
      firstFunnel.alreadySent++;
  for (const email of emails) {
    // はじめての宛先：見込み先リストで「まだ送っていない」になっていて、メールを送った記録もない
    const first =
      !sentBefore.has(email) &&
      !done.has(email) &&
      fresh.has(email) &&
      !contactedLead.has(email);
    if (first) {
      const out =
        skipSet.has(email) ||
        !isUsableEmail(email) ||
        hit.has(email) ||
        hit.has(`@${email.split("@")[1]}`) ||
        bad.has(email) ||
        replied.has(email);
      if (out) firstFunnel.excluded++;
      else firstFunnel.eligible++;
    }
    if (!first && !sentBefore.has(email) && !done.has(email)) continue; // 「送信済み」なのにメールの記録がない宛先（フォームで送ったものなど）には送らない
    base++;
    if (done.has(email)) continue;
    if (skipSet.has(email)) {
      excluded.skipped++;
      skips.push({ email, company: leads.get(email) ?? "" });
    } else if (!isUsableEmail(email)) excluded.unusable++;
    else if (hit.has(email) || hit.has(`@${email.split("@")[1]}`))
      excluded.suppressed++;
    else if (bad.has(email)) excluded.bounced++;
    else if (replied.has(email)) excluded.replied++;
    else
      eligible.push({
        email,
        company: leads.get(email) ?? "",
        ...(first ? { first: true } : {}),
      });
  }
  // はじめての宛先は、同じドメイン（同じ塾の別の教室など）に1通までにまとめる（2026-12-11 S41）。
  //   このご案内をもう送ったドメイン・以前に送ったドメインにも、はじめての宛先としては送らない。
  //   gmail.com などのだれでも使えるメールは、別の人なので、まとめない。
  const FREE_MAIL =
    /^(gmail\.com|googlemail\.com|yahoo\.co\.jp|ybb\.ne\.jp|icloud\.com|me\.com|outlook\.(jp|com)|hotmail\.(co\.jp|com)|live\.jp|docomo\.ne\.jp|ezweb\.ne\.jp|au\.com|softbank\.ne\.jp|i\.softbank\.jp|nifty\.com|biglobe\.ne\.jp|ocn\.ne\.jp|so-net\.ne\.jp)$/i;
  const domainOf = (e: string) => e.split("@")[1]?.toLowerCase() ?? "";
  const usedDomains = new Set<string>();
  for (const e of [...done, ...sentBefore]) {
    const d = domainOf(e);
    if (d && !FREE_MAIL.test(d)) usedDomains.add(d);
  }
  for (const t of eligible)
    if (!t.first) {
      const d = domainOf(t.email);
      if (d && !FREE_MAIL.test(d)) usedDomains.add(d);
    }
  {
    const keep: CampaignTarget[] = [];
    for (const t of eligible) {
      if (!t.first) {
        keep.push(t);
        continue;
      }
      const d = domainOf(t.email);
      if (d && !FREE_MAIL.test(d)) {
        if (usedDomains.has(d)) {
          excluded.sameDomain++;
          continue;
        }
        usedDomains.add(d);
      }
      keep.push(t);
    }
    eligible.length = 0;
    eligible.push(...keep);
  }
  eligible.sort((a, b) => Number(!!a.first) - Number(!!b.first));
  firstFunnel.excluded += excluded.sameDomain;
  firstFunnel.eligible = eligible.filter((t) => t.first).length;
  const nonJuku = eligible.filter((t) => looksNonJuku(t.company)).length;
  return {
    base,
    eligible,
    firstCount: eligible.filter((t) => t.first).length,
    sent: done.size,
    excluded,
    skips,
    firstFunnel,
    nonJuku,
  };
}

const item = (to: string, company: string, first = false): OutreachItem => ({
  method: "email",
  to,
  company,
  subject: CAMPAIGN.subject,
  body: withWinter(campaignBody(first), "mail"),
});

export interface CampaignRun {
  sent: number;
  failed: number;
  left: number;
  note?: string;
  /** ドメインにメールの受け口がなく、送らずに「送らない」にした数 */
  skippedDeadDomain?: number;
  /** きょう同じドメインへもう送ったので、この回は送らなかった数（2026-12-11 S87） */
  skippedSameDomainToday?: number;
}

/** ご案内を、まだ送っていない宛先へ、1通ずつ送る（1回に max_per_run 件まで。max を渡すと、その件数まで）。 */
export async function runCampaign(max?: number): Promise<CampaignRun> {
  const controls = await getSalesControls();
  const st = await campaignStatus();
  if (controls.paused)
    return {
      sent: 0,
      failed: 0,
      left: st.eligible.length,
      note: `送信は止まっています：${controls.pausedReason ?? "理由の記録なし"}`,
    };
  if (!isResendConfigured())
    return {
      sent: 0,
      failed: 0,
      left: st.eligible.length,
      note: "メール送信（Resend）の設定がありません",
    };
  const started = Date.now();
  let sent = 0;
  let failed = 0;
  let deadDomain = 0;
  // 2026-12-11 S87：同じ日に、同じドメイン（チェーン塾の別の教室など）へ2通以上送らない。送る直前にもう一度確かめる。
  //   gmail.com などのだれでも使えるメールは別の人なので、まとめない。
  const sentDomainsToday = await todaysSentDomains().catch(() => new Set<string>());
  let sameDomainToday = 0;
  for (const t of st.eligible.slice(0, max ?? controls.maxPerRun)) {
    const dom = t.email.split("@")[1]?.toLowerCase() ?? "";
    if (dom && !FREE_MAIL_DOMAIN.test(dom) && sentDomainsToday.has(dom)) {
      sameDomainToday += 1;
      continue; // 「送らない」にはしない。次の日以降に、また候補になる
    }
    // ドメインにメールの受け口がないアドレスは送らず、「送らない」にする（2026-12-10。バウンスをへらす）
    if (!(await emailDomainAcceptsMail(t.email))) {
      deadDomain += 1;
      await setCampaignSkip(t.email, true).catch(() => undefined);
      continue;
    }
    if (Date.now() - started > 80_000) break; // 時間切れの前にやめる。残りは次に押したとき
    const it = item(t.email, t.company, !!t.first);
    try {
      const r = await sendEmail(it);
      await recordOutreach({
        ...it,
        recipient: it.to,
        status: "sent",
        external_id: r.id,
        source: SOURCE,
      });
      // はじめての宛先は、見込み先リストでも「送信済み」にする（ふだんの営業送信が、同じ塾へ別の文面を送らないように）
      if (t.first) await markLeadContacted(it.to).catch(() => undefined);
      if (dom) sentDomainsToday.add(dom);
      sent++;
    } catch (e) {
      failed++;
      await recordOutreach({
        ...it,
        recipient: it.to,
        status: "failed",
        error: e instanceof Error ? e.message : String(e),
        source: SOURCE,
      }).catch(() => undefined);
    }
  }
  await addMailSkips("sameDomain", sameDomainToday).catch(() => undefined);
  await addMailSkips("deadDomain", deadDomain).catch(() => undefined);
  return {
    sent,
    failed,
    left: st.eligible.length - sent - failed - deadDomain,
    ...(deadDomain ? { skippedDeadDomain: deadDomain } : {}),
    ...(sameDomainToday ? { skippedSameDomainToday: sameDomainToday } : {}),
  };
}

export const FREE_MAIL_DOMAIN =
  /^(gmail\.com|googlemail\.com|yahoo\.co\.jp|ybb\.ne\.jp|icloud\.com|me\.com|outlook\.(jp|com)|hotmail\.(co\.jp|com)|live\.jp|docomo\.ne\.jp|ezweb\.ne\.jp|au\.com|softbank\.ne\.jp|i\.softbank\.jp|nifty\.com|biglobe\.ne\.jp|ocn\.ne\.jp|so-net\.ne\.jp)$/i;

/** きょう（日本時間）ご案内メール（塾向け・2通目・学童むけ。extraSources も）を送ったドメイン */
export async function todaysSentDomains(extraSources: string[] = []): Promise<Set<string>> {
  const db = getSupabaseAdmin();
  const startJst = new Date(`${jstNow().date}T00:00:00+09:00`).toISOString();
  const { data, error } = await db
    .from("sales_outreach")
    .select("recipient")
    // 2026-12-11 S92：塾向け・2通目のひと押し・学童むけのご案内（source が「campaign-」で始まる）を、どれを送るときもまとめて見る。
    //   フォームの記録（宛先が URL）は「@」がないので、ドメインには数えられない
    .or([`source.like.campaign-*`, ...extraSources.map((x) => `source.eq.${x}`)].join(","))
    .eq("status", "sent")
    .gte("sent_at", startJst)
    .limit(2000);
  if (error) throw new Error(`sales_outreach select (today domains): ${error.message}`);
  const out = new Set<string>();
  for (const r of (data ?? []) as { recipient: string | null }[]) {
    const d = (r.recipient ?? "").split("@")[1]?.toLowerCase();
    if (d && !FREE_MAIL_DOMAIN.test(d)) out.add(d);
  }
  return out;
}

// ---------------------------------------------------------------------------
// 自動送信（2026-12-08 じゅんさん「自動で営業する仕組みへ」「1日の上限は可能な限り多く」）
// ---------------------------------------------------------------------------
// 平日の送信ジョブ（schedule.yml の sales）が /internal/sales/campaign/auto を呼ぶと、ボタンを押さなくても送る。
// スイッチは管理画面（/admin/sales/campaign）。はじめはオフで、じゅんさんがオンにしたときから動く。
// 1日の上限は段階式：はじめ AUTO_START 件 → 問題がなければ、送った次の平日に AUTO_STEP 件ずつふやす → 最大 AUTO_MAX 件。
//   ふやさない日：直近7日のこのご案内で、届かなかった割合が2%をこえた。前の回に1通も送れなかった。（苦情ではおさえない。苦情の宛先だけ送信停止。2026-12-11）
//   全体を止める仕組み（直近100件でバウンス5%超。sales_controls.paused）は、今までどおり先に効く。苦情では全体を止めない。
// 送る文面は、このファイルの CAMPAIGN（代表が確認した塾向けご案内）だけ。宛先の決まり（送信停止・返信あり・「送らない」など）も同じ。
// 送る時間は、日本時間の平日 9〜17時台だけ（定時の起動がおくれて夜に動いても送らない）。
// メール送信サービス（Resend）の無料プランは、1日100通・1か月3,000通まで（https://resend.com/pricing、2026-12-08 確認）。
// アプリのほかのメール（登録の確認など）も同じ枠を使うので、営業の自動送信は1日 80 通を天井にしておく。
// 有料プランにしたら、環境変数 SALES_DAILY_CEILING で天井を上げる（最大 500）。上げなければ 80 のまま。
const CEILING_ENV = Number(process.env.SALES_DAILY_CEILING);
export const AUTO_START = 50;
export const AUTO_STEP = 30;
export const AUTO_MAX =
  Number.isFinite(CEILING_ENV) && CEILING_ENV >= 1
    ? Math.min(500, Math.floor(CEILING_ENV))
    : 80;
const AUTO_KEY = `sales_campaign_auto:${CAMPAIGN.id}`;

export interface CampaignAutoState {
  on: boolean;
  /** いまの1日の上限 */
  cap: number;
  /** さいごに動いた日（日本時間 YYYY-MM-DD） */
  date: string | null;
  /** その日に送った数 */
  sentToday: number;
  /** さいごの回のメモ（管理画面に出す） */
  note: string | null;
}

export async function getCampaignAuto(): Promise<CampaignAutoState> {
  const init: CampaignAutoState = {
    on: false,
    cap: AUTO_START,
    date: null,
    sentToday: 0,
    note: null,
  };
  try {
    const v = JSON.parse(
      (await getSetting(AUTO_KEY)) ?? "null",
    ) as Partial<CampaignAutoState> | null;
    if (!v || typeof v !== "object") return init;
    return {
      on: v.on === true,
      cap: Math.min(AUTO_MAX, Math.max(1, Number(v.cap) || AUTO_START)),
      date: typeof v.date === "string" ? v.date : null,
      sentToday: Number(v.sentToday) || 0,
      note: typeof v.note === "string" ? v.note : null,
    };
  } catch {
    return init;
  }
}

export async function setCampaignAutoOn(on: boolean): Promise<void> {
  const cur = await getCampaignAuto();
  await setSetting(
    AUTO_KEY,
    JSON.stringify({
      ...cur,
      on,
      note: on ? "自動送信をオンにしました" : "自動送信をオフにしました",
    }),
  );
}

/** 直近7日の、このご案内の「届かなかった割合」と「苦情の数」 */
export async function campaignHealth(): Promise<{
  sent: number;
  bounced: number;
  complained: number;
}> {
  const db = getSupabaseAdmin();
  const since = new Date(Date.now() - 7 * 86400_000).toISOString();
  const q = () =>
    db
      .from("sales_outreach")
      .select("id", { count: "exact", head: true })
      .eq("source", SOURCE)
      .eq("status", "sent")
      .gte("sent_at", since);
  const [a, b, c] = await Promise.all([
    q(),
    q().not("bounced_at", "is", null),
    q().not("complained_at", "is", null),
  ]);
  return {
    sent: a.count ?? 0,
    bounced: b.count ?? 0,
    complained: c.count ?? 0,
  };
}

export interface CampaignAutoRun extends CampaignRun {
  on: boolean;
  cap: number;
  sentToday: number;
  /** まだ今日の分がのこっていて、もう一度呼ぶと続きを送れる */
  more: boolean;
}

/** 自動送信を1回ぶん進める（時間切れなら、同じ日にもう一度呼ぶと続きから）。 */
export async function runCampaignAuto(
  now = new Date(),
): Promise<CampaignAutoRun> {
  const state = await getCampaignAuto();
  const stop = (note: string): CampaignAutoRun => ({
    sent: 0,
    failed: 0,
    left: 0,
    note,
    on: state.on,
    cap: state.cap,
    sentToday: state.sentToday,
    more: false,
  });
  if (!state.on) return stop("自動送信はオフです");
  const { date, hour } = jstNow(now);
  const dow = new Date(`${date}T00:00:00Z`).getUTCDay();
  if (dow === 0 || dow === 6) return stop("土日は送りません");
  if (hour < 9 || hour > 17) return stop("日本時間の9〜17時台だけ送ります");

  // 2026-12-11 じゅんさん「大量に自動でご案内する体制を」「承認は不要」：
  //   フォームしか連絡先のない、はじめての塾も、1日1回、自動で送信待ちの列に並べる（これまでは「並べる」ボタン）。
  //   送るのは sales-forms の自動送信。宛先の決まり・営業お断りの見送りなどは、ボタンのときと同じ。
  await autoEnqueueFormsOncePerDay(date).catch(() => undefined);

  let { cap, sentToday } = state;
  let note: string | null = null;
  if (state.date !== date) {
    // 新しい日：上限をふやすかどうかを決める
    if (state.date && state.sentToday > 0) {
      const h = await campaignHealth().catch(() => null);
      const bounceRate = h && h.sent >= 20 ? h.bounced / h.sent : 0;
      if (!h) note = "送信の記録を読めなかったので、上限はそのままです";
      // 苦情では上限をおさえない（苦情の宛先だけ送信停止にする。2026-12-11 じゅんさん）
      else if (bounceRate > 0.02)
        note = `直近7日に届かなかった割合が${Math.round(bounceRate * 1000) / 10}%だったので、上限はそのままです`;
      else if (cap < AUTO_MAX) {
        cap = Math.min(AUTO_MAX, cap + AUTO_STEP);
        note = `上限を${cap}件にふやしました`;
      }
    }
    sentToday = 0;
  }
  const room = cap - sentToday;
  if (room <= 0) {
    await setSetting(
      AUTO_KEY,
      JSON.stringify({
        on: true,
        cap,
        date,
        sentToday,
        note: note ?? "きょうの上限まで送りました",
      }),
    );
    return {
      sent: 0,
      failed: 0,
      left: 0,
      note: "きょうの上限まで送りました",
      on: true,
      cap,
      sentToday,
      more: false,
    };
  }
  const r = await runCampaign(room);
  sentToday += r.sent;
  const lastNote =
    r.note ??
    note ??
    `${r.sent}通を送りました（きょう${sentToday}／上限${cap}・残り${r.left}件）`;
  await setSetting(
    AUTO_KEY,
    JSON.stringify({ on: true, cap, date, sentToday, note: lastNote }),
  );
  return {
    ...r,
    note: lastNote,
    on: true,
    cap,
    sentToday,
    more: !r.note && r.sent > 0 && r.left > 0 && sentToday < cap,
  };
}

const FORM_AUTO_KEY = `sales_campaign_form_auto:${CAMPAIGN.id}`;
/** フォーム宛て（はじめての塾）を、1日1回、自動で並べる。止めたいときは app_settings の sales_campaign_form_auto_off を "1" にする */
async function autoEnqueueFormsOncePerDay(date: string): Promise<void> {
  if ((await getSetting("sales_campaign_form_auto_off").catch(() => null)) === "1") return;
  const raw = await getSetting(FORM_AUTO_KEY).catch(() => null);
  if (raw && raw.startsWith(date)) return;
  const r = await enqueueCampaignForms(150, false);
  // 2026-12-13 じゅんさんOK（戦略提案の確認事項）：フォーム宛ての自動の並べを、通信制高校サポート校・フリースクールにも広げる。
  //   文面は、同じ業種へメールで送っているもの（patterns.ts の buildProposal）と同じ。1日60件まで。
  const s2 = await enqueueSupportForms(60).catch((e) => ({ queued: 0, left: 0, note: e instanceof Error ? e.message : String(e) }));
  await setSetting(
    FORM_AUTO_KEY,
    `${date} 並べた ${r.queued}件・残り ${r.left}件${r.note ? `（${r.note}）` : ""}／サポート校・フリースクール ${s2.queued}件・残り ${s2.left}件${s2.note ? `（${s2.note}）` : ""}`,
  );
}

const SUPPORT_FORM_SOURCE = "lead-form-school_support";

/**
 * 通信制高校サポート校・フリースクールのうち、メールが無くフォームだけの先を、フォーム送信の列に並べる。
 * もう記録のあるフォーム・送信停止の先・同じフォームの重なりは並べない（塾むけの campaignFormStatus と同じ決まり）。
 */
export async function enqueueSupportForms(n = 60): Promise<{ queued: number; left: number; note?: string }> {
  const controls = await getSalesControls();
  const db = getSupabaseAdmin();
  const leads = new Map<string, { name: string; pref: string | null; activity_label: string | null }>();
  for (let from = 0; from < 10000; from += 1000) {
    const { data, error } = await db
      .from("sales_leads")
      .select("name,pref,activity_label,contact_form_url")
      .eq("pattern_key", "school_support")
      .in("status", ["queued", "new"])
      .is("contact_email", null)
      .not("contact_form_url", "is", null)
      .order("id", { ascending: false })
      .range(from, from + 999);
    if (error) throw new Error(`sales_leads select: ${error.message}`);
    for (const r of (data ?? []) as { name: string; pref: string | null; activity_label: string | null; contact_form_url: string }[]) {
      const u = r.contact_form_url.trim().toLowerCase();
      if (!isUsableFormUrl(u) || /^https?:\/\/(lin\.ee|line\.me|page\.line\.me)\//.test(u)) continue;
      if (!leads.has(u)) leads.set(u, { name: r.name, pref: r.pref, activity_label: r.activity_label });
    }
    if ((data?.length ?? 0) < 1000) break;
  }
  const urls = [...leads.keys()];
  const touched = new Set<string>();
  for (const part of chunk(urls, 50)) {
    const { data, error } = await db.from("sales_outreach").select("recipient").eq("method", "form").in("recipient", part);
    if (error) throw new Error(`sales_outreach select: ${error.message}`);
    for (const r of (data ?? []) as { recipient: string }[]) touched.add(r.recipient);
  }
  const hit = new Set<string>();
  for (const part of chunk([...new Set(urls.flatMap((u) => [u, `@${hostOf(u)}`]))], 50)) {
    const { data, error } = await db.from("sales_suppression").select("pattern").in("pattern", part);
    if (error) throw new Error(`sales_suppression select: ${error.message}`);
    for (const r of (data ?? []) as { pattern: string }[]) hit.add(r.pattern);
  }
  const touchedKeys = new Set([...touched].map(formKey));
  const seen = new Set<string>();
  const list = urls.filter((u) => {
    const k = formKey(u);
    if (touched.has(u) || touchedKeys.has(k) || hit.has(u) || hit.has(`@${hostOf(u)}`) || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  if (controls.paused) return { queued: 0, left: list.length, note: `送信は止まっています：${controls.pausedReason ?? "理由の記録なし"}` };
  let queued = 0;
  for (const u of list.slice(0, Math.max(1, Math.min(n, 150)))) {
    const l = leads.get(u)!;
    const p = buildProposal({ name: l.name, pref: l.pref, activityLabel: l.activity_label, patternKey: "school_support" });
    await recordOutreach({ method: "form", recipient: u, company: l.name, subject: p.subject, body: p.body, status: "manual", source: SUPPORT_FORM_SOURCE });
    queued++;
  }
  return { queued, left: list.length - queued };
}

/** 管理画面用：フォーム宛ての自動の並べの、さいごの記録 */
export async function getFormAutoNote(): Promise<string | null> {
  return getSetting(FORM_AUTO_KEY).catch(() => null);
}

/** 文面の確認用に、自分あてへ1通だけ送る（送信の記録には入れない） */
export async function sendCampaignTest(to: string): Promise<void> {
  if (!isResendConfigured())
    throw new Error("メール送信（Resend）の設定がありません");
  await sendEmail({
    ...item(to, "（確認用）"),
    subject: `【確認用】${CAMPAIGN.subject}`,
  });
}

// ---------------------------------------------------------------------------
// フォーム宛て（メールアドレスが無く、お問い合わせフォームだけの学習塾）
// ---------------------------------------------------------------------------
// ふだんの営業と同じ道を通す：sales_outreach に「フォーム・送信待ち (manual)」で並べると、平日12:30 の
// sales-forms ワークフロー（GitHub 上のブラウザ）が、古い順に1日 30 件まで入力・送信する（lib/sales/forms.ts）。
// 営業お断り・画像認証・答えられない必須項目のあるフォームは、そこで見送りになる。
// 対象：学習塾で、まだ一度も送っていない見込み先（承認待ち・未着手）のうち、フォームしか連絡先が無いもの。
// 以前にフォームで送った塾にも、返信・苦情・送信停止の記録が無ければ、別のボタンで改めて並べられる（書き出しを変える。2026-11-24 じゅんさんの判断）。
// 見送り・失敗にしたフォームには送り直さない。
// 並べるのは、/admin/sales/campaign でボタンを押したときだけ。

const FORM_SOURCE = `campaign-form-${CAMPAIGN.id}`;
export const FORM_BATCH = 30;

const FORM_OPEN_FIRST =
  "はじめてご連絡します。学習サービス「アオハルOS」を運営している、株式会社ブルースプリングの川本と申します。";
// 以前にフォームからご連絡した学習塾へ、改めて送るときの書き出し
export const FORM_OPEN_AGAIN =
  "以前、お問い合わせフォームよりご連絡した、株式会社ブルースプリング「アオハルOS」の川本です。たびたびのご連絡、失礼いたします。";

export const CAMPAIGN_FORM_BODY = `学習塾の先生へ

${FORM_OPEN_FIRST}

先生お一人、または少ない人数で教室を回されている塾の助けになりたいと考え、アオハルOSを作ってきました。

・小学生から高校生まで、5教科848単元の授業・問題・単元模試
・公立高校入試・共通テスト・大学別の模試と、過去問の採点
・志望理由書・小論文の添削と、面接練習
・先生用のページで、生徒さんごとの学習を一覧（単元ごとの解いた数・正解の割合・模試の得点）

生徒10人＋先生1人で、30日間、すべての機能を無料でお試しいただけます。お支払いの登録は要らず、期限後に請求することもありません。ご希望の場合は、pr@bluespring.co.jp まで「試す」とご連絡ください。招待コードと先生用のページをお送りします。

くわしい内容は、こちらをご覧ください。
https://app.bluespring.co.jp/juku
画面つきのご案内スライド（PDF・8ページ）
${CAMPAIGN.slides}

今後このようなご連絡が不要な場合は、その旨を pr@bluespring.co.jp までお知らせください。以後お送りしません。

株式会社ブルースプリング　代表取締役社長　川本 潤
岡山県岡山市北区磨屋町7-2
pr@bluespring.co.jp`;

export interface CampaignFormTarget {
  url: string;
  company: string;
}

export const campaignFormBody = (again: boolean) =>
  again
    ? CAMPAIGN_FORM_BODY.replace(FORM_OPEN_FIRST, FORM_OPEN_AGAIN)
    : CAMPAIGN_FORM_BODY;

export interface CampaignFormStatus {
  /** これから並べられるフォーム（まだ一度も送っていない塾） */
  eligible: CampaignFormTarget[];
  /** これから並べられるフォーム（以前にフォームで送った塾。返信・苦情・送信停止の先は外してある） */
  again: CampaignFormTarget[];
  /** again から外した数 */
  againExcluded: { replied: number; suppressed: number; sameHost: number };
  /** このご案内で並べたもののいま：送信待ち・送信済み・見送り・失敗 */
  waiting: number;
  sent: number;
  skipped: number;
  failed: number;
  /** フォーム送信の列ぜんたいの送信待ち（ふだんの営業の分もふくむ） */
  queueAll: number;
  /** eligible・again のうち、名前から学習塾ではなさそうな先（2026-12-11 S30。外さず、数を出すだけ） */
  nonJuku: { eligible: number; again: number };
  /** eligible・again のうち、URL から資料請求・体験申込だけのフォームらしい先（2026-12-11 S36。外さず、数を出すだけ） */
  nonContact: { eligible: number; again: number };
  /** 「はじめて」がどの段で減っているか（2026-12-11。少ないときに管理画面に1行で出す） */
  funnel: {
    /** 学習塾として見つけた先（ぜんぶ） */
    jukuAll: number;
    /** 「連絡先なし」で外した先 */
    noContact: number;
    /** 公開の注意書き（営業お断りなど）・名前のNG・そのほかの理由で外した先 */
    otherExcluded: number;
    /** メールがある先（メールのご案内のほうに回る） */
    withEmail: number;
    /** メールがなく、フォームがある先（使えないURL・LINEをのぞく） */
    formOnly: number;
    /** そのうち、もうフォームの記録がある先 */
    touched: number;
    /** そのうち、送信停止の先 */
    suppressed: number;
    /** そのうち、同じフォームの重なり */
    duplicate: number;
  };
}

const hostOf = (u: string) => {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

export async function campaignFormStatus(): Promise<CampaignFormStatus> {
  const db = getSupabaseAdmin();
  // 1. 学習塾・まだ送っていない・メールなし・フォームあり
  const leads = new Map<string, string>();
  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await db
      .from("sales_leads")
      .select("name,contact_form_url")
      .eq("pattern_key", "juku")
      .in("status", ["queued", "new"])
      .is("contact_email", null)
      .not("contact_form_url", "is", null)
      .order("id", { ascending: false }) // 2026-12-11 S42：新しく見つけた先から（サイトの問い合わせフォームが生きている見こみが高い）
      .range(from, from + 999);
    if (error) throw new Error(`sales_leads select: ${error.message}`);
    for (const r of (data ?? []) as {
      name: string;
      contact_form_url: string;
    }[]) {
      const u = r.contact_form_url.trim().toLowerCase();
      if (
        !isUsableFormUrl(u) ||
        /^https?:\/\/(lin\.ee|line\.me|page\.line\.me)\//.test(u)
      )
        continue;
      if (!leads.has(u)) leads.set(u, r.name);
    }
    if ((data?.length ?? 0) < 1000) break;
  }
  const urls = [...leads.keys()];

  // 2. もう記録のあるフォーム（送信待ち・送信済み・見送り・失敗のどれでも）には並べない
  const touched = new Set<string>();
  for (const part of chunk(urls, 50)) {
    const { data, error } = await db
      .from("sales_outreach")
      .select("recipient")
      .eq("method", "form")
      .in("recipient", part);
    if (error) throw new Error(`sales_outreach select: ${error.message}`);
    for (const r of (data ?? []) as { recipient: string }[])
      touched.add(r.recipient);
  }

  // 3. 送信停止（フォームのURLそのもの、または同じドメインのメールで受信拒否があった先）
  const patterns = [...new Set(urls.flatMap((u) => [u, `@${hostOf(u)}`]))];
  const hit = new Set<string>();
  for (const part of chunk(patterns, 50)) {
    const { data, error } = await db
      .from("sales_suppression")
      .select("pattern")
      .in("pattern", part);
    if (error) throw new Error(`sales_suppression select: ${error.message}`);
    for (const r of (data ?? []) as { pattern: string }[]) hit.add(r.pattern);
  }

  // 同じ塾の別の教室などで同じフォームを使っている先は、1つにまとめる（#印・末尾の「/」などのちがいは同じとみなす。2026-12-10）
  const touchedKeys = new Set([...touched].map(formKey));
  const seenKeys = new Set<string>();
  const drop = { touched: 0, suppressed: 0, duplicate: 0 };
  const eligible = urls
    .filter((u) => {
      const k = formKey(u);
      if (touched.has(u) || touchedKeys.has(k)) {
        drop.touched++;
        return false;
      }
      if (hit.has(u) || hit.has(`@${hostOf(u)}`)) {
        drop.suppressed++;
        return false;
      }
      if (seenKeys.has(k)) {
        drop.duplicate++;
        return false;
      }
      seenKeys.add(k);
      return true;
    })
    .map((u) => ({ url: u, company: leads.get(u) ?? "" }));
  // 同じサイト（ホスト）の「はじめて」のフォームは1つまでにまとめる（パスがちがう同じ塾のフォーム。2026-12-11 S45）
  {
    const seenHosts = new Set<string>([...touched].map(hostOf).filter(Boolean));
    const keep: CampaignFormTarget[] = [];
    for (const t of eligible) {
      const h = hostOf(t.url);
      if (h && seenHosts.has(h)) {
        drop.duplicate++;
        continue;
      }
      if (h) seenHosts.add(h);
      keep.push(t);
    }
    eligible.length = 0;
    eligible.push(...keep);
  }

  // 3'. 以前にフォームで送った塾（送信済み・メールなし・フォームあり）。返信や苦情の記録がある先、送信停止の先は外す
  const old = new Map<string, string>();
  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await db
      .from("sales_leads")
      .select("name,contact_form_url")
      .eq("pattern_key", "juku")
      .eq("status", "contacted")
      .is("contact_email", null)
      .not("contact_form_url", "is", null)
      .order("id", { ascending: false }) // 2026-12-11 S42：新しく見つけた先から（サイトの問い合わせフォームが生きている見こみが高い）
      .range(from, from + 999);
    if (error) throw new Error(`sales_leads select: ${error.message}`);
    for (const r of (data ?? []) as {
      name: string;
      contact_form_url: string;
    }[]) {
      const u = r.contact_form_url.trim().toLowerCase();
      if (isUsableFormUrl(u) && !old.has(u) && !leads.has(u))
        old.set(u, r.name);
    }
    if ((data?.length ?? 0) < 1000) break;
  }
  const oldUrls = [...old.keys()];
  const sentOk = new Set<string>(); // 実際にフォームで送れた記録がある
  const inCampaign = new Set<string>(); // このご案内で、もう並べた・送った
  const answered = new Set<string>(); // 返信・苦情の記録がある
  for (const part of chunk(oldUrls, 50)) {
    const { data, error } = await db
      .from("sales_outreach")
      .select("recipient,status,source,replied_at,complained_at")
      .eq("method", "form")
      .in("recipient", part);
    if (error) throw new Error(`sales_outreach select: ${error.message}`);
    for (const r of (data ?? []) as {
      recipient: string;
      status: string;
      source: string | null;
      replied_at: string | null;
      complained_at: string | null;
    }[]) {
      if (r.source === FORM_SOURCE) inCampaign.add(r.recipient);
      else if (r.status === "manual_sent") sentOk.add(r.recipient);
      if (r.replied_at || r.complained_at) answered.add(r.recipient);
    }
  }
  const oldHit = new Set<string>();
  for (const part of chunk(
    [...new Set(oldUrls.flatMap((u) => [u, `@${hostOf(u)}`]))],
    50,
  )) {
    const { data, error } = await db
      .from("sales_suppression")
      .select("pattern")
      .in("pattern", part);
    if (error) throw new Error(`sales_suppression select: ${error.message}`);
    for (const r of (data ?? []) as { pattern: string }[])
      oldHit.add(r.pattern);
  }
  const again: CampaignFormTarget[] = [];
  const againExcluded = { replied: 0, suppressed: 0, sameHost: 0 };
  for (const u of oldUrls) {
    if (!sentOk.has(u) || inCampaign.has(u)) continue;
    if (oldHit.has(u) || oldHit.has(`@${hostOf(u)}`))
      againExcluded.suppressed++;
    else if (answered.has(u)) againExcluded.replied++;
    else again.push({ url: u, company: old.get(u) ?? "" });
  }
  // 同じサイト（ホスト）のフォームは1つまでにまとめる。このご案内でもう並べたサイト、「はじめて」に入っているサイトもはぶく（2026-12-11 S45）
  {
    const usedHosts = new Set<string>(
      [...inCampaign].map(hostOf).filter(Boolean),
    );
    for (const t of eligible) usedHosts.add(hostOf(t.url));
    const keep: CampaignFormTarget[] = [];
    for (const t of again) {
      const h = hostOf(t.url);
      if (h && usedHosts.has(h)) {
        againExcluded.sameHost++;
        continue;
      }
      if (h) usedHosts.add(h);
      keep.push(t);
    }
    again.length = 0;
    again.push(...keep);
  }

  // 4. このご案内で並べたもののいま
  const count = async (status: string[], source?: string) => {
    let q = db
      .from("sales_outreach")
      .select("id", { count: "exact", head: true })
      .eq("method", "form")
      .in("status", status);
    if (source) q = q.eq("source", source);
    const { count: n, error } = await q;
    if (error) throw new Error(`sales_outreach count: ${error.message}`);
    return n ?? 0;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const leadCount = async (f: (q: any) => any) => {
    const { count: n, error } = await f(
      db
        .from("sales_leads")
        .select("id", { count: "exact", head: true })
        .eq("pattern_key", "juku"),
    );
    if (error) throw new Error(`sales_leads count: ${error.message}`);
    return (n as number | null) ?? 0;
  };
  const [
    waiting,
    sent,
    skipped,
    failed,
    queueAll,
    jukuAll,
    noContact,
    excludedAll,
    withEmail,
  ] = await Promise.all([
    count(["manual"], FORM_SOURCE),
    count(["manual_sent"], FORM_SOURCE),
    count(["skipped"], FORM_SOURCE),
    count(["failed"], FORM_SOURCE),
    count(["manual"]),
    leadCount((q) => q),
    leadCount((q) =>
      q.eq("status", "excluded").eq("exclude_reason", "no_contact"),
    ),
    leadCount((q) => q.eq("status", "excluded")),
    leadCount((q) => q.not("contact_email", "is", null)),
  ]);
  const funnel = {
    jukuAll,
    noContact,
    otherExcluded: Math.max(0, excludedAll - noContact),
    withEmail,
    formOnly: urls.length,
    ...drop,
  };
  const nonJuku = {
    eligible: eligible.filter((t) => looksNonJuku(t.company)).length,
    again: again.filter((t) => looksNonJuku(t.company)).length,
  };
  const nonContact = {
    eligible: eligible.filter((t) => looksNonContactFormUrl(t.url)).length,
    again: again.filter((t) => looksNonContactFormUrl(t.url)).length,
  };
  return {
    eligible,
    again,
    againExcluded,
    waiting,
    sent,
    skipped,
    failed,
    queueAll,
    funnel,
    nonJuku,
    nonContact,
  };
}

/** フォーム宛てのご案内を、送信待ちの列に並べる（1回に FORM_BATCH 件まで）。送るのは、平日12:30 の自動送信 */
export async function enqueueCampaignForms(
  n = FORM_BATCH,
  again = false,
): Promise<{ queued: number; left: number; note?: string }> {
  const controls = await getSalesControls();
  const st = await campaignFormStatus();
  const list = again ? st.again : st.eligible;
  if (controls.paused)
    return {
      queued: 0,
      left: list.length,
      note: `送信は止まっています：${controls.pausedReason ?? "理由の記録なし"}`,
    };
  // 「塾以外？」「資料請求・体験だけ？」の印がつく先は、うしろに回す（外さない。2026-12-11 S42）
  const flagged = (t: CampaignFormTarget) =>
    looksNonJuku(t.company) || looksNonContactFormUrl(t.url);
  const ordered = [...list.filter((t) => !flagged(t)), ...list.filter(flagged)];
  let queued = 0;
  for (const t of ordered.slice(0, Math.max(1, Math.min(n, 150)))) {
    await recordOutreach({
      method: "form",
      recipient: t.url,
      company: t.company,
      subject: CAMPAIGN.subject,
      body: campaignFormBody(again),
      status: "manual",
      source: FORM_SOURCE,
    });
    queued++;
  }
  return { queued, left: list.length - queued };
}

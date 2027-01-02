import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { findRecentDuplicate, getSetting, recordPost, setSetting, textHash } from "./store";
import { isXConfigured, postToX, uploadImageToX } from "./x";
import { createCarouselContainer, isInstagramConfigured, publishReelContainer, reelContainerStatus } from "./instagram";
import { createThreadsCarousel, isThreadsConfigured, publishThreadsContainer, threadsContainerStatus } from "./threads";
import { isFacebookConfigured, postPhotosToFacebook, recentFacebookPosts } from "./facebook";
import { BLUESKY_IMAGE_MAX, isBlueskyConfigured, postToBluesky, recentBlueskyPosts } from "./bluesky";
import { classifyPostError, clearAlert, raiseAlert } from "./alert";
import {
  TANGEN_CHANNEL_NAME,
  TANGEN_MEDIA,
  TANGEN_ORDER,
  TANGEN_PER_DAY_ENV,
  backoffMs,
  blueskyPost,
  coolingUnits,
  dueCount,
  gaveUpUnits,
  jstParts,
  nextUnits,
  parseManifest,
  perDayFor,
  tangenAlt,
  tangenCaption,
  tangenPath,
  tangenUnit,
  threadsTopic,
  tryOrder,
  type TangenChannel,
  type TangenLog,
  type TangenManifest,
} from "./tangen";

// 「1投稿＝1単元」を、公式 API で出す（/internal/social/tangen から呼ぶ）。文と順番と本数の計算は lib/social/tangen.ts。
//   記録は social_posts（source = "tangen:<単元id>"）。同じ単元は、同じ SNS に1回だけ出す。
//   app_settings：tangen_start_<SNS>（最初に出した日。本数を週ごとに上げる起点）、
//                 tangen_paused（"x" / "instagram" / "threads" / "facebook" / "bluesky" / "all"。入れると止まる）、
//                 tangen_ig_pending・tangen_threads_pending（取り込み待ちのカルーセル）、
//                 tangen_fb_sending・tangen_bsky_sending（出しているとちゅうの印。返事が届かなかったときに、二重に出さないため）、
//                 tangen_log_facebook・tangen_log_bluesky（この2つの記録。下の「記録の置き場」）。
// 2027-01-02：Threads・Facebook ページ・Bluesky を足した（じゅんさん：「無料のものは、どんどん自動投稿してください」）。

const BUCKET = "shorts";
const LOOK_AHEAD = 40;

export function tangenPublicUrl(unit: string, file: string): string {
  const base = (process.env.SUPABASE_URL ?? "").replace(/\/+$/, "");
  return `${base}/storage/v1/object/public/${BUCKET}/${tangenPath(unit, file)}`;
}

export async function fetchManifest(unit: string): Promise<TangenManifest | null> {
  try {
    const res = await fetch(tangenPublicUrl(unit, "manifest.json"), { cache: "no-store" });
    if (!res.ok) return null;
    return parseManifest(await res.json(), unit);
  } catch {
    return null;
  }
}

interface Row {
  source: string | null;
  status: string;
  created_at: string;
}

// ---- 記録の置き場 ----
// X・Instagram・Threads は social_posts。Facebook ページと Bluesky は、app_settings の1行（JSON）に残す。
// social_posts の channel は x・threads・instagram だけを受けつける決まり（docs/social-posts.sql）なので、表の決まりを変えずに足せる形にした。
const SETTING_LOG: Partial<Record<TangenChannel, string>> = { facebook: "tangen_log_facebook", bluesky: "tangen_log_bluesky" };
/** 残しておく失敗の数（あきらめるかどうかは、3日ぶんの失敗で決まる） */
const FAILED_KEEP = 200;

interface SettingLog {
  /** 単元 → 出した時刻と、相手の id */
  posted: Record<string, { at: string; id: string | null }>;
  failed: { unit: string; at: string; error: string }[];
}

async function readSettingLog(key: string): Promise<SettingLog> {
  const raw = await getSetting(key);
  if (!raw) return { posted: {}, failed: [] };
  try {
    const v = JSON.parse(raw) as Partial<SettingLog>;
    return { posted: v.posted && typeof v.posted === "object" ? v.posted : {}, failed: Array.isArray(v.failed) ? v.failed : [] };
  } catch {
    return { posted: {}, failed: [] };
  }
}

/** 1回分を記録する（どの SNS でも、ここを通す）。status が posted のとき、同じ単元の行は1つだけ */
async function recordTangen(channel: TangenChannel, row: { unit: string; text: string; status: "posted" | "failed"; external_id?: string | null; error?: string | null; /** 記録の時刻（この回を始めた時刻） */ at: Date }): Promise<void> {
  const key = SETTING_LOG[channel];
  if (!key) {
    await recordPost({ channel: channel as "x" | "threads" | "instagram", text: row.text, status: row.status, external_id: row.external_id ?? null, error: row.error ?? null, source: `tangen:${row.unit}` });
    return;
  }
  const log = await readSettingLog(key);
  const at = row.at.toISOString();
  if (row.status === "posted") log.posted[row.unit] = { at, id: row.external_id ?? null };
  else log.failed = [{ unit: row.unit, at, error: (row.error ?? "").slice(0, 300) }, ...log.failed].slice(0, FAILED_KEEP);
  await setSetting(key, JSON.stringify(log));
}

async function tangenRows(channel: TangenChannel): Promise<Row[]> {
  const key = SETTING_LOG[channel];
  if (key) {
    const log = await readSettingLog(key);
    return [
      ...Object.entries(log.posted).map(([unit, v]) => ({ source: `tangen:${unit}`, status: "posted", created_at: v.at })),
      ...log.failed.map((f) => ({ source: `tangen:${f.unit}`, status: "failed", created_at: f.at })),
    ];
  }
  const supabase = getSupabaseAdmin();
  const out: Row[] = [];
  // 1回の問い合わせで返るのは1000行まで。単元は872（＋失敗の記録）なので、ページに分けて読む
  for (let from = 0; from < 8000; from += 1000) {
    const { data, error } = await supabase
      .from("social_posts")
      .select("source,status,created_at")
      .eq("channel", channel)
      .like("source", "tangen:%")
      .order("created_at", { ascending: false })
      .range(from, from + 999);
    if (error) throw new Error(`social_posts select: ${error.message}`);
    out.push(...((data ?? []) as Row[]));
    if (!data || data.length < 1000) break;
  }
  return out;
}

export interface TangenState {
  channel: TangenChannel;
  configured: boolean;
  paused: boolean;
  /** 最初に出した日（日本時間）。まだなら null */
  start: string | null;
  perDay: number;
  postedToday: number;
  postedTotal: number;
  total: number;
  /** いまの時刻までに、きょう出しているはずの本数 */
  due: number;
  /** 直前の回が失敗で、まだ待つ時間のうち（1時間。3回つづけて失敗したら3時間。続けて失敗させない） */
  backoff: boolean;
  /** あきらめた単元（ほかの単元は出せているのに、その単元だけ出せない日が3日あった） */
  gaveUp: string[];
  /** 6時間以内に失敗して、後回しにしている単元 */
  cooling: string[];
  next: string[];
}

function isConfigured(channel: TangenChannel): boolean {
  switch (channel) {
    case "x":
      return isXConfigured();
    case "threads":
      return isThreadsConfigured();
    case "facebook":
      return isFacebookConfigured();
    case "bluesky":
      return isBlueskyConfigured();
    default:
      return isInstagramConfigured();
  }
}

export async function tangenState(
  channel: TangenChannel,
  now = new Date(),
): Promise<TangenState & { posted: Set<string>; coolingAt: Map<string, number> }> {
  const { date, minutes } = jstParts(now);
  const [rows, start, pausedRaw] = await Promise.all([
    tangenRows(channel),
    getSetting(`tangen_start_${channel}`).catch(() => null),
    getSetting("tangen_paused").catch(() => null),
  ]);
  const logs: TangenLog[] = [];
  for (const r of rows) {
    const unit = (r.source ?? "").slice("tangen:".length);
    const at = Date.parse(r.created_at);
    if (unit && Number.isFinite(at)) logs.push({ unit, ok: r.status === "posted", at });
  }
  const posted = new Set(logs.filter((l) => l.ok).map((l) => l.unit));
  const dayStart = Date.parse(`${date}T00:00:00+09:00`);
  const postedToday = logs.filter((l) => l.ok && l.at >= dayStart).length;
  const gaveUp = gaveUpUnits(logs);
  const coolingAt = coolingUnits(logs, now.getTime());
  for (const u of posted) coolingAt.delete(u);
  const lastAt = logs.reduce((m, l) => Math.max(m, l.at), 0);
  const wait = backoffMs(logs);
  const backoff = wait > 0 && now.getTime() - lastAt < wait;
  const paused =
    process.env.TANGEN_PAUSED === "1" || /(^|[\s,])(all|すべて)([\s,]|$)/.test(pausedRaw ?? "") || (pausedRaw ?? "").split(/[\s,]+/).includes(channel);
  const perDay = perDayFor(channel, start || null, date, process.env[TANGEN_PER_DAY_ENV[channel]]);
  return {
    channel,
    configured: isConfigured(channel),
    paused,
    start: start || null,
    perDay,
    postedToday,
    postedTotal: posted.size,
    total: TANGEN_ORDER.length,
    due: dueCount(perDay, minutes),
    backoff,
    gaveUp: [...gaveUp],
    cooling: [...coolingAt.keys()],
    next: nextUnits(posted, gaveUp, LOOK_AHEAD),
    posted,
    coolingAt,
  };
}

export interface TangenResult {
  channel: TangenChannel;
  status:
    | "posted"
    | "failed"
    | "pending"
    | "dry_run"
    | "not_configured"
    | "paused"
    | "not_due"
    | "backoff"
    | "no_media"
    | "finished"
    | "already_posted"
    | "deferred";
  unit?: string;
  external_id?: string | null;
  error?: string;
  preview?: string;
  state?: TangenState;
}

async function isJpeg(res: Response): Promise<ArrayBuffer> {
  const ab = await res.arrayBuffer();
  const b = new Uint8Array(ab, 0, Math.min(3, ab.byteLength));
  if (ab.byteLength < 1000 || b[0] !== 0xff || b[1] !== 0xd8) throw new Error(`画像が JPEG ではありません (${ab.byteLength} bytes)`);
  return ab;
}

async function postUnitToX(unit: string, manifest: TangenManifest, caption: string): Promise<{ id: string }> {
  const ids: string[] = [];
  for (let i = 1; i <= manifest.x.n; i++) {
    const res = await fetch(tangenPublicUrl(unit, `x-${i}.jpg`), { cache: "no-store" });
    if (!res.ok) throw new Error(`画像を読めませんでした (x-${i}.jpg HTTP ${res.status})`);
    ids.push(await uploadImageToX(await isJpeg(res)));
  }
  return postToX(caption, { mediaIds: ids });
}

interface Pending {
  unit: string;
  creationId: string;
  at: string;
}

/** 取り込みを待ってから公開する SNS（画像のまとめ＝カルーセルを、コンテナとして先に作る） */
interface CarouselApi {
  name: string;
  pendingKey: string;
  status: (creationId: string) => Promise<{ code: string; detail: string }>;
  publish: (creationId: string) => Promise<{ id: string }>;
}
const CAROUSEL: Partial<Record<TangenChannel, CarouselApi>> = {
  instagram: { name: "Instagram", pendingKey: "tangen_ig_pending", status: reelContainerStatus, publish: publishReelContainer },
  threads: { name: "Threads", pendingKey: "tangen_threads_pending", status: threadsContainerStatus, publish: publishThreadsContainer },
};

async function readPending(key: string): Promise<Pending | null> {
  const raw = await getSetting(key).catch(() => null);
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as Pending;
    // コンテナは24時間で期限が切れる。20時間より前のものは使わない
    if (!p.unit || !p.creationId || Date.now() - Date.parse(p.at) > 20 * 3600 * 1000) return null;
    return p;
  } catch {
    return null;
  }
}
const clearPending = (key: string) => setSetting(key, "").catch(() => undefined);

/**
 * まとめのコンテナの取り込みを、期限まで待つ。FINISHED なら公開して id を返す。まだなら null。
 * すでに公開されていたら（前の回に公開まで進んで、記録の前に止まったとき）、もう一度は出さずに id: null を返す。
 */
async function finishCarousel(api: CarouselApi, creationId: string, deadlineAt: number): Promise<{ id: string | null } | null> {
  for (;;) {
    const st = await api.status(creationId);
    if (st.code === "PUBLISHED") return { id: null };
    if (st.code === "FINISHED") {
      try {
        return await api.publish(creationId);
      } catch (e) {
        // 公開の返事だけが届かなかったとき：公開されていれば、出せたものとして扱う（同じ単元を二重に出さない）
        const again = await api.status(creationId).catch(() => null);
        if (again?.code === "PUBLISHED") return { id: null };
        throw e;
      }
    }
    if (st.code === "ERROR" || st.code === "EXPIRED") throw new Error(`${api.name}: カルーセルの取り込みエラー (${st.code}) ${st.detail}`);
    if (Date.now() + 5000 >= deadlineAt) return null;
    await new Promise((r) => setTimeout(r, 4000));
  }
}

// ---- すぐに出る SNS（Facebook ページ・Bluesky）：出しているとちゅうの印 ----
// 投稿の返事だけが届かなかったとき、次の回に同じ単元をもう一度出してしまわないように、出す前に印を付けておく。
// 次の回に印が残っていたら、相手の新しい投稿を読んで、同じ頭の行（【学年教科】単元名）があれば、出せたものとして記録だけする。
interface Sending {
  unit: string;
  head: string;
  at: string;
}
interface DirectApi {
  sendingKey: string;
  recent: () => Promise<{ id: string; text: string }[]>;
}
const DIRECT: Partial<Record<TangenChannel, DirectApi>> = {
  facebook: { sendingKey: "tangen_fb_sending", recent: () => recentFacebookPosts(8) },
  bluesky: { sendingKey: "tangen_bsky_sending", recent: () => recentBlueskyPosts(12) },
};
const headOf = (caption: string) => caption.split("\n")[0];

async function readSending(key: string): Promise<Sending | null> {
  const raw = await getSetting(key).catch(() => null);
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as Sending;
    if (!p.unit || !p.head || Date.now() - Date.parse(p.at) > 24 * 3600 * 1000) return null;
    return p;
  } catch {
    return null;
  }
}

/**
 * 出せた投稿を記録する。記録に失敗すると、次の回に同じ単元をもう一度出そうとしてしまうので、3回までやり直す。
 * それでもだめなら、知らせて false を返す。そのときも二重には出ない：
 *   X は、同じ文の投稿を受けつけない（次の回に「同じ文がもうある」と断られ、そこで記録する）。
 *   Instagram・Threads は、待ちの印を残しておく（次の回に「公開ずみ」と分かり、そこで記録する）。
 *   Facebook ページ・Bluesky は、出しているとちゅうの印を残しておく（次の回に、相手の新しい投稿を読んで、そこで記録する）。
 */
async function recordPosted(channel: TangenChannel, unit: string, caption: string, externalId: string | null, at: Date): Promise<boolean> {
  let lastErr = "";
  for (let i = 0; i < 3; i++) {
    try {
      await recordTangen(channel, { unit, text: caption, status: "posted", external_id: externalId, at });
      return true;
    } catch (e) {
      lastErr = e instanceof Error ? e.message : String(e);
      await new Promise((r) => setTimeout(r, 700));
    }
  }
  await raiseAlert(
    "tangen_record",
    "「1投稿＝1単元」の記録に失敗しました",
    `${channel} に ${unit} を投稿しましたが（id ${externalId ?? "不明"}）、記録できませんでした。次の回に、もう一度記録をためします。\nエラー: ${lastErr}`,
    "同じアラートが続くときは、Claude に「単元の投稿の記録を調べて」と依頼してください。",
  );
  return false;
}

async function afterPosted(channel: TangenChannel, today: string): Promise<void> {
  const key = `tangen_start_${channel}`;
  const cur = await getSetting(key).catch(() => null);
  if (!cur) await setSetting(key, today).catch(() => undefined);
  for (const k of channel === "x" ? ["x_credits", "x_auth", "x_quota", "x_failed"] : [`${channel}_auth`, `${channel}_quota`, `${channel}_failed`]) await clearAlert(k);
  await clearAlert("tangen_media");
}

async function fail(channel: TangenChannel, unit: string, caption: string, e: unknown, at: Date): Promise<TangenResult> {
  const message = e instanceof Error ? e.message : String(e);
  await recordTangen(channel, { unit, text: caption, status: "failed", error: message, at }).catch(() => undefined);
  const c = classifyPostError(channel, message);
  await raiseAlert(c.key, c.title, `「1投稿＝1単元」の投稿（${TANGEN_CHANNEL_NAME[channel]}・${unit}）が失敗しました。\nエラー: ${message}`, c.action);
  return { channel, status: "failed", unit, error: message, preview: caption.slice(0, 40) };
}

/** その SNS 用の画像の URL（manifest の枚数ぶん） */
function mediaUrls(channel: TangenChannel, unit: string, manifest: TangenManifest): { urls: string[]; steps: string[] } {
  const set = TANGEN_MEDIA[channel];
  const part = set === "x" ? manifest.x : manifest.ig;
  return { urls: Array.from({ length: part.n }, (_, i) => tangenPublicUrl(unit, `${set}-${i + 1}.jpg`)), steps: part.steps };
}

async function postUnitToBluesky(u: NonNullable<ReturnType<typeof tangenUnit>>, manifest: TangenManifest): Promise<{ id: string }> {
  const { urls, steps } = mediaUrls("bluesky", u.unit, manifest);
  const images = [];
  for (const [i, url] of urls.entries()) {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`画像を読めませんでした (x-${i + 1}.jpg HTTP ${res.status})`);
    const bytes = await isJpeg(res);
    if (bytes.byteLength > BLUESKY_IMAGE_MAX) throw new Error(`画像が大きすぎます (x-${i + 1}.jpg ${bytes.byteLength} bytes)`);
    images.push({ bytes, alt: tangenAlt(u, steps[i], i + 1, urls.length), width: 1080, height: 1350 });
  }
  const post = blueskyPost(u);
  return postToBluesky({ text: post.text, images, link: post.link, tags: post.tags });
}

/**
 * その SNS に、いま出すべき単元があれば1本だけ出す（1回の呼び出しで、1つの SNS に1本まで）。
 * deadlineAt：この時刻（エポックミリ秒）までに終える。Instagram・Threads の取り込みが間に合わなければ、次の回に公開する（pending）。
 * now：いまの時刻（点検用。本数と時間帯の計算に使う）。forceUnit：その単元を、本数や時間帯にかかわらず出す（出しなおし用）。
 */
export async function runTangen(
  channel: TangenChannel,
  opts: { dry?: boolean; deadlineAt: number; now?: Date; forceUnit?: string | null; igWaitMs?: number },
): Promise<TangenResult> {
  const now = opts.now ?? new Date();
  const { date } = jstParts(now);
  const full = await tangenState(channel, now);
  const { posted, coolingAt, ...state } = full;
  const base = { channel, state };
  if (!state.configured) return { ...base, status: "not_configured" };
  if (state.paused) return { ...base, status: "paused" };
  const carousel = CAROUSEL[channel];
  const direct = DIRECT[channel];

  // Instagram・Threads：前の回に作って、取り込み待ちだったカルーセルがあれば、先にそれを公開する
  if (carousel && !opts.dry) {
    const p = await readPending(carousel.pendingKey);
    if (p) {
      const u = tangenUnit(p.unit);
      const caption = u ? tangenCaption(channel, u) : p.unit;
      if (posted.has(p.unit)) await clearPending(carousel.pendingKey);
      else {
        try {
          const done = await finishCarousel(carousel, p.creationId, Math.min(opts.deadlineAt, Date.now() + (opts.igWaitMs ?? 30_000)));
          if (!done) return { ...base, status: "pending", unit: p.unit };
          // 記録できてから、待ちの印を消す（記録できなかったときは残す。次の回に「公開ずみ」と分かり、もう一度は出さずに記録だけする）
          if (await recordPosted(channel, p.unit, caption, done.id, now)) await clearPending(carousel.pendingKey);
          await afterPosted(channel, date);
          return { ...base, status: "posted", unit: p.unit, external_id: done.id, preview: caption.slice(0, 40) };
        } catch (e) {
          await clearPending(carousel.pendingKey);
          return { ...base, ...(await fail(channel, p.unit, caption, e, now)) };
        }
      }
    }
  }

  // Facebook ページ・Bluesky：前の回に、出しているとちゅうで止まっていたら、相手の新しい投稿を読んで確かめる
  if (direct && !opts.dry) {
    const sd = await readSending(direct.sendingKey);
    if (sd) {
      if (posted.has(sd.unit)) await clearPending(direct.sendingKey);
      else {
        // 読めなかったときは、印を残して、この回は出さない（二重に出すよりは、1回休む）。2時間たっても読めなければ、印を消して進む
        let found: { id: string; text: string } | undefined;
        try {
          found = (await direct.recent()).find((x) => headOf(x.text) === sd.head);
        } catch (e) {
          const message = e instanceof Error ? e.message : String(e);
          if (Date.now() - Date.parse(sd.at) < 2 * 3600 * 1000) {
            const c = classifyPostError(channel, message);
            await raiseAlert(c.key, c.title, `「1投稿＝1単元」（${TANGEN_CHANNEL_NAME[channel]}・${sd.unit}）が出たかどうかを、確かめられませんでした。\nエラー: ${message}`, c.action);
            return { ...base, status: "pending", unit: sd.unit, error: message };
          }
        }
        if (found) {
          const u = tangenUnit(sd.unit);
          const caption = u ? tangenCaption(channel, u) : sd.head;
          if (await recordPosted(channel, sd.unit, caption, found.id, now)) await clearPending(direct.sendingKey);
          await afterPosted(channel, date);
          return { ...base, status: "already_posted", unit: sd.unit, external_id: found.id, preview: caption.slice(0, 40) };
        }
        // 出ていなかった：印を消して、ふつうに進む（同じ単元を、もう一度ためす）
        await clearPending(direct.sendingKey);
      }
    }
  }

  if (!opts.forceUnit) {
    if (!state.next.length) return { ...base, status: "finished" };
    if (state.postedToday >= state.due) return { ...base, status: "not_due" };
    if (state.backoff && !opts.dry) return { ...base, status: "backoff" };
  }

  // 順番の表の上から、画像がそろっている最初の単元（そろっていない単元で止まらないよう、少し先まで見る）。
  // 6時間以内に失敗した単元は後ろへ回す（1つの単元の不具合で、列が止まらないように）
  const candidates = opts.forceUnit ? [opts.forceUnit] : tryOrder(state.next.slice(0, 12), coolingAt);
  let unit: string | null = null;
  let manifest: TangenManifest | null = null;
  for (const c of candidates) {
    const m = await fetchManifest(c);
    if (m) {
      unit = c;
      manifest = m;
      break;
    }
  }
  if (!unit || !manifest) {
    // 出しはじめる前（画像を作っている途中）は、知らせない。出しはじめたあとで画像が切れたときだけ知らせる
    if (!opts.dry && state.start)
      await raiseAlert(
        "tangen_media",
        "「1投稿＝1単元」の画像が、まだできていません",
        `次に出す単元（${candidates.slice(0, 5).join("・")} など）の画像が、Supabase Storage（shorts/tangen/）に見つかりません。`,
        "GitHub の Actions →「sns-tangen」→ Run workflow で、画像を作ってください（ふだんは定時に自動で作ります）。失敗が続くときは、Claude に「単元の投稿の画像を調べて」と依頼してください。",
      );
    return { ...base, status: "no_media", unit: candidates[0] };
  }
  const u = tangenUnit(unit);
  if (!u) return { ...base, status: "failed", unit, error: "授業のデータに無い単元です" };
  const caption = tangenCaption(channel, u);
  const preview = caption.slice(0, 40);
  if (opts.forceUnit && posted.has(unit)) return { ...base, status: "already_posted", unit, preview };
  // 同じ文が、48時間以内にこの SNS に出ている（ほかの道から出したとき）。出したものとして記録し、次の単元へ進む（ここで列を止めない）
  const dup = SETTING_LOG[channel] ? null : await findRecentDuplicate(channel as "x" | "threads" | "instagram", textHash(caption)).catch(() => null);
  if (dup) {
    if (!opts.dry) await recordPosted(channel, unit, caption, dup.external_id, now);
    return { ...base, status: "already_posted", unit, external_id: dup.external_id, preview };
  }
  if (opts.dry) return { ...base, status: "dry_run", unit, preview: caption };

  try {
    if (channel === "x") {
      const r = await postUnitToX(unit, manifest, caption);
      await recordPosted(channel, unit, caption, r.id, now);
      await afterPosted(channel, date);
      return { ...base, status: "posted", unit, external_id: r.id, preview };
    }
    if (direct) {
      // 出す前に、とちゅうの印を付ける。記録できてから消す
      await setSetting(direct.sendingKey, JSON.stringify({ unit, head: headOf(caption), at: new Date().toISOString() } satisfies Sending)).catch(() => undefined);
      let r: { id: string };
      if (channel === "bluesky") r = await postUnitToBluesky(u, manifest);
      else {
        const { urls, steps } = mediaUrls(channel, unit, manifest);
        r = await postPhotosToFacebook({ imageUrls: urls, message: caption, altTexts: steps.map((s, i) => tangenAlt(u, s, i + 1, urls.length)) });
      }
      if (await recordPosted(channel, unit, caption, r.id, now)) await clearPending(direct.sendingKey);
      await afterPosted(channel, date);
      return { ...base, status: "posted", unit, external_id: r.id, preview };
    }
    if (!carousel) throw new Error(`出し方が決まっていない SNS です (${channel})`);
    // Instagram・Threads：コンテナを作るのに10〜20秒かかる。残り時間が少ないときは、次の回に回す
    if (opts.deadlineAt - Date.now() < 35_000) return { ...base, status: "deferred", unit, preview };
    const { urls, steps } = mediaUrls(channel, unit, manifest);
    const altTexts = steps.map((s, i) => tangenAlt(u, s, i + 1, urls.length));
    const creationId =
      channel === "threads"
        ? await createThreadsCarousel({ imageUrls: urls, text: caption, altTexts, topicTag: threadsTopic(u) })
        : await createCarouselContainer({ imageUrls: urls, caption, altTexts });
    // 公開の前に、待ちの印を付けておく。公開と記録のあいだで止まっても、次の回は「公開ずみ」と分かり、同じ単元を作り直さない
    await setSetting(carousel.pendingKey, JSON.stringify({ unit, creationId, at: new Date().toISOString() } satisfies Pending)).catch(() => undefined);
    // igWaitMs：取り込みを待つ長さの上限（点検用。ふだんは、期限いっぱいまで待つ）
    const done = await finishCarousel(carousel, creationId, opts.igWaitMs === undefined ? opts.deadlineAt : Math.min(opts.deadlineAt, Date.now() + opts.igWaitMs));
    if (!done) return { ...base, status: "pending", unit, preview };
    if (await recordPosted(channel, unit, caption, done.id, now)) await clearPending(carousel.pendingKey);
    await afterPosted(channel, date);
    return { ...base, status: "posted", unit, external_id: done.id, preview };
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    // X は、同じ文の投稿を受けつけない。「同じ文がもうある」と断られたのは、前の回に投稿まで進んで、記録の前に止まったということ。
    // 出せたものとして記録して、次へ進む（失敗として数えない）
    if (channel === "x" && /duplicate content/i.test(message)) {
      await recordPosted(channel, unit, caption, null, now);
      await afterPosted(channel, date);
      return { ...base, status: "already_posted", unit, preview };
    }
    if (carousel) await clearPending(carousel.pendingKey);
    // Facebook ページ・Bluesky：とちゅうの印は残す（返事が届かなかっただけかもしれない。次の回に、相手の投稿を読んで確かめる）
    return { ...base, ...(await fail(channel, unit, caption, e, now)) };
  }
}

/** 画像がまだ無い単元の数（次に出す単元から n 個を見る）。GitHub Actions が「作るものがあるか」を確かめるのに使う。 */
export async function missingMedia(units: string[]): Promise<string[]> {
  const found = await Promise.all(units.map(async (u) => ((await fetchManifest(u)) ? null : u)));
  return found.filter((u): u is string => u !== null);
}

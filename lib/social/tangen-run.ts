import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { findRecentDuplicate, getSetting, recordPost, setSetting, textHash } from "./store";
import { isXConfigured, postToX, uploadImageToX } from "./x";
import { createCarouselContainer, isInstagramConfigured, publishReelContainer, reelContainerStatus } from "./instagram";
import { classifyPostError, clearAlert, raiseAlert } from "./alert";
import {
  TANGEN_ORDER,
  backoffMs,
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
  tryOrder,
  type TangenChannel,
  type TangenLog,
  type TangenManifest,
} from "./tangen";

// 「1投稿＝1単元」を、公式 API で出す（/internal/social/tangen から呼ぶ）。文と順番と本数の計算は lib/social/tangen.ts。
//   記録は social_posts（source = "tangen:<単元id>"）。同じ単元は、同じ SNS に1回だけ出す。
//   app_settings：tangen_start_x / tangen_start_instagram（最初に出した日。本数を週ごとに上げる起点）、
//                 tangen_paused（"x" / "instagram" / "all"。入れると止まる）、tangen_ig_pending（取り込み待ちのカルーセル）。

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

async function tangenRows(channel: TangenChannel): Promise<Row[]> {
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
  return channel === "x" ? isXConfigured() : isInstagramConfigured();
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
  const perDay = perDayFor(channel, start || null, date, channel === "x" ? process.env.TANGEN_X_PER_DAY : process.env.TANGEN_IG_PER_DAY);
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
const PENDING_KEY = "tangen_ig_pending";

async function readPending(): Promise<Pending | null> {
  const raw = await getSetting(PENDING_KEY).catch(() => null);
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
const clearPending = () => setSetting(PENDING_KEY, "").catch(() => undefined);

/**
 * まとめのコンテナの取り込みを、期限まで待つ。FINISHED なら公開して id を返す。まだなら null。
 * すでに公開されていたら（前の回に公開まで進んで、記録の前に止まったとき）、もう一度は出さずに id: null を返す。
 */
async function finishCarousel(creationId: string, deadlineAt: number): Promise<{ id: string | null } | null> {
  for (;;) {
    const st = await reelContainerStatus(creationId);
    if (st.code === "PUBLISHED") return { id: null };
    if (st.code === "FINISHED") {
      try {
        return await publishReelContainer(creationId);
      } catch (e) {
        // 公開の返事だけが届かなかったとき：公開されていれば、出せたものとして扱う（同じ単元を二重に出さない）
        const again = await reelContainerStatus(creationId).catch(() => null);
        if (again?.code === "PUBLISHED") return { id: null };
        throw e;
      }
    }
    if (st.code === "ERROR" || st.code === "EXPIRED") throw new Error(`Instagram: カルーセルの取り込みエラー (${st.code}) ${st.detail}`);
    if (Date.now() + 5000 >= deadlineAt) return null;
    await new Promise((r) => setTimeout(r, 4000));
  }
}

/**
 * 出せた投稿を記録する。記録に失敗すると、次の回に同じ単元をもう一度出そうとしてしまうので、3回までやり直す。
 * それでもだめなら、知らせて false を返す。そのときも二重には出ない：
 *   X は、同じ文の投稿を受けつけない（次の回に「同じ文がもうある」と断られ、そこで記録する）。
 *   Instagram は、待ちの印を残しておく（次の回に「公開ずみ」と分かり、そこで記録する）。
 */
async function recordPosted(channel: TangenChannel, unit: string, caption: string, externalId: string | null): Promise<boolean> {
  let lastErr = "";
  for (let i = 0; i < 3; i++) {
    try {
      await recordPost({ channel, text: caption, status: "posted", external_id: externalId, source: `tangen:${unit}` });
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

async function fail(channel: TangenChannel, unit: string, caption: string, e: unknown): Promise<TangenResult> {
  const message = e instanceof Error ? e.message : String(e);
  await recordPost({ channel, text: caption, status: "failed", error: message, source: `tangen:${unit}` }).catch(() => undefined);
  const c = classifyPostError(channel, message);
  await raiseAlert(c.key, c.title, `「1投稿＝1単元」の投稿（${unit}）が失敗しました。\nエラー: ${message}`, c.action);
  return { channel, status: "failed", unit, error: message, preview: caption.slice(0, 40) };
}

/**
 * その SNS に、いま出すべき単元があれば1本だけ出す（1回の呼び出しで、1つの SNS に1本まで）。
 * deadlineAt：この時刻（エポックミリ秒）までに終える。Instagram の取り込みが間に合わなければ、次の回に公開する（pending）。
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

  // Instagram：前の回に作って、取り込み待ちだったカルーセルがあれば、先にそれを公開する
  if (channel === "instagram" && !opts.dry) {
    const p = await readPending();
    if (p) {
      const u = tangenUnit(p.unit);
      const caption = u ? tangenCaption("instagram", u) : p.unit;
      if (posted.has(p.unit)) await clearPending();
      else {
        try {
          const done = await finishCarousel(p.creationId, Math.min(opts.deadlineAt, Date.now() + (opts.igWaitMs ?? 30_000)));
          if (!done) return { ...base, status: "pending", unit: p.unit };
          // 記録できてから、待ちの印を消す（記録できなかったときは残す。次の回に「公開ずみ」と分かり、もう一度は出さずに記録だけする）
          if (await recordPosted(channel, p.unit, caption, done.id)) await clearPending();
          await afterPosted(channel, date);
          return { ...base, status: "posted", unit: p.unit, external_id: done.id, preview: caption.slice(0, 40) };
        } catch (e) {
          await clearPending();
          return { ...base, ...(await fail(channel, p.unit, caption, e)) };
        }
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
  const dup = await findRecentDuplicate(channel, textHash(caption)).catch(() => null);
  if (dup) {
    // 同じ文が、48時間以内にこの SNS に出ている（ほかの道から出したとき）。出したものとして記録し、次の単元へ進む（ここで列を止めない）
    if (!opts.dry) await recordPosted(channel, unit, caption, dup.external_id);
    return { ...base, status: "already_posted", unit, external_id: dup.external_id, preview };
  }
  if (opts.dry) return { ...base, status: "dry_run", unit, preview: caption };

  try {
    if (channel === "x") {
      const r = await postUnitToX(unit, manifest, caption);
      await recordPosted(channel, unit, caption, r.id);
      await afterPosted(channel, date);
      return { ...base, status: "posted", unit, external_id: r.id, preview };
    }
    // Instagram：コンテナを作るのに10〜20秒かかる。残り時間が少ないときは、次の回に回す
    if (opts.deadlineAt - Date.now() < 35_000) return { ...base, status: "deferred", unit, preview };
    const n = manifest.ig.n;
    const creationId = await createCarouselContainer({
      imageUrls: Array.from({ length: n }, (_, i) => tangenPublicUrl(unit, `ig-${i + 1}.jpg`)),
      caption,
      altTexts: manifest.ig.steps.map((s, i) => tangenAlt(u, s, i + 1, n)),
    });
    // 公開の前に、待ちの印を付けておく。公開と記録のあいだで止まっても、次の回は「公開ずみ」と分かり、同じ単元を作り直さない
    await setSetting(PENDING_KEY, JSON.stringify({ unit, creationId, at: new Date().toISOString() } satisfies Pending)).catch(() => undefined);
    // igWaitMs：取り込みを待つ長さの上限（点検用。ふだんは、期限いっぱいまで待つ）
    const done = await finishCarousel(creationId, opts.igWaitMs === undefined ? opts.deadlineAt : Math.min(opts.deadlineAt, Date.now() + opts.igWaitMs));
    if (!done) return { ...base, status: "pending", unit, preview };
    if (await recordPosted(channel, unit, caption, done.id)) await clearPending();
    await afterPosted(channel, date);
    return { ...base, status: "posted", unit, external_id: done.id, preview };
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    // X は、同じ文の投稿を受けつけない。「同じ文がもうある」と断られたのは、前の回に投稿まで進んで、記録の前に止まったということ。
    // 出せたものとして記録して、次へ進む（失敗として数えない）
    if (channel === "x" && /duplicate content/i.test(message)) {
      await recordPosted(channel, unit, caption, null);
      await afterPosted(channel, date);
      return { ...base, status: "already_posted", unit, preview };
    }
    if (channel === "instagram") await clearPending();
    return { ...base, ...(await fail(channel, unit, caption, e)) };
  }
}

/** 画像がまだ無い単元の数（次に出す単元から n 個を見る）。GitHub Actions が「作るものがあるか」を確かめるのに使う。 */
export async function missingMedia(units: string[]): Promise<string[]> {
  const found = await Promise.all(units.map(async (u) => ((await fetchManifest(u)) ? null : u)));
  return found.filter((u): u is string => u !== null);
}

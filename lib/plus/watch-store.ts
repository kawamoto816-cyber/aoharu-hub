import "server-only";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { getSetting, setSetting } from "@/lib/social/store";
import type { DayState } from "@/lib/station/mimamori";
import { loadCycles, loadLog, presentNow } from "@/lib/station/mimamori-store";
import { getRoomMember } from "@/lib/station/room-store";
import { plusAccess } from "./access";
import type { PlusRecord } from "./rules";
import { claimOnce, getPlus, releaseOnce } from "./store";
import { sendPlusMail } from "./stripe";
import { checkWatch, type WatchRecord } from "./watch";
import { noteSeatWith, runWatchWith, saveWatchWith, watchKidsWith, watchSeatWith, watchTodayWith, watchWeekWith, type SaveResult, type WatchIO, type WatchKidView, type WatchRun, type WatchToday } from "./watch-core";

// 見守りの設定の、本物の入れ物（決まりは lib/plus/watch.ts、動かし方は lib/plus/watch-core.ts）。
// 保存先は app_settings（key/value。新しいテーブルは作らない）：
//   plus_watch:<お子さんのアカウント>      → { owner, config, updatedAt }（保護者の方が、設定ページで決めたもの。書くのは、設定ページだけ）
//   plus_watch_days:<お子さんのアカウント> → 日付 → 見たこと・送ったこと（100日ぶん。書くのは、定時の処理だけ）
//   plus_once:watch:<アカウント>:<日付>:<late|daily> → そのメールを送った印
// 一覧は、行の名前の頭（plus_watch:）で引く（別の一覧を持たないので、同時に保存しても、もれない）。
// 入室と学習の記録は、いまある表を読むだけ（見守りコースと同じ：station_room_presence・station_room_cycles・station_learn_log）。
// 送り先は、プラスルームの保護者の方の送り先（お申し込みのときのアドレスか、保護者の方のページで登録したアドレス）。

const recKey = (userId: string) => `plus_watch:${userId}`;
const daysKey = (userId: string) => `plus_watch_days:${userId}`;
const PREFIX = "plus_watch:";

function parse(userId: string, raw: string | null): WatchRecord | null {
  if (!raw) return null;
  try {
    const r = JSON.parse(raw) as Partial<WatchRecord>;
    if (!r || typeof r !== "object" || typeof r.owner !== "string" || !r.owner) return null;
    const c = checkWatch(r.config);
    if (!c.ok) return null;
    return { userId, owner: r.owner, config: c.value, updatedAt: typeof r.updatedAt === "string" ? r.updatedAt : new Date(0).toISOString() };
  } catch {
    return null;
  }
}

async function list(): Promise<WatchRecord[]> {
  const out: WatchRecord[] = [];
  for (let from = 0; from < 20_000; from += 1000) {
    // 「_」は、どの1文字にも当たる記号。行の名前の頭は、下でもう一度たしかめる（記号の書き方のちがいで、1行も引けなくなることを避ける）
    const { data, error } = await getSupabaseAdmin().from("app_settings").select("key,value").like("key", "plus_watch:%").order("key").range(from, from + 999);
    if (error) throw new Error(`app_settings select: ${error.message}`);
    const rows = (data ?? []) as { key: string; value: string }[];
    for (const r of rows) {
      if (!r.key.startsWith(PREFIX)) continue;
      const rec = parse(r.key.slice(PREFIX.length), r.value);
      if (rec) out.push(rec);
    }
    if (rows.length < 1000) break;
  }
  return out;
}

async function days(userId: string): Promise<Record<string, DayState>> {
  try {
    const v = JSON.parse((await getSetting(daysKey(userId))) ?? "{}") as unknown;
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, DayState>) : {};
  } catch {
    return {};
  }
}

const io: WatchIO = {
  list,
  get: async (userId) => parse(userId, await getSetting(recKey(userId))),
  put: (rec) => setSetting(recKey(rec.userId), JSON.stringify({ owner: rec.owner, config: rec.config, updatedAt: rec.updatedAt })),
  days,
  putDays: (userId, d) => setSetting(daysKey(userId), JSON.stringify(d)),
  plus: getPlus,
  access: async (userId) => (await plusAccess(userId)).ok,
  nick: async (userId) => (await getRoomMember(userId))?.nick ?? "",
  present: presentNow,
  cycles: loadCycles,
  log: loadLog,
  send: sendPlusMail,
  claim: claimOnce,
  release: releaseOnce,
};

/** 設定ページに出す、お子さんごとの見守りの設定 */
export const watchKids = (owner: PlusRecord): Promise<WatchKidView[]> => watchKidsWith(io, owner);

/** 設定ページからの保存（kid＝画面に出した順の番号） */
export const saveWatch = (owner: PlusRecord, kid: unknown, input: unknown, now: number = Date.now()): Promise<SaveResult> => saveWatchWith(io, owner, kid, input, now);

/** 定時の処理（5分ごと。app/internal/jishu/run）。メールの鍵（RESEND_API_KEY）が無い環境では、何もしない */
export async function runPlusWatch(nowMs: number = Date.now(), budgetMs = 25_000): Promise<WatchRun> {
  if (!process.env.RESEND_API_KEY) return { watched: 0, checked: 0, late: 0, daily: 0, errors: [], cut: false };
  return runWatchWith(io, nowMs, budgetMs);
}

/** 週のまとめに入れる「予定◯回のうち、◯回に入室」 */
export const watchWeek = (ownerId: string, userId: string, monday: string) => watchWeekWith(io, ownerId, userId, monday);

/** いま動いている見守りの予定があるか（自由席が、ニックネームなしでも入室と集中の記録を受け取るかを決める）。読めないときは false */
export const watchSeat = (userId: string): Promise<boolean> => watchSeatWith(io, userId).catch(() => false);

/** お子さんの画面に出す、見守りの予定 */
export function watchToday(userId: string, nowMs: number = Date.now()): Promise<WatchToday> {
  return watchTodayWith(io, userId, nowMs, async () => {
    const { data } = await getSupabaseAdmin().from("station_room_presence").select("since,seen_at").eq("user_id", userId).maybeSingle();
    const row = data as { since: string; seen_at: string } | null;
    // 席にいるとみなす時間は、lib/station/room-store.ts の PRESENT_MS（150秒）と同じ
    return row && Date.parse(row.seen_at) >= nowMs - 150_000 ? Date.parse(row.since) : null;
  });
}

/** 自習室から集中の知らせが届いたとき、見守りの予定がある人の「座っていた時間」に残す（失敗しても、知らせそのものは通す） */
export const noteWatchSeat = (userId: string, nowMs: number = Date.now()): Promise<void> => noteSeatWith(io, userId, nowMs).catch(() => undefined);

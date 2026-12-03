// アオハルスタンプラリー（京都観光の技法）の、端末の中の記録。
// 登録していなくても端末（localStorage）に残る。登録した人は /api/learn/kyoto/stamp にも送り、機種がかわっても残る。
// 利用者が撮った写真は、どこにも送らない・保存しない（未成年の写真を預からないため）。

export const KYOTO_STAMP_HOME = "/learn/kyoto/stamp";
export const STAMP_KEY = "aoharu.kyoto.stamp.v1";
export const STAMP_EVENT = "aoharu-kyoto-stamp";

/** { 寺社の id: { ミッションの id: 正解した日時（ISO） } } */
export type StampBook = Record<string, Record<string, string>>;

export function readStamps(): StampBook {
  try {
    const v = JSON.parse(window.localStorage.getItem(STAMP_KEY) ?? "{}");
    return v && typeof v === "object" ? (v as StampBook) : {};
  } catch {
    return {};
  }
}

function write(b: StampBook) {
  try {
    window.localStorage.setItem(STAMP_KEY, JSON.stringify(b));
    window.dispatchEvent(new Event(STAMP_EVENT));
  } catch {
    // 保存できなくても続ける
  }
}

export function addStamp(spot: string, mission: string, at?: string) {
  const b = readStamps();
  if (b[spot]?.[mission]) return;
  b[spot] = { ...(b[spot] ?? {}), [mission]: at ?? new Date().toISOString() };
  write(b);
}

/** サーバーの記録を端末の記録に足す（古いほうの日時を残す） */
export function mergeStamps(
  rows: { spot: string; mission: string; at: string }[],
) {
  const b = readStamps();
  let changed = false;
  for (const r of rows) {
    const cur = b[r.spot]?.[r.mission];
    if (!cur || r.at < cur) {
      b[r.spot] = { ...(b[r.spot] ?? {}), [r.mission]: r.at };
      changed = true;
    }
  }
  if (changed) write(b);
}

/** 最初にスタンプをもらった日（YYYY.M.D） */
export function stampDate(m: Record<string, string> | undefined): string {
  const first = Object.values(m ?? {}).sort()[0];
  if (!first) return "";
  const d = new Date(first);
  return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`;
}

import { getSetting, setSetting } from "@/lib/social/store";

// ------------------------------------------------------------------
// 発見（harvest）で探した「地域×キーワード」の記録（2026-12-11 じゅんさん「量で圧倒する営業」）。
//   - まだ探していない組み合わせを先に回す。キーワードや地域を足して並びが変わっても、探したものを覚えている。
//   - 探してから REVISIT_DAYS 日たつまでは、同じ組み合わせをもう一度探さない（無料の回数をむだにしない）。
//   - app_settings の1行（JSON）に保存する。{ "<地域>|<キーワード>": { d: "YYYY-MM-DD", f: 見つかった数, a: 足した数 } }
// ------------------------------------------------------------------

export const COMBO_LOG_KEY = "sales_harvest_combo_log";
export const REVISIT_DAYS = 60;

export interface ComboLogEntry {
  d: string;
  f: number;
  a: number;
}
export type ComboLog = Record<string, ComboLogEntry>;

export function comboKey(c: { area: string; query: { keyword: string } }): string {
  return `${c.area}|${c.query.keyword}`;
}

export async function loadComboLog(): Promise<ComboLog> {
  try {
    const raw = await getSetting(COMBO_LOG_KEY);
    const v = raw ? (JSON.parse(raw) as unknown) : null;
    return v && typeof v === "object" ? (v as ComboLog) : {};
  } catch {
    return {};
  }
}

export async function saveComboLog(log: ComboLog): Promise<void> {
  await setSetting(COMBO_LOG_KEY, JSON.stringify(log)).catch(() => undefined);
}

function daysSince(d: string, now: Date): number {
  const t = Date.parse(`${d}T00:00:00Z`);
  return Number.isFinite(t) ? (now.getTime() - t) / 86_400_000 : Infinity;
}

/**
 * 次に探す組み合わせを選ぶ。start から順に見て、
 *   1) まだ一度も探していないもの、2) REVISIT_DAYS 日より前に探したもの、の順に最初に見つかったものを返す。
 *   どれもなければ start のもの（ふつうの順番）を返す。
 */
export function pickNextCombo<T extends { area: string; query: { keyword: string } }>(
  combos: T[],
  start: number,
  log: ComboLog,
  skip: Set<string>,
  now = new Date(),
): number {
  const n = combos.length;
  if (n === 0) return 0;
  for (let k = 0; k < n; k++) {
    const i = (start + k) % n;
    const key = comboKey(combos[i]);
    if (!skip.has(key) && !log[key]) return i;
  }
  for (let k = 0; k < n; k++) {
    const i = (start + k) % n;
    const key = comboKey(combos[i]);
    if (!skip.has(key) && daysSince(log[key].d, now) >= REVISIT_DAYS) return i;
  }
  return start % n;
}

/** 管理画面用：組み合わせのうち、まだ探していない数・探しなおしの時期が来た数 */
export function comboCoverage<T extends { area: string; query: { keyword: string } }>(
  combos: T[],
  log: ComboLog,
  now = new Date(),
): { total: number; never: number; due: number; recent: number } {
  let never = 0;
  let due = 0;
  for (const c of combos) {
    const e = log[comboKey(c)];
    if (!e) never += 1;
    else if (daysSince(e.d, now) >= REVISIT_DAYS) due += 1;
  }
  return { total: combos.length, never, due, recent: combos.length - never - due };
}

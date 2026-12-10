import { getSetting, setSetting } from "@/lib/social/store";

// ------------------------------------------------------------------
// 発見（harvest）で探した「地域×キーワード」の記録（2026-12-11 じゅんさん「量で圧倒する営業」）。
//   - まだ探していない組み合わせを先に回す。キーワードや地域を足して並びが変わっても、探したものを覚えている。
//   - 探してから REVISIT_DAYS 日たつまでは、同じ組み合わせをもう一度探さない（無料の回数をむだにしない）。
//   - app_settings の1行（JSON）に保存する。{ "<地域>|<キーワード>": { d: "YYYY-MM-DD", f: 見つかった数, a: 足した数 } }
// ------------------------------------------------------------------

export const COMBO_LOG_KEY = "sales_harvest_combo_log";
export const REVISIT_DAYS = 60;
// 見つかった数が多かった組み合わせ（1回で RICH_FOUND 件以上）は、新しい塾もできやすいので早めに探しなおす（2026-12-11 S56）
export const REVISIT_DAYS_RICH = 30;
export const RICH_FOUND = 40;

/** その組み合わせを、何日たったら探しなおすか */
export function revisitDays(e: ComboLogEntry | undefined): number {
  return e && e.f >= RICH_FOUND ? REVISIT_DAYS_RICH : REVISIT_DAYS;
}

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

/** 県ごとの「最近探した割合」（REVISIT_DAYS 日以内に探した組み合わせ ÷ その県の組み合わせ） */
export function prefSearchedRatio<T extends { pref?: string; area: string; query: { keyword: string } }>(
  combos: T[],
  log: ComboLog,
  now = new Date(),
  alsoDone: Set<string> = new Set(),
): Map<string, number> {
  const tot = new Map<string, number>();
  const done = new Map<string, number>();
  for (const c of combos) {
    const pref = c.pref ?? c.area;
    tot.set(pref, (tot.get(pref) ?? 0) + 1);
    const key = comboKey(c);
    const e = log[key];
    if (alsoDone.has(key) || (e && daysSince(e.d, now) < revisitDays(e))) done.set(pref, (done.get(pref) ?? 0) + 1);
  }
  const out = new Map<string, number>();
  for (const [pref, t] of tot) out.set(pref, (done.get(pref) ?? 0) / t);
  return out;
}

/**
 * 次に探す組み合わせを選ぶ。
 *   1) まだ一度も探していないもの、2) REVISIT_DAYS 日より前に探したもの、の順に候補にする。
 *   候補の中では、最近探した割合がいちばん低い県のものを先にする（2026-12-11：全国にまんべんなく広げる）。
 *   同じ割合なら start からの順番で最初のもの。どれもなければ start のもの（ふつうの順番）を返す。
 */
export function pickNextCombo<T extends { pref?: string; area: string; query: { keyword: string } }>(
  combos: T[],
  start: number,
  log: ComboLog,
  skip: Set<string>,
  now = new Date(),
): number {
  const n = combos.length;
  if (n === 0) return 0;
  const ratio = prefSearchedRatio(combos, log, now, skip); // この回で選んだものも「探した」に数える
  const pickBest = (ok: (key: string) => boolean): number => {
    let best = -1;
    let bestR = Infinity;
    for (let k = 0; k < n; k++) {
      const i = (start + k) % n;
      const c = combos[i];
      const key = comboKey(c);
      if (skip.has(key) || !ok(key)) continue;
      const r = ratio.get(c.pref ?? c.area) ?? 0;
      if (r < bestR) {
        best = i;
        bestR = r;
      }
    }
    return best;
  };
  // 2026-12-11 S72：新しく足した割合がとても低いキーワード（ほかのキーワードと同じ塾ばかり）は後回しにする
  const low = lowYieldKeywords(log);
  const kwOf = (key: string) => key.slice(key.indexOf("|") + 1);
  const isNew = (key: string) => !log[key];
  const isDue = (key: string) => !!log[key] && daysSince(log[key].d, now) >= revisitDays(log[key]);
  for (const ok of [
    (key: string) => isNew(key) && !low.has(kwOf(key)),
    (key: string) => isDue(key) && !low.has(kwOf(key)),
    isNew,
    isDue,
  ]) {
    const i = pickBest(ok);
    if (i >= 0) return i;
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
    else if (daysSince(e.d, now) >= revisitDays(e)) due += 1;
  }
  return { total: combos.length, never, due, recent: combos.length - never - due };
}

/**
 * 管理画面用：キーワードごとに、探した回数・見つかった数・足した数（新しい見込み先）をまとめる（2026-12-11 S71）。
 * 「進学塾」「補習塾」など言い方を足したとき、ほかのキーワードと同じ塾ばかり（足した数が少ない）になっていないかを見る。
 */
export function keywordYield(log: ComboLog): { keyword: string; searched: number; found: number; added: number }[] {
  const m = new Map<string, { searched: number; found: number; added: number }>();
  for (const [key, e] of Object.entries(log)) {
    const keyword = key.slice(key.indexOf("|") + 1);
    const v = m.get(keyword) ?? { searched: 0, found: 0, added: 0 };
    v.searched += 1;
    v.found += e.f || 0;
    v.added += e.a || 0;
    m.set(keyword, v);
  }
  return [...m.entries()].map(([keyword, v]) => ({ keyword, ...v })).sort((a, b) => b.added - a.added);
}

/** 新しく足した割合がとても低いキーワード（LOW_YIELD_MIN_SEARCHED 組以上探して、足したのが見つかった数の LOW_YIELD_RATE 未満） */
export const LOW_YIELD_MIN_SEARCHED = 10;
export const LOW_YIELD_RATE = 0.1;
export function lowYieldKeywords(log: ComboLog): Set<string> {
  return new Set(
    keywordYield(log)
      .filter((k) => k.searched >= LOW_YIELD_MIN_SEARCHED && k.found > 0 && k.added / k.found < LOW_YIELD_RATE)
      .map((k) => k.keyword),
  );
}

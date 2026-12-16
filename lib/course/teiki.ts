import type { CourseDay, CoursePlan } from "./types";

// 定期テスト前コースの計画を作る（2026-12-16 戦略キュー S32）。純粋な関数（サーバーでもブラウザでも同じ結果）。
// 決まり：
//   - テストの前の日は「単元模試」で範囲をまとめて解く日。
//   - それより前の日に、範囲の単元を教科書の順に割りふる（1日1〜2単元が目安）。
//   - 計画は長くても14日（テストまで14日より先なら、テストの14日前から始める）。
export const TEIKI_MAX_DAYS = 14;

const DAY = 86_400_000;
const toNum = (d: string) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / DAY;
const toStr = (n: number) => new Date(n * DAY).toISOString().slice(0, 10);
export const isYmd = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(toNum(s)) && toStr(toNum(s)) === s;
export const daysBetween = (from: string, to: string) => toNum(to) - toNum(from);

export interface TeikiInput {
  /** 教科書の順に並んだ範囲の単元 */
  units: { id: string; name: string }[];
  /** きょう（YYYY-MM-DD、日本時間） */
  today: string;
  /** テストの日（YYYY-MM-DD） */
  test: string;
}

export function teikiPlan({ units, today, test }: TeikiInput): CoursePlan | null {
  if (!units.length || !isYmd(today) || !isYmd(test)) return null;
  const left = daysBetween(today, test);
  if (left < 1) return null; // テストの日がきょうか過去
  const start = left > TEIKI_MAX_DAYS ? toNum(test) - TEIKI_MAX_DAYS : toNum(today);
  const last = toNum(test) - 1; // 前の日＝模試
  const studyDays = last - start; // 単元を読む日の数（0 なら、きょうが前の日）
  const days: CourseDay[] = [];
  let heavy = false;
  if (studyDays > 0) {
    // できるだけ均等に。前のほうの日に1つ多く入れる
    const base = Math.floor(units.length / studyDays);
    const extra = units.length % studyDays;
    let k = 0;
    for (let i = 0; i < studyDays; i++) {
      const n = base + (i < extra ? 1 : 0);
      if (n >= 3) heavy = true;
      const steps = units.slice(k, k + n).map((u) => ({ kind: "unit" as const, unit: u.id, name: u.name }));
      k += n;
      if (steps.length) days.push({ date: toStr(start + i), day: days.length + 1, steps });
    }
  } else if (units.length >= 3) heavy = true;
  days.push({ date: toStr(last), day: days.length + 1, steps: [{ kind: "moshi", units: units.map((u) => u.id) }] });
  return { goal: "teiki", title: "定期テスト前コース", days, heavy };
}

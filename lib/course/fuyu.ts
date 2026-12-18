import { haruPlan, type HaruUnit } from "./haru";
import type { CoursePlan } from "./types";

// 冬休みの学習計画メーカー（2026-12-19 流入づくり F5）。/learn/fuyu。
// 学年と教科をえらび、「ここまで習った」単元までを、14日で復習する計画にする。
// 計画の形は春のさかのぼりコース（lib/course/haru.ts）と同じ：6日の単元＋7日目のたしかめ、を2回。
// 7日目と14日目は、えらんだ教科の一問一答テスト（/learn/matome/<set>/test）。
export const FUYU_DAYS = 14;

/** 1つの教科（まとめのセット lib/matome/sets.ts と同じ単位） */
export interface FuyuSet {
  /** まとめのセットの id（例 sho5-rika） */
  id: string;
  /** えらぶボタンに出す名前（例：理科、社会（地理）、数学Ⅰ） */
  label: string;
  /** 一問一答テストの名前（例：小5理科） */
  name: string;
  units: { id: string; name: string }[];
}

export interface FuyuGrade {
  key: string;
  label: string;
  /** 学年で分かれている教科は、はじめから4分の3までを「習った」の目安にする */
  byGrade: boolean;
  sets: FuyuSet[];
}

/** 「ここまで習った」のはじめの目安：学年で分かれている教科は、教科書の順で4分の3まで。そうでなければ全部。 */
export const defaultUpto = (n: number, byGrade: boolean) => (byGrade ? Math.max(1, Math.ceil(n * 0.75)) : n);

/** えらんだ教科と「ここまで」から、復習する単元の並びを作る */
export function fuyuUnits(sets: FuyuSet[], upto: Record<string, number>, byGrade: boolean): HaruUnit[] {
  return sets.flatMap((s) => s.units.slice(0, Math.min(s.units.length, Math.max(1, upto[s.id] ?? defaultUpto(s.units.length, byGrade)))).map((u) => ({ id: u.id, name: u.name, kyoka: s.label })));
}

export function fuyuPlan(units: HaruUnit[], start: string): CoursePlan | null {
  const p = haruPlan(units, start);
  return p ? { ...p, title: "冬休みの学習計画" } : null;
}

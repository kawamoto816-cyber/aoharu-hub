import type { TokiUnit } from "./toki";

// 冬休みの学習計画メーカー（2026-12-19 流入づくり F5）。/learn/fuyu。
// 学年と教科をえらび、「ここまで習った」単元までを、14日で復習する計画にする。
// 計画の形は lib/course/toki.ts（冬期講習の時間割。2026-12-24）。7日目と14日目は、習った単元だけのたしかめテスト。
export const FUYU_DAYS = 14;

/** 1つの教科（まとめのセット lib/matome/sets.ts と同じ単位） */
export interface FuyuSet {
  /** まとめのセットの id（例 sho5-rika） */
  id: string;
  /** えらぶボタンに出す名前（例：理科、社会（地理）、数学Ⅰ） */
  label: string;
  /** 一問一答テストの名前（例：小5理科） */
  name: string;
  units: { id: string; name: string; noTeach?: boolean }[];
}

export interface FuyuGrade {
  key: string;
  label: string;
  /** 学年で分かれている教科は、はじめから4分の3までを「習った」の目安にする */
  byGrade: boolean;
  sets: FuyuSet[];
}

/** 単元ページから始めた時間割：その単元が範囲の外（3学期に習う単元など）なら、先頭に足す。並べかえは tokiPlan がする */
export function withFirst(units: TokiUnit[], all: FuyuSet[], first?: string): TokiUnit[] {
  if (!first || units.some((u) => u.id === first)) return units;
  for (const s of all) {
    const u = s.units.find((x) => x.id === first);
    if (u) return [{ ...u, kyoka: s.label }, ...units];
  }
  return units;
}

/** 「ここまで習った」のはじめの目安：学年で分かれている教科は、教科書の順で4分の3まで。そうでなければ全部。 */
export const defaultUpto = (n: number, byGrade: boolean) => (byGrade ? Math.max(1, Math.ceil(n * 0.75)) : n);

/** えらんだ教科の「どこから・ここまで」から、復習する単元の並びを作る（from は冬期講習のコースだけが使う） */
export function fuyuUnits(sets: FuyuSet[], upto: Record<string, number>, byGrade: boolean, from: Record<string, number> = {}): TokiUnit[] {
  return sets.flatMap((s) => {
    const end = Math.min(s.units.length, Math.max(1, upto[s.id] ?? defaultUpto(s.units.length, byGrade)));
    return s.units.slice(Math.min(Math.max(0, from[s.id] ?? 0), end - 1), end).map((u) => ({ ...u, kyoka: s.label }));
  });
}

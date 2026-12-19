import { MATOME_SETS, type MatomeSet } from "@/lib/matome/sets";

// 自学ノートのネタ（2026-12-19 流入づくり 第2便 G4）。/learn/jigaku/<学年>。小1〜小6。
// その学年の単元（lib/matome/sets と同じ分け方）を、教科ごとに「ネタ」として並べる。中身は単元データだけ。

export interface JigakuGrade {
  key: string; // sho1 … sho6
  n: number;
  sets: MatomeSet[];
}

export const JIGAKU_GRADES: JigakuGrade[] = [1, 2, 3, 4, 5, 6]
  .map((n) => ({
    key: `sho${n}`,
    n,
    sets: MATOME_SETS.filter((s) => s.level === "sho" && (s.group === `小${n}` || (s.group.includes("小3・4") && (n === 3 || n === 4)) || (s.group.includes("小5・6") && (n === 5 || n === 6)))),
  }))
  .filter((g) => g.sets.length > 0);

export const getJigakuGrade = (key: string) => JIGAKU_GRADES.find((g) => g.key === key);
export const jigakuHref = (key: string) => `/learn/jigaku/${key}`;
export const jigakuCount = (g: JigakuGrade) => g.sets.reduce((a, s) => a + s.units.length, 0);

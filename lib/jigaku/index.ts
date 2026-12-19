import { MATOME_SETS, type MatomeSet } from "@/lib/matome/sets";

// 自学ノートのネタ（2026-12-19 流入づくり 第2便 G4）。/learn/jigaku/<学年>。小1〜小6・中1〜中3。
// その学年の単元（lib/matome/sets と同じ分け方）を、教科ごとに「ネタ」として並べる。中身は単元データだけ。

export interface JigakuGrade {
  key: string; // sho1 … sho6, chu1 … chu3
  n: number;
  /** 画面に出す学年の名前（小5・中2） */
  label: string;
  /** 小学校はルビつきの文面にする */
  kids: boolean;
  sets: MatomeSet[];
}

const SHO: JigakuGrade[] = [1, 2, 3, 4, 5, 6].map((n) => ({
  key: `sho${n}`,
  n,
  label: `小${n}`,
  kids: true,
  sets: MATOME_SETS.filter((s) => s.level === "sho" && (s.group === `小${n}` || (s.group.includes("小3・4") && (n === 3 || n === 4)) || (s.group.includes("小5・6") && (n === 5 || n === 6)))),
}));
// 中学校（2026-12-19 第3便 H3）：国語・数学・英語・理科は学年ごと。社会は分野ごとなので、地理・歴史・公民をどの学年にも出す。美術は入れない。
const CHU: JigakuGrade[] = [1, 2, 3].map((n) => ({
  key: `chu${n}`,
  n,
  label: `中${n}`,
  kids: false,
  sets: MATOME_SETS.filter((s) => s.level === "chu" && (s.group === `中${n}` || s.subjectKey === "shakai")),
}));

export const JIGAKU_GRADES: JigakuGrade[] = [...SHO, ...CHU].filter((g) => g.sets.length > 0);

export const getJigakuGrade = (key: string) => JIGAKU_GRADES.find((g) => g.key === key);
export const jigakuHref = (key: string) => `/learn/jigaku/${key}`;
export const jigakuCount = (g: JigakuGrade) => g.sets.reduce((a, s) => a + s.units.length, 0);

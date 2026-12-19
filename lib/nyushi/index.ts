import { MATOME_SETS, type MatomeSet } from "@/lib/matome/sets";

// 高校入試の総まとめ（2026-12-19 流入づくり 第4便 I1）。/learn/nyushi-matome/<教科>。
// 中学3年間の単元（lib/matome/sets の中学校のセット）を、教科ごとに1ページにまとめる。中身は単元データだけ。

export interface NyushiSubject {
  key: string;
  name: string;
  sets: MatomeSet[];
}

const DEF: { key: string; name: string; subjectKey: string }[] = [
  { key: "kokugo", name: "国語", subjectKey: "kokugo" },
  { key: "sugaku", name: "数学", subjectKey: "math" },
  { key: "eigo", name: "英語", subjectKey: "eigo" },
  { key: "rika", name: "理科", subjectKey: "rika" },
  { key: "shakai", name: "社会", subjectKey: "shakai" },
];

export const NYUSHI_SUBJECTS: NyushiSubject[] = DEF.map((d) => ({ key: d.key, name: d.name, sets: MATOME_SETS.filter((s) => s.level === "chu" && s.subjectKey === d.subjectKey) })).filter((s) => s.sets.length > 0);
export const getNyushiSubject = (key: string) => NYUSHI_SUBJECTS.find((s) => s.key === key);
export const nyushiHref = (key: string) => `/learn/nyushi-matome/${key}`;
export const nyushiUnits = (s: NyushiSubject) => s.sets.reduce((a, x) => a + x.units.length, 0);

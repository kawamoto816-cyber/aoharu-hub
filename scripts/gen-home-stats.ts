import { writeFileSync } from "node:fs";
import { ART_WORKS } from "../lib/art";
import { KOKO_PREFS } from "../lib/exam/koko";
import { UNIV_LIST } from "../lib/exam/univ/area";
import { topCounts, topShelves } from "../lib/learn/top";

// 表紙（/）に出す数と本棚を、教材のデータから作って lib/home/stats.ts に書く（2027-01-02）。
//   npx tsx scripts/gen-home-stats.ts          … 書き出す
//   npx tsx scripts/gen-home-stats.ts --print  … 書かずに、中身だけ出す（scripts/check-home-top.ts が、いまのファイルとくらべる）
// 教材のデータ（lib/lecture・lib/jugyo・lib/exam/univ）は重いので、表紙では読まない。かわりに、この小さなファイルを読む。
// 教材をふやしたら、これを走らせてから check-home-top.ts を通す。

export interface HomeShelf {
  /** 小学校・中学校・高校 */
  level: string;
  n: number;
  subjects: { name: string; color: string; n: number }[];
}

const LEVEL: [string, string][] = [
  ["e-", "小学校"],
  ["j-", "中学校"],
  ["h-", "高校"],
];

export function homeStats() {
  const c = topCounts();
  // 学年の棚には、同じ単元が2つ以上の学年に出ることがある（中学の社会・美術など）。ここでは、1つの単元を1冊と数える
  const seen = new Set<string>();
  const shelves: HomeShelf[] = LEVEL.map(([, level]) => ({ level, n: 0, subjects: [] }));
  for (const g of topShelves(0))
    for (const s of g.subjects)
      for (const grp of s.groups)
        for (const u of grp.units) {
          if (seen.has(u.id)) continue;
          seen.add(u.id);
          const i = LEVEL.findIndex(([p]) => u.id.startsWith(p));
          if (i < 0) throw new Error(`学校の段が分からない単元: ${u.id}`);
          const shelf = shelves[i];
          let sub = shelf.subjects.find((x) => x.name === s.name);
          if (!sub) shelf.subjects.push((sub = { name: s.name, color: s.color, n: 0 }));
          sub.n++;
          shelf.n++;
        }
  if (seen.size !== c.units) throw new Error(`本棚の冊数（${seen.size}）が、授業の数（${c.units}）と合わない`);
  return {
    /** 図解の授業の単元の数 */
    units: c.units,
    /** 声で聞く授業（ちょっと待った授業）がある単元の数 */
    voice: c.voice,
    /** 単元模試がある単元の数 */
    moshi: c.moshi,
    /** 公立高校入試の、県別の型の模試がある都道府県の数 */
    kokoPrefs: new Set(KOKO_PREFS.map((p) => p.pref)).size,
    /** 大学別模試がある大学の数 */
    univ: UNIV_LIST.length,
    /** アート鑑賞の作品の数 */
    art: ART_WORKS.length,
    shelves,
  };
}

export function render(): string {
  const s = homeStats();
  const shelf = (x: HomeShelf) =>
    `    {\n      level: ${JSON.stringify(x.level)},\n      n: ${x.n},\n      subjects: [\n${x.subjects.map((v) => `        { name: ${JSON.stringify(v.name)}, color: ${JSON.stringify(v.color)}, n: ${v.n} },`).join("\n")}\n      ],\n    },`;
  return `// 表紙（/）に出す、教材の数と本棚。
// このファイルは scripts/gen-home-stats.ts が教材のデータから作る（手で書きかえない）。
// 教材のデータ（lib/lecture・lib/jugyo・lib/exam/univ）は重いので、表紙（マイページもここ）では読まず、この小さなファイルを読む。
// 教材をふやしたら：npx tsx scripts/gen-home-stats.ts → npx tsx scripts/check-home-top.ts（いまの教材と同じ数かを確かめる）

export const HOME_STATS = {
  /** 図解の授業の単元の数 */
  units: ${s.units},
  /** 声で聞く授業（ちょっと待った授業）がある単元の数 */
  voice: ${s.voice},
  /** 単元模試がある単元の数 */
  moshi: ${s.moshi},
  /** 公立高校入試の、県別の型の模試がある都道府県の数 */
  kokoPrefs: ${s.kokoPrefs},
  /** 大学別模試がある大学の数 */
  univ: ${s.univ},
  /** アート鑑賞の作品の数 */
  art: ${s.art},
  /** 本棚（1つの単元を1冊と数える。色は教科） */
  shelves: [
${s.shelves.map(shelf).join("\n")}
  ],
} as const;
`;
}

// check-home-top.ts から読みこまれたときは、何もしない（じかに走らせたときだけ、書く・出す）
if (process.argv[1]?.endsWith("gen-home-stats.ts")) {
  if (process.argv.includes("--print")) process.stdout.write(render());
  else {
    writeFileSync("lib/home/stats.ts", render());
    console.log("lib/home/stats.ts を書きました");
  }
}

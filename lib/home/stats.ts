// 表紙（/）に出す、教材の数と本棚。
// このファイルは scripts/gen-home-stats.ts が教材のデータから作る（手で書きかえない）。
// 教材のデータ（lib/lecture・lib/jugyo・lib/exam/univ）は重いので、表紙（マイページもここ）では読まず、この小さなファイルを読む。
// 教材をふやしたら：npx tsx scripts/gen-home-stats.ts → npx tsx scripts/check-home-top.ts（いまの教材と同じ数かを確かめる）

export const HOME_STATS = {
  /** 図解の授業の単元の数 */
  units: 872,
  /** 声で聞く授業（ちょっと待った授業）がある単元の数 */
  voice: 848,
  /** 単元模試がある単元の数 */
  moshi: 842,
  /** 公立高校入試の、県別の型の模試がある都道府県の数 */
  kokoPrefs: 47,
  /** 大学別模試がある大学の数 */
  univ: 153,
  /** アート鑑賞の作品の数 */
  art: 252,
  /** 本棚（1つの単元を1冊と数える。色は教科） */
  shelves: [
    {
      level: "小学校",
      n: 272,
      subjects: [
        { name: "国語", color: "#D9480F", n: 72 },
        { name: "算数", color: "#1533B8", n: 90 },
        { name: "理科", color: "#0F8A5F", n: 39 },
        { name: "社会", color: "#B7791F", n: 45 },
        { name: "英語", color: "#7A3FD0", n: 26 },
      ],
    },
    {
      level: "中学校",
      n: 209,
      subjects: [
        { name: "国語", color: "#D9480F", n: 34 },
        { name: "数学", color: "#1533B8", n: 22 },
        { name: "英語", color: "#7A3FD0", n: 37 },
        { name: "理科", color: "#0F8A5F", n: 39 },
        { name: "社会", color: "#B7791F", n: 53 },
        { name: "美術", color: "#B83280", n: 24 },
      ],
    },
    {
      level: "高校",
      n: 391,
      subjects: [
        { name: "国語", color: "#D9480F", n: 43 },
        { name: "数学", color: "#1533B8", n: 54 },
        { name: "英語", color: "#7A3FD0", n: 29 },
        { name: "理科", color: "#0F8A5F", n: 109 },
        { name: "地理歴史", color: "#B7791F", n: 84 },
        { name: "公民", color: "#B7791F", n: 58 },
        { name: "情報", color: "#0B7C92", n: 14 },
      ],
    },
  ],
} as const;

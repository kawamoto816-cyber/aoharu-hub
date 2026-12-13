import type { NobelLaureate } from "../types";

// トーマス・チェック（1989年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1989年 化学賞の press release、トーマス・チェックの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const CECH: NobelLaureate = {
  id: "cech",
  group: "world",
  name: "トーマス・チェック",
  reading: "とーます・ちぇっく",
  nameEn: "Thomas R. Cech",
  year: 1989,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their discovery of catalytic properties of RNA",
  motivationJa:
    "RNA が酵素のはたらきをすることを発見したことに対して（シドニー・アルトマンと2分の1ずつ）",
  living: true,
  hitokoto:
    "たんぱく質なしで、RNA が自分で自分を切ってつなぎかえることを見つけた人。子どものころは石あつめが大すき。",
  data: [
    ["生まれ", "1947年12月8日、アメリカのイリノイ州シカゴ"],
    ["受賞", "1989年 ノーベル化学賞（アルトマンと2分の1ずつ）"],
    ["受賞のときの所属", "コロラド大学（アメリカのボールダー）"],
    ["学び", "1966年からグリネル大学、1975年 カリフォルニア大学バークレー校で博士"],
    ["しごと", "1975年からマサチューセッツ工科大学、1978年からコロラド大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物の体の中の化学反応は、「酵素」が助けている。酵素は長いあいだ、すべてたんぱく質だと考えられていた。RNA は、遺伝の情報を運ぶものだと思われていた。",
      fig: "rna-question",
    },
    {
      title: "どう考えたか",
      body: "1982年、チェックは、テトラヒメナという小さな生き物の RNA を調べ、たんぱく質がなくても、RNA が試験管の中で自分で自分を切ってつなぎかえることを見つけた。RNA が酵素のようにはたらくことを、初めて示した。",
      fig: "rna-cech",
    },
    {
      title: "どう確かめられたか",
      body: "RNA が酵素のはたらきもすることは、おどろきの発見だった。このような RNA は「リボザイム」とよばれる。ノーベル財団の発表は、悪い RNA を切る「遺伝子のはさみ」として病気の治療に使えるかもしれないことや、生命のはじまりを考える手がかりになることを書いている。",
      fig: "rna-use",
    },
  ],
  stories: [
    {
      title: "石と鉱物",
      body: "小学4年生のころ、石や鉱物を集め、どうやってできたのかを考えた。",
    },
    {
      title: "大学の先生をたずねる",
      body: "中学生のころ、アイオワ大学の地質学の先生の部屋をたずね、結晶の模型を見たり、いん石や化石の話をしたりした。",
    },
    {
      title: "化学と文学",
      body: "グリネル大学では化学のほかに、ホメロスやダンテの文学も学んだ。",
    },
  ],
  impact: {
    lead: "RNA が酵素のはたらきもすることがわかり、生命のしくみの考え方がかわりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "自分を切る RNA",
        value: "1982年",
        note: "RNA が、たんぱく質なしで自分を切ってつなぎかえることを見つけた。",
        source: {
          label: "NobelPrize.org「Thomas R. Cech – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1989/cech/facts/",
        },
      },
      {
        label: "遺伝子のはさみ",
        value: "これからの使いみち",
        note: "ノーベル財団の発表は、悪い RNA を切る道具として、ウイルスの病気の治療などに使えるかもしれないと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1989年10月12日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1989/press-release/",
        },
      },
    ],
    moneyNote:
      "生化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "シドニー・アルトマン（同じ年に受賞）", href: "/learn/nobel/altman" },
    { label: "高校理科（生物・遺伝子とそのはたらき）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1989年10月12日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1989/press-release/",
    },
    {
      label: "NobelPrize.org「Thomas R. Cech – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1989/cech/facts/",
    },
    {
      label: "NobelPrize.org「Thomas R. Cech – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1989/cech/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

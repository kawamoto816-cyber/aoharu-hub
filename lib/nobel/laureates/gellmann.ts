import type { NobelLaureate } from "../types";

// マレー・ゲルマン（1969年 物理学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1969年の summary）で確かめた（2026-12-06）。
// クォークの話は facts のことば。ストレンジネス・八道説は biographical のことば。
// biographical の2007年の追記にあることは「追記」とわかるように使う。政府の委員・平和の賞のことは書かない。
// 先生や仲間の名前は読んだページにないので書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const GELLMANN: NobelLaureate = {
  id: "gellmann",
  group: "world",
  name: "マレー・ゲルマン",
  reading: "まれー・げるまん",
  nameEn: "Murray Gell-Mann",
  year: 1969,
  field: "physics",
  share: 1,
  motivationEn:
    "for his contributions and discoveries concerning the classification of elementary particles and their interactions",
  motivationJa:
    "素粒子とそのあいだのはたらき合いの分類についての、貢献と発見に対して",
  living: false,
  hitokoto:
    "たくさん見つかった素粒子をなかま分けし、それらがもっと小さな「クォーク」でできていると考えた、アメリカの物理学者。",
  data: [
    ["生まれ", "1929年9月15日、アメリカのニューヨーク"],
    ["亡くなった日", "2019年5月24日"],
    ["受賞", "1969年 ノーベル物理学賞（ひとりで受賞）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    [
      "学び",
      "1948年 イェール大学を卒業、1951年 マサチューセッツ工科大学で博士",
    ],
    [
      "しごと",
      "1952年 高等研究所（アメリカ）、1952〜1953年 シカゴ大学、1956年 教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1950〜1960年代、新しい加速器や装置によって、新しい素粒子がつぎつぎに見つかった。たくさんの粒子を、どう整理すればよいのかが問題だった。",
      fig: "gellmann-many",
    },
    {
      title: "どう考えたか",
      body: "ゲルマンは、粒子と、粒子どうしのはたらき合いをなかま分け（分類）した。この時期に、「ストレンジネス」の理論と「八道説」をつくった。",
      fig: "gellmann-sort",
    },
    {
      title: "どう確かめられたか",
      body: "ゲルマンは、見つかっている粒子は、じつはもっと小さな部品「クォーク」が集まってできていると考えた。この考えから、まだ見つかっていない粒子があるはずだとわかった。のちに実験でそれが見つかり、理論がみとめられた。",
      fig: "gellmann-quark",
    },
  ],
  stories: [
    {
      title: "1959年の賞",
      body: "1959年、アメリカ物理学会のダニー・ハイネマン賞を受けた。",
    },
    {
      title: "物理のほかにも",
      body: "2007年の追記によると、言葉の歴史、考古学、自然の歴史、ものを生み出す考え方の心理にも関心をもっていた。",
    },
    {
      title: "『クォークとジャガー』",
      body: "2007年の追記によると、1994年に、単純さと複雑さについての本『クォークとジャガー』を出した。",
    },
  ],
  impact: {
    lead: "たくさんの素粒子に順序をあたえ、もっと小さな部品があるという考えを示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "クォーク",
        value: "粒子の部品",
        note: "見つかっている粒子は、クォークという小さな部品でできていると考えた。",
        source: {
          label: "NobelPrize.org「Murray Gell-Mann – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1969/gell-mann/facts/",
        },
      },
      {
        label: "予言した粒子",
        value: "のちに実験で発見",
        note: "理論から予言された粒子が実験で見つかり、理論がみとめられた。",
        source: {
          label: "NobelPrize.org「Murray Gell-Mann – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1969/gell-mann/facts/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "グロス、ポリツァー、ウィルチェック（クォークの強い力）", href: "/learn/nobel/dgross" },
    { label: "ケネス・ウィルソン（博士論文の教え子）", href: "/learn/nobel/kgwilson" },
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と原子核）", href: "/learn/ko-rika" },
    { label: "小林誠（クォークの研究）", href: "/learn/nobel/kobayashi" },
    { label: "益川敏英（クォークの研究）", href: "/learn/nobel/maskawa" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1969」",
      url: "https://www.nobelprize.org/prizes/physics/1969/summary/",
    },
    {
      label: "NobelPrize.org「Murray Gell-Mann – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1969/gell-mann/facts/",
    },
    {
      label: "NobelPrize.org「Murray Gell-Mann – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1969/gell-mann/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

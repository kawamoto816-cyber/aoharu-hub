import type { NobelLaureate } from "../types";

// フェオドル・リネン（1964年 生理学・医学賞、半分。のこり半分はコンラート・ブロッホ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1964年の summary）で確かめた（2026-12-06）。
// 「アセチルCoA」ということばと研究の年は読んだページにないので書かない。「活性酢酸」は biographical のことば。
// 亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const LYNEN: NobelLaureate = {
  id: "lynen",
  group: "world",
  name: "フェオドル・リネン",
  reading: "ふぇおどる・りねん",
  nameEn: "Feodor Lynen",
  year: 1964,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning the mechanism and regulation of the cholesterol and fatty acid metabolism",
  motivationJa:
    "コレステロールと脂肪酸が体の中でつくられ、変わっていくしくみと、その調節についての発見に対して（コンラート・ブロッホと半分ずつ）",
  living: false,
  hitokoto:
    "体の中でコレステロールや脂肪酸が、酢酸をもとに、たくさんの段階をへてつくられることを明らかにした、ドイツの生化学者。",
  data: [
    ["生まれ", "1911年4月6日、ドイツのミュンヘン"],
    ["亡くなった日", "1979年8月6日"],
    [
      "受賞",
      "1964年 ノーベル生理学・医学賞（コンラート・ブロッホとともに。半分）",
    ],
    [
      "受賞のときの所属",
      "マックス・プランク細胞化学研究所（ドイツ、ミュンヘン）",
    ],
    [
      "学び",
      "1930年 ミュンヘン大学の化学科に入り、1937年 ヴィーラントのもとで卒業",
    ],
    [
      "しごと",
      "1953年 ミュンヘン大学の生化学の教授、1954年 マックス・プランク細胞化学研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "コレステロールは、体の細胞の大事な材料で、体の中のいろいろなはたらきにかかわっている。では、体の中でどのようにつくられるのか。",
      fig: "lynen-cell",
    },
    {
      title: "どう考えたか",
      body: "リネンとブロッホは、それぞれの仲間と、コレステロールや脂肪酸が体の中でどのようにつくられ、変わっていくのかを調べた。リネンは「活性酢酸」の化学のつくりなどを調べた。",
      fig: "lynen-acetic",
    },
    {
      title: "どう確かめられたか",
      body: "酢酸がコレステロールの大事な材料であることと、コレステロールがたくさんの段階の反応をへてつくられることを示した。",
      fig: "lynen-steps",
    },
  ],
  stories: [
    {
      title: "先生はヴィーラント",
      body: "ミュンヘン大学で学んだ先生の中で、もっとも強い印象を残したのは、1927年にノーベル化学賞を受けたヴィーラントだった。",
    },
    {
      title: "先生の娘と結婚",
      body: "1937年5月14日、先生ヴィーラントの娘エヴァと結婚した。5人の子どもがいた。",
    },
    {
      title: "自分のための研究所",
      body: "1954年、リネンのために新しくつくられた、マックス・プランク細胞化学研究所の所長になった。",
    },
  ],
  impact: {
    lead: "コレステロールがつくられるしくみを知ることは、病気を理解する助けになります。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "心臓の病気などの理解",
        value: "コレステロールのしくみ",
        note: "コレステロールのでき方の変化がかかわる、心臓の病気などを理解するのに大事な知識になった。",
        source: {
          label: "NobelPrize.org「Feodor Lynen – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1964/lynen/facts/",
        },
      },
      {
        label: "研究所の所長",
        value: "1954年から",
        note: "マックス・プランク細胞化学研究所で研究を続けた。",
        source: {
          label: "NobelPrize.org「Feodor Lynen – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1964/lynen/biographical/",
        },
      },
    ],
    moneyNote:
      "コレステロールの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・代謝）", href: "/learn/ko-rika" },
    { label: "ヴィーラント（先生）", href: "/learn/nobel/wieland" },
    { label: "クレブス（体の中の化学反応）", href: "/learn/nobel/krebs" },
    { label: "リップマン（補酵素A）", href: "/learn/nobel/lipmann" },
    {
      label: "コンラート・ブロッホ（いっしょに受賞）",
      href: "/learn/nobel/kbloch",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1964」",
      url: "https://www.nobelprize.org/prizes/medicine/1964/summary/",
    },
    {
      label: "NobelPrize.org「Feodor Lynen – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1964/lynen/facts/",
    },
    {
      label: "NobelPrize.org「Feodor Lynen – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1964/lynen/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

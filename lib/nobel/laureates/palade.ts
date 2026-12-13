import type { NobelLaureate } from "../types";

// ジョージ・パラーデ（1974年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1974年 生理学・医学賞のパラーデの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts と biographical のことばだけ。戦争、家族のことは書かない。動物の研究のくわしいことは書かない。

export const PALADE: NobelLaureate = {
  id: "palade",
  group: "world",
  name: "ジョージ・パラーデ",
  reading: "じょーじ・ぱらーで",
  nameEn: "George E. Palade",
  year: 1974,
  field: "medicine",
  share: 1 / 3,
  motivationEn: "for their discoveries concerning the structural and functional organization of the cell",
  motivationJa:
    "細胞のつくりと、はたらきのしくみについての発見に対して（アルベール・クロード、クリスチャン・ド・デューブと3人で受賞）",
  living: false,
  hitokoto:
    "細胞の中でタンパク質がつくられる場所「リボソーム」を見つけ、タンパク質が細胞の中を通っていく道すじを明らかにした人。",
  data: [
    ["生まれ", "1912年11月19日、ルーマニアのヤシ"],
    ["亡くなった日", "2008年10月7日、アメリカのカリフォルニア州デルマー"],
    ["受賞", "1974年 ノーベル生理学・医学賞（クロード、ド・デューブと3分の1ずつ）"],
    ["受賞のときの所属", "イェール大学 医学部（アメリカ）"],
    ["学び", "1930年 ブカレスト大学 医学部に入る、1940年 卒業"],
    [
      "しごと",
      "1946年 アメリカへ。同じ年の秋からロックフェラー研究所でクロードとともに研究、1973年 イェール大学 医学部",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞は、生きるのに必要なタンパク質をつくっている。では、タンパク質は細胞の中のどこでつくられ、つくられたあと、どこを通っていくのだろうか。",
      fig: "palade-question",
    },
    {
      title: "どう考えたか",
      body: "パラーデは、クロードが使えるようにした電子顕微鏡と、細胞を部品ごとに分ける方法で、細胞の中をくわしく調べた。そして、細胞の中に小さなつぶがたくさんあることに気づいた。",
      fig: "palade-ribosome",
    },
    {
      title: "どう確かめられたか",
      body: "1955年ごろ、このつぶが、タンパク質がつくられる場所「リボソーム」であることがわかった。さらにパラーデは、つくられたタンパク質が細胞の中を通っていく道すじを明らかにした。",
      fig: "palade-path",
    },
  ],
  stories: [
    {
      title: "ローマの歴史が好き",
      body: "高校のころから歴史、とくにローマの歴史に興味があった。そのおかげで、細胞の研究に出てくるラテン語のことばにも親しめた、と本人が書いている。",
    },
    {
      title: "クロードのもとへ",
      body: "1946年にアメリカにわたり、その年の秋から、ロックフェラー研究所でクロードとともに研究を始めた。",
    },
    {
      title: "細胞を分ける工夫",
      body: "なかまといっしょに、さとうの水（ショ糖）を使って細胞を部品ごとに分ける方法を工夫した。",
    },
  ],
  impact: {
    lead: "リボソームの発見と、タンパク質の通り道の研究は、細胞のはたらきの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "リボソームの発見",
        value: "1955年",
        note: "細胞の中でタンパク質がつくられる場所を見つけ、タンパク質の通り道を明らかにした。",
        source: {
          label: "NobelPrize.org「George E. Palade – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1974/palade/facts/",
        },
      },
      {
        label: "米国科学アカデミー",
        value: "1961年",
        note: "アメリカの米国科学アカデミーの会員にえらばれた。",
        source: {
          label: "NobelPrize.org「George E. Palade – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1974/palade/biographical/",
        },
      },
    ],
    moneyNote:
      "細胞の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ギュンター・ブローベル（研究室の教え子）", href: "/learn/nobel/blobel" },
    { label: "アルベール・クロード（同じ年に受賞・ともに研究した）", href: "/learn/nobel/claude" },
    { label: "クリスチャン・ド・デューブ（同じ年に受賞・リソソーム）", href: "/learn/nobel/deduve" },
    { label: "中学理科（生物の体のつくり・細胞）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・タンパク質の合成）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1974」",
      url: "https://www.nobelprize.org/prizes/medicine/1974/summary/",
    },
    {
      label: "NobelPrize.org「George E. Palade – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1974/palade/facts/",
    },
    {
      label: "NobelPrize.org「George E. Palade – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1974/palade/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

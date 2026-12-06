import type { NobelLaureate } from "../types";

// フランク・マクファーレン・バーネット（1960年 生理学・医学賞、半分。のこり半分はメダワー）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1960年の summary）で確かめた（2026-12-06）。
// 「クローン選択説」は読んだページにないので書かない。趣味も読んだページにないので書かない。
// 動物の実験は「胎児どうしの移植」と一言だけにする。亡くなった場所は facts だけなので書かない。
// 写真は1960年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン。撮影者の名前はのっていない）。

export const BURNET: NobelLaureate = {
  id: "burnet",
  group: "world",
  name: "フランク・マクファーレン・バーネット",
  reading: "ふらんく・まくふぁーれん・ばーねっと",
  nameEn: "Sir Frank Macfarlane Burnet",
  year: 1960,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for discovery of acquired immunological tolerance",
  motivationJa:
    "後天的な免疫寛容（あとから身につく、免疫が反応しないしくみ）の発見に対して（メダワーと半分ずつ）",
  living: false,
  hitokoto:
    "体が「自分」と「自分でないもの」を見分ける力は、生まれつきではなく、おなかの中にいるあいだに身につく、と考えたオーストラリアの研究者。",
  photo: {
    src: "/media/nobel/burnet.jpg",
    width: 280,
    height: 396,
    alt: "ネクタイをしめた男性の白黒の肖像写真",
    caption: "フランク・マクファーレン・バーネット（1960年）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Frank_Macfarlane_Burnet_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1899年9月3日、オーストラリアのトララルゴン（ビクトリア州）"],
    ["亡くなった日", "1985年8月31日"],
    ["受賞", "1960年 ノーベル生理学・医学賞（メダワーとともに。半分）"],
    [
      "受賞のときの所属",
      "ウォルター・アンド・イライザ・ホール医学研究所（メルボルン）",
    ],
    ["学び", "メルボルン大学（1922年 医学の学位、1923年 医学博士）"],
    [
      "しごと",
      "1923年 ホール研究所、1926年 ロンドンのリスター研究所、1944年 ホール研究所の所長とメルボルン大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "免疫は、体を細菌などから守り、自分でない組織を受けつけないしくみだ。免疫の一部は生まれつきだが、一部はあとから身につくもので、おなかの中の赤ちゃん（胎児）にはまだない。",
      fig: "burnet-question",
    },
    {
      title: "どう考えたか",
      body: "1949年、バーネットは、自分の組織と自分でない組織を見分ける力は、生まれつきではなく、胎児のあいだに身につくものだ、と考えた。",
      fig: "burnet-fetus",
    },
    {
      title: "どう確かめられたか",
      body: "この考えは、メダワーが、ちがう胎児どうしのあいだで組織の移植に成功したことで確かめられた。この結果は、臓器移植にとって大切な意味をもった。",
      fig: "burnet-transplant",
    },
  ],
  stories: [
    {
      title: "銀行の支店長の子",
      body: "オーストラリアのトララルゴンで、銀行の支店長の子として生まれた。",
    },
    {
      title: "ウイルスの研究",
      body: "はじめはウイルスの研究で知られ、1935年にはオーストラリアで A 型インフルエンザのウイルスを取り出した。",
    },
    {
      title: "ずっとホール研究所で",
      body: "1923年にメルボルンのホール研究所で研究を始め、1944年からは所長として研究所を率いた。",
    },
  ],
  impact: {
    lead: "体が「自分」を見分けるしくみを考え、臓器移植の研究につながる道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "免疫寛容の考え",
        value: "1949年",
        note: "見分ける力は胎児のあいだに身につく、と考えた。",
        source: {
          label: "NobelPrize.org「Sir Frank Macfarlane Burnet – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1960/burnet/facts/",
        },
      },
      {
        label: "インフルエンザのウイルス",
        value: "1935年",
        note: "オーストラリアで A 型インフルエンザのウイルスを取り出した。",
        source: {
          label: "NobelPrize.org「Sir Frank Macfarlane Burnet – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1960/burnet/biographical/",
        },
      },
    ],
    moneyNote:
      "免疫寛容の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（からだのしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
    {
      label: "カレル（血管をつなぐ手術・臓器の移植）",
      href: "/learn/nobel/carrel",
    },
    { label: "利根川進（抗体の多様性）", href: "/learn/nobel/tonegawa" },
    { label: "本庶佑（免疫のブレーキ）", href: "/learn/nobel/honjo" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1960」",
      url: "https://www.nobelprize.org/prizes/medicine/1960/summary/",
    },
    {
      label: "NobelPrize.org「Sir Frank Macfarlane Burnet – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1960/burnet/facts/",
    },
    {
      label: "NobelPrize.org「Sir Frank Macfarlane Burnet – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1960/burnet/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

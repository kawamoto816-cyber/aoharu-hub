import type { NobelLaureate } from "../types";

// クラウス・フォン・クリッツィング（1985年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1985年 物理学賞の press release、フォン・クリッツィングの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。biographical に子どものころの話がないので、「こぼれ話」は学びとしごとの話だけにした。

export const KLITZING: NobelLaureate = {
  id: "klitzing",
  group: "world",
  name: "クラウス・フォン・クリッツィング",
  reading: "くらうす・ふぉん・くりっつぃんぐ",
  nameEn: "Klaus von Klitzing",
  year: 1985,
  field: "physics",
  share: 1,
  motivationEn:
    "for the discovery of the quantized Hall effect",
  motivationJa:
    "「量子ホール効果」を発見したことに対して（単独受賞）",
  living: true,
  hitokoto:
    "うすい層の中の電子に強い磁石の力をかけると、電気の流れやすさが、きっちりした階段のようにかわることを見つけた物理学者。",
  data: [
    ["生まれ", "1943年6月28日、シュローダ（いまのポーランド）"],
    ["受賞", "1985年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "マックス・プランク固体研究所（ドイツのシュトゥットガルト）"],
    ["学び", "1969年 ブラウンシュヴァイク工科大学で物理学の学位、1972年 ヴュルツブルク大学で博士"],
    ["しごと", "1969〜80年 ヴュルツブルク大学、1980〜84年 ミュンヘン工科大学の教授、1985年からマックス・プランク固体研究所の所長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "金属の板に電気を流し、板に直角に磁石の力をかけると、横向きに電圧が生まれる。これを「ホール効果」といい、100年以上前に見つかっていた。では、とてもうすい層の中を動く電子では、どうなるのだろうか。",
      fig: "qhe-hall",
    },
    {
      title: "どう考えたか",
      body: "1980年、フォン・クリッツィングは、とてもきれいな金属と半導体のさかいめにできる、うすい電子の層で実験した。強い磁石の力をかえていくと、電気の流れやすさが、ある決まった数の整数倍で、階段のようにとびとびにかわることを見つけた。",
      fig: "qhe-steps",
    },
    {
      title: "どう確かめられたか",
      body: "階段の高さは、とても正確で、ずれは1000万分の1より小さかった。ノーベル財団の発表は、この効果が電気抵抗の基準として使えることや、自然の大切な定数をはかる新しい方法になることを書いている。",
      fig: "qhe-standard",
    },
  ],
  stories: [
    {
      title: "ブラウンシュヴァイクで物理学",
      body: "1962年からブラウンシュヴァイク工科大学で物理学を学び、1969年に学位をとった。",
    },
    {
      title: "オックスフォードとグルノーブル",
      body: "ヴュルツブルク大学にいたころ、イギリスのオックスフォードや、フランスのグルノーブルの強い磁石の研究所で研究した。",
    },
    {
      title: "研究所の所長に",
      body: "受賞の年の1985年1月から、シュトゥットガルトのマックス・プランク固体研究所の所長になった。",
    },
  ],
  impact: {
    lead: "量子ホール効果は、とても正確な電気のものさしになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "量子ホール効果の発見",
        value: "1980年",
        note: "うすい電子の層で、電気の流れやすさが階段のようにかわることを見つけた。",
        source: {
          label: "NobelPrize.org「Klaus von Klitzing – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1985/klitzing/facts/",
        },
      },
      {
        label: "電気抵抗の基準",
        value: "いくつもの国で研究",
        note: "ノーベル財団の発表は、いくつもの国のはかり方の研究所が、この効果を基準として調べていると書いている。",
        source: {
          label: "NobelPrize.org「Press release（1985年10月16日）」",
          url: "https://www.nobelprize.org/prizes/physics/1985/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ラフリン、シュテルマー、ツイ（分数量子ホール効果）", href: "/learn/nobel/rblaughlin" },
    { label: "中学理科（電流と磁界）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電磁気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1985年10月16日）」",
      url: "https://www.nobelprize.org/prizes/physics/1985/press-release/",
    },
    {
      label: "NobelPrize.org「Klaus von Klitzing – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1985/klitzing/facts/",
    },
    {
      label: "NobelPrize.org「Klaus von Klitzing – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1985/klitzing/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

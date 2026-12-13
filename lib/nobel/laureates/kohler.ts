import type { NobelLaureate } from "../types";

// ジョルジュ・ケーラー（1984年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1984年 生理学・医学賞の press release、ケーラーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const KOHLER: NobelLaureate = {
  id: "kohler",
  group: "world",
  name: "ジョルジュ・ケーラー",
  reading: "じょるじゅ・けーらー",
  nameEn: "Georges J.F. Köhler",
  year: 1984,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for theories concerning the specificity in development and control of the immune system and the discovery of the principle for production of monoclonal antibodies",
  motivationJa:
    "免疫のしくみができあがり、調節されるしくみについての理論と、モノクローナル抗体をつくる原理の発見に対して（ニールス・イェルネ、セーサル・ミルスタインと3人で受賞）",
  living: false,
  hitokoto:
    "ミルスタインの研究室で、1種類の抗体をかぎりなくつくりつづける細胞をつくる方法を見つけた人。",
  data: [
    ["生まれ", "1946年4月17日、ドイツのミュンヘン"],
    ["亡くなった日", "1995年3月1日、ドイツのフライブルク"],
    ["受賞", "1984年 ノーベル生理学・医学賞（イェルネ、ミルスタインと3分の1ずつ）"],
    ["受賞のときの所属", "バーゼル免疫学研究所（スイス）"],
    ["学び", "1965年からフライブルク大学で生物学、1971年 生物学の学位、1974年 博士"],
    ["しごと", "1974〜76年 イギリスのケンブリッジでミルスタインの研究室、1976年からバーゼル免疫学研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体には、外から入ったもの（抗原）にくっついて、はたらきを止める「抗体」がある。体は何百万種類もの抗体をつくれるが、1つの細胞がつくるのは1種類だけだ。抗体はどのようにできて、免疫はどうはたらくのだろうか。",
      fig: "ab-what",
    },
    {
      title: "どう考えたか",
      body: "1975年、ケーラーとミルスタインは、抗体をつくる細胞と、ふえつづけるがんの細胞をくっつける方法を考えた。くっついた細胞は、1種類の抗体（モノクローナル抗体）を、かぎりなくつくりつづける。",
      fig: "hybridoma",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、モノクローナル抗体が、病気やがんの種類を見分けること、ウイルスの研究、物質をとり出すこと、そして移植などの治療にも使われていると書いている。",
      fig: "mab-use",
    },
  ],
  stories: [
    {
      title: "フライブルクで生物学",
      body: "1965年に高校を終え、フライブルク大学で生物学を学び始めた。",
    },
    {
      title: "コンピューターで教える研究",
      body: "1971年の学位の研究では、大腸菌の研究とならんで、コンピューターを使って教える方法も研究した。",
    },
    {
      title: "1975年の論文",
      body: "ミルスタインの研究室にいた1975年、2人で、決まった抗体を出しつづける細胞の論文を発表した。",
    },
  ],
  impact: {
    lead: "免疫のしくみの理論と、モノクローナル抗体をつくる方法は、医学の研究と診断を大きくかえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "モノクローナル抗体をつくる方法",
        value: "1975年",
        note: "抗体をつくる細胞とがんの細胞をくっつけ、1種類の抗体をつくりつづける細胞をつくった。",
        source: {
          label: "NobelPrize.org「Georges J.F. Köhler – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1984/kohler/facts/",
        },
      },
      {
        label: "1970年代の大きな進歩",
        value: "医学・生物学",
        note: "ノーベル財団の発表は、この方法を1970年代の生物医学でいちばん大切な方法の進歩とよんでいる。",
        source: {
          label: "NobelPrize.org「Press release（1984年）」",
          url: "https://www.nobelprize.org/prizes/medicine/1984/press-release/",
        },
      },
    ],
    moneyNote:
      "免疫の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "セーサル・ミルスタイン（同じ年に受賞・共同研究）", href: "/learn/nobel/milstein" },
    { label: "ニールス・イェルネ（同じ年に受賞）", href: "/learn/nobel/jerne" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1984年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1984/press-release/",
    },
    {
      label: "NobelPrize.org「Georges J.F. Köhler – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1984/kohler/facts/",
    },
    {
      label: "NobelPrize.org「Georges J.F. Köhler – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1984/kohler/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

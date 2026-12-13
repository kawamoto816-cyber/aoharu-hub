import type { NobelLaureate } from "../types";

// セーサル・ミルスタイン（1984年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1984年 生理学・医学賞の press release、ミルスタインの facts、biographical）で確かめた（2026-12-13）。戦争、家族、政治のことは書かない。

export const MILSTEIN: NobelLaureate = {
  id: "milstein",
  group: "world",
  name: "セーサル・ミルスタイン",
  reading: "せーさる・みるすたいん",
  nameEn: "César Milstein",
  year: 1984,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for theories concerning the specificity in development and control of the immune system and the discovery of the principle for production of monoclonal antibodies",
  motivationJa:
    "免疫のしくみができあがり、調節されるしくみについての理論と、モノクローナル抗体をつくる原理の発見に対して（ニールス・イェルネ、ジョルジュ・ケーラーと3人で受賞）",
  living: false,
  hitokoto:
    "ケーラーといっしょに、1種類の抗体をたくさんつくる方法（モノクローナル抗体）を生み出した、アルゼンチン生まれの科学者。",
  data: [
    ["生まれ", "1927年10月8日、アルゼンチンのバイアブランカ"],
    ["亡くなった日", "2002年3月24日、イギリスのケンブリッジ"],
    ["受賞", "1984年 ノーベル生理学・医学賞（イェルネ、ケーラーと3分の1ずつ）"],
    ["受賞のときの所属", "MRC分子生物学研究所（イギリスのケンブリッジ）"],
    ["学び", "1952年 ブエノスアイレス大学（化学）、1957年 同じ大学で博士、1960年 ケンブリッジ大学で博士"],
    ["しごと", "1961〜63年 ブエノスアイレスの国立微生物学研究所、1963年からケンブリッジのMRC分子生物学研究所"],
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
      title: "ブエノスアイレスで化学",
      body: "バイアブランカの学校を出て、ブエノスアイレス大学で化学を学んだ。",
    },
    {
      title: "サンガーとの出会い",
      body: "1958年からケンブリッジで酵素の研究をして、フレデリック・サンガーといっしょに研究するようになった。",
    },
    {
      title: "免疫学へ",
      body: "サンガーのすすめで、酵素の研究から免疫の研究へとうつった。",
    },
  ],
  impact: {
    lead: "免疫のしくみの理論と、モノクローナル抗体をつくる方法は、医学の研究と診断を大きくかえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "モノクローナル抗体をつくる方法",
        value: "1975年",
        note: "ケーラーとともに、1種類の抗体をたくさんつくる方法を生み出した。",
        source: {
          label: "NobelPrize.org「César Milstein – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1984/milstein/facts/",
        },
      },
      {
        label: "使いみち",
        value: "診断や治療",
        note: "ノーベル財団の発表は、病気の診断や、移植などの治療に使われていると書いている。",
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
    { label: "ジョルジュ・ケーラー（同じ年に受賞・共同研究）", href: "/learn/nobel/kohler" },
    { label: "ニールス・イェルネ（同じ年に受賞）", href: "/learn/nobel/jerne" },
    { label: "フレデリック・サンガー（いっしょに研究した）", href: "/learn/nobel/sanger" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1984年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1984/press-release/",
    },
    {
      label: "NobelPrize.org「César Milstein – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1984/milstein/facts/",
    },
    {
      label: "NobelPrize.org「César Milstein – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1984/milstein/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

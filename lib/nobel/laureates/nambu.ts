import type { NobelLaureate } from "../types";

// 南部陽一郎（2008年 物理学賞。賞の半分を1人で受けた。のこり半分は小林誠・益川敏英）。2015年7月5日に亡くなった（ノーベル財団の facts）。
// 事実は nobelprize.org（facts・プレスリリース）、大阪大学の「略歴、研究業績等」（PDF、2015年7月）、大阪市立大学の追悼文、アメリカ エネルギー省科学局の発表で確かめた（2026-12-04）。
// ノーベル財団のプレスリリースによるとアメリカ国籍。えんぴつのたとえは出典にはなく、アオハルラーンのたとえとして書く。
// ヒッグス粒子とのつながりは今回読んだページにないので書かない。写真は Betsy Devine（CC BY-SA 3.0）。

export const NAMBU: NobelLaureate = {
  id: "nambu",
  name: "南部陽一郎",
  reading: "なんぶ よういちろう",
  nameEn: "Yoichiro Nambu",
  year: 2008,
  field: "physics",
  share: 0.5,
  motivationEn:
    "for the discovery of the mechanism of spontaneous broken symmetry in subatomic physics",
  motivationJa:
    "原子より小さい世界の物理で、対称性がひとりでに破れるしくみを発見したこと",
  living: false,
  hitokoto:
    "自然の法則はととのっているのに、じっさいの世界はかたよって見える。そのわけを説明する「対称性の自発的な破れ」の考えを、素粒子の世界にもちこんだ人。",
  photo: {
    src: "/media/nobel/nambu.jpg",
    width: 560,
    height: 836,
    alt: "蝶ネクタイをしめ、首からメダルのリボンをかけた南部陽一郎の肖像写真",
    caption: "南部陽一郎（2005年、フランクリン・メダルの式典で）",
    credit: {
      via: "Wikimedia Commons",
      author: "Betsy Devine",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:YoichiroNambu_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1921年1月18日、東京"],
    ["亡くなった日", "2015年7月5日、大阪"],
    [
      "受賞",
      "2008年 ノーベル物理学賞（賞の半分。のこり半分は小林誠と益川敏英）",
    ],
    ["受賞のときの所属", "シカゴ大学 エンリコ・フェルミ研究所（アメリカ）"],
    [
      "大学",
      "1942年 東京帝国大学理学部物理学科を卒業。1952年 東京大学で理学博士",
    ],
    [
      "研究の場所",
      "1949年 大阪市立大学の助教授、1950年 教授。1952年 プリンストン高等研究所。1954年からシカゴ大学（1958年 教授、1991年 名誉教授）",
    ],
    [
      "そのほかの賞",
      "1978年 文化勲章、1982年 アメリカ国家科学賞、1994年 ウルフ賞、2005年 フランクリン・メダル など",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物理学者は長いあいだ、自然の法則には「対称性」がある、つまり右と左を入れかえても同じようにはたらく、と考えてきた。ところが、じっさいの世界では、対称性がこわれて見えることがある。法則はととのっているのに、なぜ世界はかたよって見えるのか。アオハルラーンのたとえでいうと、先を下にして立てたえんぴつは、どの向きにもたおれることができるのに、たおれたあとは1つの向きだけを向いている。",
      fig: "nambu-pencil",
    },
    {
      title: "どう考えたか",
      body: "手がかりは、金属を冷やすと電気抵抗がなくなる「超伝導」だった。1957年に超伝導を説明する理論（BCS理論）が出ると、南部はそれを調べ、1960年に超伝導についての論文を書いた。そして、同じ考えを素粒子の世界にあてはめた。1961年の論文の題は「超伝導との類推にもとづく素粒子の力学的モデル」である。",
      fig: "nambu-super",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団は、南部が1960年に、素粒子の世界の「対称性の自発的な破れ」を数式で書きあらわしたと説明している。この考えは、物質のいちばん小さな部品と、自然の4つの力のうち3つを1つにまとめる「標準模型」のすみずみにまで入りこんでいる。2008年の物理学賞は、半分を南部が、のこり半分を小林誠と益川敏英が受けた。",
      fig: "nambu-share",
    },
  ],
  stories: [
    {
      title: "大阪で理論の研究グループをひきいた",
      body: "南部は1949年に大阪市立大学の助教授、1950年に教授になった。大阪市立大学の追悼文によると、アメリカへわたるまで、理論物理学の強い研究グループをひきいた。1952年にプリンストン高等研究所へ移っている。",
    },
    {
      title: "シカゴ大学で半世紀あまり",
      body: "1954年にシカゴ大学の研究員になり、1956年に准教授、1958年に教授、1991年に名誉教授になった。受賞のときの所属も、シカゴ大学のエンリコ・フェルミ研究所である。ノーベル財団の発表は、南部をアメリカ国籍としている。",
    },
    {
      title: "かくれた秩序",
      body: "ノーベル財団は、対称性の自発的な破れについて、ごちゃごちゃして見える表面の下に、自然の秩序がかくれていると説明している。",
    },
    {
      title: "論文は約140編",
      body: "大阪大学がまとめた略歴には、おもな論文4編のほか「約140編」とある。本には『クォーク 素粒子物理の最前線』（1981年）などがある。",
    },
  ],
  impact: {
    lead: "この研究は、ものを作る技術ではなく、自然を理解するための考え方です。ノーベル財団は、南部の理論が素粒子物理の標準模型のすみずみにまで入りこんでいると説明しています。",
    items: [
      {
        label: "土台になった理論",
        value: "素粒子物理の標準模型",
        note: "物質のいちばん小さな部品と、自然の4つの力のうち3つを、1つの理論にまとめたもの。",
        source: {
          label: "NobelPrize.org 2008年物理学賞 Press release",
          url: "https://nobelprize.org/prizes/physics/2008/press-release",
        },
      },
      {
        label: "研究を支えたお金",
        value: "1960年代から約30年間の公的な支援",
        note: "アメリカのエネルギー省科学局は、原子力委員会とエネルギー省が1960年代から30年にわたって南部の研究を支援し、受賞理由になった研究もふくまれると発表している。金額は書かれていない。",
        source: {
          label: "U.S. Department of Energy Office of Science（2008年10月7日）",
          url: "https://science.osti.gov/Science-Features/News-Archive/Science-Headlines/2008/10-07-08",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流・原子のつくり）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
    { label: "楊振寧（パリティの対称性のやぶれ）", href: "/learn/nobel/yang" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Yoichiro Nambu – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2008/nambu/facts/",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Physics 2008 – Press release」",
      url: "https://nobelprize.org/prizes/physics/2008/press-release",
    },
    {
      label: "大阪大学「南部陽一郎先生 略歴、研究業績等」（PDF、2015年7月）",
      url: "https://www.sci.osaka-u.ac.jp/ja/wp-content/uploads/2015/07/南部陽一郎先生略歴、研究業績等.pdf",
    },
    {
      label: "大阪市立大学「追悼 大阪市立大学特別栄誉教授 南部陽一郎先生」",
      url: "https://www.osaka-cu.ac.jp/ja/news/2015/tllogy",
    },
    {
      label:
        "U.S. Department of Energy Office of Science「2008 Nobel Prize in Physics」（2008年10月7日）",
      url: "https://science.osti.gov/Science-Features/News-Archive/Science-Headlines/2008/10-07-08",
    },
  ],
  checkedAt: "2026-12-04",
};

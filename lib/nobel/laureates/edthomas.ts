import type { NobelLaureate } from "../types";

// E・ドナル・トーマス（1990年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1990年 生理学・医学賞の press release、E・ドナル・トーマスの facts、biographical）で確かめた（2026-12-13）。戦争、軍備、家族のことは書かない。

export const EDTHOMAS: NobelLaureate = {
  id: "edthomas",
  group: "world",
  name: "E・ドナル・トーマス",
  reading: "いー・どなる・とーます",
  nameEn: "E. Donnall Thomas",
  year: 1990,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning organ and cell transplantation in the treatment of human disease",
  motivationJa:
    "病気の治療のための、臓器や細胞の移植についての発見に対して（ジョセフ・マレーと2分の1ずつ）",
  living: false,
  hitokoto:
    "血をつくる骨髄の細胞を、ほかの人から移す「骨髄移植」の方法を生み出し、白血病などの治療をかえた医師。",
  data: [
    ["生まれ", "1920年3月15日、アメリカのテキサス州マート"],
    ["亡くなった日", "2012年10月20日、アメリカのワシントン州シアトル"],
    ["受賞", "1990年 ノーベル生理学・医学賞（マレーと2分の1ずつ）"],
    ["受賞のときの所属", "フレッド・ハッチンソンがん研究センター（アメリカのシアトル）"],
    ["学び", "1941年・1943年 テキサス大学オースティン校（化学と化学工学）、1946年 ハーバード大学医学部"],
    ["しごと", "1955年からニューヨーク州クーパーズタウンの病院、1963年からシアトル、1975年からフレッド・ハッチンソンがん研究センター"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "腎臓などの臓器がはたらかなくなると、ふつうにくらすことはできない。でも、ほかの人の臓器を移しても、体の免疫が「よそもの」として追い出してしまうため、移植はむずかしいと考えられていた。",
      fig: "tx-reject",
    },
    {
      title: "どう考えたか",
      body: "血の細胞は骨のおくの骨髄でつくられる。1950年代のなかごろから、トーマスは、放射線やくすりで病気の骨髄をこわしたあと、ほかの人の骨髄の細胞を血管から入れて、新しい血をつくれるようにする方法を進めた。移した細胞が体をこうげきする反応をおさえる方法も見つけた。",
      fig: "tx-marrow",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、腎臓の移植が受賞のころには約80%うまくいくようになり、骨髄の移植で白血病などの病気が治せるようになったと書いている。",
      fig: "tx-use",
    },
  ],
  stories: [
    {
      title: "15人のクラス",
      body: "高校のクラスは15人ほどで、とびぬけた生徒ではなかった。1937年にテキサス大学に入り、化学と化学工学が好きになった。",
    },
    {
      title: "初めての研究室",
      body: "医学部のころ、骨髄と白血病に興味をもち、ファーバー先生から初めての研究室をもらった。",
    },
    {
      title: "寒い冬が研究を助けた",
      body: "1955年、クーパーズタウンで骨髄の移植の研究を始めた。長く寒い冬と、通勤がないことが研究を助けたという。",
    },
  ],
  impact: {
    lead: "臓器や骨髄の移植は、たくさんの人の命を救う治療になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "骨髄の移植",
        value: "1950年代のなかごろから",
        note: "ほかの人の骨髄の細胞を血管から入れて、新しい血をつくれるようにした。",
        source: {
          label: "NobelPrize.org「E. Donnall Thomas – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1990/thomas/facts/",
        },
      },
      {
        label: "治せる病気",
        value: "白血病など",
        note: "ノーベル財団の発表は、骨髄の移植で、白血病や再生不良性貧血などが治せるようになったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1990年）」",
          url: "https://www.nobelprize.org/prizes/medicine/1990/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョセフ・マレー（同じ年に受賞）", href: "/learn/nobel/jmurray" },
    { label: "ジャン・ドーセ（移植の型 HLA）", href: "/learn/nobel/dausset" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1990年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1990/press-release/",
    },
    {
      label: "NobelPrize.org「E. Donnall Thomas – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1990/thomas/facts/",
    },
    {
      label: "NobelPrize.org「E. Donnall Thomas – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1990/thomas/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

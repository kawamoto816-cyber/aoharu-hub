import type { NobelLaureate } from "../types";

// ゲルハルト・ドーマク（1939年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1939年の summary）で確かめた（2026-12-05）。
// 戦争・政治のことは書かない。受賞のときの事情は summary に書かれた事実だけを短く書く。動物を使った実験のくわしいことは書かない。
// 家族の病気の話は書かない。亡くなった場所は facts だけなので書かない。
// 写真は、ヴィリー・プラーガーの1951年の写真（CC BY 3.0 DE）を、うしろの人が写らないように切りぬいて使う。

export const DOMAGK: NobelLaureate = {
  id: "domagk",
  group: "world",
  name: "ゲルハルト・ドーマク",
  reading: "げるはると・どーまく",
  nameEn: "Gerhard Domagk",
  year: 1939,
  field: "medicine",
  share: 1,
  motivationEn: "for the discovery of the antibacterial effects of prontosil",
  motivationJa:
    "プロントジルが細菌をおさえるはたらきをもつことを発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "赤い染料「プロントジル」が、病気を起こす細菌をおさえることを見つけた人。この発見は、サルファ剤という薬のなかまの土台になった。",
  photo: {
    src: "/media/nobel/domagk.jpg",
    width: 400,
    height: 605,
    alt: "いすにすわったスーツ姿の男性の白黒写真",
    caption: "ゲルハルト・ドーマク（1951年）",
    credit: {
      via: "Wikimedia Commons（バーデン＝ヴュルテンベルク州立文書館）",
      author: "Willy Pragher",
      license: "CC BY 3.0 DE",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/de/",
      source:
        "https://commons.wikimedia.org/wiki/File:Bad_Schachen_Portr%C3%A4t%3B_Gerhard_Domagk_-_W134Nr.020187b_-_Willy_Pragher.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1895年10月30日、ラゴー（ブランデンブルク地方、いまのポーランド）",
    ],
    ["亡くなった日", "1964年4月24日"],
    ["受賞", "1939年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "ミュンスター大学（ドイツ）"],
    ["学び", "キール大学（医学、1921年 国家試験に合格）"],
    [
      "しごと",
      "ミュンスター大学の病理解剖学の講師、1927年から化学会社（I.G.ファルベン）の研究所で研究、1958年 ミュンスター大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "19世紀に、多くの病気は小さな生きもの（微生物）の感染で起こることがわかった。でも、体の中の細菌をおさえる薬を作ることは、長いあいだ、むずかしいと考えられていた。",
      fig: "domagk-question",
    },
    {
      title: "どう考えたか",
      body: "ドーマクは、化学会社の研究所で、いろいろな化学物質に細菌をおさえる力があるかを調べた。1932年、「プロントジル・ルブルム」という赤い染料が、ブドウ球菌や連鎖球菌から動物を守ることを見つけた。",
      fig: "domagk-dye",
    },
    {
      title: "どう確かめられたか",
      body: "ドーマクは、人にも同じように効くかをすぐには発表せず、1935年に病院の医師たちによる人での試験の結果がそろうのを待った。この発見は、サルファ剤という薬のなかまの土台になった。",
      fig: "domagk-sulfa",
    },
  ],
  stories: [
    {
      title: "結核の薬も",
      body: "そのあと、結核の薬（コンテベン、ネオテベン）の開発にもとり組んだ。晩年は、がんの薬の研究を目指した。",
    },
    {
      title: "賞をことわらされて",
      body: "ドーマクは国の当局によって賞をことわらされたが、のちに賞状とメダルを受けとった。",
    },
    {
      title: "絵を描くのが楽しみ",
      body: "絵を描くことが楽しみだった。1960年には日本から旭日章を受けた。",
    },
  ],
  impact: {
    lead: "プロントジルの発見は、細菌による病気を薬で治す道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "サルファ剤",
        value: "抗生物質の最初のなかま",
        note: "ドーマクの発見が、多くのサルファ剤の土台になった。",
        source: {
          label: "NobelPrize.org「Gerhard Domagk – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1939/domagk/facts/",
        },
      },
      {
        label: "人での試験の結果",
        value: "1935年",
        note: "病院の医師たちによる試験の結果がそろうまで待った。",
        source: {
          label: "NobelPrize.org「Gerhard Domagk – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1939/domagk/biographical/",
        },
      },
    ],
    moneyNote:
      "サルファ剤の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物のはたらき）", href: "/learn/chu-rika" },
    { label: "エールリッヒ（化学療法）", href: "/learn/nobel/ehrlich" },
    { label: "フレミング（ペニシリン）", href: "/learn/nobel/fleming" },
    { label: "コッホ（細菌の研究）", href: "/learn/nobel/koch" },
    { label: "ボヴェ（抗ヒスタミン薬）", href: "/learn/nobel/bovet" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1939」",
      url: "https://www.nobelprize.org/prizes/medicine/1939/summary/",
    },
    {
      label: "NobelPrize.org「Gerhard Domagk – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1939/domagk/facts/",
    },
    {
      label: "NobelPrize.org「Gerhard Domagk – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1939/domagk/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

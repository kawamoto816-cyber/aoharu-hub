import type { NobelLaureate } from "../types";

// アドルフ・ブーテナント（1939年 化学賞、ルジチカと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-05）。
// 戦争・政治のことは書かない。受賞のときの事情は facts に書かれた事実だけを短く書く。亡くなった場所は facts だけなので書かない。
// ノーベル財団の肖像は撮影者（Fritz Eschen）の著作権が確かめられないので、ヴィリー・プラーガーの1951年の写真（CC BY 3.0 DE）を使う。

export const BUTENANDT: NobelLaureate = {
  id: "butenandt",
  group: "world",
  name: "アドルフ・ブーテナント",
  reading: "あどるふ・ぶーてなんと",
  nameEn: "Adolf Friedrich Johann Butenandt",
  year: 1939,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for his work on sex hormones",
  motivationJa: "性ホルモンについての研究に対して（ルジチカと半分ずつ）",
  living: false,
  hitokoto:
    "体の中で信号を伝えるホルモンのうち、男性や女性の体のはたらきに関わるホルモンを、純粋な結晶としてとり出し、その形を調べた人。",
  photo: {
    src: "/media/nobel/butenandt.jpg",
    width: 405,
    height: 670,
    alt: "ほほえむスーツ姿の男性の白黒写真",
    caption: "アドルフ・ブーテナント（1951年）",
    credit: {
      via: "Wikimedia Commons（バーデン＝ヴュルテンベルク州立文書館）",
      author: "Willy Pragher",
      license: "CC BY 3.0 DE",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/de/",
      source:
        "https://commons.wikimedia.org/wiki/File:Bad_Schachen_Portr%C3%A4t%3B_Adolf_Butenandt_-_W134Nr.020182c_-_Willy_Pragher_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1903年3月24日、ドイツのブレーマーハーフェン"],
    ["亡くなった日", "1995年1月18日"],
    ["受賞", "1939年 ノーベル化学賞（ルジチカと半分ずつ）"],
    [
      "受賞のときの所属",
      "カイザー・ヴィルヘルム生化学研究所、ベルリン大学（ドイツ）",
    ],
    [
      "学び",
      "マールブルク大学、ゲッティンゲン大学（ヴィンダウスのもと、1927年 卒業）",
    ],
    [
      "しごと",
      "ダンツィヒ工科大学の教授、1936〜1960年 生化学研究所の所長、1960年からマックス・プランク協会の会長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ホルモンは、体の細胞や器官のあいだで信号を伝え、体のはたらきを調節する物質だ。男性や女性の体のはたらきに関わるホルモンは、どんな物質なのだろうか。",
      fig: "butenandt-question",
    },
    {
      title: "どう考えたか",
      body: "ブーテナントは、ホルモンを純粋な結晶としてとり出すことを目指した。1929年にエストロン（女性ホルモンのひとつ）を、1931年にアンドロステロン（男性ホルモンのひとつ）を、純粋な結晶としてとり出した。",
      fig: "butenandt-crystal",
    },
    {
      title: "どう確かめられたか",
      body: "とり出したホルモンの組み立てと構造を調べた。1934年にはプロゲステロンもとり出した。1939年には、アンドロステロンからテストステロンを作り、ルジチカも別に同じことをなしとげた。",
      fig: "butenandt-hormones",
    },
  ],
  stories: [
    {
      title: "同じころに同じ発見",
      body: "1929年にエストロンをとり出したのとほぼ同じころ、アメリカのドイジーも別にエストロンをとり出した。",
    },
    {
      title: "賞をことわらされて",
      body: "ブーテナントは国の当局によって賞をことわらされたが、のちに賞状とメダルを受けとった。",
    },
    {
      title: "薬づくりへ",
      body: "性ホルモンの研究は、コルチゾンという薬を大量に作ることに大きく役立った。",
    },
  ],
  impact: {
    lead: "ホルモンをとり出して形を調べた研究は、ホルモンの薬づくりにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "純粋な結晶としてとり出したホルモン",
        value: "1929年・1931年・1934年",
        note: "エストロン、アンドロステロン、プロゲステロン。",
        source: {
          label: "NobelPrize.org「Adolf Butenandt – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1939/butenandt/biographical/",
        },
      },
      {
        label: "コルチゾンの大量生産",
        value: "大きく役立った",
        note: "性ホルモンの研究が、コルチゾンを大量に作ることに役立った。",
        source: {
          label: "NobelPrize.org「Adolf Butenandt – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1939/butenandt/biographical/",
        },
      },
    ],
    moneyNote:
      "ホルモンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "中学理科（動物の体のつくりとはたらき）",
      href: "/learn/chu-rika",
    },
    { label: "ヴィンダウス（先生）", href: "/learn/nobel/windaus" },
    { label: "ルジチカ（同じ年の受賞）", href: "/learn/nobel/ruzicka" },
    { label: "ドイジー（エストロン）", href: "/learn/nobel/doisy" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Adolf Butenandt – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1939/butenandt/facts/",
    },
    {
      label: "NobelPrize.org「Adolf Butenandt – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1939/butenandt/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

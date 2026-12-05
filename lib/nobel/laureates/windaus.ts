import type { NobelLaureate } from "../types";

// アドルフ・ヴィンダウス（1928年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1928年の summary）で確かめた（2026-12-05）。
// エルゴステロールと紫外線、くる病の話は facts だけにあるので、そのとおりに書く。
// 亡くなった場所は facts だけなので書かない。ビタミンDのつくりや、紫外線をあてる条件は読んだページにないので書かない。

export const WINDAUS: NobelLaureate = {
  id: "windaus",
  group: "world",
  name: "アドルフ・ヴィンダウス",
  reading: "あどるふ・ゔぃんだうす",
  nameEn: "Adolf Otto Reinhold Windaus",
  year: 1928,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for the services rendered through his research into the constitution of the sterols and their connection with the vitamins",
  motivationJa:
    "ステロールという物質のつくりと、ビタミンとのつながりを調べた研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "コレステロールのなかま「ステロール」を研究した人。エルゴステロールという物質に紫外線があたると、ビタミンDができることを示した。",
  photo: {
    src: "/media/nobel/windaus.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "アドルフ・ヴィンダウス（1928年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Adolf_Windaus.jpg",
    },
  },
  data: [
    ["生まれ", "1876年12月25日、ドイツのベルリン"],
    ["亡くなった日", "1959年6月9日"],
    ["受賞", "1928年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ゲッティンゲン大学"],
    [
      "学び",
      "フライブルクとベルリンで医学を学び、化学にうつる（1899〜1900年 博士）",
    ],
    [
      "しごと",
      "1913年 インスブルック大学の教授、1915年から1944年まで ゲッティンゲン大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "コレステロールは、体の細胞の大切な材料で、体の中のいろいろなはたらきにかかわる。けれど、そのつくりはよくわかっていなかった。",
      fig: "windaus-sterol",
    },
    {
      title: "どう考えたか",
      body: "ヴィンダウスは、1901年からコレステロールと、そのなかまの「ステロール」を研究した。1919年には、コレステロールを胆汁酸のなかまの物質にかえて、ステロールと胆汁酸が近いなかまであることを示した。",
      fig: "windaus-family",
    },
    {
      title: "どう確かめられたか",
      body: "ビタミンDが足りないと、骨が弱くなる「くる病」になる。ヴィンダウスは、エルゴステロールというステロールに紫外線があたると、ビタミンDができることを示した。",
      fig: "windaus-uv",
    },
  ],
  stories: [
    {
      title: "医学から化学へ",
      body: "はじめは医学を学んでいたが、ベルリンで化学者エミール・フィッシャーの講義を聞いて、化学に強くひかれた。博士論文は、ジギタリスという植物にふくまれる、心臓にはたらく物質の研究だった。",
    },
    {
      title: "ヒスタミンの発見",
      body: "なかまのクノープと、イミダゾールという形をもつ物質を研究し、体の中で大切なはたらきをする「ヒスタミン」を見つけた。",
    },
    {
      title: "親友ヴィーラント",
      body: "1927年に化学賞を受けたヴィーラントは、胆汁酸を研究した親友だった。教え子のブーテナントも、のちにノーベル賞を受けた。",
    },
  ],
  impact: {
    lead: "ステロールとビタミンDの研究は、骨の病気「くる病」とビタミンのつながりを知る手がかりになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "コレステロールの研究の始まり",
        value: "1901年",
        note: "フライブルクで研究を始めた。",
        source: {
          label: "NobelPrize.org「Adolf Windaus – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1928/windaus/biographical/",
        },
      },
      {
        label: "アメリカでの共同研究",
        value: "1925年",
        note: "ニューヨークで、くる病をふせぐビタミンの研究に協力した。",
        source: {
          label: "NobelPrize.org「Adolf Windaus – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1928/windaus/biographical/",
        },
      },
    ],
    moneyNote:
      "ステロールの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    { label: "ヴィーラント（胆汁酸）", href: "/learn/nobel/wieland" },
    { label: "エミール・フィッシャー（糖）", href: "/learn/nobel/efischer" },
    {
      label: "ハンス・フィッシャー（ヘミンと葉緑素）",
      href: "/learn/nobel/hfischer",
    },
    { label: "ルジチカ（テルペンとホルモン）", href: "/learn/nobel/ruzicka" },
    { label: "ブーテナント（教え子）", href: "/learn/nobel/butenandt" },
    {
      label: "ディールス（セレンでコレステロールを調べた）",
      href: "/learn/nobel/diels",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1928」",
      url: "https://www.nobelprize.org/prizes/chemistry/1928/summary/",
    },
    {
      label: "NobelPrize.org「Adolf Windaus – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1928/windaus/facts/",
    },
    {
      label: "NobelPrize.org「Adolf Windaus – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1928/windaus/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

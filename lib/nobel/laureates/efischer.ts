import type { NobelLaureate } from "../types";

// エミール・フィッシャー（1902年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1902年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// フェニルヒドラジンを見つけた年は biographical「1874年」と facts「1877年」でちがうので、年は書かない。
// 「鍵と鍵穴」という言葉は読んだページにないので使わない（スピーチの「分子の形のわずかなちがいで、酵母がはたらかない」だけ）。
// 家族の不幸（息子の死など）は子どもも読むページなので書かない。授賞式に出たかは書かない。

export const EFISCHER: NobelLaureate = {
  id: "efischer",
  group: "world",
  name: "エミール・フィッシャー",
  reading: "えみーる・ふぃっしゃー",
  nameEn: "Hermann Emil Fischer",
  year: 1902,
  field: "chemistry",
  share: 1,
  motivationEn:
    "in recognition of the extraordinary services he has rendered by his work on sugar and purine syntheses",
  motivationJa:
    "糖とプリンを人工的につくる研究の大きな功績をたたえて（単独受賞）",
  living: false,
  hitokoto:
    "ブドウ糖などの糖や、カフェインのなかまの「プリン」を実験室で次々につくり、そのつくり（構造）を明らかにした人。生き物の体の化学、生化学の土台をきずいた。",
  photo: {
    src: "/media/nobel/efischer.jpg",
    width: 371,
    height: 556,
    alt: "めがねとあごひげの男性の白黒の肖像",
    caption: "エミール・フィッシャー（1895年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "Atelier Victoria（ベルリン）",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Hermann_Emil_Fischer_c1895_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1852年10月9日、ドイツのオイスキルヒェン（ケルンの近く）"],
    ["亡くなった日", "1919年7月15日、ベルリン"],
    ["受賞", "1902年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ベルリン大学"],
    [
      "学び",
      "1871年 ボン大学、1872年 シュトラスブルク大学（バイヤーのもと）。1874年 博士",
    ],
    [
      "しごと",
      "1881年 エルランゲン大学、1888年 ヴュルツブルク大学、1892年 ベルリン大学の化学の教授（1919年まで）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ブドウ糖や果糖など、生き物にとって大切な糖は、どんなつくりをしているのか。よく似た糖がたくさんあり、それぞれの分子のつくりは、まだはっきりしていなかった。",
      fig: "efischer-sugars",
    },
    {
      title: "どう考えたか",
      body: "フィッシャーは、自分で見つけたフェニルヒドラジンという物質を使って、糖を見分けやすい形に変え、つくりを調べた。1890年にはグリセロールからブドウ糖・果糖・マンノースを人工的につくり、1891〜1894年には、知られていたすべての糖の立体的な形を明らかにした。",
      fig: "efischer-make",
    },
    {
      title: "どう確かめられたか",
      body: "授賞式のスピーチによると、フィッシャーは約30種の糖をつくった。さらに、尿酸やカフェインなどが「プリン」という同じ骨組みをもつことを示し、プリンのなかま約150種をつくった（プリンそのものは1898年につくった）。スピーチは、ほんの少し形のちがう糖には酵母がはたらかないことから、分子の形が大切だと説明している。",
      fig: "efischer-purine",
    },
  ],
  stories: [
    {
      title: "家業より化学",
      body: "父は材木の商売をつがせたかったが、フィッシャーは自然科学を学びたかった。父は1871年、ボン大学で化学を学ばせた。",
    },
    {
      title: "お茶とコーヒーの成分",
      body: "エルランゲン大学のころ、お茶やコーヒー、カカオのおもな成分を調べ、カフェインやテオブロミンのつくりを確かめて、人工的につくった。",
    },
    {
      title: "たんぱく質へ",
      body: "1899年から1908年には、たんぱく質のもとになるアミノ酸をつないで、ペプチドを人工的につくった。最後には、18個のアミノ酸がつながったものまでつくった。",
    },
    {
      title: "会社より大学",
      body: "1883年、化学会社BASFから研究所長にならないかと言われたが、大学での研究をえらんだ。",
    },
  ],
  impact: {
    lead: "糖・プリン・たんぱく質の研究は、生き物の体の化学を理解する土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "つくった糖",
        value: "約30種",
        note: "授賞式のスピーチは、ブドウ糖と果糖をふくむ約30種の糖をつくったとのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1902年 化学賞）",
          url: "https://www.nobelprize.org/prizes/chemistry/1902/ceremony-speech/",
        },
      },
      {
        label: "プリンのなかま",
        value: "約150種",
        note: "フィッシャーの研究でつくられたプリンのなかまは約150種にのぼる。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1902年 化学賞）",
          url: "https://www.nobelprize.org/prizes/chemistry/1902/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "糖やプリンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と栄養）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・糖とたんぱく質）", href: "/learn/ko-rika" },
    { label: "ファント・ホッフ（立体化学）", href: "/learn/nobel/vanthoff" },
    { label: "ブフナー（細胞のない発酵）", href: "/learn/nobel/buchner" },
    {
      label: "ヴィンダウス（ステロールとビタミンD）",
      href: "/learn/nobel/windaus",
    },
    { label: "ワールブルク（呼吸酵素）", href: "/learn/nobel/warburg" },
    { label: "ハース（糖の形）", href: "/learn/nobel/haworth" },
    {
      label: "ディールス（ベルリン大学での教え子・ジエン合成）",
      href: "/learn/nobel/diels",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1902」",
      url: "https://www.nobelprize.org/prizes/chemistry/1902/summary/",
    },
    {
      label: "NobelPrize.org「Emil Fischer – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1902/fischer/facts/",
    },
    {
      label: "NobelPrize.org「Emil Fischer – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1902/fischer/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1902年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1902/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

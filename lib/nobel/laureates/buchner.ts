import type { NobelLaureate } from "../types";

// エドゥアルト・ブフナー（1907年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1907年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 「砂ですりつぶした」「チマーゼと名づけた」は読んだページにないので書かない（biographical「すりつぶす」、スピーチ「しぼった汁」まで）。
// 亡くなった事情は、子どもも読むので「第一次世界大戦中、ルーマニアで」とだけ書く。授賞式に出たかは書かない（1907年の式は取りやめ）。

export const BUCHNER: NobelLaureate = {
  id: "buchner",
  group: "world",
  name: "エドゥアルト・ブフナー",
  reading: "えどぅあると・ぶふなー",
  nameEn: "Eduard Buchner",
  year: 1907,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his biochemical researches and his discovery of cell-free fermentation",
  motivationJa:
    "生化学の研究と、生きた細胞のない発酵の発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "生きた酵母がいなくても、酵母からしぼった汁だけで、糖からアルコールができることを示した人。発酵は「生き物の力」ではなく、細胞がつくる物質（酵素）のはたらきだとわかった。",
  photo: {
    src: "/media/nobel/buchner.jpg",
    width: 400,
    height: 649,
    alt: "白い髪とあごひげの男性の白黒の肖像。下にサイン",
    caption: "エドゥアルト・ブフナー（1907年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Nobel Foundation",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:E._Buchner.jpg",
    },
  },
  data: [
    ["生まれ", "1860年5月20日、ドイツのミュンヘン"],
    [
      "亡くなった日",
      "1917年8月13日、ルーマニアのフォクシャニ（第一次世界大戦中）",
    ],
    ["受賞", "1907年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ベルリン農業大学"],
    [
      "学び",
      "ミュンヘン大学（化学はバイヤー、植物学はネーゲリのもと）。1888年 博士",
    ],
    [
      "しごと",
      "キール大学、1896年 テュービンゲン大学、1898年 ベルリン農業大学の教授。のちブレスラウ大学、ヴュルツブルク大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "酵母は、糖からアルコールをつくる（アルコール発酵）。それまでは、発酵には生きた酵母の細胞が必要で、発酵は「生きていることのあらわれ」だと考えられていた。授賞式のスピーチによると、パスツールも、酵母がつくる発酵の物質を取り出せなかった。",
      fig: "buchner-before",
    },
    {
      title: "どう考えたか",
      body: "ブフナーは、酵母の細胞をすりつぶして、しぼった汁を取り出した。この汁には、生きた酵母は入っていない。1893年に最初の実験をしたが、いったん中断し、1896年に兄ハンスのいる研究所で研究を再開した。",
      fig: "buchner-juice",
    },
    {
      title: "どう確かめられたか",
      body: "1897年、生きた酵母のいない汁に糖の液をまぜると、アルコールができた。発酵は生きた細胞そのものではなく、細胞がつくる「酵素」という物質が起こしていると考えた。細胞をこわしても、発酵の物質はのこっていたのだ。",
      fig: "buchner-enzyme",
    },
  ],
  stories: [
    {
      title: "10歳上の兄",
      body: "1872年に父が亡くなったあと、10歳上の兄ハンスが、ブフナーが学校で学べるようにした。最初の論文（1885年、発酵と酸素）も、兄の指導を受けた研究だった。",
    },
    {
      title: "「何も出ない」と言われて",
      body: "1893年、酵母の細胞をこわす最初の実験をしたが、研究室の委員会は「何も得られない」と判断し、研究は3年間止まった。",
    },
    {
      title: "兄との共著",
      body: "1903年、兄ハンスたちと、酵母の汁による発酵について本を書いた。兄はのちに細菌学者として知られるようになった。",
    },
  ],
  impact: {
    lead: "生きた細胞の外でも、からだの化学反応が起こせるとわかったことは、生化学の大きな一歩になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "発見の年",
        value: "1897年",
        note: "酵母のエキス（生きた酵母をふくまない）が、糖の液からアルコールをつくれることを見つけた。",
        source: {
          label: "NobelPrize.org「Eduard Buchner – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1907/buchner/facts/",
        },
      },
      {
        label: "研究が止まった期間",
        value: "3年",
        note: "1893年の最初の実験のあと、研究は3年間中断した。",
        source: {
          label: "NobelPrize.org「Eduard Buchner – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1907/buchner/biographical/",
        },
      },
    ],
    moneyNote:
      "細胞のない発酵の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と酵素）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・酵素のはたらき）", href: "/learn/ko-rika" },
    {
      label: "エミール・フィッシャー（糖の化学）",
      href: "/learn/nobel/efischer",
    },
    { label: "ハーデン（発酵と補酵素）", href: "/learn/nobel/harden" },
    { label: "サムナー（酵素を結晶にした）", href: "/learn/nobel/sumner" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1907」",
      url: "https://www.nobelprize.org/prizes/chemistry/1907/summary/",
    },
    {
      label: "NobelPrize.org「Eduard Buchner – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1907/buchner/facts/",
    },
    {
      label: "NobelPrize.org「Eduard Buchner – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1907/buchner/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1907年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1907/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

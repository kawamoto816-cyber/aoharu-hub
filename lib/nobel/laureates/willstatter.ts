import type { NobelLaureate } from "../types";

// リヒャルト・ヴィルシュテッター（1915年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1915年の summary）で確かめた（2026-12-05）。
// 「クロロフィルa・b」の名前と構造の細かい話は読んだページにないので、facts の「2種類のまざりもの」と書く。
// 1924年の引退と1938年のスイスへの亡命は、biographical の言い方（反ユダヤ主義への抗議、ゲシュタポから逃れる）を、子ども向けにやさしく書く。

export const WILLSTATTER: NobelLaureate = {
  id: "willstatter",
  group: "world",
  name: "リヒャルト・ヴィルシュテッター",
  reading: "りひゃると・ゔぃるしゅてったー",
  nameEn: "Richard Martin Willstätter",
  year: 1915,
  field: "chemistry",
  share: 1,
  motivationEn: "for his researches on plant pigments, especially chlorophyll",
  motivationJa:
    "植物の色素、とくに葉緑素（クロロフィル）の研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "葉っぱを緑に見せる色素「葉緑素（クロロフィル）」を調べ、マグネシウムが欠かせないことを示した人。花や果物の色素（アントシアニン）も研究した。",
  photo: {
    src: "/media/nobel/willstatter.jpg",
    width: 400,
    height: 582,
    alt: "あごひげの男性の白黒の肖像写真",
    caption: "リヒャルト・ヴィルシュテッター（1912年）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Richard_Willst%C3%A4tter.jpg",
    },
  },
  data: [
    ["生まれ", "1872年8月13日、ドイツのカールスルーエ"],
    ["亡くなった日", "1942年8月3日、スイスのロカルノの近く"],
    ["受賞", "1915年 ノーベル化学賞（単独受賞）"],
    [
      "受賞のときの所属",
      "カイザー・ヴィルヘルム化学研究所（ベルリン・ダーレム）、ベルリン大学",
    ],
    ["学び", "ミュンヘン大学で、バイヤーのもとで化学を学ぶ"],
    [
      "しごと",
      "1902年 ミュンヘン大学の員外教授、1905年 チューリッヒの連邦工科大学、1912年 ベルリン・ダーレムの研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "葉っぱが緑に見えるのは、葉緑素（クロロフィル）という色素があるからだ。では、葉緑素はどんな物質でできているのか。植物の種類によってちがうのか。",
      fig: "willstatter-leaf",
    },
    {
      title: "どう考えたか",
      body: "ヴィルシュテッターは、1906年から1914年まで、葉緑素の化学的なつくりを調べた。いろいろな植物の葉緑素は同じものだが、2種類のまざりものだとわかり、それぞれを純粋な形で取り出した。",
      fig: "willstatter-two",
    },
    {
      title: "どう確かめられたか",
      body: "葉緑素のつくりには、マグネシウムが欠かせないことを示した。また、葉緑素と、血液の赤血球にあるヘモグロビンとの関係も指摘した。",
      fig: "willstatter-mg",
    },
  ],
  stories: [
    {
      title: "花や果物の色",
      body: "1912年ごろからは、花や果物の色のもとになる色素「アントシアニン」を研究した。",
    },
    {
      title: "若いころのアルカロイド研究",
      body: "若いころは、植物にふくまれる物質（アルカロイド）のつくりを調べ、人工的につくる研究をした。のちには酵素のはたらきや、光合成の研究にも取り組んだ。",
    },
    {
      title: "スイスでのさいご",
      body: "ユダヤ人への差別が強まったことに抗議して、1924年に大学をやめた。1938年には、弟子の助けを借りて、ドイツからスイスへのがれた。さいごの3年間は、スイスで自分の伝記を書いてすごした。",
    },
  ],
  impact: {
    lead: "葉緑素の研究は、光合成のしくみを化学で理解するための土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "葉緑素の研究",
        value: "1906〜1914年",
        note: "葉緑素の化学的なつくりを調べた期間。",
        source: {
          label: "NobelPrize.org「Richard Willstätter – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1915/willstatter/facts/",
        },
      },
      {
        label: "葉緑素の種類",
        value: "2種類",
        note: "いろいろな植物の葉緑素は同じもので、2種類のまざりものだとわかった。",
        source: {
          label: "NobelPrize.org「Richard Willstätter – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1915/willstatter/facts/",
        },
      },
    ],
    moneyNote:
      "葉緑素の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光合成）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・光合成）", href: "/learn/ko-rika" },
    {
      label: "エミール・フィッシャー（生き物の体の化学）",
      href: "/learn/nobel/efischer",
    },
    {
      label: "ヴィーラント（ミュンヘンでのあとつぎ・胆汁酸）",
      href: "/learn/nobel/wieland",
    },
    {
      label: "ハンス・フィッシャー（ヘミンと葉緑素）",
      href: "/learn/nobel/hfischer",
    },
    { label: "クーン（教え子）", href: "/learn/nobel/kuhn" },
    { label: "サムナー（酵素を結晶にした）", href: "/learn/nobel/sumner" },
    {
      label: "ロビンソン（植物の色素とアルカロイド）",
      href: "/learn/nobel/robinson",
    },
    {
      label: "カルヴィン（光合成の炭素の道すじ）",
      href: "/learn/nobel/calvin",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1915」",
      url: "https://www.nobelprize.org/prizes/chemistry/1915/summary/",
    },
    {
      label: "NobelPrize.org「Richard Willstätter – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1915/willstatter/facts/",
    },
    {
      label: "NobelPrize.org「Richard Willstätter – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1915/willstatter/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

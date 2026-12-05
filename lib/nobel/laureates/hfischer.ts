import type { NobelLaureate } from "../types";

// ハンス・フィッシャー（1930年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-05）。1930年の summary は取得できなかった。
// 「ポルフィリン」という言葉、ヘミンのくわしい構造、合成の方法は読んだページにないので書かない。
// 亡くなった理由は読んだページにないので書かない。エミール・フィッシャーとの血のつながりは書かない（ページにない）。

export const HFISCHER: NobelLaureate = {
  id: "hfischer",
  group: "world",
  name: "ハンス・フィッシャー",
  reading: "はんす・ふぃっしゃー",
  nameEn: "Hans Fischer",
  year: 1930,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his researches into the constitution of haemin and chlorophyll and especially for his synthesis of haemin",
  motivationJa:
    "ヘミンと葉緑素のつくりの研究、とくにヘミンの合成に対して（単独受賞）",
  living: false,
  hitokoto:
    "血の赤い色素のもと「ヘム」のつくりを明らかにし、1929年にヘミンを人の手で合成した人。葉の緑の色素、葉緑素も研究した。",
  photo: {
    src: "/media/nobel/hfischer.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "ハンス・フィッシャー（1930年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Hans_Fischer_(Nobel).jpg",
    },
  },
  data: [
    ["生まれ", "1881年7月27日、ドイツのヘヒスト"],
    ["亡くなった日", "1945年3月31日、ドイツのミュンヘン"],
    ["受賞", "1930年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ミュンヘン工科大学"],
    [
      "学び",
      "1904年 マールブルク大学で化学の学位、1908年 ミュンヘンで医学博士",
    ],
    [
      "しごと",
      "1916年 インスブルック大学の教授（ヴィンダウスのあと）、1918年 ウィーン大学、1921年 ミュンヘン工科大学の教授（ヴィーラントのあと）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "血の中で酸素を運ぶヘモグロビンは、たんぱく質のグロビンと、「ヘム」という部分でできている。植物の光合成で大切な葉緑素も色素だ。これらの色素は、どんなつくりなのだろうか。",
      fig: "hfischer-question",
    },
    {
      title: "どう考えたか",
      body: "フィッシャーは、血や胆汁、葉の色素のつくりと、「ピロール」という物質の化学を研究した。天然の色素を、人の手でつくることを目指した。",
      fig: "hfischer-map",
    },
    {
      title: "どう確かめられたか",
      body: "ヘムの部分がどんな組み立てになっているかを明らかにし、1929年、ヘミンを人の手で合成することに成功した。胆汁の色素ビリルビンの合成も、とくに大切な成果とされる。",
      fig: "hfischer-synth",
    },
  ],
  stories: [
    {
      title: "化学と医学を同時に",
      body: "ローザンヌとマールブルクの大学で、化学と医学を同時に学んだ。化学の学位と医学博士の両方をもつ。",
    },
    {
      title: "受賞者のあとをつぐ",
      body: "インスブルック大学ではヴィンダウスのあとを、ミュンヘン工科大学ではヴィーラントのあとをついで教授になった。ベルリンではエミール・フィッシャーのもとでも働いた。",
    },
  ],
  impact: {
    lead: "血と葉の色素の研究は、生き物の体の中ではたらく大切な物質を知る土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ヘミンの合成",
        value: "1929年",
        note: "血の色素のもとを、人の手でつくった。",
        source: {
          label: "NobelPrize.org「Hans Fischer – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1930/fischer/facts/",
        },
      },
      {
        label: "ミュンヘン工科大学の教授",
        value: "1921年から",
        note: "亡くなるまで有機化学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Hans Fischer – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1930/fischer/biographical/",
        },
      },
    ],
    moneyNote:
      "色素の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（血液と光合成）", href: "/learn/chu-rika" },
    { label: "ヴィルシュテッター（葉緑素）", href: "/learn/nobel/willstatter" },
    { label: "エミール・フィッシャー（糖）", href: "/learn/nobel/efischer" },
    { label: "ワールブルク（呼吸酵素）", href: "/learn/nobel/warburg" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Hans Fischer – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1930/fischer/facts/",
    },
    {
      label: "NobelPrize.org「Hans Fischer – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1930/fischer/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { NobelLaureate } from "../types";

// ゲオルク・ド・ヘヴェシー（1943年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1943年の summary）で確かめた（2026-12-05）。
// 戦争・政治のことは書かない。動物を使った実験のくわしいことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は1913年ごろの肖像（パブリックドメイン）。

export const HEVESY: NobelLaureate = {
  id: "hevesy",
  group: "world",
  name: "ゲオルク・ド・ヘヴェシー",
  reading: "げおるく・ど・へゔぇしー",
  nameEn: "George de Hevesy",
  year: 1943,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his work on the use of isotopes as tracers in the study of chemical processes",
  motivationJa:
    "化学変化を調べるときに、同位体を目じるし（トレーサー）として使う研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "放射線を出す同位体を「目じるし」にして、物質が植物や体の中をどう動くかを追いかける方法を開いた人。元素ハフニウムの発見にも関わった。",
  photo: {
    src: "/media/nobel/hevesy.jpg",
    width: 400,
    height: 545,
    alt: "口ひげの若い男性の白黒の肖像写真",
    caption: "ゲオルク・ド・ヘヴェシー（1913年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:George_de_Hevesy.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1885年8月1日、オーストリア＝ハンガリーのブダペスト（いまのハンガリー）",
    ],
    ["亡くなった日", "1966年7月5日"],
    ["受賞", "1943年 ノーベル化学賞（単独受賞、1944年に授与）"],
    ["受賞のときの所属", "ストックホルム大学（スウェーデン）"],
    ["学び", "ブダペスト大学、ベルリン工科大学、1908年 フライブルク大学で博士"],
    [
      "しごと",
      "マンチェスターでラザフォードのもとで学ぶ、1920年からコペンハーゲンのボーアの研究所、1926年 フライブルク大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生きものがどうはたらいているかを知るには、いろいろな元素が、体や植物の中でどう動くかを追いかけることが大切だ。では、どうやって追いかければいいのだろうか。",
      fig: "hevesy-question",
    },
    {
      title: "どう考えたか",
      body: "1913年、ヘヴェシーは、ラジウムの同位体を鉛から分けようとして失敗した。そこで逆に、放射線を出すその同位体を使えば、鉛に「目じるし」をつけられると気づいた。",
      fig: "hevesy-mark",
    },
    {
      title: "どう確かめられたか",
      body: "1923年、この方法を使った最初の研究を発表した。1934年からは、目じるしをつけた原子を使って、植物や動物の体のはたらきを調べた。この方法は、化学と生物学で大切な役割を果たすようになった。",
      fig: "hevesy-trace",
    },
  ],
  stories: [
    {
      title: "ハフニウムの発見",
      body: "1923年、コペンハーゲンで、コスターとともに新しい元素ハフニウムを見つけた。",
    },
    {
      title: "ラザフォードのもとで",
      body: "1910年、イギリスのマンチェスターでラザフォードのもとで学び、放射線をあつかう化学を始めた。",
    },
    {
      title: "次の年にわたされた賞",
      body: "1943年の化学賞は、その年の選考では決まらず、次の1944年にヘヴェシーに授与された。",
    },
  ],
  impact: {
    lead: "同位体を目じるしにする方法は、化学や生物学、医学で広く使われるようになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "トレーサーの最初の研究",
        value: "1923年",
        note: "同位体を目じるしにした最初の研究を発表した。",
        source: {
          label: "NobelPrize.org「George de Hevesy – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1943/hevesy/facts/",
        },
      },
      {
        label: "見つけた元素",
        value: "ハフニウム（1923年）",
        note: "コスターとともにコペンハーゲンで見つけた。",
        source: {
          label: "NobelPrize.org「George de Hevesy – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1943/hevesy/biographical/",
        },
      },
    ],
    moneyNote:
      "トレーサーの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・同位体）", href: "/learn/ko-rika" },
    { label: "ラザフォード（先生）", href: "/learn/nobel/rutherford" },
    { label: "ボーア（コペンハーゲンの研究所）", href: "/learn/nobel/bohr" },
    { label: "ソディ（同位体）", href: "/learn/nobel/soddy" },
    {
      label: "カルヴィン（放射性の炭素で光合成を追う）",
      href: "/learn/nobel/calvin",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1943」",
      url: "https://www.nobelprize.org/prizes/chemistry/1943/summary/",
    },
    {
      label: "NobelPrize.org「George de Hevesy – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1943/hevesy/facts/",
    },
    {
      label: "NobelPrize.org「George de Hevesy – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1943/hevesy/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { NobelLaureate } from "../types";

// イレーヌ・ジョリオ＝キュリー（1935年 化学賞、夫フレデリック・ジョリオと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1935年の summary）で確かめた（2026-12-05）。
// 戦争・政治・原子力の仕事のことは書かない。

export const JOLIOTCURIE: NobelLaureate = {
  id: "joliotcurie",
  group: "world",
  name: "イレーヌ・ジョリオ＝キュリー",
  reading: "いれーぬ・じょりお＝きゅりー",
  nameEn: "Irène Joliot-Curie",
  year: 1935,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "in recognition of their synthesis of new radioactive elements",
  motivationJa:
    "新しい放射性元素を人工的に作ったことに対して（夫フレデリック・ジョリオと半分ずつ）",
  living: false,
  hitokoto:
    "夫のフレデリック・ジョリオといっしょに、はじめて放射性元素を人工的に作った人。母はマリー・キュリー、父はピエール・キュリーで、親子2代でノーベル賞を受けた。",
  photo: {
    src: "/media/nobel/joliotcurie.jpg",
    width: 283,
    height: 380,
    alt: "女性の白黒の肖像写真",
    caption: "イレーヌ・ジョリオ＝キュリー（1935年）",
    credit: {
      via: "Wikimedia Commons（ウェルカム・コレクション）",
      author: "Harcourt",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Ir%C3%A8ne_Joliot-Curie_Harcourt.jpg",
    },
  },
  data: [
    ["生まれ", "1897年9月12日、フランスのパリ"],
    ["亡くなった日", "1956年3月17日、フランスのパリ"],
    ["受賞", "1935年 ノーベル化学賞（夫フレデリック・ジョリオと半分ずつ）"],
    ["受賞のときの所属", "ラジウム研究所（パリ）"],
    ["学び", "パリ大学理学部（1925年 博士）"],
    ["しごと", "1937年 パリ大学理学部の教授、1946年 ラジウム研究所の所長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ラジウムのように、放射線を出す元素（放射性元素）が自然の中にあることは知られていた。では、人の手で放射性元素を作ることはできるのだろうか。",
      fig: "joliotcurie-question",
    },
    {
      title: "どう考えたか",
      body: "1934年、イレーヌとフレデリックは、アルミニウムのうすい板にアルファ粒子（ヘリウムの原子核）をあてた。すると、霧箱という装置の中に、新しい種類の放射線のあとがあらわれた。",
      fig: "joliotcurie-alpha",
    },
    {
      title: "どう確かめられたか",
      body: "アルファ粒子をあてるのをやめても、アルミニウムからは放射線が出つづけた。アルミニウムの原子が、放射線を出すリン（リンの放射性同位体）に変わっていたのだ。歴史上はじめて、放射性元素が人工的に作られた。",
      fig: "joliotcurie-phosphorus",
    },
  ],
  stories: [
    {
      title: "親子2代のノーベル賞",
      body: "父ピエール・キュリーと母マリー・キュリーも、ノーベル賞を受けている。イレーヌは、両親がつくったラジウム研究所で研究した。",
    },
    {
      title: "夫婦で研究",
      body: "1926年に、フレデリック・ジョリオと結婚し、2人で研究を続けた。娘のエレーヌと、息子のピエールがいる。",
    },
    {
      title: "女性の地位のために",
      body: "女性が社会で活躍し、学ぶことにも強い関心をもち、そのための団体にも参加した。",
    },
  ],
  impact: {
    lead: "人工放射能の発見は、人の手で新しい放射性元素を作る道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "人工放射能の発見",
        value: "1934年",
        note: "アルミニウムが、放射線を出すリンに変わった。",
        source: {
          label: "NobelPrize.org「Irène Joliot-Curie – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1935/joliot-curie/facts/",
        },
      },
      {
        label: "博士論文",
        value: "1925年",
        note: "ポロニウムのアルファ線についての研究。",
        source: {
          label: "NobelPrize.org「Irène Joliot-Curie – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1935/joliot-curie/biographical/",
        },
      },
    ],
    moneyNote:
      "人工放射能の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
    { label: "マリー・キュリー（母）", href: "/learn/nobel/curie" },
    { label: "ラザフォード（原子核）", href: "/learn/nobel/rutherford" },
    { label: "チャドウィック（中性子）", href: "/learn/nobel/chadwick" },
    { label: "ローレンス（サイクロトロン）", href: "/learn/nobel/lawrence" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1935」",
      url: "https://www.nobelprize.org/prizes/chemistry/1935/summary/",
    },
    {
      label: "NobelPrize.org「Irène Joliot-Curie – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1935/joliot-curie/facts/",
    },
    {
      label: "NobelPrize.org「Irène Joliot-Curie – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1935/joliot-curie/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

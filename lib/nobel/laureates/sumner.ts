import type { NobelLaureate } from "../types";

// ジェームズ・サムナー（1946年 化学賞、半分。のこり半分はノースロップとスタンリー）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1946年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。けがのことは「事故で左腕を失った」とだけ短く書く。戦争のことは書かない。
// 写真は1946年の肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、撮影者不明）。

export const SUMNER: NobelLaureate = {
  id: "sumner",
  group: "world",
  name: "ジェームズ・サムナー",
  reading: "じぇーむず・さむなー",
  nameEn: "James Batcheller Sumner",
  year: 1946,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for his discovery that enzymes can be crystallized",
  motivationJa:
    "酵素を結晶にできることを発見したことに対して（半分。のこり半分はノースロップとスタンリー）",
  living: false,
  hitokoto:
    "ある豆から、酵素「ウレアーゼ」を結晶としてとり出し、酵素がタンパク質でできていることを示した人。はじめはほとんど信じてもらえなかった。",
  photo: {
    src: "/media/nobel/sumner.jpg",
    width: 280,
    height: 396,
    alt: "白衣を着た男性の白黒の肖像写真",
    caption: "ジェームズ・サムナー（1946年）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:James_Batcheller_Sumner.jpg",
    },
  },
  data: [
    ["生まれ", "1887年11月19日、アメリカのマサチューセッツ州カントン"],
    ["亡くなった日", "1955年8月12日"],
    ["受賞", "1946年 ノーベル化学賞（ノースロップ、スタンリーとともに。半分）"],
    ["受賞のときの所属", "コーネル大学（アメリカ）"],
    ["学び", "ハーバード大学（1910年 卒業、1914年 生化学の博士）"],
    [
      "しごと",
      "1914年 コーネル大学医学部の助教授、1929年 コーネル大学の生化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "19世紀の終わりには、体の中の化学変化は、細胞がつくる「酵素」という物質が進めていることがわかってきた。しかし、酵素を純粋な形でとり出す方法はわからなかった。",
      fig: "sumner-question",
    },
    {
      title: "どう考えたか",
      body: "サムナーは、それまでだれもできなかった、酵素を純粋な形でとり出すことにいどんだ。ねらったのは、尿素をアンモニアと二酸化炭素に分ける酵素「ウレアーゼ」だった。",
      fig: "sumner-urease",
    },
    {
      title: "どう確かめられたか",
      body: "1926年、ある種類の豆から、はたらきの強い結晶をとり出すことに成功した。研究を続けて、この結晶が純粋なウレアーゼで、ウレアーゼがタンパク質であることを示した。",
      fig: "sumner-crystal",
    },
  ],
  stories: [
    {
      title: "妻に電話",
      body: "結晶ができたとき、電話で妻に「最初の酵素を結晶にした」と伝えた、と本人が書きのこしている。",
    },
    {
      title: "信じてもらえなかった発見",
      body: "1926年の発見は、はじめはほとんどの生化学者に無視されたり、信じてもらえなかったりした。のちにノースロップがほかの酵素も結晶にして、サムナーの方法がほかの酵素にも使えることがはっきりした。",
    },
    {
      title: "あきらめなかった化学",
      body: "17歳のときの事故で左腕の肘から下を失った。先生から、化学より法律の道をすすめられたが、化学を続けた。テニスやスキー、スケートなどのスポーツにも打ちこんだ。",
    },
  ],
  impact: {
    lead: "酵素を結晶にできると示したことで、酵素がタンパク質だとわかり、酵素の研究が大きく進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ウレアーゼの結晶",
        value: "1926年",
        note: "ある種類の豆から、はたらきの強い結晶をとり出した。",
        source: {
          label: "NobelPrize.org「James B. Sumner – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1946/sumner/facts/",
        },
      },
      {
        label: "わかったこと",
        value: "酵素はタンパク質",
        note: "結晶が純粋なウレアーゼで、ウレアーゼがタンパク質であることを示した。",
        source: {
          label: "NobelPrize.org「James B. Sumner – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1946/sumner/facts/",
        },
      },
    ],
    moneyNote:
      "酵素の結晶化の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    {
      label: "ブフナー（細胞なしの発酵・酵素）",
      href: "/learn/nobel/buchner",
    },
    {
      label: "ヴィルシュテッター（酵素の研究）",
      href: "/learn/nobel/willstatter",
    },
    {
      label: "スヴェドベリ（ウプサラで研究した先）",
      href: "/learn/nobel/svedberg",
    },
    {
      label: "ノースロップ（ほかの酵素も結晶に・同じ年の受賞）",
      href: "/learn/nobel/northrop",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1946」",
      url: "https://www.nobelprize.org/prizes/chemistry/1946/summary/",
    },
    {
      label: "NobelPrize.org「James B. Sumner – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1946/sumner/facts/",
    },
    {
      label: "NobelPrize.org「James B. Sumner – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1946/sumner/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

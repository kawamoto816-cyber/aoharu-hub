import type { NobelLaureate } from "../types";

// ハロルド・ユーリー（1934年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1934年の summary）で確かめた（2026-12-05）。
// 1940〜1945年の戦争中の研究は書かない。「生命の起源」の実験は読んだページにないので書かない。
// 亡くなった場所は facts だけなので書かない。

export const UREY: NobelLaureate = {
  id: "urey",
  group: "world",
  name: "ハロルド・ユーリー",
  reading: "はろるど・ゆーりー",
  nameEn: "Harold Clayton Urey",
  year: 1934,
  field: "chemistry",
  share: 1,
  motivationEn: "for his discovery of heavy hydrogen",
  motivationJa: "重い水素の発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "ふつうの水素の2倍の重さの水素「重水素」を見つけた人。のちには、昔の地球の気温や、惑星のなりたちも研究した。",
  photo: {
    src: "/media/nobel/urey.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "ハロルド・ユーリー（1934年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Urey.jpg",
    },
  },
  data: [
    ["生まれ", "1893年4月29日、アメリカのインディアナ州ウォーカートン"],
    ["亡くなった日", "1981年1月5日"],
    ["受賞", "1934年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "コロンビア大学"],
    [
      "学び",
      "モンタナ大学（1917年 動物学の学位）、カリフォルニア大学（1923年 化学の博士）",
    ],
    [
      "しごと",
      "1929年 コロンビア大学の准教授、1934年 教授、1945年 シカゴ大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "元素には、重さ（原子量）のちがう「同位体」という仲間がある。いちばん軽い元素の水素にも、重い仲間はあるのだろうか。",
      fig: "urey-question",
    },
    {
      title: "どう考えたか",
      body: "ユーリーは、水素の同位体がどのくらいあるかを計算した。そして1931年、液体の水素を少しずつ蒸発させて分けていき（分別蒸留）、重い水素を濃くする方法を考えた。",
      fig: "urey-distill",
    },
    {
      title: "どう確かめられたか",
      body: "1932年、液体の水素から、ふつうの水素の2倍の重さの水素がとり出された。これは「重水素」と名づけられた。重水素でできた水（重水）は、ふつうの水とちがう化学的な性質をもっていた。",
      fig: "urey-deuterium",
    },
  ],
  stories: [
    {
      title: "先生から研究者へ",
      body: "1911年に高校を出たあと、3年間いなかの学校で先生をした。それからモンタナ大学に入り、はじめは動物学を学んだ。",
    },
    {
      title: "ボーアの研究所へ",
      body: "1924年、デンマークのコペンハーゲンにある、ボーアの理論物理学研究所で1年間研究した。",
    },
    {
      title: "地球と惑星の研究",
      body: "のちには、昔の地球の気温をはかる方法や、惑星や地球のなりたちを化学で調べる研究をした。1952年には本『惑星』を書いた。",
    },
  ],
  impact: {
    lead: "重水素の発見は、同位体の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "重水素の重さ",
        value: "ふつうの水素の2倍",
        note: "1932年に液体の水素からとり出された。",
        source: {
          label: "NobelPrize.org「Harold C. Urey – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1934/urey/facts/",
        },
      },
      {
        label: "電気分解で分ける方法",
        value: "ウォッシュバーンと共同",
        note: "水素の同位体を、電気分解で分ける方法を開発した。",
        source: {
          label: "NobelPrize.org「Harold C. Urey – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1934/urey/biographical/",
        },
      },
    ],
    moneyNote:
      "重水素の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・同位体）", href: "/learn/ko-rika" },
    { label: "ソディ（同位体）", href: "/learn/nobel/soddy" },
    { label: "アストン（同位体の発見）", href: "/learn/nobel/aston" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1934」",
      url: "https://www.nobelprize.org/prizes/chemistry/1934/summary/",
    },
    {
      label: "NobelPrize.org「Harold C. Urey – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1934/urey/facts/",
    },
    {
      label: "NobelPrize.org「Harold C. Urey – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1934/urey/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

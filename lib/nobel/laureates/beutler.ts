import type { NobelLaureate } from "../types";

// ブルース・ボイトラー（2011年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2011年 生理学・医学賞の press release、ブルース・ボイトラーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const BEUTLER: NobelLaureate = {
  id: "beutler",
  group: "world",
  name: "ブルース・ボイトラー",
  reading: "ぶるーす・ぼいとらー",
  nameEn: "Bruce A. Beutler",
  year: 2011,
  field: "medicine",
  share: 1 / 4,
  motivationEn:
    "for their discoveries concerning the activation of innate immunity",
  motivationJa:
    "自然免疫のスイッチが入るしくみについての発見に対して（ジュール・ホフマンと4分の1ずつ。残りの2分の1はスタインマン）",
  living: true,
  hitokoto:
    "マウスで、細菌を感じとる免疫のセンサー（Toll 様受容体）を見つけた医学者。子どものころはたくさんの動物を育てた。",
  data: [
    ["生まれ", "1957年12月29日、アメリカのイリノイ州シカゴ"],
    ["受賞", "2011年 ノーベル生理学・医学賞（ホフマンと4分の1ずつ）"],
    ["受賞のときの所属", "テキサス大学サウスウェスタン医療センター、スクリプス研究所（アメリカ）"],
    ["学び", "1977年 19歳でシカゴ大学医学部に入学、1981年 医学の学位"],
    ["しごと", "テキサス大学サウスウェスタン医療センター、1983年からロックフェラー大学、1986年からテキサス大学サウスウェスタン医療センター、2011年から同センターの教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体には2つの守りがある。はじめに病原体と戦う「自然免疫」と、病原体を覚えてねらいうちする「獲得免疫」だ。自然免疫がどうやって病原体に気づくのか、2つの守りがどうつながるのかは、なぞだった。",
      fig: "imm-two",
    },
    {
      title: "どう考えたか",
      body: "1996年、ホフマンはショウジョウバエで、Toll という遺伝子がないと細菌やカビから身を守れないことを見つけた。1998年、ボイトラーはマウスで、よくにた受容体（Toll 様受容体）が細菌の成分を感じとるセンサーであることを示した。1973年、スタインマンは、獲得免疫のスイッチを入れる「樹状細胞」を見つけていた。",
      fig: "imm-sensor",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、よりよいワクチン、がんとたたかう免疫の力を高める方法、感染症や炎症の病気の予防や治療などにつながると書いている。",
      fig: "imm-use",
    },
  ],
  stories: [
    {
      title: "だれがやったの？",
      body: "とても小さいころ、初めて新しくつもった雪を見て「だれがやったの？」とたずねた。",
    },
    {
      title: "たくさんの動物",
      body: "子どものころ、イヌ、アヒル、ウサギ、ネズミ、カメレオン、熱帯魚、カメ、キンカチョウなどを育て、ふるまいを観察した。",
    },
    {
      title: "バッハの音楽",
      body: "15歳でバッハの「マタイ受難曲」を生で聞いて心をうたれ、合唱のレコードをあつめはじめた。",
    },
  ],
  impact: {
    lead: "免疫のスイッチの発見は、ワクチンや治療の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "Toll 様受容体",
        value: "1998年",
        note: "マウスで、細菌の成分を感じとる受容体を見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2011年10月3日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2011/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジュール・ホフマン（同じ年に受賞）", href: "/learn/nobel/jhoffmann" },
    { label: "ラルフ・スタインマン（同じ年に受賞）", href: "/learn/nobel/steinman" },
    { label: "ロルフ・ツィンカーナーゲル（免疫の研究）", href: "/learn/nobel/zinkernagel" },
    { label: "中学理科（体を守るしくみ）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2011年10月3日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2011/press-release/",
    },
    {
      label: "NobelPrize.org「Bruce A. Beutler – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2011/beutler/facts/",
    },
    {
      label: "NobelPrize.org「Bruce A. Beutler – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2011/beutler/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

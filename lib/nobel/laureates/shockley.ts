import type { NobelLaureate } from "../types";

// ウィリアム・ショックレー（1956年 物理学賞、3分の1。バーディーン、ブラッテンとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1956年の summary）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。戦争・軍の仕事、政治のことは書かない。
// 点接触型・接合型トランジスタのくわしいことは読んだページにないので書かない。
// 写真は1956年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団）。

export const SHOCKLEY: NobelLaureate = {
  id: "shockley",
  group: "world",
  name: "ウィリアム・ショックレー",
  reading: "うぃりあむ・しょっくれー",
  nameEn: "William Bradford Shockley",
  year: 1956,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their researches on semiconductors and their discovery of the transistor effect",
  motivationJa:
    "半導体の研究と、トランジスタ効果の発見に対して（バーディーン、ブラッテンとともに）",
  living: false,
  hitokoto:
    "電気の信号を大きくする小さな部品「トランジスタ」を、仲間がつくった半導体の増幅器を、さらに発展させた人の一人。",
  photo: {
    src: "/media/nobel/shockley.jpg",
    width: 400,
    height: 493,
    alt: "黒ぶちのめがねをかけた男性の白黒の肖像写真",
    caption: "ウィリアム・ショックレー（1956年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Shockley.jpg",
    },
  },
  data: [
    ["生まれ", "1910年2月13日、イギリスのロンドン"],
    ["亡くなった日", "1989年8月12日"],
    [
      "受賞",
      "1956年 ノーベル物理学賞（バーディーン、ブラッテンとともに。3分の1）",
    ],
    [
      "受賞のときの所属",
      "ベックマン・インスツルメンツ社 半導体研究所（アメリカ）",
    ],
    [
      "学び",
      "1932年 カリフォルニア工科大学、1936年 マサチューセッツ工科大学で博士",
    ],
    [
      "しごと",
      "1936〜1955年 ベル電話研究所、そのあとショックレー半導体研究所の所長、1963年 スタンフォード大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電話やラジオでは、電気の信号を大きくすること（増幅）がとても大切だった。はじめは真空管が使われていたが、もっとよい方法として、電気を通す物質と通さない物質の中間の性質をもつ「半導体」が使えないかと期待されていた。",
      fig: "shockley-question",
    },
    {
      title: "どう考えたか",
      body: "量子力学によって、半導体の性質が新しく理解できるようになっていた。ショックレーはベル電話研究所で、半導体の中の電子のふるまいなどを研究した。",
      fig: "shockley-semi",
    },
    {
      title: "どう確かめられたか",
      body: "1947年、バーディーンとブラッテンが半導体を使った増幅器をつくり、ショックレーがそれをさらに発展させた。この部品は「トランジスタ」と名づけられた。",
      fig: "shockley-transistor",
    },
  ],
  stories: [
    {
      title: "ロンドン生まれ",
      body: "アメリカ人の両親のもと、ロンドンで生まれた。1913年に家族でアメリカにもどり、カリフォルニアで学んだ。",
    },
    {
      title: "鉱山の家族",
      body: "父は鉱山の技師で、母もネバダ州で鉱物の測量の仕事をしていた。",
    },
    {
      title: "50をこえる特許",
      body: "アメリカで50をこえる特許をもっていた。1950年には、半導体の中の電子と「ホール（正孔）」についての本を書いた。",
    },
  ],
  impact: {
    lead: "半導体で電気の信号を大きくする部品「トランジスタ」の発展にかかわりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "トランジスタ",
        value: "1947年",
        note: "バーディーンとブラッテンがつくった半導体の増幅器を、ショックレーが発展させた。",
        source: {
          label: "NobelPrize.org「William B. Shockley – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1956/shockley/facts/",
        },
      },
      {
        label: "特許",
        value: "50以上",
        note: "アメリカでとった特許の数。",
        source: {
          label: "NobelPrize.org「William B. Shockley – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1956/shockley/biographical/",
        },
      },
    ],
    moneyNote:
      "トランジスタの発明の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流と回路）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・半導体）", href: "/learn/ko-rika" },
    {
      label: "デイヴィソン（ベル研究所で入ったグループのリーダー）",
      href: "/learn/nobel/davisson",
    },
    { label: "江崎玲於奈（半導体のトンネル効果）", href: "/learn/nobel/esaki" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1956」",
      url: "https://www.nobelprize.org/prizes/physics/1956/summary/",
    },
    {
      label: "NobelPrize.org「William B. Shockley – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1956/shockley/facts/",
    },
    {
      label: "NobelPrize.org「William B. Shockley – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1956/shockley/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

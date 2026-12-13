import type { NobelLaureate } from "../types";

// ハーバート・クレーマー（2000年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2000年 物理学賞の press release、ハーバート・クレーマーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const KROEMER: NobelLaureate = {
  id: "kroemer",
  group: "world",
  name: "ハーバート・クレーマー",
  reading: "はーばーと・くれーまー",
  nameEn: "Herbert Kroemer",
  year: 2000,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for developing semiconductor heterostructures used in high-speed- and opto-electronics",
  motivationJa:
    "速い電子部品と光の電子部品に使われる、半導体のヘテロ構造を開発したことに対して（ジョレス・アルフョーロフと4分の1ずつ。残りの2分の1はジャック・キルビー）",
  living: false,
  hitokoto:
    "半導体をうすく重ねる「ヘテロ構造」のトランジスタとレーザーを考えた物理学者。高校では宿題のかわりに、授業中は静かにする約束をした。",
  data: [
    ["生まれ", "1928年8月25日、ドイツのワイマール"],
    ["亡くなった日", "2024年3月8日"],
    ["受賞", "2000年 ノーベル物理学賞（アルフョーロフと4分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学サンタバーバラ校（アメリカ）"],
    ["学び", "1947年 ギムナジウムを卒業、イェーナ大学、1952年 ゲッティンゲン大学で物理学の博士"],
    ["しごと", "1954〜57年 RCA研究所、1959〜66年 バリアン社、1968〜76年 コロラド大学の教授、その後カリフォルニア大学サンタバーバラ校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電子機器は、トランジスタなど小さな部品をたくさん組み合わせてつくる。1959年、キルビーたちは、たくさんの部品を1まいの半導体の板の上にまとめられることを示した（集積回路、チップ）。",
      fig: "ic-chip",
    },
    {
      title: "どう考えたか",
      body: "クレーマーは1957年に、性質のちがう半導体をうすい層にして重ねる「ヘテロ構造」のトランジスタを考えた。1963年には、クレーマーとアルフョーロフがそれぞれ、ヘテロ構造のレーザーを考えた。ヘテロ構造は、速くて小さい電子部品や、光を出す部品をつくる土台になった。",
      fig: "hetero-layer",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、これらが、携帯電話の基地局、インターネットの光ファイバーやCDプレーヤーやバーコード読み取り機のレーザー、信号機の発光ダイオード、コンピュータ、自動車、宇宙探査機、医療の検査装置などに使われていると書いている。",
      fig: "semi-use",
    },
  ],
  stories: [
    {
      title: "先生との約束",
      body: "物理の先生と「宿題なしで最高の成績、そのかわり授業中は静かにする」という約束をした。のちには自分で授業をするようたのまれた。",
    },
    {
      title: "おばあさんも直線に",
      body: "ある物理学者の「両対数のグラフなら、わたしのおばあさんも直線にのる」という冗談を、いまも学生に話している。",
    },
    {
      title: "上手にたいくつする",
      body: "ある先生に、高い教育の目的の1つは、上手にたいくつすることを学ぶことだと言われた。",
    },
  ],
  impact: {
    lead: "半導体のヘテロ構造と集積回路は、いまの情報社会の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ヘテロ構造のトランジスタ",
        value: "1957年",
        note: "性質のちがう半導体を重ねたトランジスタを考えた。",
        source: {
          label: "NobelPrize.org「Herbert Kroemer – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/2000/kroemer/facts/",
        },
      },
      {
        label: "ヘテロ構造のレーザー",
        value: "1963年",
        note: "性質のちがう半導体を重ねたレーザーを考えた。",
        source: {
          label: "NobelPrize.org「Press release（2000年10月10日）」",
          url: "https://www.nobelprize.org/prizes/physics/2000/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョレス・アルフョーロフ（同じ年に受賞）", href: "/learn/nobel/alferov" },
    { label: "ジャック・キルビー（同じ年に受賞）", href: "/learn/nobel/kilby" },
    { label: "江崎玲於奈（半導体）", href: "/learn/nobel/esaki" },
    { label: "ジョン・バーディーン（トランジスタ）", href: "/learn/nobel/bardeen" },
    { label: "中学理科（電流とそのはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2000年10月10日）」",
      url: "https://www.nobelprize.org/prizes/physics/2000/press-release/",
    },
    {
      label: "NobelPrize.org「Herbert Kroemer – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2000/kroemer/facts/",
    },
    {
      label: "NobelPrize.org「Herbert Kroemer – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2000/kroemer/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

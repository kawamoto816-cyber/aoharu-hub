import type { NobelLaureate } from "../types";

// ジャック・キルビー（2000年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2000年 物理学賞の press release、ジャック・キルビーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// 生まれた場所は facts（ジェファーソンシティ）にしたがった。biographical にはカンザス州グレートベンドと書かれており、資料によってちがう。

export const KILBY: NobelLaureate = {
  id: "kilby",
  group: "world",
  name: "ジャック・キルビー",
  reading: "じゃっく・きるびー",
  nameEn: "Jack S. Kilby",
  year: 2000,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his part in the invention of the integrated circuit",
  motivationJa:
    "集積回路の発明にかかわったことに対して（受賞の2分の1。残りはアルフョーロフとクレーマー）",
  living: false,
  hitokoto:
    "たくさんの電子部品を1まいの半導体の板にまとめる「集積回路（チップ）」の発明にかかわった技術者。",
  data: [
    ["生まれ", "1923年11月8日、アメリカのミズーリ州ジェファーソンシティ"],
    ["亡くなった日", "2005年6月20日、アメリカのテキサス州ダラス"],
    ["受賞", "2000年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "テキサス・インスツルメンツ社（アメリカのダラス）"],
    ["学び", "1947年 イリノイ大学（電気工学）、ウィスコンシン大学の夜の授業で修士"],
    ["しごと", "ミルウォーキーの電子機器の会社、1958年からテキサス・インスツルメンツ社、1978年からテキサスA&M大学の教授"],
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
      title: "ビッグバンドの音楽",
      body: "1940年代のビッグバンドのラジオ音楽が大すきだった。",
    },
    {
      title: "朝のコーヒー",
      body: "受賞の知らせを聞いた朝も、いつものようにとても早くコーヒーをいれはじめていた。",
    },
    {
      title: "発明家の殿堂",
      body: "アメリカの発明家の殿堂に、エジソンやライト兄弟とならんで名前がのっている。",
    },
  ],
  impact: {
    lead: "半導体のヘテロ構造と集積回路は、いまの情報社会の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "集積回路",
        value: "1959年",
        note: "たくさんの部品を1まいの半導体の板にまとめられることを示した。",
        source: {
          label: "NobelPrize.org「Jack S. Kilby – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/2000/kilby/facts/",
        },
      },
      {
        label: "チップの広がり",
        value: "現在",
        note: "コンピュータ、洗濯機、自動車、宇宙探査機、医療の検査装置などに使われている。",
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
    { label: "カオ、ボイル、スミス（光ファイバーと CCD）", href: "/learn/nobel/kao" },
    { label: "ジョレス・アルフョーロフ（同じ年に受賞）", href: "/learn/nobel/alferov" },
    { label: "ハーバート・クレーマー（同じ年に受賞）", href: "/learn/nobel/kroemer" },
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
      label: "NobelPrize.org「Jack S. Kilby – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2000/kilby/facts/",
    },
    {
      label: "NobelPrize.org「Jack S. Kilby – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2000/kilby/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

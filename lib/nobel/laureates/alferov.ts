import type { NobelLaureate } from "../types";

// ジョレス・アルフョーロフ（2000年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2000年 物理学賞の press release、ジョレス・アルフョーロフの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const ALFEROV: NobelLaureate = {
  id: "alferov",
  group: "world",
  name: "ジョレス・アルフョーロフ",
  reading: "じょれす・あるふょーろふ",
  nameEn: "Zhores I. Alferov",
  year: 2000,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for developing semiconductor heterostructures used in high-speed- and opto-electronics",
  motivationJa:
    "速い電子部品と光の電子部品に使われる、半導体のヘテロ構造を開発したことに対して（ハーバート・クレーマーと4分の1ずつ。残りの2分の1はジャック・キルビー）",
  living: false,
  hitokoto:
    "性質のちがう半導体をうすく重ねる「ヘテロ構造」で、レーザーや速い電子部品の土台をつくった物理学者。",
  data: [
    ["生まれ", "1930年3月15日、ベラルーシのビテプスク"],
    ["亡くなった日", "2019年3月1日、ロシアのサンクトペテルブルク"],
    ["受賞", "2000年 ノーベル物理学賞（クレーマーと4分の1ずつ）"],
    ["受賞のときの所属", "ヨッフェ物理技術研究所（ロシアのサンクトペテルブルク）"],
    ["学び", "1952年 レニングラード電気工科大学を卒業、1970年 ヨッフェ研究所で博士"],
    ["しごと", "1953年からヨッフェ物理技術研究所、1987年から所長"],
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
      title: "静かに聞きいる授業",
      body: "高校の物理の先生の授業はとてもおもしろく、生徒たちは静かに聞きいった。先生のアドバイスで進む大学を決めた。",
    },
    {
      title: "実験ノート",
      body: "1953年3月5日、チームで初めてトランジスタをつくった日の実験ノートを、ずっと大切にしていた。",
    },
    {
      title: "すきな冒険の本",
      body: "10歳のころ、冒険の本『二人の船長』を読み、何度でもさがしつづけるという言葉を心にきざんだ。",
    },
  ],
  impact: {
    lead: "半導体のヘテロ構造と集積回路は、いまの情報社会の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ヘテロ構造のレーザー",
        value: "1963年",
        note: "性質のちがう半導体を重ねたレーザーを考えた。",
        source: {
          label: "NobelPrize.org「Press release（2000年10月10日）」",
          url: "https://www.nobelprize.org/prizes/physics/2000/press-release/",
        },
      },
      {
        label: "研究所の所長",
        value: "1987年から",
        note: "ヨッフェ物理技術研究所の所長をつとめた。",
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
    { label: "ハーバート・クレーマー（同じ年に受賞）", href: "/learn/nobel/kroemer" },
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
      label: "NobelPrize.org「Zhores I. Alferov – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2000/alferov/facts/",
    },
    {
      label: "NobelPrize.org「Zhores I. Alferov – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2000/alferov/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

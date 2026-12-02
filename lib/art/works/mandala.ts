import type { ArtWork } from "../types";

// ジュニャーナダーキニーのマンダラ。基本データはメトロポリタン美術館の公式 API（objects/37802）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const MANDALA: ArtWork = {
  id: "mandala",
  group: "sekai",
  title: "ジュニャーナダーキニーのマンダラ",
  artist: "チベットで描いたネワールの画家（とされる）",
  hitokoto:
    "四角と円が重なる、仏の世界の地図。まん中の女神を、色ごとに分かれた化身たちがかこむ。",
  data: [
    ["制作", "14世紀後半（チベット）"],
    ["形", "タンカ（布に描いた掛け絵）"],
    ["材料", "布にディステンパー（にかわなどでといた絵の具）"],
    ["大きさ", "絵 縦74.9×横83.8cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/mandala.jpg",
    width: 1042,
    height: 1200,
    alt: "赤や青、緑であざやかに描かれた円と四角の図。まん中の小さな円に女神、そのまわりに四方の門をもつ四角い宮殿、外側に何重もの円の帯。上と下に小さな人物が一列に並ぶ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ネワールの画家（とされる）",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:MET_DT5254.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Mandala of Jnanadakini」",
    url: "https://www.metmuseum.org/en/art/collection/search/37802",
  },
  points: [
    {
      title: "まん中の女神",
      body: "まん中には、6本のうでをもつ女神ジュニャーナダーキニーがいます。そのまわりに8体の化身がいて、マンダラの四つの区画の色に合わせて描かれています。",
      kata: ["order", "color"],
    },
    {
      title: "四つの門",
      body: "四角い宮殿には、四方に門があります。門の中には、守りの女神が1体ずつ座っています。",
      kata: ["comp", "icon"],
    },
    {
      title: "外側の円",
      body: "マンダラのまわりには、蓮の花びら、金剛杵（ヴァジュラ）、炎などの円が何重にもめぐっています。",
      kata: ["comp", "sym"],
    },
  ],
  stories: [
    {
      title: "上と下の列",
      body: "上の列には、サキャ派の師の系譜が描かれています。下の列には守りの神々と、儀式をする僧がいます。",
    },
    {
      title: "42のマンダラ",
      body: "この絵は、ある儀式の書物にもとづく42のマンダラのひと組の一枚だったかもしれないとされています。",
    },
    {
      title: "ネワールの画家",
      body: "線のこまやかさから、チベットで仕事をしたネワール（ネパールの人びと）の画家の作と考えられています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "円と四角で仏の世界を表す図" },
    { key: "技術", score: 5, why: "細かな線とあざやかな色" },
    { key: "希少性", score: 4, why: "14世紀後半のチベットのタンカ" },
    { key: "物語", score: 3, why: "42枚のひと組だったかもしれない" },
    { key: "影響", score: 4, why: "ネワールの画家とチベットの出会い" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "mihrab",
      text: "形と文様で祈りの場を表す作品どうし。イスラームのミフラーブと、仏教のマンダラを比べましょう。",
    },
    {
      id: "suigetsu",
      text: "仏教の絵どうし。高麗の水月観音と、チベットのマンダラを比べましょう。",
    },
  ],
  kata: ["order", "color", "comp", "icon", "sym"],
  quiz: [
    {
      q: "まん中の女神のうでは何本ですか。",
      a: "6本",
      why: "まわりに8体の化身がいる。",
    },
    {
      q: "四角い宮殿の門は、いくつありますか。",
      a: "4つ",
      why: "門の中に守りの女神が座る。",
    },
    {
      q: "この絵を描いたのは、どんな画家と考えられていますか。",
      a: "チベットで仕事をしたネワールの画家",
      why: "線のこまやかさから。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Mandala of Jnanadakini」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/37802",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/37802）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/37802",
    },
  ],
  checkedAt: "2026-12-02",
};

import type { ArtWork } from "../types";

// ガネーシャ。基本データはメトロポリタン美術館の公式 API（objects/37397）、内容は作品ページと音声ガイド961（子ども向け）で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const GANESHA: ArtWork = {
  id: "ganesha",
  group: "sekai",
  title: "ガネーシャ",
  artist: "南インド（タミル・ナードゥ）チョーラ朝",
  hitokoto:
    "象の頭に、まるいおなか。仕事のはじめに祈られる、障害を取りのぞく神の銅像。",
  data: [
    ["制作", "12世紀（南インド、チョーラ朝）"],
    ["形", "立像"],
    ["材料", "銅合金"],
    ["大きさ", "高さ64.8cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/ganesha.jpg",
    width: 900,
    height: 1200,
    alt: "台座の上に立つ黒っぽい銅の像。象の頭で長い鼻をたらし、おなかはまるい。4本のうでに、それぞれ持ち物をもっている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "チョーラ朝の工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:MET_DP148767.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Ganesha」",
    url: "https://www.metmuseum.org/en/art/collection/search/37397",
  },
  points: [
    {
      title: "4本の手の持ち物",
      body: "左上の手には投げなわ、右上には斧、左下にはお菓子、右下には自分の牙を持っています。1本ずつ確かめましょう。",
      kata: ["icon", "order"],
    },
    {
      title: "折れた牙",
      body: "右下の手の牙は、ガネーシャが怒って自分で折り、月に投げつけたものと伝えられています。",
      kata: ["icon", "words"],
    },
    {
      title: "まるいおなか",
      body: "大きなおなかは、ガネーシャの姿の目じるしです。音声ガイドは、太った体が幸運を表すと説明しています。",
      kata: ["sym", "comp"],
    },
  ],
  stories: [
    {
      title: "シヴァとパールヴァティーの子",
      body: "象の頭をもつガネーシャは、シヴァとパールヴァティーの息子です。インドじゅうでうやまわれています。",
    },
    {
      title: "仕事のはじめに",
      body: "ガネーシャは障害を取りのぞき、成功と豊かさをもたらすと信じられています。大切な仕事をはじめる前には、ガネーシャにお供えをします。",
    },
    {
      title: "象の頭のはじまり",
      body: "象の頭は、成長の節目の儀式で使われた仮面から来たのかもしれないと、美術館は説明しています。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "象の頭と人の体を一つにした姿" },
    { key: "技術", score: 4, why: "4本の手と持ち物の細かな鋳造" },
    { key: "希少性", score: 4, why: "12世紀のチョーラ朝の銅像" },
    { key: "物語", score: 4, why: "折れた牙の言い伝え" },
    { key: "影響", score: 5, why: "インドじゅうでうやまわれる神" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "hanuman",
      text: "チョーラ朝の銅の神像どうし。猿の顔のハヌマーンと、象の頭のガネーシャを比べましょう。",
    },
    {
      id: "nataraja",
      text: "ガネーシャの父シヴァの像。踊るシヴァと、立つガネーシャを比べましょう。",
    },
  ],
  kata: ["icon", "order", "words", "sym", "comp", "butsuzo"],
  quiz: [
    {
      q: "右下の手に持っているものは何ですか。",
      a: "自分の牙",
      why: "怒って折り、月に投げつけたと伝えられる。",
    },
    {
      q: "ガネーシャは、何をしてくれる神と信じられていますか。",
      a: "障害を取りのぞき、成功と豊かさをもたらす",
      why: "大切な仕事の前にお供えをする。",
    },
    {
      q: "ガネーシャの両親はだれですか。",
      a: "シヴァとパールヴァティー",
      why: "インドじゅうでうやまわれる。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Ganesha」（作品ページ・音声ガイド961）",
      url: "https://www.metmuseum.org/en/art/collection/search/37397",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/37397）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/37397",
    },
  ],
  checkedAt: "2026-12-02",
};

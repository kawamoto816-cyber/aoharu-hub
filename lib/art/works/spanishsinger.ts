import type { ArtWork } from "../types";

// スペインの歌い手（エドゥアール・マネ）。基本データはメトロポリタン美術館の公式 API（objects/436944）、内容は作品ページと音声ガイド（6144）で確認（2026-12-02）。
// 1860年・油彩・カンヴァス・147.3×114.3cm・1949年ウィリアム・チャーチ・オズボーン寄贈（49.58.2）・
// 作品ページ：1861年のサロンでのデビューで、マネに初めての一般と批評家からの成功をもたらした・第二帝政期パリのスペイン美術と文化の流行を映す・
// 写実的な細部がほめられたが、アトリエでモデルと小道具を使って描いたことを隠していない・左ききの歌い手が右きき用に弦を張ったギターを持ち、指づかいからこの楽器に慣れていないようす・
// 衣装はマネが手もとに置いていた衣装でつくった・いくつかの小物は同じ展示室の別の絵にもまた出てくる・
// 音声ガイド6144：形式はベラスケスの名高い肖像からとった・ベラスケスとゴヤは1840年代からフランスで大流行・特徴のない茶色の背景に人物を浮かべ、色は黒・白・土色にほぼ限る・灰色のズボンと白いシャツ・頭の布の、なめらかな絵の具。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は boating.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const SPANISHSINGER: ArtWork = {
  id: "spanishsinger",
  group: "seiyo",
  title: "スペインの歌い手",
  artist: "エドゥアール・マネ",
  hitokoto:
    "ベンチに座ってギターを弾く男。でもよく見ると、弦の張り方と手が合っていない。マネのデビューを飾ったアトリエの絵。",
  data: [
    ["制作", "1860年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦147.3×横114.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/spanishsinger.jpg",
    width: 943,
    height: 1200,
    alt: "茶色の背景の前、緑のベンチに座り、黒い帽子と白い頭の布の男がギターを弾いて歌う。足もとに赤い水差しと玉ねぎ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "エドゥアール・マネ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Spanish_Singer_MET_dp130799.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The Spanish Singer」",
    url: "https://www.metmuseum.org/en/art/collection/search/436944",
  },
  points: [
    {
      title: "ギターがおかしい？",
      body: "歌い手は左ききの弾き方をしていますが、ギターの弦は右きき用に張られています。指づかいからも、モデルはこの楽器に慣れていなかったようだと美術館は説明しています。",
      kata: ["icon"],
    },
    {
      title: "茶色の背景",
      body: "背景は特徴のない茶色。色は黒・白・土色にほぼしぼられています。灰色のズボンや白いシャツの、なめらかな絵の具の使い方に注目しましょう。",
      kata: ["style", "comp"],
    },
    {
      title: "アトリエでつくった場面",
      body: "マネは、アトリエでモデルと小道具を使ってこの絵を描きました。衣装もマネが手もとに置いていたものでつくり、そのことを隠していません。",
      kata: ["style", "place"],
    },
  ],
  stories: [
    {
      title: "サロンでのデビュー",
      body: "マネはこの絵で、1861年のサロン（官展）にデビューしました。一般の人にも批評家にも認められた、マネにとって初めての成功でした。",
    },
    {
      title: "スペインの流行",
      body: "当時のパリでは、スペインの美術や文化が流行していました。ベラスケスやゴヤは、1840年代からフランスで大人気でした。",
    },
    {
      title: "ベラスケスにならって",
      body: "人物を何もない背景に置くこの形は、ベラスケスの名高い肖像からとったものだと音声ガイドは話しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "アトリエの作りものであることを隠さずに描いた",
    },
    { key: "技術", score: 4, why: "黒・白・土色だけで、なめらかに描く" },
    { key: "希少性", score: 4, why: "マネのサロン・デビュー作" },
    { key: "物語", score: 4, why: "左ききの歌い手と、右きき用のギター" },
    { key: "影響", score: 4, why: "マネに初めての成功をもたらした" },
  ],
  price: {
    anchor: {
      title: "春（ジャンヌ）",
      artist: "エドゥアール・マネ",
      sale: "2014年11月、クリスティーズ",
      year: 2014,
      usd: 65_100_000,
      usdLabel: "約6,510万ドル（手数料込み）",
      source: {
        label:
          "NBC News「Manet Painting Sets Record at Christie's Auction」（ロイター、2014年）",
        url: "https://www.nbcnews.com/business/business-news/manet-painting-sets-record-christies-auction-n242776",
      },
      rule: "① 同じ作者の作品。マネの落札最高額（2014年時点）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術4・希少性4・物語3・影響3",
      views: 83_815,
      viewsNote:
        "基準の作品の記事の中身を確かめていないため、作者「エドゥアール・マネ」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの日本語版 Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "pareja",
      text: "この絵の形のもとになったといわれるベラスケスの肖像。暗い背景に人物を置く描き方を比べましょう。",
    },
    {
      id: "boating",
      text: "同じマネの十数年後の絵。茶色の背景のアトリエの絵と、明るい屋外の舟遊びです。",
    },
  ],
  kata: ["icon", "style", "comp", "place"],
  quiz: [
    {
      q: "この絵のギターの、おかしなところは何ですか。",
      a: "左ききの弾き方なのに、弦が右きき用に張られている",
      why: "モデルはこの楽器に慣れていなかったようだ。",
    },
    {
      q: "マネはこの絵で、何年のサロンにデビューしましたか。",
      a: "1861年",
      why: "初めての一般と批評家からの成功だった。",
    },
    {
      q: "当時のパリで流行していたのは、どこの国の美術や文化ですか。",
      a: "スペイン",
      why: "ベラスケスやゴヤが人気だった。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「The Spanish Singer」（作品ページ・音声ガイド 6144）",
      url: "https://www.metmuseum.org/en/art/collection/search/436944",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436944）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436944",
    },
  ],
  checkedAt: "2026-12-02",
};

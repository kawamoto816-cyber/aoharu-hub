import type { ArtWork } from "../types";

// 東方三博士の礼拝（ジョヴァンニ・バッティスタ・ティエポロ）。基本データはメトロポリタン美術館の公式 API（objects/437789）、内容は作品ページで確認（2026-12-02）。
// 1750年代後半・油彩・カンヴァス（油彩スケッチ）・60.3×47.6cm・1937年 ロジャーズ基金で購入（37.165.1）・展示室643・
// 作品ページ：この油彩スケッチには構図の工夫がいたるところに見える・凱旋門の廃墟、円柱、落ちた軒のあいだにおしこめた人の群れ・ありえないほど細く高いはしご・右下の強い短縮法の牛・こちらへ突き出す赤いターバンの王のひじ・
// 三博士とその小姓の肌の色を聖家族と変えて、遠い国から来たことを強調・おそらく祭壇画の準備のためだが、生き生きとした筆づかいのスケッチそのものがコレクターに好まれた。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。ティエポロ2点目。基準は marius.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const MAGI: ArtWork = {
  id: "magi",
  group: "seiyo",
  title: "東方三博士の礼拝",
  artist: "ジョヴァンニ・バッティスタ・ティエポロ",
  hitokoto:
    "古い凱旋門の廃墟の前で、遠い国から来た王たちが幼子イエスを拝む。祭壇画のための、生き生きとした油彩スケッチ。",
  data: [
    ["制作", "1750年代後半"],
    ["材料", "油彩・カンヴァス（スケッチ）"],
    ["大きさ", "縦60.3×横47.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/magi.jpg",
    width: 966,
    height: 1200,
    alt: "廃墟の凱旋門と太い円柱の前に、青い衣の聖母と幼子。ひざまずく老人と、ターバンや黄色い衣の王たちの群れ。右に高いはしごと牛、空に天使",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジョヴァンニ・バッティスタ・ティエポロ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Adoration_of_the_Magi_MET_DT1202.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The Adoration of the Magi」",
    url: "https://www.metmuseum.org/en/art/collection/search/437789",
  },
  points: [
    {
      title: "細く高いはしご",
      body: "右の円柱に、ありえないほど細く高いはしごが立てかけてあります。構図の工夫の一つです。",
      kata: ["comp"],
    },
    {
      title: "こちらへ出てくるもの",
      body: "赤いターバンの王のひじはこちらへ突き出し、右下の牛は強い短縮法で描かれています。",
      kata: ["comp", "style"],
    },
    {
      title: "廃墟におしこめた群れ",
      body: "凱旋門の廃墟、円柱、落ちた軒のあいだに、人の群れがぎっしりおしこめられています。",
      kata: ["comp"],
    },
  ],
  stories: [
    {
      title: "遠い国から来た王",
      body: "ティエポロは三博士とその小姓の肌の色を聖家族と変えて、遠い国からやってきたことを強調しました。",
    },
    {
      title: "祭壇画の下絵",
      body: "おそらく祭壇画の準備のために描いた油彩スケッチです。生き生きとした筆づかいのため、スケッチそのものがコレクターに好まれました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "はしごや突き出すひじなど構図の工夫" },
    { key: "技術", score: 4, why: "生き生きとした筆づかい" },
    { key: "希少性", score: 3, why: "祭壇画の準備のスケッチ" },
    { key: "物語", score: 4, why: "遠い国から来た王たちの礼拝" },
    { key: "影響", score: 3, why: "スケッチ自体がコレクターに好まれた" },
  ],
  price: {
    anchor: {
      title: "ロザリオの聖母と天使たち",
      artist: "ジョヴァンニ・バッティスタ・ティエポロ",
      sale: "2020年1月、サザビーズ（ニューヨーク）",
      year: 2020,
      usd: 17_349_000,
      usdLabel: "約1,735万ドル（記事の金額）",
      source: {
        label:
          "artdaily「Sotheby's Masters Week kicks off with record-setting sales for Tiepolo, Mantegna & more」",
        url: "https://artdaily.com/news/120529/Sotheby-s-Masters-Week-kicks-off-with-record-setting-sales-for-Tiepolo--Mantegna---more",
      },
      rule: "① 同じ作者の作品。ティエポロの落札最高額（記事の時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響3",
      views: 5_543,
      viewsNote:
        "基準の作品の記事がないため、作者「ジョヴァンニ・バッティスタ・ティエポロ」の記事でくらべた",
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
      id: "marius",
      text: "同じティエポロ。大きな画面の「マリウスの凱旋」と、小さな油彩スケッチを比べましょう。",
    },
    {
      id: "shepherds",
      text: "同じ「キリストの誕生を拝む」主題。マンテーニャの「羊飼いの礼拝」と比べましょう。",
    },
  ],
  kata: ["comp", "style"],
  quiz: [
    {
      q: "この絵は、何の準備のために描かれたと考えられていますか。",
      a: "祭壇画",
      why: "スケッチそのものもコレクターに好まれた。",
    },
    {
      q: "右の円柱に立てかけてある、ありえないほど細く高いものは何ですか。",
      a: "はしご",
      why: "構図の工夫の一つ。",
    },
    {
      q: "ティエポロは、三博士が遠い国から来たことを、何を変えて強調しましたか。",
      a: "肌の色",
      why: "聖家族と変えて描いた。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「The Adoration of the Magi」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437789",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437789）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437789",
    },
  ],
  checkedAt: "2026-12-02",
};

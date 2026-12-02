import type { ArtWork } from "../types";

// 建築家ティブルシオ・ペレス・イ・クエルボ（ゴヤ）。基本データはメトロポリタン美術館の公式 API（objects/436544）、内容は作品ページで確認（2026-12-02）。
// 1820年・油彩・カンヴァス・102.2×81.3cm・1915年セオドア・M・デイヴィス遺贈（30.95.242）・
// 作品ページ：画家の親しい友人の建築家ティブルシオ・ペレス・マドリードのアトーチャ通りの医学校など、いくつかの公共の建物を設計・
// おじも建築家ファン・アントニオ・クエルボで、ゴヤは1819年に、ずっと堂々とした型どおりの肖像を描いた（クリーヴランド美術館）・
// ゆるくまくり上げた袖（絵の名人芸）と、くつろいだ表情、ほとんど単色の色づかいが、きわめて率直でくだけた肖像をつくる。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は redboy.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const TIBURCIO: ArtWork = {
  id: "tiburcio",
  group: "seiyo",
  title: "建築家ティブルシオ・ペレス・イ・クエルボ",
  artist: "フランシスコ・デ・ゴヤ",
  hitokoto:
    "腕を組み、袖をまくり上げた友人の建築家。ほとんど黒と白だけで描いた、ゴヤのくだけた肖像。",
  data: [
    ["制作", "1820年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦102.2×横81.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/tiburcio.jpg",
    width: 954,
    height: 1200,
    alt: "暗い背景に、黒いベストと白いシャツの男性が腕を組んで立つ。シャツの袖はまくり上げられ、少しほほえんでいる。左下に文字",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "フランシスコ・デ・ゴヤ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Tiburcio_P%C3%A9rez_y_Cuervo_(1785-86%E2%80%931841),_the_Architect_MET_DP295718.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Tiburcio Pérez y Cuervo (1785/86–1841), the Architect」",
    url: "https://www.metmuseum.org/en/art/collection/search/436544",
  },
  points: [
    {
      title: "まくり上げた袖",
      body: "白いシャツの袖をゆるくまくり上げています。美術館はこの袖を「絵の名人芸」とよんでいます。筆の使い方を近くで見てみましょう。",
      kata: ["style", "icon"],
    },
    {
      title: "ほとんど黒と白",
      body: "色は、黒・白・灰色がほとんど。少ない色で描くことで、人物の顔と白いシャツが浮かび上がります。",
      kata: ["style", "comp"],
    },
    {
      title: "くつろいだ表情",
      body: "腕を組み、くつろいだ表情。かしこまった肖像ではなく、友人どうしの率直でくだけた肖像になっています。",
      kata: ["icon"],
    },
  ],
  stories: [
    {
      title: "ゴヤの親しい友人",
      body: "ティブルシオ・ペレスはゴヤの親しい友人で、建築家でした。マドリードのアトーチャ通りにある医学校など、いくつかの公共の建物を設計しました。",
    },
    {
      title: "おじの肖像とくらべると",
      body: "ペレスのおじ、ファン・アントニオ・クエルボも建築家でした。ゴヤは1819年におじの肖像も描いていますが、そちらはずっと堂々とした、型どおりの肖像です（今はクリーヴランド美術館）。",
    },
    {
      title: "70代のゴヤ",
      body: "この絵が描かれた1820年、ゴヤは70代でした。この親しい友人を、ゴヤはかざらない姿で描きました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "かしこまらない、くだけた肖像",
    },
    { key: "技術", score: 4, why: "ほとんど単色で、袖と顔を描き分ける" },
    { key: "希少性", score: 3, why: "晩年のゴヤの友人の肖像" },
    { key: "物語", score: 3, why: "友人の建築家と、おじの肖像との違い" },
    { key: "影響", score: 3, why: "ゴヤのくだけた肖像の例" },
  ],
  price: {
    anchor: {
      title: "ドニャ・マリア・ビセンタ・バルーソ・バルデスと母の肖像（2点組）",
      artist: "フランシスコ・デ・ゴヤ",
      sale: "2023年1月、クリスティーズ（ニューヨーク）",
      year: 2023,
      usd: 16_400_000,
      usdLabel: "約1,640万ドル（手数料込み）",
      source: {
        label: "The Art Newspaper（2023年1月26日。ゴヤの新しい落札記録と報道）",
        url: "https://www.theartnewspaper.com/2023/01/25/christies-old-masters-new-york-record-breaking-goya-portraits",
      },
      rule: "① 同じ作者の作品。ゴヤの落札最高額（2023年時点）",
      scoreTotal: 14,
      scoreWhy: "革新性2・技術4・希少性3・物語3・影響2（2点組）",
      views: 50_431,
      viewsNote:
        "基準の作品の記事がないため、作者「フランシスコ・デ・ゴヤ」の記事でくらべた",
    },
    views: 666,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "redboy",
      text: "同じゴヤの肖像。赤い衣装の伯爵家の少年と、くつろいだ友人の建築家を比べましょう。",
    },
    {
      id: "spanishsinger",
      text: "少ない色で、暗い背景に人物を置いた絵。スペイン美術にならったマネの絵と比べましょう。",
    },
  ],
  kata: ["style", "icon", "comp"],
  quiz: [
    {
      q: "描かれたティブルシオ・ペレスの職業は何ですか。",
      a: "建築家",
      why: "ゴヤの親しい友人だった。",
    },
    {
      q: "美術館が「絵の名人芸」とよんでいるのは、どこですか。",
      a: "ゆるくまくり上げた袖",
      why: "くつろいだ表情とともに、くだけた肖像をつくる。",
    },
    {
      q: "ゴヤが1819年に描いた、ペレスのおじの肖像は、どんな肖像でしたか。",
      a: "ずっと堂々とした、型どおりの肖像",
      why: "今はクリーヴランド美術館にある。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Tiburcio Pérez y Cuervo (1785/86–1841), the Architect」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436544",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436544）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436544",
    },
  ],
  checkedAt: "2026-12-02",
};

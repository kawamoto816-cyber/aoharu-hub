import type { ArtWork } from "../types";

// 呉江舟中詩巻。基本データはメトロポリタン美術館の公式 API（objects/39919）、内容は作品ページと音声ガイド7455で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド7455は文字起こしなし。画像は巻物の一部。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const MIFU: ArtWork = {
  id: "mifu",
  group: "sekai",
  title: "呉江舟中詩巻",
  reading: "ごこうしゅうちゅうしかん",
  artist: "米芾",
  hitokoto:
    "ひじから腕を浮かせて、勢いのままに書く。長さ5.5メートルの北宋の書。",
  data: [
    ["制作", "1095年ごろ（中国・北宋）"],
    ["形", "巻物（書）"],
    ["材料", "紙に墨"],
    ["大きさ", "縦31.1×長さ556.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/mifu.jpg",
    width: 1400,
    height: 680,
    alt: "横長の紙に、墨で大きく書かれた漢字が縦に並ぶ。線の太さや大きさがさまざまで、かすれや勢いのある線が見える",
    note: "長い巻物の一部分です。",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "米芾",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E5%8C%97%E5%AE%8B_%E7%B1%B3%E8%8A%BE_%E8%8D%89%E6%9B%B8%E5%90%B3%E6%B1%9F%E8%88%9F%E4%B8%AD%E8%A9%A9_%E5%8D%B7-Poem_Written_in_a_Boat_on_the_Wu_River_MET_DP118652.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Poem Written in a Boat on the Wu River」",
    url: "https://www.metmuseum.org/en/art/collection/search/39919",
  },
  points: [
    {
      title: "ひじから書く",
      body: "米芾は、手首ではなくひじから、腕を宙に浮かせて書きました。線ののびやかさを見ましょう。",
      kata: ["style", "order"],
    },
    {
      title: "形より勢い",
      body: "完ぺきな字の形をめざしたのではなく、筆の勢いにまかせています。大きな字と小さな字、太い線と細い線をさがしましょう。",
      kata: ["style", "comp"],
    },
    {
      title: "風の中の帆船",
      body: "蘇軾は、米芾の書を「風を受けた帆船」にたとえました。",
      kata: ["words", "sym"],
    },
  ],
  stories: [
    {
      title: "書は人をあらわす",
      body: "唐の孫過庭の『書譜』（687年）は、書には書いた人の性格と気持ちがあらわれると述べています。この巻物は、それをはっきり示す作品とされています。",
    },
    {
      title: "絵より書",
      body: "中国では、昔から書は絵よりも高く評価されてきました。",
    },
    {
      title: "西洋の美術館で",
      body: "美術館は、西洋の主要な美術館で、こうした書の大切な例を見せられるのはメトロポリタン美術館だけだと説明しています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "形より勢いを大切にした書" },
    { key: "技術", score: 5, why: "ひじから書くのびやかな線" },
    { key: "希少性", score: 5, why: "北宋の米芾の長い巻物" },
    { key: "物語", score: 4, why: "蘇軾のたとえ" },
    { key: "影響", score: 5, why: "書は人をあらわすという考えを示す" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "gachou",
      text: "書の名人にかかわる作品どうし。王羲之を描いた絵と、米芾の書を比べましょう。",
    },
    {
      id: "tughra",
      text: "文字そのものの美しさどうし。オスマン朝の花押と、北宋の書を比べましょう。",
    },
  ],
  kata: ["style", "order", "comp", "words", "sym"],
  quiz: [
    {
      q: "米芾は、どこから腕を動かして書きましたか。",
      a: "ひじ",
      why: "腕を宙に浮かせて書いた。",
    },
    {
      q: "蘇軾は米芾の書を何にたとえましたか。",
      a: "風を受けた帆船",
      why: "勢いのある書。",
    },
    {
      q: "中国では、昔から書と絵のどちらが高く評価されてきましたか。",
      a: "書",
      why: "この巻物は長さ5.5メートル。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Poem Written in a Boat on the Wu River」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/39919",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/39919）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/39919",
    },
  ],
  checkedAt: "2026-12-02",
};

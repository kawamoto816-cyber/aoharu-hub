import type { ArtWork } from "../types";

// ディアナとキューピッド（ポンペオ・バトーニ）。基本データはメトロポリタン美術館の公式 API（objects/435622）、内容は作品ページで確認（2026-12-02）。
// 1761年・油彩・カンヴァス・124.5×172.7cm・1982年 多くの寄付と交換による購入（1982.438）・展示室627・API のタグ：弓矢、キューピッド、ディアナ、犬・
// 作品ページ：ハンフリー・モリス卿（1723–1785）が狩りの女神のこの絵を注文・モリスの肖像と対になる絵・ディアナのポーズはアリアドネ像にもとづく・
// 落ち着いた構図に、ディアナが上に持ち上げてキューピッドに渡さない弓で、文字どおりの「張り」を加えた。音声ガイド5096（文字起こしなし）。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。バトーニ2点目。基準は grandtour.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const DIANACUPID: ArtWork = {
  id: "dianacupid",
  group: "seiyo",
  title: "ディアナとキューピッド",
  artist: "ポンペオ・バトーニ",
  hitokoto:
    "狩りの女神ディアナが、弓を高く持ち上げてキューピッドに渡さない。落ち着いた絵に、弓で「張り」を加えた。",
  data: [
    ["制作", "1761年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦124.5×横172.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/dianacupid.jpg",
    width: 1400,
    height: 1004,
    alt: "木の下に座る赤い布の女性が、弓を頭の上に持ち上げる。翼のある幼い子が手をのばして弓を取ろうとする。左に猟犬が2頭",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ポンペオ・バトーニ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Diana_and_Cupid_MET_DT1571.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Diana and Cupid」",
    url: "https://www.metmuseum.org/en/art/collection/search/435622",
  },
  points: [
    {
      title: "持ち上げた弓",
      body: "ディアナは弓を高く持ち上げ、キューピッドに渡しません。落ち着いた構図に、この弓が文字どおりの「張り」を加えています。",
      kata: ["comp"],
    },
    {
      title: "狩りの女神のしるし",
      body: "弓矢と猟犬は、狩りの女神ディアナのしるしです。左には2頭の犬がいます。",
      kata: ["icon"],
    },
    {
      title: "古代の像のポーズ",
      body: "ディアナの座るポーズは、古代のアリアドネの像にもとづいています。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "注文主",
      body: "この絵は、ハンフリー・モリス卿（1723〜1785）が注文しました。",
    },
    {
      title: "肖像と2枚1組",
      body: "この絵は、注文主モリスの肖像と対になる絵として描かれました。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "古代の像のポーズを神話の場面に使う" },
    { key: "技術", score: 4, why: "布や肌のなめらかな描写" },
    { key: "希少性", score: 3, why: "注文主の肖像と対になる神話画" },
    { key: "物語", score: 3, why: "弓をめぐるディアナとキューピッド" },
    { key: "影響", score: 3, why: "18世紀ローマの神話画の1点" },
  ],
  price: {
    anchor: {
      title: "スザンナと長老たち",
      artist: "ポンペオ・バトーニ",
      sale: "2013年1月、サザビーズ（ニューヨーク）",
      year: 2013,
      usd: 11_394_500,
      usdLabel: "約1,139万ドル（記事の金額）",
      source: {
        label:
          "artdaily「Sotheby's Old Masters Week sales bring more than $80 million; record set for Pompeo Girolamo Batoni」",
        url: "https://artdaily.com/news/60505/Sotheby-s-Old-Masters-Week-sales-bring-more-than--80-million--record-set-for-Pompeo-Girolamo-Batoni",
      },
      rule: "① 同じ作者の作品。バトーニの落札最高額（記事の時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響3",
      views: 703,
      viewsNote:
        "基準の作品の記事がないため、作者「ポンペオ・バトーニ」の記事でくらべた",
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
      id: "grandtour",
      text: "同じバトーニ。旅の記念の肖像と、注文主の肖像と対になる神話画を比べましょう。",
    },
    {
      id: "adonis",
      text: "これもキューピッドが登場する神話画。ティツィアーノの「ヴィーナスとアドニス」と比べましょう。",
    },
  ],
  kata: ["comp", "icon", "style"],
  quiz: [
    {
      q: "ディアナは何の女神ですか。",
      a: "狩り",
      why: "弓矢と猟犬がしるし。",
    },
    {
      q: "ディアナの座るポーズは、何にもとづいていますか。",
      a: "古代のアリアドネの像",
      why: "メトロポリタン美術館の解説より。",
    },
    {
      q: "この絵は、何と対になる絵として描かれましたか。",
      a: "注文主ハンフリー・モリス卿の肖像",
      why: "モリスがこの絵を注文した。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Diana and Cupid」（作品ページ・音声ガイド 5096）",
      url: "https://www.metmuseum.org/en/art/collection/search/435622",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435622）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435622",
    },
  ],
  checkedAt: "2026-12-02",
};

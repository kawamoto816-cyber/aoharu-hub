import type { ArtWork } from "../types";

// サン・マルコ広場（カナレット）。基本データはメトロポリタン美術館の公式 API（objects/435839）、内容は作品ページで確認（2026-12-02）。
// 1720年代後半・油彩・カンヴァス・68.6×112.4cm・1988年チャールズ・ライツマン夫人の寄付で購入（1988.162）・
// 作品ページ：18世紀ヴェネツィアでもっとも有名な景観画家で、とくにイギリスからの訪問者に人気・街のもっとも象徴的な場所サン・マルコ広場を描いた、とても新鮮な絵・
// 鐘楼の窓の数を減らし旗竿を高くしたが、それ以外はほとんど手を加えていない・1725〜27年の広場の舗装工事の段階を細かく記録していることが年代の手がかり・
// 1720〜30年代に少なくとも12回この広場を描いた・聖堂は830年から3世紀にわたり建て直された。
// 音声ガイド5207は書き起こしなし。日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：クリスティーズ（ロンドン）2025年7月1日「昇天祭の日、ブチントーロの帰還」手数料込み3,190万ポンド（The Art Newspaper がカナレットの世界記録と報道）、ドル換算は HENI の4,381万ドル。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const SANMARCO: ArtWork = {
  id: "sanmarco",
  group: "seiyo",
  title: "サン・マルコ広場",
  artist: "カナレット",
  hitokoto:
    "18世紀のヴェネツィアの、いちばん有名な広場。写真のように見えて、じつは少しだけ手が加えてある。",
  data: [
    ["制作", "1720年代後半"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦68.6×横112.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/sanmarco.jpg",
    width: 1400,
    height: 861,
    alt: "左右に長い回廊の建物が続く広場。奥に丸屋根の聖堂、右にとがった屋根の高い鐘楼。広場に人々が小さく散らばる",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "カナレット",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Piazza_San_Marco_MET_DT1583.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Piazza San Marco」",
    url: "https://www.metmuseum.org/en/art/collection/search/435839",
  },
  points: [
    {
      title: "少しだけの手直し",
      body: "カナレットは、鐘楼の窓の数を減らし、旗竿を実際より高く描きました。それ以外はほとんど見たままです。写真のような絵にも、画家の選択が入っています。",
      kata: ["comp", "words"],
    },
    {
      title: "舗装工事の記録",
      body: "広場の石畳は、1725〜27年に敷き直されていました。カナレットがその工事の途中の様子を細かく描いたことが、この絵がいつ描かれたかを知る手がかりになっています。",
      kata: ["place", "order"],
    },
    {
      title: "奥の聖堂へ",
      body: "左右の長い建物が、目を奥のサン・マルコ聖堂へと導きます。聖堂は830年から3世紀にわたって建て直されてきた建物です。",
      kata: ["comp", "order"],
    },
  ],
  stories: [
    {
      title: "旅行者に人気の画家",
      body: "カナレットは18世紀ヴェネツィアでもっとも有名な景観画家で、とくにイギリスからの訪問者に人気がありました。",
    },
    {
      title: "何度も描いた広場",
      body: "カナレットは1720〜30年代に、このサン・マルコ広場を少なくとも12回描きました。この絵はそのうちの、とても新鮮な1点です。",
    },
    {
      title: "ニューヨークへ",
      body: "1988年、チャールズ・ライツマン夫人の寄付でメトロポリタン美術館が購入しました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "街の景色を、正確で新鮮な絵にした",
    },
    { key: "技術", score: 5, why: "広場の奥行きと、建物の細部" },
    { key: "希少性", score: 3, why: "何度も描いた広場の1点" },
    { key: "物語", score: 4, why: "工事中の石畳と、手直しされた鐘楼" },
    {
      key: "影響",
      score: 4,
      why: "メトロポリタン美術館の代表作に選ばれている",
    },
  ],
  price: {
    anchor: {
      title: "昇天祭の日、ブチントーロの帰還",
      artist: "カナレット",
      sale: "2025年7月、クリスティーズ（ロンドン）。手数料込み3,190万ポンド",
      year: 2025,
      usd: 43_810_000,
      usdLabel: "約4,381万ドル（HENI のドル換算）",
      source: {
        label:
          "The Art Newspaper（2025年7月1日。カナレットの新しい世界記録と報道。ドル換算は HENI「Canaletto's Auction Record Jumps 51%」）",
        url: "https://www.theartnewspaper.com/2025/07/01/canaletto-painting-of-venice-sells-for-record-%C2%A3319m",
      },
      rule: "① 同じ作者の作品。カナレットの落札最高額（2025年時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術5・希少性3・物語3・影響2",
      views: 7_319,
      viewsNote:
        "基準の作品の記事がないため、作者「カナレット」の記事でくらべた",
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
      id: "toledo",
      text: "どちらも街の景色。見たままに近いカナレットと、大聖堂を動かしたエル・グレコを比べましょう。",
    },
    {
      id: "adonis",
      text: "同じヴェネツィアの画家ティツィアーノ。200年ほど前の神話の絵と、街の景色です。",
    },
  ],
  kata: ["comp", "order", "place", "words"],
  quiz: [
    {
      q: "カナレットがこの絵で実際と変えたところを1つあげてください。",
      a: "鐘楼の窓の数を減らした（または旗竿を高くした）",
      why: "それ以外はほとんど見たまま。",
    },
    {
      q: "この絵がいつ描かれたかの手がかりになったものは何ですか。",
      a: "広場の舗装工事（1725〜27年）の様子",
      why: "工事の途中の段階が細かく描かれている。",
    },
    {
      q: "カナレットの絵は、とくにどこからの旅行者に人気がありましたか。",
      a: "イギリス",
      why: "18世紀ヴェネツィアでもっとも有名な景観画家。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Piazza San Marco」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435839",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435839）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435839",
    },
    {
      label: "HENI「Canaletto's Auction Record Jumps 51%」",
      url: "https://heni.com/news/article/canaletto-venice-the-return-of-the-bucintoro-on-ascension-day-2025-07-01",
    },
  ],
  checkedAt: "2026-12-02",
};

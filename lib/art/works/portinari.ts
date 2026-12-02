import type { ArtWork } from "../types";

// トンマーゾ・ポルティナーリとマリア・ポルティナーリ（ハンス・メムリンク）。基本データはメトロポリタン美術館の公式 API（objects/437056）、内容は作品ページで確認（2026-12-02）。
// 1470年ごろ・油彩・オーク板・2枚（各44.1×33.7cm・44.1×34cm）・1913年ベンジャミン・アルトマン遺贈（14.40.626–27）・
// 作品ページ：トンマーゾはフィレンツェ生まれで、ブルッヘのメディチ銀行の支店長・1470年ごろ、マリア・バロンチェッリとの結婚のころにメムリンクに注文したとみられる・
// 2枚はもとは、中央に聖母子の祈りの絵をおいた三連祭壇画だった・人物を、だまし絵の額縁の前に置いた（人物がこちらの空間に出てくるように見える新しい工夫）・トンマーゾのあごの無精ひげと傷あとまで描いて現実味を高めた。
// 音声ガイド2619・5126（Investigations、文字起こしなし）。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は oldman.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const PORTINARI: ArtWork = {
  id: "portinari",
  group: "seiyo",
  title: "トンマーゾ・ポルティナーリとマリア・ポルティナーリ",
  artist: "ハンス・メムリンク",
  hitokoto:
    "手を合わせる夫と妻。もとは真ん中に聖母子の絵をはさんだ3枚組で、2人はその聖母子に祈っていた。",
  data: [
    ["制作", "1470年ごろ"],
    ["材料", "油彩・オーク板（2枚）"],
    ["大きさ", "各縦44.1×横約34cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/portinari.jpg",
    width: 1400,
    height: 914,
    alt: "2枚の板が並ぶ。左は黒い服の男性、右は黒い頭飾りに透けるベール、宝石の首飾りの女性。どちらも暗い背景で手を合わせる",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ハンス・メムリンク",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Tommaso_di_Folco_Portinari_(1428%E2%80%931501);_Maria_Portinari_(Maria_Maddalena_Baroncelli,_born_1456)_MET_DT28_DT29.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Tommaso di Folco Portinari; Maria Portinari」",
    url: "https://www.metmuseum.org/en/art/collection/search/437056",
  },
  points: [
    {
      title: "合わせた手",
      body: "2人とも手を合わせています。この2枚は、もとは真ん中に聖母子の絵があり、2人がそれに向かって祈る形になっていました。",
      kata: ["icon", "comp"],
    },
    {
      title: "額縁から出てくる",
      body: "2人は、絵に描かれた額縁の前にいるように描かれています。人物がこちら側に出てくるように見せる、新しい工夫でした。",
      kata: ["comp", "style"],
    },
    {
      title: "あごの無精ひげ",
      body: "トンマーゾのあごをよく見ると、そり残したひげや傷あとまで描かれています。細かな描写が、本物らしさを高めています。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "メディチ銀行の支店長",
      body: "トンマーゾ・ポルティナーリはフィレンツェの生まれで、ブルッヘ（今のベルギー）にあったメディチ銀行の支店長でした。",
    },
    {
      title: "結婚のころの肖像",
      body: "トンマーゾは1470年ごろ、マリア・バロンチェッリと結婚しました。この肖像は、そのころにメムリンクに注文したものと考えられています。",
    },
    {
      title: "3枚組の祭壇画",
      body: "2枚の肖像は、もとは中央に聖母子の祈りの絵をおいた3枚組（三連祭壇画）の両はしでした。今は真ん中の絵がありません。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "描いた額縁の前に人物を置く新しい工夫",
    },
    { key: "技術", score: 5, why: "無精ひげや首飾りまでの細かな描写" },
    { key: "希少性", score: 4, why: "三連祭壇画の両はしの2枚がそろって残る" },
    { key: "物語", score: 4, why: "メディチ銀行の支店長と、結婚のころの肖像" },
    {
      key: "影響",
      score: 4,
      why: "フィレンツェの銀行家がブルッヘで頼んだ肖像",
    },
  ],
  price: {
    anchor: {
      title: "祝福するキリスト",
      artist: "ハンス・メムリンク",
      sale: "2013年1月、サザビーズ（ニューヨーク）",
      year: 2013,
      usd: 4_114_500,
      usdLabel: "約411万ドル（記事の金額）",
      source: {
        label:
          "artdaily「Sotheby's Old Masters Week sales bring more than $80 million; record set for Pompeo Girolamo Batoni」",
        url: "https://artdaily.com/news/60505/Sotheby-s-Old-Masters-Week-sales-bring-more-than--80-million--record-set-for-Pompeo-Girolamo-Batoni",
      },
      rule: "① 同じ作者の作品。メムリンクの落札最高額（2013年の記事の時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語2・影響3",
      views: 3_824,
      viewsNote:
        "基準の作品の記事がないため、作者「ハンス・メムリンク」の記事でくらべた",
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
      id: "oldman",
      text: "同じメムリンク。老女の肖像と2枚1組だった老人の肖像と、祭壇画の両はしだった夫婦の肖像を比べましょう。",
    },
    {
      id: "luther",
      text: "これも2枚1組だった肖像。宗教改革者ルターの肖像と比べましょう。",
    },
  ],
  kata: ["icon", "comp", "style"],
  quiz: [
    {
      q: "トンマーゾ・ポルティナーリは、ブルッヘで何をしていましたか。",
      a: "メディチ銀行の支店長",
      why: "フィレンツェの生まれだった。",
    },
    {
      q: "この2枚の真ん中には、もとは何の絵がありましたか。",
      a: "聖母子の祈りの絵",
      why: "3枚組の三連祭壇画だった。",
    },
    {
      q: "メムリンクが本物らしさを高めるため、トンマーゾのあごに描いたものは何ですか。",
      a: "無精ひげと傷あと",
      why: "細かな描写の例。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Tommaso di Folco Portinari; Maria Portinari」（作品ページ・音声ガイド 2619・5126）",
      url: "https://www.metmuseum.org/en/art/collection/search/437056",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437056）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437056",
    },
  ],
  checkedAt: "2026-12-02",
};

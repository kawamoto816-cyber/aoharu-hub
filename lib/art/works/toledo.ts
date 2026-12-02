import type { ArtWork } from "../types";

// トレド風景（エル・グレコ）。基本データはメトロポリタン美術館の公式 API（objects/436575）、内容は作品ページと音声ガイド（125、ディレクターズ・ツアー）で確認（2026-12-02）。
// 1599〜1600年ごろ・油彩・カンヴァス・121.3×108.6cm・1929年 H・O・ハヴマイヤー夫人遺贈（29.100.6）・
// 作品ページ：エル・グレコの現存する最高の風景画・生涯の大半を暮らし働いたトレドを描く・記録ではなく感情のこもった眺め・街並みを想像で描き変え、とくに大聖堂の位置を動かし、建物と地形もゆがめた・
// 色と筆づかいは形から離れた、切子のような効果・1908年にパリでこの絵を見た詩人リルケがロダンに手紙を書いた・制作の事情はほとんどわかっていない・1614年の財産目録に「トレド」などの風景画3点。
// 音声ガイド125：クレタ島生まれでイコン画を学び、ヴェネツィアをへてトレドに落ち着いた・大聖堂とアルカサルを目立たせた・左の修道院は雲に浮かぶよう・嵐の空は神と自然の力・場所の「精神の肖像」。
// 日本語版 Wikipedia「トレド風景」はこの絵の記事（2025/11〜2026/10 の閲覧 1,242）。
// 基準：サザビーズ（ロンドン）2013年7月3日「祈る聖ドミニクス」915万ポンド（Paul Fraser Collectibles は 1,390万ドル、RNZ も記録と報道。手数料の有無は書かれていない）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const TOLEDO: ArtWork = {
  id: "toledo",
  group: "seiyo",
  title: "トレド風景",
  artist: "エル・グレコ",
  hitokoto:
    "嵐の空の下の、画家が暮らした街。大聖堂の位置まで動かして描いた「心の中の風景」。",
  data: [
    ["制作", "1599〜1600年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦121.3×横108.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/toledo.jpg",
    width: 1062,
    height: 1200,
    alt: "暗い嵐の空の下、緑の丘の上に城壁と建物の並ぶ街。中央に塔、手前に川と橋",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "エル・グレコ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:View_of_Toledo_MET_DP349564.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「View of Toledo」",
    url: "https://www.metmuseum.org/en/art/collection/search/436575",
  },
  points: [
    {
      title: "動かされた大聖堂",
      body: "エル・グレコは街並みを想像で描き変えました。とくに大聖堂は、本当の位置から動かされています。大聖堂とアルカサル（城塞）は、実際より目立つように描かれています。",
      kata: ["comp", "words"],
    },
    {
      title: "嵐の空",
      body: "画面の上半分をおおう、暗い嵐の空。神と自然の力を表しているとされます。光が当たった丘の緑と比べてみましょう。",
      kata: ["light", "sym"],
    },
    {
      title: "雲に浮かぶ修道院",
      body: "左のほうの修道院は、まるで雲に浮かんでいるように見えます。建物も地形もゆがめられ、色と筆づかいは形から離れて、切子のような効果を生んでいます。",
      kata: ["style", "mat"],
    },
  ],
  stories: [
    {
      title: "クレタ島からトレドへ",
      body: "エル・グレコはクレタ島に生まれ、イコン（聖像画）を学びました。ヴェネツィアをへてスペインのトレドに落ち着き、生涯の大半をこの街で暮らしました。",
    },
    {
      title: "記録ではなく「心の肖像」",
      body: "この絵は街の記録ではなく、感情のこもった眺めです。美術館の音声ガイドは、場所の「精神の肖像」とよんでいます。描かれた事情は、ほとんどわかっていません。",
    },
    {
      title: "リルケの手紙",
      body: "1908年、詩人リルケはパリでこの絵を見て、彫刻家ロダンに手紙を書きました。1929年、ハヴマイヤー夫人の遺贈でメトロポリタン美術館に入りました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "街並みを描き変え、感情のこもった風景にした",
    },
    { key: "技術", score: 4, why: "形から離れた色と筆づかい" },
    { key: "希少性", score: 5, why: "エル・グレコの現存する最高の風景画" },
    { key: "物語", score: 4, why: "動かされた大聖堂と、リルケの手紙" },
    { key: "影響", score: 4, why: "詩人リルケの心をとらえた" },
  ],
  price: {
    anchor: {
      title: "祈る聖ドミニクス",
      artist: "エル・グレコ",
      sale: "2013年7月、サザビーズ（ロンドン）。915万ポンド",
      year: 2013,
      usd: 13_900_000,
      usdLabel: "約1,390万ドル（記事のドル換算。手数料の有無は書かれていない）",
      source: {
        label:
          "Paul Fraser Collectibles「El Greco's Saint Dominic sets auction record at $13.9m」（2013年。RNZ もエル・グレコの記録と報道）",
        url: "https://www.paulfrasercollectibles.com/blogs/art-photography/el-grecos-saint-dominic-sets-auction-record-at-13-9m",
      },
      rule: "① 同じ作者の作品。エル・グレコの落札最高額（2013年時点）",
      scoreTotal: 14,
      scoreWhy: "革新性3・技術4・希少性3・物語2・影響2",
      views: 31_434,
      viewsNote:
        "基準の作品の記事がないため、作者「エル・グレコ」の記事でくらべた",
    },
    views: 1_242,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "viaduct",
      text: "画家が故郷や暮らした街の風景を、自分の見方で組み立てた2点。セザンヌの山と、エル・グレコの街です。",
    },
    {
      id: "starry",
      text: "うねる空の下の街。ゴッホの夜空と、エル・グレコの嵐の空を比べましょう。",
    },
  ],
  kata: ["comp", "light", "sym", "style", "words"],
  quiz: [
    {
      q: "エル・グレコがこの絵で、本当の位置から動かして描いた建物は何ですか。",
      a: "大聖堂",
      why: "街並みを想像で描き変えた。",
    },
    {
      q: "エル・グレコが生まれた島はどこですか。",
      a: "クレタ島",
      why: "イコンを学び、ヴェネツィアをへてトレドへ。",
    },
    {
      q: "1908年にこの絵を見て、ロダンに手紙を書いた詩人はだれですか。",
      a: "リルケ",
      why: "パリでこの絵を見た。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「View of Toledo」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436575",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436575）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436575",
    },
    {
      label: "メトロポリタン美術館 音声ガイド 125（ディレクターズ・ツアー）",
      url: "https://www.metmuseum.org/en/audio-guide/125",
    },
  ],
  checkedAt: "2026-12-02",
};

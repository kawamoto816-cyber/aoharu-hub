import type { ArtWork } from "../types";

// シャボン玉（シャルダン）。基本データはメトロポリタン美術館の公式 API（objects/435888）、内容は作品ページで確認（2026-12-02）。
// 1733〜34年ごろ・油彩・カンヴァス・61×63.2cm・1949年ウェントワース基金で購入（49.24）・
// 作品ページ：若い男がせっけん水のグラスからシャボン玉をふくらませ、子どもが窓の縁ごしにのぞく・それまでの北ヨーロッパの絵では、この主題は命のはかなさを教える意味をもっていた・シャルダンはそれを寓意から日常へ移した・
// 粗いのに洗練された絵の具の置き方の、すばらしい表面の効果（上着、髪、額、手）・成功した構図は写しを描き、のちの版がロサンゼルス郡立美術館とワシントンのナショナル・ギャラリーにある・
// ナチスがパリのジェーン・マンハイマーから奪い1944年に総統美術館のために不法に購入、戦後フランスに戻され1948年以降に返還・アカデミー会員だが、そこで学んだわけではない。
// 音声ガイド5012は書き起こしなし。日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：アールキュリアル（パリ）2022年3月「野いちごの籠」手数料込み2,440万ユーロ（2,680万ドル。artnet・The Art Newspaper がシャルダンの記録と報道）。2024年にクリスティーズ・パリで「切ったメロン」が2,670万ユーロで「シャルダンの世界記録」と発表されたが、買い手が支払っていないと報じられたため使わない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const SOAPBUBBLES: ArtWork = {
  id: "soapbubbles",
  group: "seiyo",
  title: "シャボン玉",
  artist: "ジャン・シメオン・シャルダン",
  hitokoto:
    "そっとふくらむシャボン玉と、窓ごしにのぞく子ども。はかなさの寓意を、ふだんの一瞬に描きかえた。",
  data: [
    ["制作", "1733〜34年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦61×横63.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/soapbubbles.jpg",
    width: 1200,
    height: 1160,
    alt: "石の窓枠にひじをついた若い男が、細い管でシャボン玉をふくらませる。左にせっけん水のグラス、右下から子どもがのぞく",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジャン・シメオン・シャルダン",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Soap_Bubbles_MET_DP356133.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Soap Bubbles」",
    url: "https://www.metmuseum.org/en/art/collection/search/435888",
  },
  points: [
    {
      title: "はかなさのしるし",
      body: "それまでの北ヨーロッパの絵では、シャボン玉は「命のはかなさ」を教えるしるしでした。シャルダンは、その主題をふだんの一場面として描きました。",
      kata: ["sym", "icon"],
    },
    {
      title: "筆の置き方",
      body: "上着、髪、額、手。粗いのに洗練された絵の具の置き方で、すばらしい表面の効果が生まれています。近づいて筆の跡を見てみましょう。",
      kata: ["mat", "light"],
    },
    {
      title: "のぞく子ども",
      body: "窓の縁の向こうから、小さな子どもがシャボン玉を見つめています。若い男の目線、シャボン玉、子どもの目線を順にたどってみましょう。",
      kata: ["order", "comp"],
    },
  ],
  stories: [
    {
      title: "何枚も描いた構図",
      body: "シャルダンは、成功した構図を自分で描き直しました。この絵ののちの版は、ロサンゼルス郡立美術館とワシントンのナショナル・ギャラリーにあります。",
    },
    {
      title: "奪われ、戻った絵",
      body: "この絵はナチスによってパリの所有者から奪われ、1944年に総統美術館のために不法に買われました。戦後フランスに戻され、持ち主に返還されたのち、1949年にメトロポリタン美術館が購入しました。",
    },
    {
      title: "学校で学ばなかった会員",
      body: "シャルダンは王立絵画彫刻アカデミーの会員でしたが、そこで学んだわけではなく、伝統的な素描の訓練もあまり受けていませんでした。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "寓意の主題を、ふだんの一場面に移した",
    },
    { key: "技術", score: 5, why: "粗く洗練された筆づかいの表面効果" },
    { key: "希少性", score: 3, why: "いくつかの版がある構図の1点" },
    { key: "物語", score: 4, why: "はかなさの寓意と、ナチスからの返還" },
    {
      key: "影響",
      score: 4,
      why: "メトロポリタン美術館の代表作に選ばれている",
    },
  ],
  price: {
    anchor: {
      title: "野いちごの籠",
      artist: "ジャン・シメオン・シャルダン",
      sale: "2022年3月、アールキュリアル（パリ）。手数料込み2,440万ユーロ",
      year: 2022,
      usd: 26_800_000,
      usdLabel: "約2,680万ドル（手数料込み、artnet のドル換算）",
      source: {
        label:
          "artnet News「An Unassuming Chardin Strawberry Painting Fetches a Record-Shattering $26.8 Million at Auction」（2022年）",
        url: "https://news.artnet.com/market/chardin-strawberry-still-life-auction-2090116",
      },
      rule: "① 同じ作者の作品。シャルダンの落札記録（2022年。2024年により高い額の発表があったが、支払いがないと報じられたため使わない）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術5・希少性3・物語2・影響2",
      views: 7_463,
      viewsNote:
        "基準の作品の記事がないため、作者「ジャン・シメオン・シャルダン」の記事でくらべた",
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
      id: "mezzetin",
      text: "同じころのパリの画家ヴァトー。舞台の役者と、ふだんの若者を比べましょう。",
    },
    {
      id: "maid",
      text: "前の世紀のオランダの風俗画。フェルメールの静かな室内と、シャルダンの窓辺です。",
    },
  ],
  kata: ["sym", "icon", "mat", "order", "comp"],
  quiz: [
    {
      q: "それまでの北ヨーロッパの絵で、シャボン玉は何のしるしでしたか。",
      a: "命のはかなさ",
      why: "シャルダンはそれを日常の場面にした。",
    },
    {
      q: "この絵ののちの版がある美術館を1つあげてください。",
      a: "ロサンゼルス郡立美術館（またはワシントンのナショナル・ギャラリー）",
      why: "成功した構図を描き直した。",
    },
    {
      q: "若い男は、何を使ってシャボン玉をふくらませていますか。",
      a: "せっけん水のグラスと細い管",
      why: "グラスは左の窓枠の上にある。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Soap Bubbles」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435888",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435888）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435888",
    },
    {
      label: "The Art Newspaper（2022年3月24日。シャルダンの落札記録）",
      url: "https://www.theartnewspaper.com/2022/03/24/chardins-wild-strawberries-painting-smashes-records-with-euro24m-auction-price",
    },
    {
      label:
        "The Art Newspaper（2024年12月13日。「切ったメロン」の支払いの問題）",
      url: "https://www.theartnewspaper.com/2024/12/13/christies-has-not-been-paid-for-record-breaking-267m-sale-of-chardin-painting",
    },
  ],
  checkedAt: "2026-12-02",
};

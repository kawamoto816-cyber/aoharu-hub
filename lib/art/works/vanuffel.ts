import type { ArtWork } from "../types";

// ルーカス・ファン・ウッフェル（アンソニー・ヴァン・ダイク）。基本データはメトロポリタン美術館の公式 API（objects/436253）、内容は作品ページで確認（2026-12-02）。
// 1622年ごろ・油彩・カンヴァス・124.5×100.6cm・1913年ベンジャミン・アルトマン遺贈（14.40.619）・API のタグ：楽器、男性、肖像、地球儀・
// 作品ページ：ファン・ウッフェルはヴェネツィアに住む裕福なフランドルの商人で、ヴァン・ダイクはヴェネツィアでこの肖像を描いた・ヴェネツィアの盛期ルネサンスの肖像に想を得て、さまざまな関心のしるしとともに教養ある紳士として描いた・
// 製図の道具、リコーダー、ヴィオラ・ダ・ガンバの弓、古代の頭部像、素描、天球儀・見る人に話しかけようと振り向くような珍しい姿勢が、肖像に動きを与える・
// ページの説明文：裕福な商人で船主、イタリアと北ヨーロッパの絵の大きなコレクションをつくった・1616年までにヴェネツィアにいた。音声ガイド5021（文字起こしなし）。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は jamesstuart.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const VANUFFEL: ArtWork = {
  id: "vanuffel",
  group: "seiyo",
  title: "ルーカス・ファン・ウッフェル",
  artist: "アンソニー・ヴァン・ダイク",
  hitokoto:
    "椅子からふり向き、こちらに話しかけそうな商人。天球儀や楽器にかこまれた、教養ある紳士の肖像。",
  data: [
    ["制作", "1622年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦124.5×横100.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/vanuffel.jpg",
    width: 971,
    height: 1200,
    alt: "黒い服に白い襟の男性が、椅子の上で体をひねってこちらを見る。右の机に天球儀、古代の頭部像、紙",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アンソニー・ヴァン・ダイク",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Lucas_van_Uffel_(died_1637)_MET_DT31.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Lucas van Uffel (died 1637)」",
    url: "https://www.metmuseum.org/en/art/collection/search/436253",
  },
  points: [
    {
      title: "ふり向く姿勢",
      body: "椅子に座ったまま、見る人に話しかけようと振り向いたような姿勢。美術館は、この珍しい姿勢が肖像に動きを与えていると説明しています。",
      kata: ["comp", "icon"],
    },
    {
      title: "関心のしるし",
      body: "製図の道具、リコーダー、ヴィオラ・ダ・ガンバの弓、古代の頭部像、素描、天球儀。さまざまなことに関心をもつ人物であることを、まわりの物が示しています。",
      kata: ["sym", "icon"],
    },
    {
      title: "ヴェネツィアの肖像に学ぶ",
      body: "ヴァン・ダイクは、ヴェネツィアの盛期ルネサンスの肖像に想を得て、この人物を教養ある紳士として描きました。",
      kata: ["style", "compare"],
    },
  ],
  stories: [
    {
      title: "ヴェネツィアの商人",
      body: "ルーカス・ファン・ウッフェルは、ヴェネツィアに住む裕福なフランドル出身の商人で、船も持っていました。ヴァン・ダイクは、ヴェネツィアでこの肖像を描きました。",
    },
    {
      title: "絵のコレクター",
      body: "ファン・ウッフェルは、イタリアと北ヨーロッパの絵の大きなコレクションをつくった人物でもありました。",
    },
    {
      title: "若いヴァン・ダイク",
      body: "この絵は1622年ごろ、20代前半のヴァン・ダイクがヴェネツィアで描いた作品です。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "振り向く姿勢で、肖像に動きを与えた",
    },
    { key: "技術", score: 4, why: "黒い服、白い襟、まわりの物を描き分ける" },
    { key: "希少性", score: 3, why: "若いヴァン・ダイクのイタリア時代の肖像" },
    { key: "物語", score: 4, why: "ヴェネツィアの商人でコレクター" },
    { key: "影響", score: 4, why: "ヴェネツィアの肖像に学んだ若いころの作品" },
  ],
  price: {
    anchor: {
      title: "最後の自画像",
      artist: "アンソニー・ヴァン・ダイク",
      sale: "2009年12月、サザビーズ（ロンドン）。手数料込み830万ポンド",
      year: 2009,
      usd: 13_520_000,
      usdLabel:
        "約1,352万ドル（ArtFixDaily が同じ売り立ての総額に示したドル換算の比で換算）",
      source: {
        label:
          "ArtFixDaily「Van Dyck self-portrait soars to record price」（2009年。ヴァン・ダイクの記録と報道）",
        url: "https://artfixdaily.com/news_feed/2009/12/10/van-dyck-self-portrait-soars-to-record-price",
      },
      rule: "① 同じ作者の作品。ヴァン・ダイクの落札最高額（2009年時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性4・物語3・影響2",
      views: 16_393,
      viewsNote:
        "基準の作品の記事がないため、作者「アンソニー・ヴァン・ダイク」の記事でくらべた",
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
      id: "jamesstuart",
      text: "同じヴァン・ダイクの、約10年後のイギリスでの肖像。商人と貴族の描き方を比べましょう。",
    },
    {
      id: "grandtour",
      text: "まわりの物で教養を示す肖像。18世紀のバトーニと比べましょう。",
    },
  ],
  kata: ["comp", "icon", "sym", "style", "compare"],
  quiz: [
    {
      q: "この肖像の人物は、どこに住んでいた商人ですか。",
      a: "ヴェネツィア",
      why: "ヴァン・ダイクはヴェネツィアでこの肖像を描いた。",
    },
    {
      q: "机の上にある、空の星の位置を表す球は何ですか。",
      a: "天球儀",
      why: "さまざまな関心のしるしの1つ。",
    },
    {
      q: "美術館が、この肖像に動きを与えていると説明しているのは何ですか。",
      a: "振り向くような珍しい姿勢",
      why: "見る人に話しかけようとしているように見える。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Lucas van Uffel (died 1637)」（作品ページ・音声ガイド 5021）",
      url: "https://www.metmuseum.org/en/art/collection/search/436253",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436253）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436253",
    },
  ],
  checkedAt: "2026-12-02",
};

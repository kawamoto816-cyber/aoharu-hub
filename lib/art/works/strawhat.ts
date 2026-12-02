import type { ArtWork } from "../types";

// 麦わら帽子の自画像（ファン・ゴッホ）。基本データはメトロポリタン美術館の公式 API（objects/436532）、内容は作品ページで確認（2026-12-02）。
// 1887年・油彩・カンヴァス・40.6×31.8cm・1967年アデレード・ミルトン・ド・グルート遺贈（67.187.70a）・
// 作品ページ：パリ滞在（1886〜88年）中に20点をこえる自画像を描いた・お金がなく、人物画を上達させたかったので、自分がいちばんのモデルになった・
// 手紙「モデルがいないので、自分を描くために、わざと十分よい鏡を買った」・新印象派の技法と色彩理論を知っていたことを示す・
// 以前の農民の習作の裏に描いた数点の1つ（裏は「じゃがいもの皮をむく女」1885年、438722）。
// 日本語版 Wikipedia の「麦わら帽子の自画像」はヴィジェ＝ルブランの作品の記事なので使わない → popularityFixed 1/3。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則（基準は cypresses.ts と同じ）。

export const STRAWHAT: ArtWork = {
  id: "strawhat",
  group: "seiyo",
  title: "麦わら帽子の自画像",
  artist: "フィンセント・ファン・ゴッホ",
  hitokoto:
    "モデルを雇うお金がなく、鏡を買って自分を描いた。パリで描いた20点をこえる自画像の1点。",
  data: [
    ["制作", "1887年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦40.6×横31.8cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/strawhat.jpg",
    width: 964,
    height: 1200,
    alt: "黄色い麦わら帽子をかぶり、赤ひげの男性がこちらを見る胸から上の自画像。背景は短い筆の跡が並ぶ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "フィンセント・ファン・ゴッホ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Self-Portrait_with_a_Straw_Hat_(obverse-_The_Potato_Peeler)_MET_DT1502_cropped2.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Self-Portrait with a Straw Hat (obverse: The Potato Peeler)」",
    url: "https://www.metmuseum.org/en/art/collection/search/436532",
  },
  points: [
    {
      title: "短い筆の跡",
      body: "顔も服も背景も、短い筆の跡を並べて描かれています。パリで知った新印象派（点や短い線で色を並べる描き方）の技法と色彩理論を、ゴッホが取り入れていたことがわかります。",
      kata: ["mat", "style"],
    },
    {
      title: "色の組み合わせ",
      body: "黄色い帽子、赤いひげ、青い服。顔の中にも緑や赤の筆が入っています。どの色がとなり合っているか、近づいて見てみましょう。",
      kata: ["color", "light"],
    },
    {
      title: "裏にも絵がある",
      body: "このカンヴァスの裏には、1885年に描いた農民の習作「じゃがいもの皮をむく女」があります。以前の習作の裏に描いた自画像が、ほかにも数点あります。",
      kata: ["mat", "words"],
    },
  ],
  stories: [
    {
      title: "自分がいちばんのモデル",
      body: "パリにいた1886〜88年、ゴッホは20点をこえる自画像を描きました。お金がないけれど人物画をうまくなりたい。そこで自分自身がモデルになったのです。",
    },
    {
      title: "わざと買った鏡",
      body: "ゴッホは手紙に「モデルがいないので、自分を描くために、わざと十分よい鏡を買った」と書いています。",
    },
    {
      title: "ニューヨークへ",
      body: "1967年、アデレード・ミルトン・ド・グルートの遺贈でメトロポリタン美術館に入りました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "新印象派の技法を取り入れ、自分の描き方へ変えていく途中の作品",
    },
    { key: "技術", score: 4, why: "短い筆の跡で、色を並べて形をつくる" },
    { key: "希少性", score: 3, why: "パリ時代に20点をこえる自画像の1点" },
    {
      key: "物語",
      score: 4,
      why: "鏡を買って描いたこと、裏に別の絵があること",
    },
    { key: "影響", score: 4, why: "ゴッホの自画像としてよく知られる" },
  ],
  price: {
    anchor: {
      title: "糸杉のある果樹園",
      artist: "フィンセント・ファン・ゴッホ",
      sale: "2022年11月、クリスティーズ（ニューヨーク）",
      year: 2022,
      usd: 117_200_000,
      usdLabel: "約1億1,720万ドル",
      source: {
        label:
          "The Art Newspaper「A Van Gogh record: landscape of orchard with cypresses soars to $117m at Paul Allen auction」",
        url: "https://www.theartnewspaper.com/2022/11/11/a-van-gogh-record-landscape-of-orchard-with-cypresses-soars-to-117m-at-paul-allen-auction",
      },
      rule: "① 同じ作者の作品。ファン・ゴッホの絵画の落札最高額（2022年時点。星月夜と同じ基準）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 6_300,
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "rembrandtself",
      text: "同じメトロポリタン美術館の自画像。暗さの中のレンブラントと、明るい色を並べたゴッホです。",
    },
    {
      id: "jatte",
      text: "ゴッホが取り入れた新印象派の代表作。点で描いたスーラと、短い線で描いたゴッホを比べましょう。",
    },
  ],
  kata: ["mat", "style", "color", "light", "words"],
  quiz: [
    {
      q: "ゴッホはパリにいた2年ほどのあいだに、自画像を何点くらい描きましたか。",
      a: "20点をこえる",
      why: "モデルを雇うお金がなかった。",
    },
    {
      q: "ゴッホが自分を描くためにわざと買ったものは何ですか。",
      a: "鏡",
      why: "「十分よい鏡」と手紙に書いている。",
    },
    {
      q: "このカンヴァスの裏に描かれている絵は何ですか。",
      a: "じゃがいもの皮をむく女（農民の習作）",
      why: "1885年の作品。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Self-Portrait with a Straw Hat (obverse: The Potato Peeler)」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436532",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436532）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436532",
    },
  ],
  checkedAt: "2026-12-02",
};

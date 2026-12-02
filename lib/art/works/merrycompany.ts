import type { ArtWork } from "../types";

// テラスの陽気な人々（ヤン・ステーン）。基本データはメトロポリタン美術館の公式 API（objects/437749）、内容は作品ページで確認（2026-12-02）。
// 1670年ごろ・油彩・カンヴァス・141×131.4cm・1958年フレッチャー基金で購入（58.89）・
// 作品ページ：晩年の作品で、子育て、乱れた家庭、「愛の園」といったおなじみの象徴や主題を混ぜ合わせた・ステーンは自分の騒がしい家庭を自嘲的に描くのが得意だった・
// 中心はグラスを空にした妻で、こちらを見ている・左端には酒で顔を赤くし、おどけた帽子をかぶったステーン自身・その隣に帽子にソーセージをさしたハンス・ヴォルスト（ハルスも描いた芝居の人物）・
// オランダではいまも「ヤン・ステーンの家」が散らかった家庭のたとえ。
// 音声ガイド5042は書き起こしなし。日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：サザビーズ（ロンドン）2012年12月「食前の祈り」564万1,250ポンド（908万5,797ドル。The Art Wolf がステーンの記録と報道。Art History News は手数料込みの記録と記す）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const MERRYCOMPANY: ArtWork = {
  id: "merrycompany",
  group: "seiyo",
  title: "テラスの陽気な人々",
  artist: "ヤン・ステーン",
  hitokoto:
    "飲んで、歌って、大騒ぎ。左端で顔を赤くしているのは画家自身。オランダでいまも「散らかった家」のたとえになる画家の絵。",
  data: [
    ["制作", "1670年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦141×横131.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/merrycompany.jpg",
    width: 1115,
    height: 1200,
    alt: "ぶどう棚のテラスで大勢が飲み食いし、楽器を弾く。中央に青い服の女性がこちらを見て座り、手前に犬と子ども、床に倒れた水差し",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ヤン・ステーン",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Merry_Company_on_a_Terrace_MET_DP146455.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Merry Company on a Terrace」",
    url: "https://www.metmuseum.org/en/art/collection/search/437749",
  },
  points: [
    {
      title: "こちらを見る妻",
      body: "画面の中心は、空のグラスを持ってこちらを見ている画家の妻。大騒ぎの中で、見る人と目が合う人物から見ていきましょう。",
      kata: ["order", "words"],
    },
    {
      title: "画家はどこに？",
      body: "左端で、酒で顔を赤くし、おどけた帽子をかぶっているのがステーン自身。隣で帽子にソーセージをさしているのは、芝居の人物ハンス・ヴォルストです。",
      kata: ["icon", "words"],
    },
    {
      title: "まぜこぜの主題",
      body: "子育て、乱れた家庭、恋人たちが集う「愛の園」。ステーンはおなじみの象徴や主題をひとつの画面に混ぜ合わせました。どんな場面が入っているか探してみましょう。",
      kata: ["sym", "comp"],
    },
  ],
  stories: [
    {
      title: "自分の家を笑う画家",
      body: "ステーンは、自分の騒がしい家庭を自嘲的に描くのが得意でした。この絵では、画家本人と妻が登場しています。",
    },
    {
      title: "「ヤン・ステーンの家」",
      body: "オランダではいまも、散らかった家や家庭の混乱を「ヤン・ステーンの家」とよぶことがあります。",
    },
    {
      title: "晩年の大作",
      body: "1670年ごろの晩年の作品で、縦横1メートル半近い大きな画面です。1958年にメトロポリタン美術館が購入しました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "自分の家庭を笑いの種にした",
    },
    { key: "技術", score: 4, why: "大勢の人物と小物を描き分ける" },
    { key: "希少性", score: 4, why: "ステーンの晩年の大きな作品" },
    { key: "物語", score: 5, why: "画家本人と妻、芝居の人物が登場する" },
    { key: "影響", score: 4, why: "名前がことわざのように使われる画家" },
  ],
  price: {
    anchor: {
      title: "食前の祈り",
      artist: "ヤン・ステーン",
      sale: "2012年12月、サザビーズ（ロンドン）。564万1,250ポンド",
      year: 2012,
      usd: 9_085_797,
      usdLabel: "約909万ドル（記事のドル換算。ポンドの額は手数料込み）",
      source: {
        label: "The Art Wolf（2012年12月6日の記事。ステーンの記録と報道）",
        url: "https://theartwolf.com/news/raphael-drawing-sothebys/",
      },
      rule: "① 同じ作者の作品。ステーンの落札最高額（2012年時点）",
      scoreTotal: 14,
      scoreWhy: "革新性2・技術4・希少性3・物語3・影響2",
      views: 4_602,
      viewsNote:
        "基準の作品の記事がないため、作者「ヤン・ステーン」の記事でくらべた",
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
      id: "maid",
      text: "同じ17世紀オランダの家の中の絵。静かにうたた寝する召使いと、大騒ぎの家族です。",
    },
    {
      id: "soapbubbles",
      text: "日常の場面に意味をこめた絵。18世紀フランスのシャルダンと比べましょう。",
    },
  ],
  kata: ["order", "words", "icon", "sym", "comp"],
  quiz: [
    {
      q: "左端で顔を赤くし、おどけた帽子をかぶっているのはだれですか。",
      a: "画家ヤン・ステーン自身",
      why: "自分の家庭を自嘲的に描いた。",
    },
    {
      q: "オランダで「ヤン・ステーンの家」は、何のたとえですか。",
      a: "散らかった家・家庭の混乱",
      why: "いまも使われる言い回し。",
    },
    {
      q: "帽子にソーセージをさしている人物はだれですか。",
      a: "芝居の人物ハンス・ヴォルスト",
      why: "画家ハルスも描いた。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Merry Company on a Terrace」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437749",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437749）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437749",
    },
    {
      label:
        "Art History News「Steen mania continues」（2013年。手数料込み560万ポンドの記録）",
      url: "https://arthistorynews.com/articles/2092_Steen_mania_continues",
    },
  ],
  checkedAt: "2026-12-02",
};

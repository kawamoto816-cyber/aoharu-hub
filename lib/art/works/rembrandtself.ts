import type { ArtWork } from "../types";

// 自画像（レンブラント、1660年、メトロポリタン美術館）。基本データはメトロポリタン美術館の公式 API（objects/437397）、内容は作品ページと音声ガイド（5036）で確認（2026-12-02）。
// 1660年・油彩・カンヴァス・80.3×67.3cm・1913年ベンジャミン・アルトマン遺贈（14.40.618）・署名と1660年の年記・この年の夏に54歳・
// 自画像は約40点が現存・老いのしるしを容赦なく描く：ひそめた眉、目の下の重いたるみ、二重あご、厚い絵の具・合成ニスを除くと、筆を逆さにして柄の先で帽子からはみ出す巻き毛をひっかいた跡が見えた・
// 音声ガイド：妻と子を失い、破産を宣告されていた・両目の焦点が少しずれる・顔にほかのどこより多く絵の具・鼻先のハイライト・自画像には大きな市場があり、宮廷では有名人の肖像を集めるのがはやった。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則（基準は aristotle.ts と同じ）。

export const REMBRANDTSELF: ArtWork = {
  id: "rembrandtself",
  group: "seiyo",
  title: "自画像（1660年）",
  artist: "レンブラント・ファン・レイン",
  hitokoto:
    "54歳の自分を、飾らずに見つめる。眉のしわも目の下のたるみも描いた、レンブラントの自画像。",
  data: [
    ["制作", "1660年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦80.3×横67.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/rembrandtself.jpg",
    width: 989,
    height: 1200,
    alt: "黒いベレー帽をかぶった年配の男性が、暗い背景の中からこちらを見つめる肖像",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "レンブラント・ファン・レイン",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Self-Portrait_MET_DP-16323-001.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Self-Portrait」（1660年）",
    url: "https://www.metmuseum.org/en/art/collection/search/437397",
  },
  points: [
    {
      title: "かくさない老い",
      body: "ひそめた眉、目の下の重いたるみ、二重あご。54歳の自分の顔を、厚い絵の具で飾らずに描いています。",
      kata: ["words", "style"],
    },
    {
      title: "顔に集まる絵の具",
      body: "顔には、ほかのどこよりも多くの絵の具が使われています。鼻の先の明るい点のように、盛り上がった絵の具が光を受けて形をつくります。",
      kata: ["mat", "light"],
    },
    {
      title: "筆の柄でひっかく",
      body: "帽子からはみ出す巻き毛は、筆を逆さに持ち、柄の先で絵の具をひっかいて描いています。表面の合成ニスを取りのぞいたことで、こうした技がよく見えるようになりました。",
      kata: ["mat", "compare"],
    },
  ],
  stories: [
    {
      title: "約40点の自画像",
      body: "レンブラントは生涯に何度も自分を描き、いまも約40点の自画像が残っています。自分を見つめつづけた画家でした。",
    },
    {
      title: "苦しい時期に",
      body: "この絵を描いたころ、レンブラントは妻と子を亡くし、破産も宣告されていました。それでも画面からは、落ち着いた率直さが伝わってきます。",
    },
    {
      title: "自画像はよく売れた",
      body: "当時のヨーロッパの宮廷では、有名人の肖像を集めることがはやっていました。レンブラントの自画像には大きな需要があり、それは画家としての評価の高さを示しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "老いた自分を、そのまま描いた",
    },
    { key: "技術", score: 5, why: "厚い絵の具と筆の柄で、肌や髪を表す" },
    { key: "希少性", score: 4, why: "約40点の自画像のうち、晩年の名品" },
    { key: "物語", score: 4, why: "苦しい時期の、自分との対話" },
    {
      key: "影響",
      score: 4,
      why: "自画像の名手としてのレンブラントを代表する",
    },
  ],
  price: {
    anchor: {
      title: "腰に手を当てた男の肖像",
      artist: "レンブラント・ファン・レイン",
      sale: "2009年12月、クリスティーズ（ロンドン）",
      year: 2009,
      usd: 32_000_000,
      usdLabel: "約3,200万ドル（2,020万ポンド）",
      source: {
        label:
          "Taipei Times（2009年12月10日、AFP。クリスティーズによるとレンブラントの落札最高額）",
        url: "https://www.taipeitimes.com/News/world/archives/2009/12/10/2003460553",
      },
      rule: "① 同じ作者の作品。レンブラントの絵画の落札最高額（2009年時点。アリストテレスと同じ基準）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術4・希少性4・物語3・影響3",
      views: 93_532,
      viewsNote:
        "基準の作品の記事がないため、作者「レンブラント・ファン・レイン」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "保存状態がよく、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "aristotle",
      text: "同じ美術館の、7年前のレンブラント。考えこむ哲学者と、自分を見つめる画家です。",
    },
    {
      id: "monalisa",
      text: "どちらも、こちらを見つめる人物の名画。若い女性のほほえみと、老いた画家のまなざしを比べましょう。",
    },
  ],
  kata: ["words", "style", "mat", "light", "compare"],
  quiz: [
    {
      q: "この自画像を描いたとき、レンブラントは何歳でしたか。",
      a: "54歳",
      why: "1660年の夏に54歳になった。",
    },
    {
      q: "レンブラントの自画像は、いま約何点残っていますか。",
      a: "約40点",
      why: "生涯にわたって自分を描きつづけた。",
    },
    {
      q: "帽子からはみ出す巻き毛は、何を使って描かれていますか。",
      a: "筆を逆さにした柄の先（ひっかいて描いた）",
      why: "表面の合成ニスを取りのぞいて見えるようになった。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Self-Portrait」（作品ページと音声ガイド）",
      url: "https://www.metmuseum.org/en/art/collection/search/437397",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437397）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437397",
    },
  ],
  checkedAt: "2026-12-02",
};

import type { ArtWork } from "../types";

// ピルナ、南から見たオーバートーア（ベルナルド・ベッロット）。基本データはメトロポリタン美術館の公式 API（objects/435646）、内容は作品ページで確認（2026-12-02）。
// 1750年代半ば・油彩・カンヴァス・46.4×78.1cm・1991年ライツマン基金で購入（1991.306）・
// 作品ページ：題は、城壁の門の建物の上にそびえる塔（オーバートーア）から・右の丘の上の高い建物はゾンネンシュタイン城、オーバートーアの左にマリエン教会の屋根と鐘楼、左端に市庁舎の尖塔・
// ベッロットはカナレットの甥で弟子・1747〜58年にドレスデンの宮廷（今のドイツ）で働き、近くの町ピルナを描いた・澄んだ銀色の光は円熟期の特徴・
// ザクセン選帝侯でポーランド王のフリードリヒ・アウグスト2世と宰相ブリュール伯は、より大きなピルナの景色を注文した・この絵はおそらく個人の注文主のため。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2021年7月8日、クリスティーズ（ロンドン）「ナーヴィ橋のあるヴェローナの眺め」1,057万5,000ポンド（1,456万1,775ドル）、ベッロットの最高額（artdaily、The Art Newspaper は手数料込み1,050万ポンドと報道）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const PIRNA: ArtWork = {
  id: "pirna",
  group: "seiyo",
  title: "ピルナ、南から見たオーバートーア",
  artist: "ベルナルド・ベッロット",
  hitokoto:
    "城門の塔、教会の鐘楼、丘の上の城。ドイツの小さな町を、澄んだ銀色の光で描いたカナレットの甥の風景画。",
  data: [
    ["制作", "1750年代半ば"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦46.4×横78.1cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/pirna.jpg",
    width: 1400,
    height: 833,
    alt: "大きな雲の空の下、町の門の建物と四角い塔、左に赤い屋根の教会と鐘楼、右の丘の上に白い城。手前の広場に馬車や人々",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ベルナルド・ベッロット",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Pirna-_The_Obertor_from_the_South_MET_DT4602.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Pirna: The Obertor from the South」",
    url: "https://www.metmuseum.org/en/art/collection/search/435646",
  },
  points: [
    {
      title: "門の上の塔",
      body: "題の「オーバートーア」は、町を囲む城壁の門の建物の上にそびえる塔のことです。画面のまん中に、四角い塔が立っています。",
      kata: ["place", "icon"],
    },
    {
      title: "町の目じるし",
      body: "右の丘の上の高い建物はゾンネンシュタイン城。塔の左には、マリエン教会の屋根と鐘楼、いちばん左に市庁舎の尖塔が空にくっきり見えます。",
      kata: ["place", "order"],
    },
    {
      title: "銀色の光",
      body: "美術館は、この絵の澄んだ銀色の光を、ベッロットの円熟期の特徴だと説明しています。雲の影と、日の当たる建物の白さを比べてみましょう。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "カナレットの甥",
      body: "ベッロットは、ヴェネツィアの景色を描いたカナレットの甥で、弟子でした。ヴェネツィアで生まれ、ドレスデンの宮廷で働き、のちにワルシャワで亡くなりました。",
    },
    {
      title: "ドレスデンの宮廷画家",
      body: "ベッロットは1747〜58年、ドレスデン（今のドイツ）の宮廷で働き、近くの町ピルナを描きました。ザクセン選帝侯でポーランド王のフリードリヒ・アウグスト2世と宰相ブリュール伯は、もっと大きなピルナの景色を注文しています。",
    },
    {
      title: "個人のための小さな版",
      body: "この絵は横78cmほどの小さめの作品で、おそらく個人の注文主のために描かれたと考えられています。宮廷のための大きな景色と、同じ町の別の形です。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "小さな町の目じるしを、一枚の景色にまとめた",
    },
    { key: "技術", score: 4, why: "澄んだ光と、建物の細部を描き分ける" },
    { key: "希少性", score: 3, why: "宮廷の注文とは別の、個人のための作品" },
    { key: "物語", score: 3, why: "ドレスデンの宮廷と、カナレットの甥の話" },
    { key: "影響", score: 3, why: "光が澄んだ円熟期の作品" },
  ],
  price: {
    anchor: {
      title: "ナーヴィ橋のあるヴェローナの眺め",
      artist: "ベルナルド・ベッロット",
      sale: "2021年7月、クリスティーズ（ロンドン）。1,057万5,000ポンド",
      year: 2021,
      usd: 14_561_775,
      usdLabel: "約1,456万ドル（記事のドル換算）",
      source: {
        label:
          "artdaily「Christie's Classic Week evening sales realise $88,982,773」",
        url: "https://artdaily.com/news/137337/Christie-s-Classic-Week-evening-sales-realise--88-982-773-",
      },
      rule: "① 同じ作者の作品。ベッロットの落札最高額（記事の時点）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響4",
      views: 1_704,
      viewsNote:
        "基準の作品の記事がないため、作者「ベルナルド・ベッロット」の記事でくらべた",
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
      id: "sanmarco",
      text: "おじで師のカナレットのヴェネツィア。光の色や、建物の描き方を比べましょう。",
    },
    {
      id: "salisbury",
      text: "どちらも、実在の町の目じるしを描いた風景。コンスタブルの大聖堂と比べましょう。",
    },
  ],
  kata: ["place", "icon", "order", "style", "compare"],
  quiz: [
    {
      q: "ベッロットは、どの画家の甥で弟子でしたか。",
      a: "カナレット",
      why: "ヴェネツィアの景色で知られる画家。",
    },
    {
      q: "題の「オーバートーア」とは何ですか。",
      a: "城壁の門の建物の上にそびえる塔",
      why: "画面のまん中に描かれている。",
    },
    {
      q: "ベッロットが1747〜58年に働いた宮廷は、どこにありましたか。",
      a: "ドレスデン（今のドイツ）",
      why: "近くの町ピルナを描いた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Pirna: The Obertor from the South」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435646",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435646）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435646",
    },
  ],
  checkedAt: "2026-12-02",
};

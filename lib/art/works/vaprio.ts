import type { ArtWork } from "../types";

// ヴァプリオ・ダッダ（ベルナルド・ベッロット）。基本データはメトロポリタン美術館の公式 API（objects/435647）、内容は作品ページで確認（2026-12-02）。
// 1744年・油彩・カンヴァス・64.1×99.7cm・1939年 ジョゼフ・ピューリッツァー遺贈の資金で購入（39.142）・現在は展示されていない・
// 作品ページ：アッダ川の上にそびえる建物の正面に当たる日の光を注意深く演出し、右のカノニカ・ダッダと中央のヴァプリオという北イタリアの村を描き出す・
// 手前の身なりのよい人々は、この絵を見る人の代わりとなり、絵のような景色に興味を示して指さす・関連する素描の書き込みによると、この絵と対の絵（今はナポリのカポディモンテ美術館）を1744年にミラノのシモネッタ伯爵のために描いた。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。ベッロット2点目。基準は pirna.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const VAPRIO: ArtWork = {
  id: "vaprio",
  group: "seiyo",
  title: "ヴァプリオ・ダッダ",
  artist: "ベルナルド・ベッロット",
  hitokoto:
    "川の上にそびえる村の建物に、日の光が当たる。手前の人たちが、この景色を指さしてながめている。",
  data: [
    ["制作", "1744年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦64.1×横99.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/vaprio.jpg",
    width: 1400,
    height: 910,
    alt: "暗い雲の空の下、川の向こう岸の高台に白い建物が並び、日の光が当たる。川には小舟、右手前の岸に着飾った人々が集まり、景色を指さす",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ベルナルド・ベッロット",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Vaprio_d%27Adda_MET_DT4603.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Vaprio d'Adda」",
    url: "https://www.metmuseum.org/en/art/collection/search/435647",
  },
  points: [
    {
      title: "建物に当たる光",
      body: "川の上にそびえる建物の正面に、日の光が当たっています。ベッロットはこの光を注意深く演出して、村を浮かび上がらせました。",
      kata: ["light"],
    },
    {
      title: "2つの村",
      body: "右に見えるのがカノニカ・ダッダ、中央がヴァプリオ。アッダ川をはさんだ北イタリアの村です。",
      kata: ["comp"],
    },
    {
      title: "景色を見る人たち",
      body: "右手前の身なりのよい人たちは、景色を指さしてながめています。絵を見るわたしたちの代わりです。",
      kata: ["comp", "icon"],
    },
  ],
  stories: [
    {
      title: "伯爵のための2枚",
      body: "関連する素描の書き込みによると、ベッロットはこの絵と対の絵を、1744年にミラノのシモネッタ伯爵のために描きました。",
    },
    {
      title: "ナポリにある対の絵",
      body: "対になるもう1枚は、今はナポリのカポディモンテ美術館にあります。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "見る人の代わりになる人物を手前に置く" },
    { key: "技術", score: 4, why: "建物に当たる光の演出" },
    { key: "希少性", score: 3, why: "対の絵がナポリに残る" },
    { key: "物語", score: 3, why: "伯爵のために描いた2枚" },
    { key: "影響", score: 3, why: "若いころの北イタリアの景色" },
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
      id: "pirna",
      text: "同じベッロット。のちにドイツで描いたピルナの町と、若いころの北イタリアの村を比べましょう。",
    },
    {
      id: "warwick",
      text: "ベッロットのおじカナレット。イギリスのウォリック城の景色と比べましょう。",
    },
  ],
  kata: ["light", "comp", "icon"],
  quiz: [
    {
      q: "この絵に描かれている川の名前は何ですか。",
      a: "アッダ川",
      why: "北イタリアの川。",
    },
    {
      q: "右手前の人たちは、絵の中でどんな役割をしていますか。",
      a: "絵を見る人の代わり",
      why: "景色を指さしてながめている。",
    },
    {
      q: "ベッロットがこの絵を描いたのは、だれのためですか。",
      a: "ミラノのシモネッタ伯爵",
      why: "対の絵とともに1744年に描いた。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Vaprio d'Adda」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435647",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435647）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435647",
    },
  ],
  checkedAt: "2026-12-02",
};

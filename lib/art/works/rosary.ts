import type { ArtWork } from "../types";

// ロザリオを持つ男性の肖像（ルーカス・クラナッハ（父））。基本データはメトロポリタン美術館の公式 API（objects/436040）、内容は作品ページで確認（2026-12-02）。
// 1508年ごろ・油彩・オーク板・47.6×35.2cm・1929年 H・O・ハヴマイヤー夫人遺贈（29.100.24）・現在は展示されていない・
// 作品ページ：男女の肖像が、今は失われた中央の板（聖母子か）をはさむ、ばらばらになった三連祭壇画の片翼・身なりのよい若い男性が、ロザリオの珠を数えながら静かに祈るように見える・
// 指輪にオランダの2つの貴族の家の紋章があり、ネーデルラントの人とみられる・クラナッハは1508年にネーデルラントを訪れたときに描いたとみられる。
// ロザリオを持つ手はラベルとメタデータで左右が食いちがうため、ページでは左右を書かない。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は luther.ts と同じ落札（クラナッハ（父）本人の記録）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const ROSARY: ArtWork = {
  id: "rosary",
  group: "seiyo",
  title: "ロザリオを持つ男性の肖像",
  artist: "ルーカス・クラナッハ（父）",
  hitokoto:
    "毛皮の服の若い男性が、ロザリオの珠を数えながら静かに祈る。もとは三連祭壇画の片側だった。",
  data: [
    ["制作", "1508年ごろ"],
    ["材料", "油彩・オーク板"],
    ["大きさ", "縦47.6×横35.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/rosary.jpg",
    width: 897,
    height: 1200,
    alt: "黒い帽子に肩までの黒髪の若い男性。毛皮のえりの黒い服を着て、胸の前で赤い珠のロザリオを両手で持つ。指に指輪。背景は暗い緑",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ルーカス・クラナッハ（父）",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Portrait_of_a_Man_with_a_Rosary_MET_DP280790.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Portrait of a Man with a Rosary」",
    url: "https://www.metmuseum.org/en/art/collection/search/436040",
  },
  points: [
    {
      title: "ロザリオの珠",
      body: "男性はロザリオの珠を数えながら、静かに祈っているように見えます。",
      kata: ["icon"],
    },
    {
      title: "指輪の紋章",
      body: "指輪には、オランダの2つの貴族の家の紋章があります。そこから、ネーデルラントの人とみられています。",
      kata: ["icon"],
    },
    {
      title: "毛皮のえり",
      body: "毛皮のえりの黒い服。身なりのよい若い男性です。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "三連祭壇画の片側",
      body: "この絵は、男性と女性の肖像が中央の板をはさむ三連祭壇画の片側でした。中央の板は今は失われ、聖母子が描かれていたかもしれません。",
    },
    {
      title: "1508年の旅",
      body: "クラナッハは1508年にネーデルラントを訪れました。この肖像は、そのときに描いたとみられています。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "祈る人を三連祭壇画の翼に描く" },
    { key: "技術", score: 4, why: "毛皮や指輪の細かな描写" },
    { key: "希少性", score: 3, why: "ばらばらになった祭壇画の片翼" },
    { key: "物語", score: 3, why: "指輪の紋章とネーデルラントへの旅" },
    { key: "影響", score: 3, why: "若いクラナッハの肖像の1点" },
  ],
  price: {
    anchor: {
      title: "真実の口",
      artist: "ルーカス・クラナッハ（父）",
      sale: "2015年7月、サザビーズ（ロンドン）",
      year: 2015,
      usd: 14_400_000,
      usdLabel: "約1,440万ドル（記事の金額）",
      source: {
        label:
          "Antiques and The Arts Weekly「Fresh Cranach The Elder Work Takes $14.4 Million At Sotheby's」",
        url: "https://www.antiquesandthearts.com/fresh-cranach-the-elder-work-takes-14-4-million-at-sothebys",
      },
      rule: "① 同じ作者の作品。クラナッハ（父）の落札最高額（記事の時点）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術4・希少性3・物語4・影響3",
      views: 12_648,
      viewsNote:
        "基準の作品の記事がないため、作者「ルーカス・クラナッハ」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "日本語版 Wikipedia の「マルティン・ルター」は人物の記事で、この絵だけの記事は見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "luther",
      text: "同じクラナッハの工房。宗教改革者ルターの肖像と比べましょう。",
    },
    {
      id: "portinari",
      text: "これも祭壇画の両はしで祈る人の肖像。メムリンクの夫婦の肖像と比べましょう。",
    },
  ],
  kata: ["icon", "style"],
  quiz: [
    {
      q: "男性が手に持って数えているものは何ですか。",
      a: "ロザリオの珠",
      why: "静かに祈っているように見える。",
    },
    {
      q: "男性がネーデルラントの人とみられる手がかりは何ですか。",
      a: "指輪の紋章",
      why: "オランダの2つの貴族の家の紋章。",
    },
    {
      q: "この絵は、もとはどんな作品の一部でしたか。",
      a: "三連祭壇画（の片翼）",
      why: "中央の板は失われた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Portrait of a Man with a Rosary」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436040",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436040）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436040",
    },
    {
      label:
        "Antiques and The Arts Weekly「Fresh Cranach The Elder Work Takes $14.4 Million At Sotheby's」",
      url: "https://www.antiquesandthearts.com/fresh-cranach-the-elder-work-takes-14-4-million-at-sothebys",
    },
  ],
  checkedAt: "2026-12-02",
};

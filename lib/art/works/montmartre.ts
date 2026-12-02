import type { ArtWork } from "../types";

// モンマルトル大通り、冬の朝（ピサロ）。基本データはメトロポリタン美術館の公式 API（objects/437310）、内容は作品ページで確認（2026-12-02）。
// 1897年・油彩・カンヴァス・64.8×81.3cm・1960年カトリン・S・ヴィエトール寄贈（60.174）・
// 作品ページ：1890年代、エラニーの田舎の家を離れてパリに滞在し、大通りの連作を描いた・1897年初め、グラン・オテル・ド・リュシーの部屋から「大通りの端から端まで見渡せる」と驚いた・
// 「ほとんど鳥の目で、馬車、乗合馬車、人々、大きな木々、大きな家並み」と書いた・2月から4月に、右のイタリアン大通りを2点、左のモンマルトル大通りを14点描き、窓の下の都会の光景を記録した。
// 音声ガイドなし。日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：サザビーズ（ロンドン）2014年2月5日、同じ連作の「モンマルトル大通り、春の朝」3,210万ドル（1,968万ポンド。HENI がピサロの落札記録と紹介。手数料の有無は書かれていない）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const MONTMARTRE: ArtWork = {
  id: "montmartre",
  group: "seiyo",
  title: "モンマルトル大通り、冬の朝",
  artist: "カミーユ・ピサロ",
  hitokoto:
    "ホテルの窓から見下ろした、パリの大通り。2月から4月のあいだに、この大通りだけで14点描いた。",
  data: [
    ["制作", "1897年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦64.8×横81.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/montmartre.jpg",
    width: 1400,
    height: 1120,
    alt: "高い位置から見下ろした、並木と建物の続く大通り。馬車や人々が行き交い、奥は白くかすむ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "カミーユ・ピサロ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Boulevard_Montmartre_on_a_Winter_Morning_MET_DT1906.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「The Boulevard Montmartre on a Winter Morning」",
    url: "https://www.metmuseum.org/en/art/collection/search/437310",
  },
  points: [
    {
      title: "鳥の目の視点",
      body: "ピサロはホテルの部屋から大通りを見下ろして描きました。手紙には「ほとんど鳥の目で、馬車、乗合馬車、人々、大きな木々、大きな家並み」が見えると書いています。高い視点で、道が奥へ吸いこまれていきます。",
      kata: ["comp", "order"],
    },
    {
      title: "冬の朝の空気",
      body: "葉の落ちた並木、白くかすむ奥の通り。題名の「冬の朝」の空気が、全体の色で表されています。",
      kata: ["light", "color"],
    },
    {
      title: "同じ窓から14回",
      body: "ピサロは1897年の2月から4月に、この窓から左のモンマルトル大通りを14点、右のイタリアン大通りを2点描きました。同じ景色をくり返し描いた連作の1点です。",
      kata: ["compare", "place"],
    },
  ],
  stories: [
    {
      title: "田舎からパリへ",
      body: "1890年代、ピサロはエラニーの田舎の家を離れてパリに滞在し、大通りの連作を描きました。",
    },
    {
      title: "「端から端まで見渡せる」",
      body: "1897年の初め、ピサロはグラン・オテル・ド・リュシーの部屋からの眺めに、「大通りの端から端まで見渡せる」と驚きました。",
    },
    {
      title: "ニューヨークへ",
      body: "1960年、カトリン・S・ヴィエトールが夫を記念してメトロポリタン美術館に寄贈しました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "高い窓からの視点で、都会の動きを連作にした",
    },
    { key: "技術", score: 4, why: "冬の朝の空気を、色で表す" },
    { key: "希少性", score: 3, why: "14点の連作の1点" },
    { key: "物語", score: 3, why: "ホテルの窓から描いた連作" },
    { key: "影響", score: 3, why: "窓の下の都会の光景を記録した連作" },
  ],
  price: {
    anchor: {
      title: "モンマルトル大通り、春の朝",
      artist: "カミーユ・ピサロ",
      sale: "2014年2月、サザビーズ（ロンドン）。1,968万ポンド",
      year: 2014,
      usd: 32_100_000,
      usdLabel: "約3,210万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label:
          "HENI「The Painting Stolen by the Nazis That Set Camille Pissarro's Auction Record」",
        url: "https://heni.com/news/article/camille-pissarro-le-boulevard-montmartre-matinee-de-printemps-2014-02-05",
      },
      rule: "① 同じ作者・同じ連作の作品。ピサロの落札最高額（2014年時点）",
      scoreTotal: 16,
      scoreWhy: "革新性4・技術4・希少性3・物語3・影響2",
      views: 30_070,
      viewsNote:
        "基準の作品の記事がないため、作者「カミーユ・ピサロ」の記事でくらべた",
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
      id: "rainyday",
      text: "同じころのパリの通り。地上から見たカイユボットの雨の日と、窓から見下ろしたピサロの冬の朝です。",
    },
    {
      id: "stacks",
      text: "同じ景色を季節や時間を変えてくり返し描いた連作。モネの積みわらと比べましょう。",
    },
  ],
  kata: ["comp", "order", "light", "color", "compare"],
  quiz: [
    {
      q: "ピサロは、この大通りをどこから見下ろして描きましたか。",
      a: "ホテルの部屋の窓",
      why: "グラン・オテル・ド・リュシー。",
    },
    {
      q: "ピサロがこの窓からモンマルトル大通りを描いたのは、何点ですか。",
      a: "14点",
      why: "右のイタリアン大通りも2点描いた。",
    },
    {
      q: "パリに来る前、ピサロが暮らしていたのはどこですか。",
      a: "エラニー（田舎）",
      why: "1890年代にパリに滞在して大通りを描いた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「The Boulevard Montmartre on a Winter Morning」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437310",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437310）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437310",
    },
  ],
  checkedAt: "2026-12-02",
};

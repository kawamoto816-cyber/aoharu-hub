import type { ArtWork } from "../types";

// ムーラン・ルージュにて（トゥールーズ＝ロートレック）。基本データ・解説・来歴はシカゴ美術館の公式 API（artworks/61128）、人物の様子は同館の記事（articles/839）で確認（2026-12-02）。
// 1892〜95年・油彩・カンヴァス・123×141cm・1928年にフレデリック・クレイ・バートレットが寄贈（1928.610）・左下にモノグラムの印・
// 19世紀後半のパリでカフェ・コンセールが人気、ムーラン・ルージュは1889年開業、ロートレックは常連で予約席があった・仲間の常連や芸人の集団肖像・
// 奥で髪を整えるのは踊り子ラ・グーリュ・座っているのは踊り子ラ・マカロナ、ジャーヌ・アヴリル、写真家ポール・セスコー、詩人エドゥアール・デュジャルダン、ワイン商モーリス・ギベール・
// 右端からのぞく歌手メイ・ミルトンの顔は強い照明で鮮やかな緑・店は電気照明を前提に設計され、ロートレックは人工の光を描くのを楽しんだ・画家本人は奥に小さく、背の高いいとこ（医師ガブリエル・タピエ・ド・セレイラン）と並ぶ・
// 記事：アヴリルは赤橙色の髪で後ろ姿、有名人を配置して娯楽を宣伝する意図、ロートレックは1882年にモンマルトルへ。
// 画像は Wikimedia Commons（シカゴ美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const MOULINROUGE: ArtWork = {
  id: "moulinrouge",
  group: "seiyo",
  title: "ムーラン・ルージュにて",
  artist: "アンリ・ド・トゥールーズ＝ロートレック",
  hitokoto:
    "電気の光に照らされた、パリの夜の社交場。右端の緑の顔と、奥に小さく描かれた画家自身を探そう。",
  data: [
    ["制作", "1892〜95年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦123×横141cm"],
    ["所蔵", "シカゴ美術館"],
  ],
  image: {
    src: "/media/art/moulinrouge.jpg",
    width: 1400,
    height: 1224,
    alt: "夜の店内でテーブルを囲む人々。右端に緑がかった顔の女性が大きく描かれ、奥にシルクハットの男たち",
    credit: {
      via: "Wikimedia Commons（シカゴ美術館 オープンアクセス）",
      author: "アンリ・ド・トゥールーズ＝ロートレック",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Henri_de_Toulouse-Lautrec_-_At_the_Moulin_Rouge_-_1928.610_-_Art_Institute_of_Chicago.jpg",
    },
  },
  official: {
    label: "シカゴ美術館「At the Moulin Rouge」",
    url: "https://www.artic.edu/artworks/61128/at-the-moulin-rouge",
  },
  points: [
    {
      title: "緑の顔",
      body: "右端からのぞく歌手メイ・ミルトンの顔は、強い照明に照らされて鮮やかな緑色です。ムーラン・ルージュは電気の照明を前提に建てられた店で、ロートレックはその人工の光を描くのを楽しみました。",
      kata: ["light", "color"],
    },
    {
      title: "画家はどこに？",
      body: "奥のほうに、ロートレック自身が小さく描かれています。背の高いいとこと並んで歩いています。赤い髪の女性の上のあたりを探してみましょう。",
      kata: ["order", "icon"],
    },
    {
      title: "有名人の集合写真",
      body: "テーブルを囲むのは、踊り子や写真家、詩人、ワイン商など、ロートレックの仲間の常連たち。奥では人気の踊り子ラ・グーリュが髪を整えています。だれがどこにいるか、確かめてみましょう。",
      kata: ["comp", "place"],
    },
  ],
  stories: [
    {
      title: "予約席のある常連",
      body: "ムーラン・ルージュは1889年に開いた、パリでいちばん有名なカフェ・コンセール（歌や踊りを見せる酒場）。ロートレックは常連で、自分の予約席があったほどでした。",
    },
    {
      title: "店の宣伝にも",
      body: "名の知れた人たちを画面に配置することで、モンマルトルの娯楽を宣伝するねらいもあったと考えられています。ロートレックは1882年にモンマルトルに移り住みました。",
    },
    {
      title: "シカゴへ",
      body: "画家の死後、画商などの手を経て、1928年にシカゴのバートレットが美術館に寄贈しました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "電気の光に照らされた夜の社交場を、仲間の集団肖像として描いた",
    },
    { key: "技術", score: 4, why: "人工の光の色を、思い切った色で表す" },
    { key: "希少性", score: 4, why: "ロートレックの代表的な油彩画" },
    { key: "物語", score: 5, why: "実在の有名人と、画家自身が登場する" },
    {
      key: "影響",
      score: 4,
      why: "パリの夜の文化を伝える絵として知られる",
    },
  ],
  price: {
    anchor: {
      title: "洗濯女",
      artist: "アンリ・ド・トゥールーズ＝ロートレック",
      sale: "2005年11月、クリスティーズ（ニューヨーク）",
      year: 2005,
      usd: 22_416_000,
      usdLabel: "約2,242万ドル",
      source: {
        label:
          "The Jerusalem Post「Auctions: Lautrec's laundrymaid tops $22m」（ロートレックの世界記録と報じた）",
        url: "https://www.jpost.com/Arts-and-Culture/Arts/Auctions-Lautrecs-laundrymaid-tops-22m",
      },
      rule: "① 同じ作者の作品。ロートレックの落札最高額（2005年時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響3",
      views: 52_331,
      viewsNote:
        "基準の作品の記事がないため、作者「アンリ・ド・トゥールーズ＝ロートレック」の記事でくらべた",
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
      id: "parade",
      text: "同じころのパリの夜の娯楽を描いた絵。点で描いたスーラのサーカスと、ロートレックの酒場です。",
    },
    {
      id: "jatte",
      text: "同じシカゴ美術館の、パリの人々の群像。日曜の昼の川辺と、夜の社交場を比べましょう。",
    },
  ],
  kata: ["light", "color", "order", "comp", "place"],
  quiz: [
    {
      q: "この絵の右端で、緑色の顔で描かれている人物はだれですか。",
      a: "歌手メイ・ミルトン",
      why: "強い電気の照明に照らされている。",
    },
    {
      q: "ムーラン・ルージュが開業したのは何年ですか。",
      a: "1889年",
      why: "パリでいちばん有名なカフェ・コンセール。",
    },
    {
      q: "ロートレック自身は、画面のどこに描かれていますか。",
      a: "奥に小さく（背の高いいとこと並んで）",
      why: "いとこは医師のタピエ・ド・セレイラン。",
    },
  ],
  sources: [
    {
      label: "シカゴ美術館「At the Moulin Rouge」（作品ページ）",
      url: "https://www.artic.edu/artworks/61128/at-the-moulin-rouge",
    },
    {
      label: "シカゴ美術館 公式 API（artworks/61128、来歴）",
      url: "https://api.artic.edu/api/v1/artworks/61128",
    },
    {
      label:
        "シカゴ美術館「Toulouse-Lautrec: Representing the Celebrity Brand」",
      url: "https://www.artic.edu/articles/839/toulouse-lautrec-representing-the-celebrity-brand",
    },
  ],
  checkedAt: "2026-12-02",
};

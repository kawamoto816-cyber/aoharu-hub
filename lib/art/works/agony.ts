import type { ArtWork } from "../types";

// オリーブ山の祈り（ラファエロ）。基本データはメトロポリタン美術館の公式 API（objects/437371）、内容は作品ページで確認（2026-12-02）。
// 1504年ごろ・油彩・板（祭壇画の台座＝プレデッラの1枚）・24.1×28.9cm・1932年 多くの寄付者の資金で購入（32.130.1）・現在は展示されていない・
// 作品ページ：もとは近くに展示されている祭壇画の台座の一部で、キリストの最後の日々の3場面の一つ・逮捕の前にキリストが祈り、弟子たちはまわりで眠る・
// 杯を差し出す小さな天使は「この杯をわたしから過ぎ去らせてください」というキリストの思いを目に見える形にしたもの・繊細な風景の中に、眠る弟子一人ひとりを注意深く観察したポーズで描いた。
// 来歴（ページのメタデータ）：ペルージャの聖アントニオ・ダ・パドヴァ修道院（1663年まで）→ クリスティーナ女王（ローマ）ほか。コロンナ祭壇画（colonna.ts）と同じ修道院。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。ラファエロ2点目。基準は colonna.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const AGONY: ArtWork = {
  id: "agony",
  group: "seiyo",
  title: "オリーブ山の祈り（ゲツセマネの祈り）",
  artist: "ラファエロ・サンティ",
  hitokoto:
    "ひざまずいて祈るキリストと、まわりで眠る弟子たち。縦24cmほどの小さな板に描かれた、祭壇画の台座の1場面。",
  data: [
    ["制作", "1504年ごろ"],
    ["材料", "油彩・板"],
    ["大きさ", "縦24.1×横28.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/agony.jpg",
    width: 1400,
    height: 1210,
    alt: "青空と木のある野原。中央で紫の服の人物がひざまずいて手を合わせ、右上の天使が杯を差し出す。手前に3人の弟子が座ったりうずくまったりして眠る",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ラファエロ・サンティ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Agony_in_the_Garden_MET_DP136373.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The Agony in the Garden」",
    url: "https://www.metmuseum.org/en/art/collection/search/437371",
  },
  points: [
    {
      title: "杯を持つ天使",
      body: "右上の小さな天使が杯を差し出しています。「この杯をわたしから過ぎ去らせてください」というキリストの思いを、目に見える形にしたものです。",
      kata: ["icon"],
    },
    {
      title: "眠る弟子たち",
      body: "キリストが祈るあいだ、弟子たちはまわりで眠っています。一人ひとりのポーズが、注意深く観察して描かれています。",
      kata: ["comp", "style"],
    },
    {
      title: "繊細な風景",
      body: "細い木や遠くの青い丘など、場面は繊細な風景の中に描かれています。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "祭壇画の台座",
      body: "この板は、もとは祭壇画の下の台座（プレデッラ）の一部でした。キリストの最後の日々を描いた3場面の一つです。",
    },
    {
      title: "逮捕の前の祈り",
      body: "聖書の物語で、キリストは逮捕される前に祈りました。そのあいだ、弟子たちは眠ってしまいます。",
    },
    {
      title: "ペルージャの修道院から",
      body: "この板は、ペルージャの聖アントニオ修道院にありました。1663年にローマにいたクリスティーナ女王に売られました。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "思いを天使と杯で目に見える形にした" },
    { key: "技術", score: 4, why: "小さな板に風景と眠る人のポーズ" },
    { key: "希少性", score: 4, why: "若いラファエロの祭壇画の台座の1枚" },
    { key: "物語", score: 4, why: "逮捕の前の祈りと眠る弟子たち" },
    { key: "影響", score: 3, why: "祭壇画と組み合わせて見る台座の絵" },
  ],
  price: {
    anchor: {
      title: "若い使徒の頭部（黒チョークの素描）",
      artist: "ラファエロ・サンティ",
      sale: "2012年12月、サザビーズ（ロンドン）。2,970万ポンド",
      year: 2012,
      usd: 47_800_000,
      usdLabel: "約4,780万ドル（記事のドル換算。手数料の有無は書かれていない）",
      source: {
        label:
          "The Art Wolf（2012年12月6日の記事。ラファエロの新しい落札記録と報道）",
        url: "https://theartwolf.com/news/raphael-drawing-sothebys/",
      },
      rule: "① 同じ作者の作品。ラファエロの落札最高額（2012年時点。素描の記録）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術5・希少性4・物語2・影響2（素描）",
      views: 62_104,
      viewsNote:
        "基準の作品の記事がないため、作者「ラファエロ・サンティ」の記事でくらべた",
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
      id: "colonna",
      text: "同じラファエロ、同じペルージャの聖アントニオ修道院から来た祭壇画。大きな祭壇画と、小さな台座の場面を比べましょう。",
    },
    {
      id: "shepherds",
      text: "同じルネサンスのイタリア。マンテーニャの「羊飼いの礼拝」と、風景の中の人物の描き方を比べましょう。",
    },
  ],
  kata: ["icon", "comp", "style"],
  quiz: [
    {
      q: "この絵は、もとは祭壇画のどの部分でしたか。",
      a: "台座（プレデッラ）",
      why: "キリストの最後の日々の3場面の一つ。",
    },
    {
      q: "右上の天使が差し出しているものは何ですか。",
      a: "杯",
      why: "キリストの思いを目に見える形にした。",
    },
    {
      q: "キリストが祈るあいだ、弟子たちは何をしていますか。",
      a: "眠っている",
      why: "一人ひとりのポーズが注意深く描かれている。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「The Agony in the Garden」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437371",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437371）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437371",
    },
  ],
  checkedAt: "2026-12-02",
};

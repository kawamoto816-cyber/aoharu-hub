import type { ArtWork } from "../types";

// ゴーヴァルダナ山を持ち上げるクリシュナ（『ハリヴァンシャ』の一葉）。基本データはメトロポリタン美術館の公式 API（objects/448183）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド6734は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const KRISHNA: ArtWork = {
  id: "krishna",
  group: "sekai",
  title: "ゴーヴァルダナ山を持ち上げるクリシュナ（『ハリヴァンシャ』の一葉）",
  artist: "ムガル朝の宮廷画家",
  hitokoto:
    "大雨から村人を守るため、山をまるごと持ち上げる神。ムガル朝の画家が新しく考えた場面。",
  data: [
    ["制作", "1590〜95年ごろ（おそらくラホール、今のパキスタン）"],
    ["形", "挿絵入り写本の一葉"],
    ["材料", "紙に墨、不透明水彩、金"],
    ["大きさ", "縦28.9×横20cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/krishna.jpg",
    width: 873,
    height: 1200,
    alt: "縦長の細密画。上半分に色とりどりの岩の山がのしかかり、その下のまん中に青い肌のクリシュナが立つ。まわりには大勢の村人と牛がいる",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ムガル朝の宮廷画家",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%22Krishna_Holds_Up_Mount_Govardhan_to_Shelter_the_Villagers_of_Braj%22,_Folio_from_a_Harivamsa_(The_Legend_of_Hari_(Krishna))_MET_DP231327.jpg",
    },
  },
  official: {
    label:
      'メトロポリタン美術館「"Krishna Holds Up Mount Govardhan to Shelter the Villagers of Braj", Folio from a Harivamsa」',
    url: "https://www.metmuseum.org/en/art/collection/search/448183",
  },
  points: [
    {
      title: "まん中のクリシュナ",
      body: "画面のまん中に、青い肌のクリシュナが立っています。まず、この人物を見つけましょう。",
      kata: ["order", "icon"],
    },
    {
      title: "頭の上の山",
      body: "画面の上半分は、大きな山です。クリシュナはこの山を持ち上げ、その下を村人の避難場所にしています。",
      kata: ["comp", "sym"],
    },
    {
      title: "山の下の人と動物",
      body: "山の下には、大勢の村人と牛が集まっています。一人ひとりの顔や動きを見くらべましょう。",
      kata: ["order", "comp"],
    },
  ],
  stories: [
    {
      title: "インドラの雨",
      body: "この絵は、インドラ神が送った雨から、ブラジの村人を守るために、クリシュナがゴーヴァルダナ山を持ち上げる場面です。",
    },
    {
      title: "アクバル帝の翻訳事業",
      body: "アクバル帝の時代（1556〜1605年）に、『マハーバーラタ』『ラーマーヤナ』『ハリヴァンシャ』などのヒンドゥーの物語がペルシア語に訳され、初めて挿絵がつけられました。",
    },
    {
      title: "新しい構図",
      body: "ほかの写本では、宮廷の画家は昔のイランの写本の図や様式を受けついで描きました。しかし、これらの物語では、新しい構図を自分たちで考えなければなりませんでした。",
    },
  ],
  values: [
    { key: "革新性", score: 5, why: "ヒンドゥーの物語に新しい構図を考えた" },
    { key: "技術", score: 4, why: "細かな人物と色の重なり" },
    { key: "希少性", score: 4, why: "16世紀末の宮廷写本の一葉" },
    { key: "物語", score: 5, why: "村人を守るために山を持ち上げる神" },
    { key: "影響", score: 4, why: "ムガル絵画とヒンドゥーの物語の出会い" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "shahjahan",
      text: "ムガル朝の宮廷の絵どうし。皇帝の肖像と、神話の場面を比べましょう。",
    },
    {
      id: "nataraja",
      text: "インドの神の姿どうし。踊るシヴァの像と、山を持ち上げるクリシュナを比べましょう。",
    },
  ],
  kata: ["order", "icon", "comp", "sym", "words"],
  quiz: [
    {
      q: "クリシュナは、何を持ち上げていますか。",
      a: "ゴーヴァルダナ山",
      why: "インドラ神の雨から村人を守るため。",
    },
    {
      q: "この物語をペルシア語に訳させた皇帝はだれですか。",
      a: "アクバル帝",
      why: "在位1556〜1605年。",
    },
    {
      q: "これらの物語の挿絵で、画家たちは何をしなければなりませんでしたか。",
      a: "新しい構図を考えること",
      why: "ほかの写本では図や様式を受けついだ。",
    },
  ],
  sources: [
    {
      label:
        'メトロポリタン美術館「"Krishna Holds Up Mount Govardhan to Shelter the Villagers of Braj", Folio from a Harivamsa」（作品ページ）',
      url: "https://www.metmuseum.org/en/art/collection/search/448183",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/448183）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/448183",
    },
  ],
  checkedAt: "2026-12-02",
};

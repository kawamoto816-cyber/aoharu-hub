import type { ArtWork } from "../types";

// サデの祭り（シャー・タフマースプの『シャー・ナーメ』の一葉）。基本データはメトロポリタン美術館の公式 API（objects/452111）、内容は作品ページと音声ガイド9794（子ども向け）で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド9794は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const SADA: ArtWork = {
  id: "sada",
  group: "sekai",
  title: "サデの祭り（シャー・タフマースプの『シャー・ナーメ』の一葉）",
  artist: "スルタン・ムハンマド（とされる）",
  hitokoto:
    "石を投げたら、火花が出た。火の発見を祝う王の宴を描いた、ペルシアの写本の一葉。",
  data: [
    ["制作", "1525年ごろ（イラン、タブリーズ）"],
    ["形", "挿絵入り写本の一葉"],
    ["材料", "紙に不透明水彩、墨、銀、金"],
    ["大きさ", "絵 縦24.1×横23cm（紙 縦47×横31.8cm）"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/sada.jpg",
    width: 826,
    height: 1200,
    alt: "写本の一葉。上に細かな絵、下にペルシア文字の文章。絵には色とりどりの岩山と木々、まん中で燃える火、まわりに座る王と人びと、鹿や山羊などの動物",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "スルタン・ムハンマド（とされる）",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%22The_Feast_of_Sada%22,_Folio_22v_from_the_Shahnama_(Book_of_Kings)_of_Shah_Tahmasp_MET_DT463.jpg",
    },
  },
  official: {
    label:
      'メトロポリタン美術館「"The Feast of Sada", Folio 22v from the Shahnama (Book of Kings) of Shah Tahmasp」',
    url: "https://www.metmuseum.org/en/art/collection/search/452111",
  },
  points: [
    {
      title: "まん中の火",
      body: "画面のまん中で火が燃えています。この絵の主役は、この火です。",
      kata: ["order", "icon"],
    },
    {
      title: "人と動物",
      body: "人物と動物は、ゆかいで、やさしく描かれています。美術館は、これがスルタン・ムハンマドの作品のいちばん生き生きした特徴だと説明しています。",
      kata: ["style", "order"],
    },
    {
      title: "わくをこえる山",
      body: "山は画面のふちまで立ち上がり、絵のわくの外へもはみ出しています。こうした構図も、彼の様式の特徴です。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "フーシャング王の時代",
      body: "物語では、フーシャング王の時代に、人びとは鉱物の使い道や、かじ、農業、水を引く技術を知るようになりました。",
    },
    {
      title: "石と火花",
      body: "ある日、王は岩かげにひそむ竜を見つけて石を投げました。石は竜には当たらず、大きな岩に当たって火花が飛びました。",
    },
    {
      title: "火を祝う宴",
      body: "王はこの大切さに気づき、大きな火をたいて、発見を祝う宴をひらきました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "わくをこえて立ち上がる山の構図" },
    { key: "技術", score: 5, why: "金や銀も使った細かな絵" },
    { key: "希少性", score: 5, why: "王のために作られた写本の一葉" },
    { key: "物語", score: 4, why: "火の発見の物語" },
    {
      key: "影響",
      score: 4,
      why: "名高い王の写本の一葉",
    },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "krishna",
      text: "写本の一葉どうし。ムガル朝のクリシュナの場面と、ペルシアの王の宴を比べましょう。",
    },
    {
      id: "shahjahan",
      text: "イスラーム世界の宮廷の絵どうし。皇帝の肖像と、物語の場面を比べましょう。",
    },
  ],
  kata: ["order", "icon", "style", "comp", "words", "color"],
  quiz: [
    {
      q: "この絵の主役は何ですか。",
      a: "まん中の火",
      why: "火の発見を祝う宴。",
    },
    {
      q: "王が投げた石は、何に当たりましたか。",
      a: "大きな岩",
      why: "竜には当たらず、火花が飛んだ。",
    },
    {
      q: "山の描き方には、どんな特徴がありますか。",
      a: "画面のふちまで立ち上がり、わくの外へはみ出す",
      why: "スルタン・ムハンマドの様式の特徴。",
    },
  ],
  sources: [
    {
      label:
        'メトロポリタン美術館「"The Feast of Sada", Folio 22v from the Shahnama (Book of Kings) of Shah Tahmasp」（作品ページ）',
      url: "https://www.metmuseum.org/en/art/collection/search/452111",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/452111）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/452111",
    },
  ],
  checkedAt: "2026-12-02",
};

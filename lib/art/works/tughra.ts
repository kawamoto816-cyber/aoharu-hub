import type { ArtWork } from "../types";

// スレイマン大帝のトゥグラ（花押）。基本データはメトロポリタン美術館の公式 API（objects/449533）、内容は作品ページと音声ガイド（906）で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const TUGHRA: ArtWork = {
  id: "tughra",
  group: "sekai",
  title: "スレイマン大帝のトゥグラ（花押）",
  artist: "オスマン帝国の宮廷（イスタンブール）",
  hitokoto:
    "青と金でかざった大きな模様は、じつは皇帝のサイン。名前と父の名と「つねに勝つ者」という言葉が組みこまれている。",
  data: [
    ["制作", "1555〜60年ごろ（オスマン帝国）"],
    ["形", "書（文書の一部）"],
    ["材料", "紙にインク、不透明水彩、金"],
    ["大きさ", "縦52.1×横64.5cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/tughra.jpg",
    width: 1400,
    height: 1129,
    alt: "紙の上に、青い線でふちどられた大きな模様。左に大きなだ円が2重にひろがり、右に3本の縦の線が立つ。中は金と青の細かい草花の文様でうめられている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "オスマン帝国の宮廷の書家と彩飾師",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Tughra_(Official_Signature)_of_Sultan_S%C3%BCleiman_the_Magnificent_(r._1520%E2%80%9366)_MET_DP251197.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Tughra (Insignia) of Sultan Süleiman the Magnificent (r. 1520–66)」",
    url: "https://www.metmuseum.org/en/art/collection/search/449533",
  },
  points: [
    {
      title: "3本の柱と2つの輪",
      body: "右に3本の縦の線、左に2重のだ円の輪。トゥグラは、時代とともにこの複雑な形になりました。",
      kata: ["comp", "sho"],
    },
    {
      title: "下の真ん中の名前",
      body: "名前は、下の真ん中の、線が重なったところに書かれています。「スレイマン、セリム・ハンの子、つねに勝つ者」と読めます。",
      kata: ["sho", "order"],
    },
    {
      title: "線の中の花",
      body: "線のあいだは、細いつると、本物のような花でうめられています。書の線の美しさを引き立てるかざりです。",
      kata: ["color", "mat"],
    },
  ],
  stories: [
    {
      title: "皇帝のしるし",
      body: "トゥグラは、スルタン（皇帝）の権威を表す、書でできたしるしです。勅令などの公の文書や、貨幣に使われました。オスマン帝国の最初のスルタンが1324年に使ったとされます。",
    },
    {
      title: "2人がかりの仕事",
      body: "かざりのない、決まった形のトゥグラを書く係の宮廷の書家がいました。大切な文書では、宮廷の彩飾師がそれを美しくかざりました。",
    },
    {
      title: "文書のいちばん上",
      body: "音声ガイドによると、スルタンは命令を美しい書で紙に書かせ、そのいちばん上にトゥグラを描かせました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "名前を、1つの模様に組み上げた" },
    { key: "技術", score: 5, why: "のびやかな線と、細かい花のかざり" },
    { key: "希少性", score: 4, why: "スレイマン大帝の時代のトゥグラ" },
    { key: "物語", score: 4, why: "サインが、皇帝の権威のしるしになる" },
    { key: "影響", score: 4, why: "オスマン帝国の書の美しさを伝える" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "bluequran",
      text: "どちらも、読むことより形の美しさを大切にしたアラビア文字。コーランの1葉と、皇帝のサインを比べましょう。",
    },
    {
      id: "shoyahaku",
      text: "持ち主のしるしが主役になる例。中国の絵に押された印と、オスマン帝国の皇帝のサインを比べましょう。",
    },
  ],
  kata: ["order", "comp", "color", "sho", "mat"],
  quiz: [
    {
      q: "トゥグラとは何ですか。",
      a: "スルタン（皇帝）の権威を表す、書でできたしるし",
      why: "公の文書や貨幣に使われた。",
    },
    {
      q: "トゥグラには、名前のほかにどんな言葉が入っていますか。",
      a: "父の名、称号、「つねに勝つ者」",
      why: "決まった形があった。",
    },
    {
      q: "トゥグラを美しくかざったのは、だれですか。",
      a: "宮廷の彩飾師",
      why: "書くのは宮廷の書家。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Tughra (Insignia) of Sultan Süleiman the Magnificent (r. 1520–66)」（作品ページ・音声ガイド 906）",
      url: "https://www.metmuseum.org/en/art/collection/search/449533",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/449533）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/449533",
    },
  ],
  checkedAt: "2026-12-02",
};

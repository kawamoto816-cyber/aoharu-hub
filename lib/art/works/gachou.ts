import type { ArtWork } from "../types";

// 王羲之観鵞図。基本データはメトロポリタン美術館の公式 API（objects/40081）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド7460は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。画像は巻物の一部（あずまやの部分）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const GACHOU: ArtWork = {
  id: "gachou",
  group: "sekai",
  title: "王羲之観鵞図",
  reading: "おうぎしかんがず",
  artist: "銭選（元）",
  hitokoto:
    "あずまやから、水べをながめる人。書の名人・王羲之は、ガチョウの首の動きから筆づかいのひらめきを得たという。",
  data: [
    ["制作", "1295年ごろ（元）"],
    ["形", "巻物（手巻）"],
    ["材料", "紙本着色（紙に墨、色、金）"],
    ["大きさ", "画面 縦23.2×横92.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/gachou.jpg",
    width: 1400,
    height: 623,
    alt: "巻物の一部。右に、青と緑の岩と木にかこまれたあずまやがあり、中に人が立つ。左には墨の書と、たくさんの赤い印",
    note: "巻物の一部",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "銭選",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E5%85%83_%E9%8C%A2%E9%81%B8_%E7%8E%8B%E7%BE%B2%E4%B9%8B%E8%A7%80%E9%B5%9D%E5%9C%96_%E5%8D%B7-Wang_Xizhi_watching_geese_MET_DP302816.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Wang Xizhi watching geese」",
    url: "https://www.metmuseum.org/en/art/collection/search/40081",
  },
  points: [
    {
      title: "あずまやの人",
      body: "あずまやに立って外をながめているのが、書の名人の王羲之です。",
      kata: ["order", "icon"],
    },
    {
      title: "青と緑の岩",
      body: "岩や木は、青と緑でぬられています。「青緑（せいりょく）」とよばれる古い描き方を、わざと古風に使っています。",
      kata: ["color", "style"],
    },
    {
      title: "現実らしくない空間",
      body: "画家は、絵の中の空間を本物らしく見せないようにしています。夢の中のような、昔の世界を思わせるためです。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "ガチョウと書",
      body: "王羲之は、伝説的な書の名人です。ガチョウの首のしなやかな動きなど、自然の形からひらめきを得たと伝えられています。",
    },
    {
      title: "滅びた国の人として",
      body: "1276年、南宋の都・杭州が落ちました。銭選はそのあと、滅びた王朝に心をよせる「遺民」として生きることをえらびました。",
    },
    {
      title: "古い描き方をえらぶ理由",
      body: "現実とはちがう、夢のような昔の世界を描くこと。それは、宋が滅びたあとに画家が感じた、時代との切れめを表す方法だったと、美術館は説明しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "古い描き方を、わざと選んで気持ちを表した",
    },
    { key: "技術", score: 4, why: "青と緑の岩と、細い線" },
    { key: "希少性", score: 4, why: "元のはじめの文人の絵" },
    { key: "物語", score: 5, why: "書の名人と、滅びた国の画家" },
    { key: "影響", score: 4, why: "昔の様式で今を語る、文人画の例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "jushoku",
      text: "同じ中国の巻物。墨だけで秋の空気を描いた北宋の郭熙と、青と緑で昔の世界を描いた元の銭選を比べましょう。",
    },
    {
      id: "shoyahaku",
      text: "どちらも、絵のまわりに赤い印と書がならびます。後の人たちが絵をどう大切にしたかを見ましょう。",
    },
  ],
  kata: ["order", "comp", "color", "icon", "style", "byobu"],
  quiz: [
    {
      q: "あずまやにいる人は、だれですか。",
      a: "王羲之",
      why: "伝説的な書の名人。",
    },
    {
      q: "王羲之は、何の動きからひらめきを得たと伝えられていますか。",
      a: "ガチョウの首の動き",
      why: "自然の形から学んだ。",
    },
    {
      q: "岩や木をぬった、青と緑の描き方を何といいますか。",
      a: "青緑（せいりょく）",
      why: "わざと古風に使っている。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Wang Xizhi watching geese」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/40081",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/40081）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/40081",
    },
  ],
  checkedAt: "2026-12-02",
};

import type { ArtWork } from "../types";

// 秋林閒釣図。基本データはメトロポリタン美術館の公式 API（objects/45682）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。画像は表装の部分を切りとって絵の部分だけにした。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const ANGLER: ArtWork = {
  id: "angler",
  group: "sekai",
  title: "秋林閒釣図",
  reading: "しゅうりんかんちょうず",
  artist: "沈周",
  hitokoto: "糸も針もない釣りざお。秋の林で、心のなかの楽しみを味わう人。",
  data: [
    ["制作", "1475年（中国・明）"],
    ["形", "掛軸"],
    ["材料", "紙に墨と色"],
    ["大きさ", "絵 縦152.4×横62.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/angler.jpg",
    width: 500,
    height: 1200,
    alt: "縦長の掛軸の絵。下半分に葉の少ない秋の木々が岩の上から高くのび、その根もとに学者の服の人が座る。上のほうに漢字の詩が書かれている",
    note: "表装の部分を切りとり、絵の部分だけを表示しています。",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "沈周",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E6%98%8E_%E6%B2%88%E5%91%A8_%E7%A7%8B%E6%9E%97%E9%96%92%E9%87%A3%E5%9C%96_%E8%BB%B8-Silent_Angler_in_an_Autumn_Wood_MET_DP-13849-002.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Silent fisherman in an autumn wood」",
    url: "https://www.metmuseum.org/en/art/collection/search/45682",
  },
  points: [
    {
      title: "手前いっぱいの木",
      body: "手前の木々が画面をうめています。うしろの景色は描かず、筆の線そのものを見せています。",
      kata: ["comp", "style"],
    },
    {
      title: "釣りをする人",
      body: "木の根もとに、学者の服を着た人が、豹の皮の上に座っています。小さな人物を探しましょう。",
      kata: ["order", "icon"],
    },
    {
      title: "糸のない釣りざお",
      body: "釣りざおには、糸も針もありません。かくれ住む楽しみは心のありかたなのだ、ということを示しています。",
      kata: ["sym", "words"],
    },
  ],
  stories: [
    {
      title: "かくれ住む画家",
      body: "沈周は、学者の画家の理想として、役人にならずに暮らしました。絵と書を、自分をみがくものと考えていました。",
    },
    {
      title: "48歳の作",
      body: "この絵は沈周が48歳のときの作です。早いころの作品ですが、力強い筆と構図に、のちの円熟した様式が見えています。",
    },
    {
      title: "友のために",
      body: "この絵は、たずねてきた親子二人の友人のために描かれました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "うしろを描かずに筆の線を見せる構図" },
    { key: "技術", score: 5, why: "力強い筆の線" },
    { key: "希少性", score: 4, why: "1475年の年記がある沈周の作" },
    { key: "物語", score: 4, why: "糸のない釣りざおの意味" },
    { key: "影響", score: 4, why: "学者の画家の理想を表す" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "jushoku",
      text: "中国の山水画どうし。北宋の郭熙と、明の沈周の木の描き方を比べましょう。",
    },
    {
      id: "gachou",
      text: "人物のいる中国の絵どうし。王羲之の鵞鳥の絵と、秋の林の釣り人を比べましょう。",
    },
  ],
  kata: ["comp", "style", "order", "icon", "sym", "words"],
  quiz: [
    {
      q: "釣りざおには、何がありませんか。",
      a: "糸と針",
      why: "かくれ住む楽しみが心のありかたであることを示す。",
    },
    {
      q: "釣り人は何の上に座っていますか。",
      a: "豹の皮",
      why: "学者の服を着ている。",
    },
    {
      q: "この絵はだれのために描かれましたか。",
      a: "たずねてきた親子二人の友人",
      why: "沈周48歳の作。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Silent fisherman in an autumn wood」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/45682",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/45682）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/45682",
    },
  ],
  checkedAt: "2026-12-02",
};

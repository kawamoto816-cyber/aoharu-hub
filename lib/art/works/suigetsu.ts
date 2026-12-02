import type { ArtWork } from "../types";

// 水月観音図。基本データはメトロポリタン美術館の公式 API（objects/36029）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const SUIGETSU: ArtWork = {
  id: "suigetsu",
  group: "sekai",
  title: "水月観音図",
  reading: "すいげつかんのんず",
  artist: "作者不明（高麗）",
  hitokoto:
    "波の上の岩にすわる観音。衣には金の文様。右下の小さな子どもが、手を合わせて見上げている。",
  data: [
    ["制作", "14世紀前半（高麗）"],
    ["形", "掛軸"],
    ["材料", "絹本着色（絹に色）"],
    ["大きさ", "縦114.5×横55.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/suigetsu.jpg",
    width: 607,
    height: 1200,
    alt: "暗い色の絹に描かれた観音。ななめ向きに岩にすわり、うすい衣とかざりを身につける。足もとに波と小さな人びと。金色の表装",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "高麗の画家",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%EC%88%98%EC%9B%94%EA%B4%80%EC%9D%8C%EB%8F%84_%EA%B3%A0%EB%A0%A4-%E6%B0%B4%E6%9C%88%E8%A7%80%E9%9F%B3%E5%9C%96_%E9%AB%98%E9%BA%97-Water-moon_Avalokiteshvara_MET_DT5289.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Water-moon Avalokiteshvara」",
    url: "https://www.metmuseum.org/en/art/collection/search/36029",
  },
  points: [
    {
      title: "衣の金の文様",
      body: "観音の衣には、金で文様が描かれています。これは高麗の仏画の、きわだった特色です。",
      kata: ["mat", "style"],
    },
    {
      title: "右下の子ども",
      body: "右下に立つのは、教えをもとめて旅をする善財童子です。この子が観音に会う話が、絵のもとになっています。",
      kata: ["icon", "order"],
    },
    {
      title: "月とうさぎ",
      body: "上のほうに小さな月があり、中でうさぎが不老不死の薬をついています。",
      kata: ["icon", "sym"],
    },
  ],
  stories: [
    {
      title: "旅人を守る観音",
      body: "水月観音は、災いや病をふせぎ、旅をする人を守る力があるとして信仰されました。高麗の時代に人気のあった姿です。",
    },
    {
      title: "絹のうらからもぬる",
      body: "絵の具は、すける絹のうらとおもての両方からぬられています。色とかがやきを強めるための技法です。ただ、光に当たって色あせた絵の具もあります。",
    },
    {
      title: "足もとの行列",
      body: "観音の足もとでは、竜王が、きれいに着かざった小さな人びとをひきいています。そのあとを、海の怪物たちが宝物を持ってついていきます。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "絹のうらとおもてからぬって、色を深める" },
    { key: "技術", score: 5, why: "金の文様と、すける衣の表現" },
    { key: "希少性", score: 5, why: "高麗の仏画" },
    { key: "物語", score: 4, why: "善財童子が観音をたずねる物語" },
    { key: "影響", score: 4, why: "高麗の仏画の特色をよく伝える" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "mathurabuddha",
      text: "仏教の像と絵。インドの石の仏と、朝鮮半島の絹の観音を比べましょう。",
    },
    {
      id: "moonjar",
      text: "同じ朝鮮半島の美術。金と色でうめた高麗の仏画と、文様のない朝鮮王朝の白い壺を比べましょう。",
    },
  ],
  kata: ["order", "icon", "sym", "mat", "style", "byobu"],
  quiz: [
    {
      q: "右下に立つ子どもは、だれですか。",
      a: "善財童子",
      why: "教えをもとめて旅をする子ども。",
    },
    {
      q: "衣に金で文様を描くのは、どの時代の仏画の特色ですか。",
      a: "高麗",
      why: "きわだった特色とされる。",
    },
    {
      q: "水月観音は、どんな力があると信じられましたか。",
      a: "災いや病をふせぎ、旅人を守る",
      why: "高麗の時代に人気があった。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Water-moon Avalokiteshvara」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/36029",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/36029）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/36029",
    },
  ],
  checkedAt: "2026-12-02",
};

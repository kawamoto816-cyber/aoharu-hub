import type { ArtWork } from "../types";

// 剔紅 牡丹文 合子。基本データはメトロポリタン美術館の公式 API（objects/60980）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド未確認。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const LACQUERBOX: ArtWork = {
  id: "lacquerbox",
  group: "sekai",
  title: "剔紅 牡丹文 合子",
  reading: "てっこう ぼたんもん ごうす",
  artist: "中国・明（永楽年間）",
  hitokoto:
    "赤い漆を何層も重ねて、彫る。ふたいっぱいに牡丹がさく、明の宮廷の箱。",
  data: [
    ["制作", "15世紀前半（中国・明、永楽年間 1403〜24年）"],
    ["形", "ふたつきの丸い箱（合子）"],
    ["材料", "彫漆（赤い漆を彫ったもの）"],
    ["大きさ", "高さ6.4cm、直径15.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/lacquerbox.jpg",
    width: 1400,
    height: 1050,
    alt: "赤い漆の丸い箱。ふたの上一面に、大きな牡丹の花と葉が深く彫られている。側面にも花の文様がめぐる",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "明の宮廷工房",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E6%98%8E_%E6%B0%B8%E6%A8%82_%E5%89%94%E7%B4%85%E7%89%A1%E4%B8%B9%E7%B4%8B%E7%9B%92-Box_with_peonies_MET_DP255461.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Covered box with peonies and seasonal flowers」",
    url: "https://www.metmuseum.org/en/art/collection/search/60980",
  },
  points: [
    {
      title: "ふたの牡丹",
      body: "ふたには牡丹が彫られています。牡丹は、名誉と富のしるしです。",
      kata: ["sym", "icon"],
    },
    {
      title: "側面の花",
      body: "側面には、椿、菊、ざくろがめぐっています。季節の花を探しましょう。",
      kata: ["order", "icon"],
    },
    {
      title: "彫りの深さ",
      body: "赤い漆を彫って、花や葉を浮き上がらせています。光の当たり方で、深さを見ましょう。",
      kata: ["mat", "light"],
    },
  ],
  stories: [
    {
      title: "彫漆のさかり",
      body: "赤い漆を彫る彫漆は、1400年代のはじめに作られる数がいちばん多くなり、細工もすぐれていました。",
    },
    {
      title: "底の六文字",
      body: "底には「大明永楽年製」の六文字があります。永楽帝の時代に、宮廷の工房で宮廷のために作られたことがわかります。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "花を立体的に浮き上がらせる彫漆" },
    { key: "技術", score: 5, why: "深く彫った牡丹の細工" },
    { key: "希少性", score: 4, why: "永楽年間の銘がある宮廷の箱" },
    { key: "物語", score: 3, why: "名誉と富の牡丹" },
    { key: "影響", score: 4, why: "彫漆のさかりを示す例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "cloisonne",
      text: "明のはじめの宮廷の工芸どうし。七宝と彫漆を比べましょう。",
    },
    {
      id: "melon",
      text: "植物を形や文様にした器どうし。高麗の青磁と、明の彫漆を比べましょう。",
    },
  ],
  kata: ["sym", "icon", "order", "mat", "light", "kogei"],
  quiz: [
    {
      q: "牡丹は何のしるしですか。",
      a: "名誉と富",
      why: "ふたいっぱいに彫られている。",
    },
    {
      q: "底の六文字からわかることは何ですか。",
      a: "永楽年間に宮廷の工房で作られたこと",
      why: "「大明永楽年製」。",
    },
    {
      q: "彫漆は、いつごろさかりでしたか。",
      a: "1400年代のはじめ",
      why: "細工もすぐれていた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Covered box with peonies and seasonal flowers」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/60980",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/60980）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/60980",
    },
  ],
  checkedAt: "2026-12-02",
};

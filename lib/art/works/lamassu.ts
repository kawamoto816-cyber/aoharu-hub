import type { ArtWork } from "../types";

// 人の頭と翼をもつ獅子（ラマッス）。基本データはメトロポリタン美術館の公式 API（objects/322609）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド901（子ども向け）は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const LAMASSU: ArtWork = {
  id: "lamassu",
  group: "sekai",
  title: "人の頭と翼をもつ獅子（ラマッス）",
  artist: "アッシリア（新アッシリア時代）",
  hitokoto:
    "人の顔、鳥の翼、獅子の体。宮殿の門を守った高さ3メートルの石の守り神で、足は5本ある。",
  data: [
    ["制作", "紀元前883〜859年ごろ（アッシリア）"],
    ["形", "門の像（浮き彫り）"],
    ["材料", "石膏質のアラバスター（やわらかい石）"],
    ["大きさ", "高さ311.2×幅62.2×奥行276.9cm、重さ約7.3トン"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/lamassu.jpg",
    width: 698,
    height: 1200,
    alt: "角のある高い帽子をかぶり、長いひげの人の顔をした石の像。体は獅子で、背中に大きな翼。正面から見ると前足をそろえて立っている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アッシリアの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Human-headed_winged_lion_(lamassu)_MET_DT880.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Human-headed winged lion (lamassu)」",
    url: "https://www.metmuseum.org/en/art/collection/search/322609",
  },
  points: [
    {
      title: "5本の足",
      body: "この像には足が5本あります。正面から見るとしっかり立っているように見え、横から見ると前へ歩いているように見えます。",
      kata: ["order", "comp"],
    },
    {
      title: "角のある帽子",
      body: "頭の帽子には角がついています。これは、この像が神であることを示すしるしです。",
      kata: ["icon"],
    },
    {
      title: "腰の帯",
      body: "体には帯をしめています。帯は、力のしるしです。",
      kata: ["icon", "sym"],
    },
  ],
  stories: [
    {
      title: "門を守る",
      body: "ラマッスは、アッシリアの宮殿の大切な門を守り、支える役目をしていました。王の碑文にも、門に石の獣をすえたと書かれています。",
    },
    {
      title: "新しい都ニムルド",
      body: "アッシリアの王アッシュルナツィルパル2世（在位 紀元前883〜859年）は、ニムルド（昔のカルフ）に大きな都をきずきました。それまでのニムルドは、地方の町にすぎませんでした。",
    },
    {
      title: "6万9574人の宴",
      body: "紀元前879年、王は都の完成を祝って宴をひらきました。碑文には、まねいた人の数が6万9574人と記されています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "正面と横の両方から見られる5本足の工夫" },
    { key: "技術", score: 5, why: "石に彫った翼の羽根や、ひげの細かな表現" },
    { key: "希少性", score: 5, why: "紀元前9世紀の宮殿の門の像" },
    { key: "物語", score: 5, why: "都をきずいた王と、門の守り神" },
    { key: "影響", score: 4, why: "アッシリアの宮殿の美術を代表する形" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "sphinx",
      text: "人の頭と獅子の体をもつ像どうし。エジプトのスフィンクスと、アッシリアのラマッスを比べましょう。",
    },
    {
      id: "dendur",
      text: "王が建てた建物の一部が、美術館に来た例。エジプトの神殿と、アッシリアの宮殿の門の像を比べましょう。",
    },
  ],
  kata: ["order", "comp", "icon", "sym", "mat"],
  quiz: [
    {
      q: "この像の足は何本ありますか。",
      a: "5本",
      why: "正面からは立って見え、横からは歩いて見える。",
    },
    {
      q: "帽子の角は、何を示していますか。",
      a: "神であること",
      why: "帯は力のしるし。",
    },
    {
      q: "ラマッスは、宮殿のどこに置かれましたか。",
      a: "大切な門",
      why: "門を守り、支えた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Human-headed winged lion (lamassu)」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/322609",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/322609）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/322609",
    },
  ],
  checkedAt: "2026-12-02",
};

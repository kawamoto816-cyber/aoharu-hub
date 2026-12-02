import type { ArtWork } from "../types";

// 馬に乗るシャー・ジャハーン。基本データはメトロポリタン美術館の公式 API（objects/451267）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const SHAHJAHAN: ArtWork = {
  id: "shahjahan",
  group: "sekai",
  title: "馬に乗るシャー・ジャハーン",
  artist: "パヤーグ（ムガル帝国）",
  hitokoto:
    "光の輪を背にした皇帝が、白と黒のまだらの馬に乗る。弓の金の先に、顕微鏡でしか見えない画家のサインがかくれている。",
  data: [
    ["制作", "絵は1630年ごろ（インド・ムガル帝国）"],
    ["形", "画帖の1葉"],
    ["材料", "紙にインク、不透明水彩、金"],
    ["大きさ", "縦38.9×横25.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/shahjahan.jpg",
    width: 805,
    height: 1200,
    alt: "うすい青緑の空を背に、白と黒のまだらの馬に乗る横向きの男性。頭のまわりに金の光の輪、手に長い槍。まわりを花の文様の金色の枠がかこむ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "パヤーグ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%22Shah_Jahan_on_Horseback%22,_Folio_from_the_Shah_Jahan_Album_MET_DT1030.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「“Shah Jahan on Horseback”, Folio from the Shah Jahan Album」",
    url: "https://www.metmuseum.org/en/art/collection/search/451267",
  },
  points: [
    {
      title: "頭の光の輪",
      body: "皇帝の頭のまわりには、金の光の輪が描かれています。",
      kata: ["icon", "sym"],
    },
    {
      title: "横顔",
      body: "皇帝も馬も、ま横から描かれています。細い線と、こまかい色ぬりで、服や馬具のかざりまで描きこんでいます。",
      kata: ["order", "style"],
    },
    {
      title: "花の枠",
      body: "絵のまわりは、花をちりばめた枠でかこまれています。この絵は、皇帝の画帖（アルバム）の1ページでした。",
      kata: ["comp", "mat"],
    },
  ],
  stories: [
    {
      title: "3人の皇帝につかえた画家",
      body: "画家のパヤーグは、アクバル、ジャハーンギール、シャー・ジャハーンの3人の皇帝につかえました。画家として働いた期間は、70年におよびます。",
    },
    {
      title: "かくれたサイン",
      body: "絵の下の枠に、パヤーグの作と書かれています。最近、皇帝の弓の金の先に、顕微鏡で見える大きさのサインが見つかり、それがたしかめられました。",
    },
    {
      title: "画家の兄弟",
      body: "兄弟のバルチャンドも、すぐれた画家でした。2人でいっしょに描いた絵もいくつかあります。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "皇帝を光の輪で特別な存在として表す" },
    {
      key: "技術",
      score: 5,
      why: "顕微鏡で見えるサインを書きこむほどの細かさ",
    },
    { key: "希少性", score: 4, why: "皇帝の画帖の1葉で、作者がわかる" },
    { key: "物語", score: 4, why: "弓の先にかくれたサイン" },
    { key: "影響", score: 4, why: "ムガル帝国の細密画を代表する1点" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "shoyahaku",
      text: "皇帝と馬の絵どうし。唐の皇帝の馬と、ムガル帝国の皇帝の馬上の姿を比べましょう。",
    },
    {
      id: "tughra",
      text: "16〜17世紀のイスラム世界の皇帝の表し方。名前を模様にしたオスマン帝国と、姿を描いたムガル帝国を比べましょう。",
    },
  ],
  kata: ["order", "comp", "icon", "sym", "style", "mat"],
  quiz: [
    {
      q: "この絵を描いた画家はだれですか。",
      a: "パヤーグ",
      why: "3人の皇帝につかえた。",
    },
    {
      q: "画家のサインは、どこに見つかりましたか。",
      a: "皇帝の弓の金の先",
      why: "顕微鏡で見える大きさ。",
    },
    {
      q: "この絵は、もとは何の1ページでしたか。",
      a: "皇帝の画帖（アルバム）",
      why: "花の枠でかこまれている。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「“Shah Jahan on Horseback”, Folio from the Shah Jahan Album」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/451267",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/451267）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/451267",
    },
  ],
  checkedAt: "2026-12-02",
};

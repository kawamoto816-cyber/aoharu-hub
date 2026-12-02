import type { ArtWork } from "../types";

// 歩く獅子のパネル（バビロン）。基本データはメトロポリタン美術館の公式 API（objects/322585）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド7040は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const ISHTARLION: ArtWork = {
  id: "ishtarlion",
  group: "sekai",
  title: "歩く獅子のパネル（バビロン）",
  artist: "バビロニア（新バビロニア時代）",
  hitokoto:
    "青いれんがの壁を、口をあけた獅子が歩く。色ぐすりをかけたれんがで、町じゅうをいろどったバビロンの大通りの一部。",
  data: [
    ["制作", "紀元前604〜562年ごろ（バビロニア）"],
    ["形", "壁のパネル（浮き彫り）"],
    ["材料", "色ぐすりをかけたれんが"],
    ["大きさ", "縦97.2×横227.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/ishtarlion.jpg",
    width: 1400,
    height: 607,
    alt: "青緑色のれんがの壁に、白っぽい体と黄色いたてがみの獅子が、口をあけて左へ歩く姿が浮き彫りになっている。下に黄色い帯",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "バビロニアの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Panel_with_striding_lion_MET_DT891.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Panel with striding lion」",
    url: "https://www.metmuseum.org/en/art/collection/search/322585",
  },
  points: [
    {
      title: "れんがのつぎ目",
      body: "獅子の体は、何十個ものれんがに分かれています。1つずつ型で形をつくり、色ぐすりをかけて焼き、組み合わせています。",
      kata: ["mat", "kogei"],
    },
    {
      title: "浮き出た体",
      body: "獅子は、壁から少し浮き出ています。平らな絵ではなく、浮き彫りです。",
      kata: ["order", "mat"],
    },
    {
      title: "歩く向き",
      body: "獅子は口をあけ、一方向へ歩いています。同じ形の獅子が、通りにそっていくつもならんでいました。",
      kata: ["comp"],
    },
  ],
  stories: [
    {
      title: "色の町バビロン",
      body: "南メソポタミアでは石がめずらしかったので、型でつくり、色ぐすりをかけたれんがで建物をつくりました。白・黒・青・赤・黄の浮き彫りが門や建物をかざり、バビロンは色あざやかな町になりました。",
    },
    {
      title: "行列の大通り",
      body: "この獅子は、町の中からイシュタル門をぬけて、新年の祭りの建物へつづく「行列道路」の壁にならんでいました。イシュタル門を建てたのは、ネブカドネザル2世（在位 紀元前604〜562年）です。",
    },
    {
      title: "女神イシュタルの動物",
      body: "獅子は、女神イシュタルと結びついた動物です。くり返しならぶ獅子は、通りを守り、祭りの行列を神殿へみちびく役目をしていました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "色ぐすりのれんがで、町じゅうをかざる" },
    { key: "技術", score: 5, why: "型・色・焼きを合わせた浮き彫りのれんが" },
    { key: "希少性", score: 4, why: "バビロンの行列道路の壁の一部" },
    { key: "物語", score: 4, why: "女神の動物が、祭りの行列をみちびく" },
    {
      key: "影響",
      score: 4,
      why: "色ぐすりのれんがで町をかざった、バビロンの例",
    },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "mihrab",
      text: "どちらも、色ぐすりをかけた焼きもので壁をかざる技。紀元前6世紀のバビロンと、14世紀のイランを比べましょう。",
    },
    {
      id: "lamassu",
      text: "同じメソポタミアの、守りの獅子。石のアッシリアと、れんがのバビロニアを比べましょう。",
    },
  ],
  kata: ["order", "comp", "mat", "kogei", "kenchiku"],
  quiz: [
    {
      q: "獅子は、どの女神と結びついた動物ですか。",
      a: "イシュタル",
      why: "通りを守る役目があった。",
    },
    {
      q: "バビロンで、れんがが多く使われたのはなぜですか。",
      a: "石がめずらしかったから",
      why: "南メソポタミアの土地の事情。",
    },
    {
      q: "この獅子がならんでいた通りは、何のための道でしたか。",
      a: "新年の祭りの行列",
      why: "行列道路とよばれる。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Panel with striding lion」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/322585",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/322585）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/322585",
    },
  ],
  checkedAt: "2026-12-02",
};

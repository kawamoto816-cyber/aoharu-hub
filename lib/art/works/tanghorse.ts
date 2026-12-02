import type { ArtWork } from "../types";

// 三彩騎馬俑（馬と乗り手）。基本データはメトロポリタン美術館の公式 API（objects/44805）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const TANGHORSE: ArtWork = {
  id: "tanghorse",
  group: "sekai",
  title: "三彩騎馬俑（馬と乗り手）",
  reading: "さんさいきばよう",
  artist: "中国・唐",
  hitokoto:
    "茶色の馬に、白い衣の乗り手。唐の墓に入れられた、三色の釉の焼き物。",
  data: [
    ["制作", "8世紀前半（中国・唐）"],
    ["形", "墓に納める像（俑）"],
    ["材料", "土を焼いたもの。三彩の釉と顔料"],
    ["大きさ", "高さ38.1×幅10.8×長さ33.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/tanghorse.jpg",
    width: 940,
    height: 1200,
    alt: "茶色の釉の馬の上に、白っぽい衣を着て赤い帽子をかぶった人が乗る焼き物。乗り手は片手を顔の前に上げている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "唐の工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E5%94%90_%E4%B8%89%E5%BD%A9%E9%A8%8E%E9%A6%AC%E4%BF%91-Horse_and_rider_MET_DT328118.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Horse and rider」",
    url: "https://www.metmuseum.org/en/art/collection/search/44805",
  },
  points: [
    {
      title: "流れる釉",
      body: "三彩の釉は、流れたりしたたったりして、自由に広がります。馬の体で、釉の流れたあとを探しましょう。",
      kata: ["color", "mat"],
    },
    {
      title: "色で分ける",
      body: "それでも釉の置き方には工夫があり、色が馬、くら、ブーツ、上着、帽子の形をはっきり分けています。",
      kata: ["color", "comp"],
    },
    {
      title: "黒い筆の線",
      body: "乗り手のまゆと口ひげ、くらの下の敷物、馬の目は、黒い筆で描かれています。線で馬の筋肉も強めています。",
      kata: ["order", "style"],
    },
  ],
  stories: [
    {
      title: "墓のための像",
      body: "この馬と乗り手は、8世紀前半の、墓に納める彫刻の代表的な形とされています。",
    },
    {
      title: "唐の馬",
      body: "唐が勢いよく広がった時代、馬は力強いしるしでした。いちばん求められたのは「血の汗を流す馬」と呼ばれ、中央アジアのフェルガナから貢ぎ物として送られました。",
    },
    {
      title: "馬は身分しだい",
      body: "馬を使えるかどうかは身分で決められていました。兵士も、自分の馬を用意しなければなりませんでした。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "流れる釉を形ごとに使い分けた" },
    { key: "技術", score: 4, why: "三彩の釉と黒い筆の線の組み合わせ" },
    { key: "希少性", score: 4, why: "8世紀前半の三彩の騎馬像" },
    { key: "物語", score: 4, why: "唐の広がりと馬の物語" },
    { key: "影響", score: 4, why: "唐の墓の焼き物を代表する形" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "shoyahaku",
      text: "唐の馬の作品どうし。紙に墨で描いた名馬と、焼き物の馬を比べましょう。",
    },
    {
      id: "shahjahan",
      text: "馬に乗る人の姿どうし。ムガル朝の皇帝の肖像と、唐の乗り手を比べましょう。",
    },
  ],
  kata: ["color", "mat", "comp", "order", "style"],
  quiz: [
    {
      q: "三彩の釉には、どんな特徴がありますか。",
      a: "流れたり、したたったりして広がる",
      why: "それでも色で形を分けている。",
    },
    {
      q: "乗り手のまゆや馬の目は、何で描かれていますか。",
      a: "黒い筆の線",
      why: "線で馬の筋肉も強めている。",
    },
    {
      q: "唐でいちばん求められた馬は、何と呼ばれましたか。",
      a: "血の汗を流す馬",
      why: "フェルガナから貢ぎ物として送られた。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Horse and rider」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/44805",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/44805）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/44805",
    },
  ],
  checkedAt: "2026-12-02",
};

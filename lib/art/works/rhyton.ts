import type { ArtWork } from "../types";

// 獅子の前半身がついた金の杯。基本データはメトロポリタン美術館の公式 API（objects/324291）、内容は作品ページと音声ガイド7017で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド7017は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const RHYTON: ArtWork = {
  id: "rhyton",
  group: "sekai",
  title: "獅子の前半身がついた金の杯",
  artist: "アケメネス朝ペルシア",
  hitokoto: "角の形の金の杯の先に、ほえる獅子。でも、こわさはおさえめ。",
  data: [
    ["制作", "紀元前5世紀ごろ（イラン、アケメネス朝）"],
    ["形", "角の形の杯"],
    ["材料", "金"],
    ["大きさ", "高さ17×幅13.8×奥行9.2cm、重さ約1kg"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/rhyton.jpg",
    width: 1138,
    height: 1200,
    alt: "金でできた角の形の杯。上は横線の入った口の広い杯で、下の先に、口を開けた獅子の前半身が直角についている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アケメネス朝の金細工師",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Vessel_terminating_in_the_forepart_of_a_fantastic_leonine_creature_MET_DT900.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Vessel terminating in the forepart of a fantastic leonine creature」",
    url: "https://www.metmuseum.org/en/art/collection/search/324291",
  },
  points: [
    {
      title: "直角につく獅子",
      body: "古いイランの角の杯は、杯と動物の頭がまっすぐ一直線でした。アケメネス朝では、動物が杯に直角につくことが多くなりました。",
      kata: ["comp", "style"],
    },
    {
      title: "見えないつぎ目",
      body: "いくつかの部品は、ろう付けで見えないようにつながれています。上の帯には、ねじった金の線がびっしりかざられています。",
      kata: ["mat", "kogei"],
    },
    {
      title: "織物のようなたてがみ",
      body: "たてがみは、織物のように整っています。わき腹はダチョウの羽でおおわれ、翼のある獅子かもしれないとされています。",
      kata: ["icon", "style"],
    },
  ],
  stories: [
    {
      title: "長い歴史",
      body: "動物の頭で終わる角の形の器は、西アジアで長い歴史があります。",
    },
    {
      title: "おさえたこわさ",
      body: "アケメネス朝の様式らしく、うなる獅子のこわさは、ひかえめにおさえられています。",
    },
    {
      title: "ふつうの獅子ではない",
      body: "羽の表し方は決まりからはずれていて、この獅子には翼があり、超自然の力をもつことを示しているのかもしれません。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "杯に動物を直角につける形" },
    { key: "技術", score: 5, why: "見えないつぎ目とねじった金の線" },
    { key: "希少性", score: 5, why: "紀元前5世紀の金の杯" },
    { key: "物語", score: 4, why: "翼のあるかもしれない獅子" },
    { key: "影響", score: 4, why: "アケメネス朝の金工を知る例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "bull",
      text: "イランの金属の動物どうし。原エラムの銀の牛と、アケメネス朝の金の獅子を比べましょう。",
    },
    {
      id: "ishtarlion",
      text: "古代西アジアの獅子どうし。バビロンのれんがの獅子と、金の獅子を比べましょう。",
    },
  ],
  kata: ["comp", "style", "mat", "kogei", "icon"],
  quiz: [
    {
      q: "獅子は杯にどのようについていますか。",
      a: "直角",
      why: "古いイランの例は一直線だった。",
    },
    {
      q: "部品はどのようにつながれていますか。",
      a: "ろう付けで見えないように",
      why: "上の帯にはねじった金の線。",
    },
    {
      q: "わき腹の羽は、何を示しているかもしれませんか。",
      a: "翼のある、超自然の獅子",
      why: "決まりからはずれた表し方。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Vessel terminating in the forepart of a fantastic leonine creature」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/324291",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/324291）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/324291",
    },
  ],
  checkedAt: "2026-12-02",
};

import type { NobelLaureate } from "../types";

// ガブリエル・リップマン（1908年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1908年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 生まれた町は facts・biographical の「ホレリッヒ（ルクセンブルク）」で書く。
// 感光板のしくみ（水銀の鏡、定在波、銀のうすい面、色素を使わない）は授賞式のスピーチによる。
// リュミエール兄弟の写真との関係は、ページで書き方がちがうので書かない。亡くなった船の名前はページにないので書かない。

export const LIPPMANN: NobelLaureate = {
  id: "lippmann",
  group: "world",
  name: "ガブリエル・リップマン",
  reading: "がぶりえる・りっぷまん",
  nameEn: "Gabriel Lippmann",
  year: 1908,
  field: "physics",
  share: 1,
  motivationEn:
    "for his method of reproducing colours photographically based on the phenomenon of interference",
  motivationJa:
    "光の干渉を利用して、写真で色を再現する方法に対して（単独受賞）",
  living: false,
  hitokoto:
    "絵の具や色素を使わず、光の波の重なり（干渉）だけで、写真に色をのこす方法を考えた人。感光板のうしろに水銀の鏡をおき、光そのものに色の記録をさせた。",
  photo: {
    src: "/media/nobel/lippmann.jpg",
    width: 417,
    height: 550,
    alt: "実験室で、ガラス板を光にかざして見る、めがねと口ひげの男性の白黒写真",
    caption: "研究室のリップマン（1908年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Bain News Service",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Gabriel_Lippmann_1908.jpg",
    },
  },
  data: [
    ["生まれ", "1845年8月16日、ルクセンブルクのホレリッヒ（両親はフランス人）"],
    ["亡くなった日", "1921年7月13日、北アメリカからの帰りの海の上"],
    ["受賞", "1908年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "ソルボンヌ（パリ）"],
    [
      "学び",
      "1858年 リセ・ナポレオン、のちに高等師範学校（エコール・ノルマル）",
    ],
    [
      "しごと",
      "1878年 パリ大学理学部、1883年 数理物理学の教授、1886年 実験物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "写真で色をのこすには、ふつうは色素などの色の材料を使う。リップマンは、色の材料を使わず、光そのものの性質で色を記録できないかと考えた。",
      fig: "lippmann-wave",
    },
    {
      title: "どう考えたか",
      body: "光を感じる膜のうしろに水銀をおいて鏡にする。入ってきた光と、鏡ではね返った光が重なると、動かない波（定在波）ができる。その山と谷の間かくは、光の波長の半分になる。",
      fig: "lippmann-plate",
    },
    {
      title: "どう確かめられたか",
      body: "現像すると、膜の中に、光の色に合わせた間かくで、銀のうすい面がならぶ。この板を見ると、はね返る光が重なって、もとの色が見える。リップマンは1891年に、この方法をパリの科学アカデミーで発表した。",
      fig: "lippmann-color",
    },
  ],
  stories: [
    {
      title: "成績はふるわなかった",
      body: "学校の成績はあまりよくなかった。興味のある勉強ばかりしたので、教員の資格試験に落ちたこともある。",
    },
    {
      title: "とても感度のよい電位計",
      body: "ドイツのハイデルベルクで、電気と、細い管の中の液体のふるまい（毛管現象）の関係を調べ、とても感度のよい「毛管電位計」をつくった。",
    },
    {
      title: "星を止めて写す",
      body: "空を動く星の像を、止めたまま写真にとれる装置「シーロスタット」も発明した。",
    },
    {
      title: "広まらなかったけれど",
      body: "facts によると、この方法は広く使われることはなかったが、物理の実験として生きのこった。",
    },
  ],
  impact: {
    lead: "色素を使わずに色をのこす方法は、光が波であることを目に見える形で示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "発表",
        value: "1891年",
        note: "干渉を使ったカラー写真の方法を、パリの科学アカデミーで発表した。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1908年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1908/ceremony-speech/",
        },
      },
      {
        label: "銀の面の間かく",
        value: "波長の半分",
        note: "定在波の山と谷の間かくは、入ってきた光の波長の半分になる。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1908年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1908/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "リップマンのカラー写真の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・波の干渉）", href: "/learn/ko-rika" },
    { label: "マイケルソン（光の干渉計）", href: "/learn/nobel/michelson" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1908」",
      url: "https://www.nobelprize.org/prizes/physics/1908/summary/",
    },
    {
      label: "NobelPrize.org「Gabriel Lippmann – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1908/lippmann/facts/",
    },
    {
      label: "NobelPrize.org「Gabriel Lippmann – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1908/lippmann/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1908年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1908/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { NobelLaureate } from "../types";

// フリッツ・ゼルニケ（1953年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1953年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。戦争中に製品化された話は書かない。
// 写真は1953年の肖像（オランダ国立公文書館 Anefo、CC0）。

export const ZERNIKE: NobelLaureate = {
  id: "zernike",
  group: "world",
  name: "フリッツ・ゼルニケ",
  reading: "ふりっつ・ぜるにけ",
  nameEn: "Frits Zernike",
  year: 1953,
  field: "physics",
  share: 1,
  motivationEn:
    "for his demonstration of the phase contrast method, especially for his invention of the phase contrast microscope",
  motivationJa:
    "位相差の方法を示し、とくに位相差顕微鏡を発明したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "すき通っていて見えにくいものを、光の波のずれを使ってくっきり見せる「位相差顕微鏡」を発明した人。生きた細胞の研究にとても役立った。",
  photo: {
    src: "/media/nobel/zernike.jpg",
    width: 400,
    height: 577,
    alt: "首に鎖のかざりをかけた、正装の男性の白黒の写真",
    caption: "フリッツ・ゼルニケ（1953年）",
    credit: {
      via: "Wikimedia Commons（オランダ国立公文書館）",
      author: "Anefo",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Frits_Zernike_(1953).jpg",
    },
  },
  data: [
    ["生まれ", "1888年7月16日、オランダのアムステルダム"],
    ["亡くなった日", "1966年3月10日"],
    ["受賞", "1953年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "フローニンゲン大学（オランダ）"],
    ["学び", "アムステルダム大学（1905年 入学、1915年 博士）"],
    [
      "しごと",
      "1913年 フローニンゲン大学の天文学の助手、1915年 講師、1920年 教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光がすき通ったものを通ると、光の波の山の位置（位相）が少しずれる。でも、わたしたちの目にはこのずれが見えない。すき通ったものを、どうすればはっきり見られるだろうか。",
      fig: "zernike-question",
    },
    {
      title: "どう考えたか",
      body: "1930年のある晩、まっ黒にぬった実験室で、ゼルニケは光の波のずれを見えるようにする方法を考えついた。ものを通った光と、そのわきを通った光を重ねると、波が強めあったり打ち消しあったりする。",
      fig: "zernike-phase",
    },
    {
      title: "どう確かめられたか",
      body: "こうして、すき通ったものが、まわりとはっきりちがって見えるようになった。この「位相差顕微鏡」は、とくに生きた細胞の研究で大切な道具になり、のちに何千台もつくられた。",
      fig: "zernike-cell",
    },
  ],
  stories: [
    {
      title: "おこづかいで実験道具",
      body: "子どものころから、おこづかいや会社からもらった道具で実験をくり返した。古いレコードプレーヤーのぜんまいを使って小さな天文台をつくり、すい星の写真もとった。",
    },
    {
      title: "金メダルよりお金",
      body: "1912年に研究で賞をもらったとき、金メダルのかわりにお金を選んだ。金メダルはもうもらったことがある、というのが理由だった。",
    },
    {
      title: "数学の家族",
      body: "父も母も数学の先生だった。両親といっしょに数学の問題をとくのが楽しみだった。",
    },
  ],
  impact: {
    lead: "すき通ったものを見えるようにする顕微鏡をつくり、生き物の研究を大きく助けました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "位相差の方法",
        value: "1930年",
        note: "光の波のずれを使って、すき通ったものを見えるようにした。",
        source: {
          label: "NobelPrize.org「Frits Zernike – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1953/zernike/biographical/",
        },
      },
      {
        label: "つくられた顕微鏡",
        value: "何千台も",
        note: "いくつもの会社が、位相差顕微鏡をたくさんつくった。",
        source: {
          label: "NobelPrize.org「Frits Zernike – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1953/zernike/biographical/",
        },
      },
    ],
    moneyNote:
      "位相差顕微鏡の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（顕微鏡と細胞）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・光の干渉）", href: "/learn/ko-rika" },
    {
      label: "マイケルソン（光の干渉を使った精密な測定）",
      href: "/learn/nobel/michelson",
    },
    { label: "ジグモンディ（限外顕微鏡）", href: "/learn/nobel/zsigmondy" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1953」",
      url: "https://www.nobelprize.org/prizes/physics/1953/summary/",
    },
    {
      label: "NobelPrize.org「Frits Zernike – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1953/zernike/facts/",
    },
    {
      label: "NobelPrize.org「Frits Zernike – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1953/zernike/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

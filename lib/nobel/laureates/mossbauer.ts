import type { NobelLaureate } from "../types";

// ルドルフ・メスバウアー（1961年 物理学賞、半分。のこり半分はホフスタッター）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical と注・2005年の追記、1961年の summary）で確かめた（2026-12-06）。
// 使った元素の名前は読んだページにないので書かない。発見の年は facts の「1958年」にそろえ、
// biographical の「1955〜1957年に最初に観察」も出典名をつけて書く。
// カリフォルニア工科大学の教授になった年は「1961年」（本文）と「1962年はじめ」（注）で分かれるので書かない。
// 写真は、パソコン側から Commons の画像を取れず、権利を確かめられなかったので、のせない。

export const MOSSBAUER: NobelLaureate = {
  id: "mossbauer",
  group: "world",
  name: "ルドルフ・メスバウアー",
  reading: "るどるふ・めすばうあー",
  nameEn: "Rudolf Ludwig Mössbauer",
  year: 1961,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his researches concerning the resonance absorption of gamma radiation and his discovery in this connection of the effect which bears his name",
  motivationJa:
    "ガンマ線の共鳴吸収の研究と、それにかかわる、自分の名前がついた効果（メスバウアー効果）の発見に対して（ホフスタッターと半分ずつ）",
  living: false,
  hitokoto:
    "原子を結晶の中にうめこむと、ガンマ線を出すときの「反動」がなくなることを見つけたドイツの物理学者。この効果は「メスバウアー効果」とよばれる。",
  data: [
    ["生まれ", "1929年1月31日、ドイツのミュンヘン"],
    ["亡くなった日", "2011年9月14日"],
    ["受賞", "1961年 ノーベル物理学賞（ホフスタッターとともに。半分）"],
    [
      "受賞のときの所属",
      "ミュンヘン工科大学（ドイツ）、カリフォルニア工科大学（アメリカ）",
    ],
    ["学び", "1949年 ミュンヘン工科大学で物理学を学びはじめる、1958年1月 博士"],
    [
      "しごと",
      "1955〜1957年 ハイデルベルクのマックス・プランク医学研究所、1960年 カリフォルニア工科大学、1965年 ミュンヘン工科大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "量子物理学では、原子核のエネルギーは決まった段にしかない。原子核の中でエネルギーの段を移るとき、ガンマ線という、エネルギーの高い光の粒が出たり、吸いこまれたりする。",
      fig: "mossbauer-levels",
    },
    {
      title: "どう考えたか",
      body: "気体の中の原子は、光の粒を出すと、その「反動」ではね返る。メスバウアーは、物質がガンマ線を吸いこむようすを、とくに原子核の共鳴吸収という現象にしぼって調べた。",
      fig: "mossbauer-recoil",
    },
    {
      title: "どう確かめられたか",
      body: "1958年、原子を結晶の中にうめこむと、反動がなくなることを見つけた（biographical では、最初に観察したのは1955〜1957年のハイデルベルクでの研究とされる）。これで、原子核のエネルギーの段や、まわりのようすによる変わり方を調べる道が開けた。",
      fig: "mossbauer-crystal",
    },
  ],
  stories: [
    {
      title: "学校のあとに会社の研究室へ",
      body: "ミュンヘンの学校を出たあと、1年間、会社の研究室で働いてから、大学で物理学を学びはじめた。",
    },
    {
      title: "真夜中の知らせ",
      body: "ファインマンに強くすすめられてカリフォルニア工科大学に移った。1961年のノーベル賞の知らせは、パサデナで真夜中に受けとった。",
    },
    {
      title: "ハイキング、ピアノ、写真",
      body: "趣味は、ハイキング、クラシックのピアノ、写真だった。のちにはニュートリノの研究にも取りくんだ。",
    },
  ],
  impact: {
    lead: "原子核のエネルギーの段を、まわりのようすとともにくわしく調べる道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "メスバウアー効果",
        value: "1958年",
        note: "結晶の中の原子では、ガンマ線を出すときの反動がなくなる。",
        source: {
          label: "NobelPrize.org「Rudolf Mössbauer – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1961/mossbauer/facts/",
        },
      },
      {
        label: "のちの研究",
        value: "ニュートリノ",
        note: "1965年にミュンヘンにもどってからは、ニュートリノの研究に移った。",
        source: {
          label: "NobelPrize.org「Rudolf Mössbauer – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1961/mossbauer/biographical/",
        },
      },
    ],
    moneyNote:
      "メスバウアー効果の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光と音・エネルギー）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核と放射線）", href: "/learn/ko-rika" },
    {
      label: "ホフスタッター（いっしょに受賞）",
      href: "/learn/nobel/hofstadter",
    },
    { label: "プランク（量子の考え）", href: "/learn/nobel/planck" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1961」",
      url: "https://www.nobelprize.org/prizes/physics/1961/summary/",
    },
    {
      label: "NobelPrize.org「Rudolf Mössbauer – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1961/mossbauer/facts/",
    },
    {
      label: "NobelPrize.org「Rudolf Mössbauer – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1961/mossbauer/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

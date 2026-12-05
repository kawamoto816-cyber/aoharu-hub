import type { NobelLaureate } from "../types";

// アーサー・ハーデン（1929年 化学賞、オイラー＝ケルピンと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1929年の summary）で確かめた（2026-12-05）。
// 共同研究者ヤングの名前、「チマーゼ」などの物質名、ろ過の実験の年は読んだページにないので書かない。

export const HARDEN: NobelLaureate = {
  id: "harden",
  group: "world",
  name: "アーサー・ハーデン",
  reading: "あーさー・はーでん",
  nameEn: "Arthur Harden",
  year: 1929,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their investigations on the fermentation of sugar and fermentative enzymes",
  motivationJa:
    "砂糖の発酵と、発酵をおこす酵素の研究に対して（オイラー＝ケルピンと半分ずつ）",
  living: false,
  hitokoto:
    "酵母が砂糖をアルコールにかえる「発酵」のしくみを調べた人。発酵には、酵素だけでなく「補酵素」やリン酸も欠かせないことを示した。",
  photo: {
    src: "/media/nobel/harden.jpg",
    width: 280,
    height: 396,
    alt: "ひげの男性の白黒の肖像写真",
    caption: "アーサー・ハーデン（1929年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:ArthurHarden.jpg",
    },
  },
  data: [
    ["生まれ", "1865年10月12日、イギリスのマンチェスター"],
    ["亡くなった日", "1940年6月17日"],
    ["受賞", "1929年 ノーベル化学賞（オイラー＝ケルピンと半分ずつ）"],
    ["受賞のときの所属", "ロンドン大学（リスター研究所）"],
    [
      "学び",
      "マンチェスターのオーウェンズ・カレッジ（1885年 卒業）、ドイツのエアランゲン（1887〜1888年）",
    ],
    [
      "しごと",
      "1897年 イギリス予防医学研究所（のちのリスター研究所）、1907〜1930年 同じ研究所の生化学部長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "砂糖をアルコールにかえる発酵は、パンやビール、ワインづくりのもとになる。ブフナーは、発酵が酵母のつくる化学物質（酵素）によっておこることを見つけたが、くわしいしくみはわかっていなかった。",
      fig: "harden-question",
    },
    {
      title: "どう考えたか",
      body: "はじめは、1つの酵素が発酵をおこすと考えられていた。ハーデンは、酵母のしぼり汁を、とてもこまかいフィルターでこしてみた。すると、2つの物質に分かれた。「本当の酵素」と「補酵素」で、どちらも発酵に欠かせなかった。",
      fig: "harden-filter",
    },
    {
      title: "どう確かめられたか",
      body: "さらにハーデンは、リン酸も発酵の中で大切なはたらきをしていることを示した。この長い研究は、あらゆる生き物の体の中でおこる化学変化（代謝）を知る手がかりになった。",
      fig: "harden-phosphate",
    },
  ],
  stories: [
    {
      title: "生化学の雑誌を25年",
      body: "1913年から1938年まで、生化学の専門雑誌『バイオケミカル・ジャーナル』の編集をつとめた。",
    },
    {
      title: "ビタミンの研究も",
      body: "壊血病や、神経の病気をふせぐビタミンについても研究し、食べものや飲みものにどれだけふくまれるかを調べた。",
    },
    {
      title: "化学の教科書を書く",
      body: "『アルコール発酵』のほか、化学を学ぶ人のための教科書も書いた。1926年にはイギリスのナイトの位をさずけられた。",
    },
  ],
  impact: {
    lead: "発酵の研究は、生き物の体の中の化学変化（代謝）を知る土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "生化学部長",
        value: "1907〜1930年",
        note: "リスター研究所の生化学部をひきいた。",
        source: {
          label: "NobelPrize.org「Arthur Harden – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1929/harden/biographical/",
        },
      },
      {
        label: "雑誌の編集",
        value: "25年間",
        note: "1913年から1938年まで『バイオケミカル・ジャーナル』を編集した。",
        source: {
          label: "NobelPrize.org「Arthur Harden – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1929/harden/biographical/",
        },
      },
    ],
    moneyNote:
      "発酵の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（生物・代謝と酵素）", href: "/learn/ko-rika" },
    { label: "ブフナー（酵母のない発酵）", href: "/learn/nobel/buchner" },
    { label: "ホプキンズ（ビタミン）", href: "/learn/nobel/hopkins" },
    {
      label: "ヴィルタネン（補酵素の発酵の研究）",
      href: "/learn/nobel/virtanen",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1929」",
      url: "https://www.nobelprize.org/prizes/chemistry/1929/summary/",
    },
    {
      label: "NobelPrize.org「Arthur Harden – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1929/harden/facts/",
    },
    {
      label: "NobelPrize.org「Arthur Harden – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1929/harden/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

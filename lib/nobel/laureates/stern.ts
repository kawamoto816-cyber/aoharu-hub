import type { NobelLaureate } from "../types";

// オットー・シュテルン（1943年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1943年の summary）で確かめた（2026-12-05）。
// 戦争・政治のことは書かない。アメリカへの移住は「うつった」とだけ書く。
// 写真は ETH チューリッヒ図書館の肖像（1940年ごろ、パブリックドメイン）。

export const STERN: NobelLaureate = {
  id: "stern",
  group: "world",
  name: "オットー・シュテルン",
  reading: "おっとー・しゅてるん",
  nameEn: "Otto Stern",
  year: 1943,
  field: "physics",
  share: 1,
  motivationEn:
    "for his contribution to the development of the molecular ray method and his discovery of the magnetic moment of the proton",
  motivationJa:
    "分子線の方法を発展させたことと、陽子の磁気モーメントを発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "原子や分子を細い流れ（分子線）にして飛ばし、その性質を調べる方法を育てた人。銀の原子の流れが磁石の中で2つに分かれることを示した。",
  photo: {
    src: "/media/nobel/stern.jpg",
    width: 400,
    height: 554,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "オットー・シュテルン（1940年ごろ）",
    credit: {
      via: "Wikimedia Commons（ETHチューリッヒ図書館）",
      author: "作者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:ETH-BIB-Stern,_Otto_(1888-1969)-Portrait-Portr_03534.tif",
    },
  },
  data: [
    ["生まれ", "1888年2月17日、ドイツのゾーラウ（いまのポーランドのジョリ）"],
    ["亡くなった日", "1969年8月17日"],
    ["受賞", "1943年 ノーベル物理学賞（単独受賞、1944年に授与）"],
    ["受賞のときの所属", "カーネギー工科大学（アメリカ・ピッツバーグ）"],
    ["学び", "ブレスラウ大学（1912年 博士）"],
    [
      "しごと",
      "1912年 プラハ大学でアインシュタインとともに研究、1923〜1933年 ハンブルク大学の教授、1933年 アメリカのカーネギー工科大学へ",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "量子論では、電子や原子は、決まったとびとびのエネルギーや運動の状態しかとれないと考えられていた。それは、実験で確かめられるのだろうか。",
      fig: "stern-question",
    },
    {
      title: "どう考えたか",
      body: "シュテルンは1919年ごろから実験にとり組み、原子や分子を細い流れ（分子線）にして飛ばし、その性質を調べる方法を育てた。この方法は、分子や原子、原子核を調べる強力な手段になった。",
      fig: "stern-beam",
    },
    {
      title: "どう確かめられたか",
      body: "1922年、ゲルラッハとともに、銀の原子の流れを、場所によって強さのちがう磁場に通した。古い物理学なら広がって当たるはずが、はっきり2本に分かれた。量子論が正しいことが示された。のちに陽子の磁気モーメント（小さな磁石としての強さ）もはかった。",
      fig: "stern-split",
    },
  ],
  stories: [
    {
      title: "アインシュタインとともに",
      body: "博士になった1912年、プラハ大学でアインシュタインとともに研究し、アインシュタインを追ってチューリッヒにうつった。",
    },
    {
      title: "理論から実験へ",
      body: "はじめは理論物理学の論文を書いていたが、1919年ごろから実験物理学に関心がうつった。",
    },
    {
      title: "次の年にわたされた賞",
      body: "1943年の物理学賞は、その年の選考では決まらず、次の1944年にシュテルンに授与された。",
    },
  ],
  impact: {
    lead: "分子線の方法は、原子や原子核の性質を調べる大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "銀の原子の流れの実験",
        value: "1922年",
        note: "流れが2本に分かれ、量子論が正しいことを示した。",
        source: {
          label: "NobelPrize.org「Otto Stern – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1943/stern/facts/",
        },
      },
      {
        label: "原子や分子の波の性質",
        value: "水素やヘリウムで",
        note: "分子線で干渉を起こし、原子や分子が波としての性質をもつことを示した。",
        source: {
          label: "NobelPrize.org「Otto Stern – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1943/stern/biographical/",
        },
      },
    ],
    moneyNote:
      "分子線の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子と量子）", href: "/learn/ko-rika" },
    { label: "アインシュタイン（ともに研究）", href: "/learn/nobel/einstein" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
    { label: "ド・ブロイ（物質の波）", href: "/learn/nobel/broglie" },
    {
      label: "ブロッホ（原子核の磁気を正確に測った）",
      href: "/learn/nobel/bloch",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1943」",
      url: "https://www.nobelprize.org/prizes/physics/1943/summary/",
    },
    {
      label: "NobelPrize.org「Otto Stern – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1943/stern/facts/",
    },
    {
      label: "NobelPrize.org「Otto Stern – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1943/stern/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

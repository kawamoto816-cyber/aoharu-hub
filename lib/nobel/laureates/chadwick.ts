import type { NobelLaureate } from "../types";

// ジェームズ・チャドウィック（1935年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1935年の summary）で確かめた（2026-12-05）。
// 生まれた場所は facts（マンチェスター）と biographical（チェシャー）でちがうので「イギリス」とだけ書く。
// 戦争・原子爆弾・原子力の仕事のことは書かない。パラフィンを使った実験のくわしいことは読んだページにないので書かない。

export const CHADWICK: NobelLaureate = {
  id: "chadwick",
  group: "world",
  name: "ジェームズ・チャドウィック",
  reading: "じぇーむず・ちゃどうぃっく",
  nameEn: "James Chadwick",
  year: 1935,
  field: "physics",
  share: 1,
  motivationEn: "for the discovery of the neutron",
  motivationJa: "中性子の発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "原子核の中にある、電気をもたないつぶ「中性子」を見つけた人。陽子とほぼ同じ重さで、電気をもたないつぶがあることを、1932年に証明した。",
  photo: {
    src: "/media/nobel/chadwick.jpg",
    width: 294,
    height: 338,
    alt: "机に向かう男性の白黒の写真",
    caption: "ジェームズ・チャドウィック（1933年のソルベー会議で）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Chadwick_Solvay1933.jpg",
    },
  },
  data: [
    ["生まれ", "1891年10月20日、イギリス"],
    ["亡くなった日", "1974年7月24日"],
    ["受賞", "1935年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "リバプール大学"],
    ["学び", "マンチェスター大学（1911年 卒業、1913年 修士）"],
    [
      "しごと",
      "1923年 キャベンディッシュ研究所の研究副所長、1935年 リバプール大学の物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1930年、ベッカーとボーテは、ベリリウムという金属にアルファ粒子（ヘリウムの原子核）をあてると、物を通りぬける力の強い放射線が出ることを見つけた。この放射線の正体は何だろうか。",
      fig: "chadwick-question",
    },
    {
      title: "どう考えたか",
      body: "この放射線は、エネルギーの大きい電磁波（光のなかま）だと考える人もいた。一方、ラザフォードは前から、原子核の中に電気をもたないつぶがあるかもしれない、と考えていた。",
      fig: "chadwick-idea",
    },
    {
      title: "どう確かめられたか",
      body: "1932年、チャドウィックは、この放射線が、電気をもたず、陽子とほぼ同じ重さのつぶでできていることを証明した。このつぶは「中性子」と名づけられた。",
      fig: "chadwick-neutron",
    },
  ],
  stories: [
    {
      title: "ラザフォードのもとで",
      body: "マンチェスター大学を出たあと、ラザフォードのもとで放射能を研究した。1919年からはケンブリッジ大学で、ふたたびラザフォードといっしょに原子核のつくりを研究した。",
    },
    {
      title: "ガイガーのもとへ",
      body: "1913年、奨学金を得てドイツのベルリンに行き、ガイガーのもとで研究した。",
    },
    {
      title: "庭いじりと釣り",
      body: "趣味は、庭いじり（園芸）と釣りだった。",
    },
  ],
  impact: {
    lead: "中性子の発見は、原子核の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "中性子の発見",
        value: "1932年",
        note: "電気をもたず、陽子とほぼ同じ重さのつぶ。",
        source: {
          label: "NobelPrize.org「James Chadwick – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1935/chadwick/facts/",
        },
      },
      {
        label: "本『放射性物質からの放射線』",
        value: "1930年",
        note: "ラザフォード、エリスとの共著。",
        source: {
          label: "NobelPrize.org「James Chadwick – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1935/chadwick/biographical/",
        },
      },
    ],
    moneyNote:
      "中性子の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子のつくり）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
    { label: "ラザフォード（原子核）", href: "/learn/nobel/rutherford" },
    {
      label: "イレーヌ・ジョリオ＝キュリー（人工放射能）",
      href: "/learn/nobel/joliotcurie",
    },
    { label: "ローレンス（サイクロトロン）", href: "/learn/nobel/lawrence" },
    {
      label: "コッククロフト（加速器で原子核を変えた）",
      href: "/learn/nobel/cockcroft",
    },
    {
      label: "ボーテ（中性子の発見につながった実験）",
      href: "/learn/nobel/bothe",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1935」",
      url: "https://www.nobelprize.org/prizes/physics/1935/summary/",
    },
    {
      label: "NobelPrize.org「James Chadwick – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1935/chadwick/facts/",
    },
    {
      label: "NobelPrize.org「James Chadwick – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1935/chadwick/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

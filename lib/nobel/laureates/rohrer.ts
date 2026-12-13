import type { NobelLaureate } from "../types";

// ハインリッヒ・ローラー（1986年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1986年 物理学賞の press release、ローラーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const ROHRER: NobelLaureate = {
  id: "rohrer",
  group: "world",
  name: "ハインリッヒ・ローラー",
  reading: "はいんりっひ・ろーらー",
  nameEn: "Heinrich Rohrer",
  year: 1986,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for their design of the scanning tunneling microscope",
  motivationJa:
    "走査型トンネル顕微鏡を設計したことに対して（ゲルト・ビーニッヒと4分の1ずつ。エルンスト・ルスカが2分の1）",
  living: false,
  hitokoto:
    "ビーニッヒといっしょに、原子1つ1つが見える走査型トンネル顕微鏡をつくった、スイスの物理学者。",
  data: [
    ["生まれ", "1933年6月6日、スイスのブックス"],
    ["亡くなった日", "2013年5月16日、スイスのヴォレラウ"],
    ["受賞", "1986年 ノーベル物理学賞（ビーニッヒと4分の1ずつ）"],
    ["受賞のときの所属", "IBM チューリッヒ研究所（スイスのリュシュリコン）"],
    ["学び", "1951年からスイス連邦工科大学（ETH）で物理学、1955年から博士の研究"],
    ["しごと", "アメリカのラトガース大学で2年、1963年12月から IBM チューリッヒ研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光の顕微鏡では、光の波の長さ（約4000オングストローム）より小さいものは、はっきり見えない。もっと小さなもの、原子や分子のようなものを見るには、どうすればよいのだろうか。",
      fig: "em-limit",
    },
    {
      title: "どう考えたか",
      body: "1981年、ビーニッヒとローラーは、とてもとがった針を、ものの表面から原子2つ分ほどのところで動かす顕微鏡をつくった。針と表面のあいだには「トンネル効果」で小さな電流が流れ、その強さは、きょりによって大きくかわる。",
      fig: "stm-tip",
    },
    {
      title: "どう確かめられたか",
      body: "電流が一定になるように針を上下させながらなぞると、原子1つ1つのでこぼこが見える。ノーベル財団の発表は、目の見えない人が点字を読むのにたとえ、半導体や表面の化学、表面のDNAの研究などに使えると書いている。",
      fig: "stm-atoms",
    },
  ],
  stories: [
    {
      title: "いなかで育つ",
      body: "ブックスの近くのいなかで、学校と農作業の中で育った。1949年にチューリッヒにうつった。",
    },
    {
      title: "物理学を選んだのは入学のとき",
      body: "古典のことばと自然科学の両方に心をひかれていた。物理学を選んだのは、1951年に大学に入るときだった。",
    },
    {
      title: "真夜中の実験",
      body: "博士の研究では、はかる装置がゆれにとても弱かったので、町が静かになる真夜中すぎに実験をした。",
    },
  ],
  impact: {
    lead: "走査型トンネル顕微鏡で、原子1つ1つを見られるようになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "走査型トンネル顕微鏡",
        value: "1981年",
        note: "とがった針でトンネル電流をはかり、原子1つ1つを見られる顕微鏡をつくった。",
        source: {
          label: "NobelPrize.org「Heinrich Rohrer – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1986/rohrer/facts/",
        },
      },
      {
        label: "ゆれをなくす工夫",
        value: "超伝導で磁石をうかせる",
        note: "ノーベル財団の発表は、重い磁石を超伝導の鉛の上にうかせて、ゆれをなくしたと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1986年10月15日）」",
          url: "https://www.nobelprize.org/prizes/physics/1986/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ゲルト・ビーニッヒ（同じ年に受賞・共同研究）", href: "/learn/nobel/binnig" },
    { label: "エルンスト・ルスカ（同じ年に受賞）", href: "/learn/nobel/ruska" },
    { label: "江崎玲於奈（トンネル効果）", href: "/learn/nobel/esaki" },
    { label: "高校理科（物理・原子と電子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1986年10月15日）」",
      url: "https://www.nobelprize.org/prizes/physics/1986/press-release/",
    },
    {
      label: "NobelPrize.org「Heinrich Rohrer – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1986/rohrer/facts/",
    },
    {
      label: "NobelPrize.org「Heinrich Rohrer – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1986/rohrer/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

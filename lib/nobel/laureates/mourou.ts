import type { NobelLaureate } from "../types";

// ジェラール・ムールー（2018年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2018年 物理学賞の press release、ジェラール・ムールーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MOUROU: NobelLaureate = {
  id: "mourou",
  group: "world",
  name: "ジェラール・ムールー",
  reading: "じぇらーる・むーるー",
  nameEn: "Gérard Mourou",
  year: 2018,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for their method of generating high-intensity, ultra-short optical pulses",
  motivationJa:
    "強くてとても短い光のパルスをつくる方法に対して（ドナ・ストリックランドと4分の1ずつ。残りの2分の1はアシュキン）",
  living: true,
  hitokoto:
    "ストリックランドとともに、強くてとても短いレーザーのパルスをつくる方法を考えたフランスの物理学者。",
  data: [
    ["生まれ", "1944年6月22日、フランスのアルベールビル"],
    ["受賞", "2018年 ノーベル物理学賞（ストリックランドと4分の1ずつ）"],
    ["受賞のときの所属", "エコール・ポリテクニーク（フランス）、ミシガン大学（アメリカ）"],
    ["学び", "1963年からグルノーブル大学（物理学）、1973年 パリで博士"],
    ["しごと", "カリフォルニア大学サンディエゴ校、フランスの応用光学研究所、1977年からロチェスター大学、1988年からミシガン大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "レーザーの光は、とても小さなものを動かしたり、とても強い光をつくったりする道具になる。でも、生きた細胞をこわさずにつかんだり、光を強くしすぎて装置をこわさずに強いパルスをつくったりするのはむずかしかった。",
      fig: "laser-tools",
    },
    {
      title: "どう考えたか",
      body: "アシュキンは、レーザーの光で小さなつぶを光の中心に引きよせてつかむ「光ピンセット」を開発し、1987年には生きた細菌をこわさずにつかまえた。ムールーとストリックランドは、光のパルスを時間的にのばして弱め、強めてから、また短くちぢめる方法（チャープパルス増幅）を考え、1985年に発表した。",
      fig: "laser-tweezer",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、光ピンセットが生き物のしくみの研究に広く使われ、チャープパルス増幅が毎年何百万件もの目の矯正手術に使われていると書いている。",
      fig: "laser-use",
    },
  ],
  stories: [
    {
      title: "1秒で月まで",
      body: "子どものころ、光は地球から月までのきょりを約1秒で進むと教わった。",
    },
    {
      title: "テラの次は？",
      body: "1985年ごろ、机の上のレーザーで1テラワットを出したとき、仲間と「テラの次の単位は？」と調べ、「ペタ」だと知った。",
    },
  ],
  impact: {
    lead: "レーザー物理学の発明は、生命科学や医療に新しい道具をもたらしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "チャープパルス増幅",
        value: "1985年",
        note: "光のパルスをのばして強め、また短くする方法を発表した。",
        source: {
          label: "NobelPrize.org「Press release（2018年10月2日）」",
          url: "https://www.nobelprize.org/prizes/physics/2018/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ドナ・ストリックランド（同じ年に受賞）", href: "/learn/nobel/strickland" },
    { label: "アーサー・アシュキン（同じ年に受賞）", href: "/learn/nobel/ashkin" },
    { label: "チャールズ・タウンズ（レーザーの発明）", href: "/learn/nobel/townes" },
    { label: "高校理科（物理・波と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2018年10月2日）」",
      url: "https://www.nobelprize.org/prizes/physics/2018/press-release/",
    },
    {
      label: "NobelPrize.org「Gérard Mourou – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2018/mourou/facts/",
    },
    {
      label: "NobelPrize.org「Gérard Mourou – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2018/mourou/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

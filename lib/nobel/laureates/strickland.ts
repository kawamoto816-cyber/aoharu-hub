import type { NobelLaureate } from "../types";

// ドナ・ストリックランド（2018年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2018年 物理学賞の press release、ドナ・ストリックランドの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const STRICKLAND: NobelLaureate = {
  id: "strickland",
  group: "world",
  name: "ドナ・ストリックランド",
  reading: "どな・すとりっくらんど",
  nameEn: "Donna Strickland",
  year: 2018,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for their method of generating high-intensity, ultra-short optical pulses",
  motivationJa:
    "強くてとても短い光のパルスをつくる方法に対して（ジェラール・ムールーと4分の1ずつ。残りの2分の1はアシュキン）",
  living: true,
  hitokoto:
    "大学院生のときムールーとともに、強くて短いレーザーのパルスをつくる方法を発表したカナダの物理学者。その研究が博士論文になった。",
  data: [
    ["生まれ", "1959年5月27日、カナダのオンタリオ州ゲルフ"],
    ["受賞", "2018年 ノーベル物理学賞（ムールーと4分の1ずつ）"],
    ["受賞のときの所属", "ウォータールー大学（カナダ）"],
    ["学び", "1981年 マクマスター大学（工学物理）、1989年 ロチェスター大学で光学の博士"],
    ["しごと", "1988年からカナダ国立研究機構、ローレンス・リバモア国立研究所、プリンストン大学、1997年からウォータールー大学"],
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
      title: "クリスマスツリーのよう",
      body: "大学院で初めて研究室のレーザーを見たとき、装置がクリスマスツリーのように見えた。",
    },
    {
      title: "床の上の大さがし",
      body: "小さな試料がピンセットから飛んで床に落ち、大学院生たちが床にはいつくばって見つけてくれた。",
    },
    {
      title: "魔法のよう",
      body: "研修のころ、何もない所から色が現れる実験を見て「魔法のよう」だと感じた。",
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
    { label: "ジェラール・ムールー（同じ年に受賞）", href: "/learn/nobel/mourou" },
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
      label: "NobelPrize.org「Donna Strickland – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2018/strickland/facts/",
    },
    {
      label: "NobelPrize.org「Donna Strickland – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2018/strickland/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

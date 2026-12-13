import type { NobelLaureate } from "../types";

// ロアルド・ホフマン（1981年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1981年 化学賞の summary、ホフマンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。図は福井謙一のページと同じものを使う。

export const HOFFMANN: NobelLaureate = {
  id: "hoffmann",
  group: "world",
  name: "ロアルド・ホフマン",
  reading: "ろあるど・ほふまん",
  nameEn: "Roald Hoffmann",
  year: 1981,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their theories, developed independently, concerning the course of chemical reactions",
  motivationJa:
    "化学反応の進み方についての理論を、それぞれ別々に打ち立てたことに対して（福井謙一と2分の1ずつ）",
  living: true,
  hitokoto:
    "電子の軌道の対称性から、化学反応の進み方を説明する理論を発展させた化学者。詩人としても本を出している。",
  data: [
    ["生まれ", "1937年7月18日、ポーランドのズウォチュフ（いまのウクライナ）"],
    ["受賞", "1981年 ノーベル化学賞（福井謙一と2分の1ずつ）"],
    ["受賞のときの所属", "コーネル大学（アメリカのイサカ）"],
    [
      "学び",
      "ニューヨークのスタイベサント高校、コロンビア大学、1962年 ハーバード大学で博士",
    ],
    [
      "しごと",
      "1962〜65年 ハーバード大学のジュニア・フェロー、1965年からコーネル大学（1966年からほぼ毎年、1年生の化学の授業を受けもつ）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "分子どうしが反応するとき、原子核のまわりの電子が大切なはたらきをする。でも、反応がどう進むかを前もって見通す、わかりやすい物差しがなかった。",
      fig: "fukui-question",
    },
    {
      title: "どう考えたか",
      body: "福井謙一は、いちばん外がわの、ゆるくつながった電子の軌道が、反応の進み方を決めることを示していた。ホフマンは1960年代の半ばから、この考えをさらに発展させた。",
      fig: "fukui-frontier",
    },
    {
      title: "どう確かめられたか",
      body: "福井とホフマンは別々に、電子の軌道の対称性を使うと、反応の進み方が説明できることを示した。",
      fig: "fukui-timeline",
    },
  ],
  stories: [
    {
      title: "探検家の名前",
      body: "名前のロアルドは、探検家ロアール・アムンセンにちなんでつけられた。",
    },
    {
      title: "研究の楽しさを知る",
      body: "コロンビア大学の学生のとき、夏休みにアメリカの国立標準局で研究をして、研究の楽しさを知った。",
    },
    {
      title: "化学者で詩人",
      body: "大学で詩に出会い、のちに詩を書くようになった。1987年に初めての詩集を出した。",
    },
  ],
  impact: {
    lead: "軌道の対称性から反応を見通す理論は、化学反応の理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "反応の進み方の理論",
        value: "1960年代の半ばから",
        note: "電子の軌道の対称性で、化学反応の進み方を説明した。",
        source: {
          label: "NobelPrize.org「Roald Hoffmann – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1981/hoffmann/facts/",
        },
      },
      {
        label: "コーネル大学",
        value: "1965年から",
        note: "研究しながら、1966年からほぼ毎年、1年生の化学の授業を受けもった。",
        source: {
          label: "NobelPrize.org「Roald Hoffmann – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1981/hoffmann/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の理論の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "福井謙一（同じ年に受賞）", href: "/learn/nobel/fukui" },
    { label: "高校理科（化学・化学結合と反応）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1981」",
      url: "https://www.nobelprize.org/prizes/chemistry/1981/summary/",
    },
    {
      label: "NobelPrize.org「Roald Hoffmann – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1981/hoffmann/facts/",
    },
    {
      label: "NobelPrize.org「Roald Hoffmann – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1981/hoffmann/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

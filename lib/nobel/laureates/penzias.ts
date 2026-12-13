import type { NobelLaureate } from "../types";

// アーノ・ペンジアス（1978年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1978年 物理学賞のペンジアスの facts、biographical）で確かめた（2026-12-11）。亡くなった日は biographical による。
// 研究の説明は facts のことばだけ。国をうつったことは短い事実だけ。戦争、家族のことは書かない。

export const PENZIAS: NobelLaureate = {
  id: "penzias",
  group: "world",
  name: "アーノ・ペンジアス",
  reading: "あーの・ぺんじあす",
  nameEn: "Arno Penzias",
  year: 1978,
  field: "physics",
  share: 1 / 4,
  motivationEn: "for their discovery of cosmic microwave background radiation",
  motivationJa:
    "宇宙マイクロ波背景放射を発見したことに対して（ロバート・ウィルソンと4分の1ずつ。ピョートル・カピッツァが2分の1）",
  living: false,
  hitokoto:
    "宇宙のあらゆる方向からとどく、ビッグバンの名ごりと考えられるマイクロ波を、ロバート・ウィルソンといっしょに見つけた人。",
  data: [
    ["生まれ", "1933年4月26日、ドイツのミュンヘン"],
    ["亡くなった日", "2024年1月22日"],
    ["受賞", "1978年 ノーベル物理学賞（ウィルソンと4分の1ずつ）"],
    [
      "受賞のときの所属",
      "ベル研究所（アメリカのニュージャージー州ホルムデル）",
    ],
    [
      "学び",
      "ニューヨーク市立大学、1956年からコロンビア大学の大学院（タウンズのもとで博士論文）",
    ],
    ["しごと", "1961年からベル研究所（1981年 研究担当の副社長）"],
    ["くらした所", "1940年からアメリカのニューヨーク"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "宇宙からとどく電波（宇宙の放射）は、波長が短くなるほど弱くなると考えられていた。",
      fig: "cmb-weak",
    },
    {
      title: "どう考えたか",
      body: "1964年、ペンジアスとウィルソンは、波長7cmくらいのマイクロ波が、思っていたより強いことに気づいた。はじめは、はかり方のまちがいだと考えた。",
      fig: "cmb-antenna",
    },
    {
      title: "どう確かめられたか",
      body: "でも、強いマイクロ波は本当にあった。それは、宇宙のはじまり（ビッグバン）の名ごりだと考えられている。",
      fig: "cmb-bigbang",
    },
  ],
  stories: [
    {
      title: "大学で物理と出会う",
      body: "大学に入ったはじめは化学工学を学んでいたが、1年生のうちに物理学にかえた。",
    },
    {
      title: "短いつもりが37年",
      body: "1961年に、短いあいだのつもりでベル研究所に入ったが、そのまま37年ほどつとめた。",
    },
    {
      title: "タウンズのもとで",
      body: "コロンビア大学では、のちのノーベル賞学者チャールズ・タウンズのもとで博士論文を書いた。",
    },
  ],
  impact: {
    lead: "宇宙マイクロ波背景放射の発見は、宇宙のはじまりを考える大きな手がかりになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "宇宙マイクロ波背景放射",
        value: "1964年",
        note: "波長7cmくらいのマイクロ波が、思っていたより強いことを見つけた。",
        source: {
          label: "NobelPrize.org「Arno Penzias – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1978/penzias/facts/",
        },
      },
      {
        label: "ベル研究所",
        value: "1961年から",
        note: "ベル研究所で研究し、のちに研究をまとめる立場になった。",
        source: {
          label: "NobelPrize.org「Arno Penzias – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1978/penzias/biographical/",
        },
      },
    ],
    moneyNote:
      "宇宙の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マザーとスムート（COBE で宇宙背景放射をくわしく調べた）", href: "/learn/nobel/mather" },
    {
      label: "ロバート・ウィルソン（同じ年に受賞・共同研究）",
      href: "/learn/nobel/rwilson",
    },
    {
      label: "ピョートル・カピッツァ（同じ年に受賞）",
      href: "/learn/nobel/kapitsa",
    },
    {
      label: "チャールズ・タウンズ（博士論文の先生）",
      href: "/learn/nobel/townes",
    },
    { label: "中学理科（宇宙）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・波）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1978」",
      url: "https://www.nobelprize.org/prizes/physics/1978/summary/",
    },
    {
      label: "NobelPrize.org「Arno Penzias – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1978/penzias/facts/",
    },
    {
      label: "NobelPrize.org「Arno Penzias – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1978/penzias/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

import type { NobelLaureate } from "../types";

// ルイス・アルバレ（1968年 物理学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1968年の summary）で確かめた（2026-12-06）。
// 戦争中のレーダー・兵器の研究所のしごとは書かない。亡くなった場所は facts だけなので書かない。
// 図の1枚目はグレーザーのページと同じもの（泡箱）を使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const ALVAREZ: NobelLaureate = {
  id: "alvarez",
  group: "world",
  name: "ルイス・アルバレ",
  reading: "るいす・あるばれ",
  nameEn: "Luis W. Alvarez",
  year: 1968,
  field: "physics",
  share: 1,
  motivationEn:
    "for his decisive contributions to elementary particle physics, in particular the discovery of a large number of resonance states, made possible through his development of the technique of using hydrogen bubble chamber and data analysis",
  motivationJa:
    "素粒子物理学への決定的な貢献、とくに水素の泡箱とデータ解析の技術を発展させて、たくさんの「共鳴状態」を発見したことに対して",
  living: false,
  hitokoto:
    "液体の水素を使った大きな泡箱と、たくさんの写真をコンピューターで調べる方法をつくり、まだ知られていなかった粒子を次々に見つけた、アメリカの物理学者。",
  data: [
    ["生まれ", "1911年6月13日、アメリカのサンフランシスコ"],
    ["亡くなった日", "1988年9月1日"],
    ["受賞", "1968年 ノーベル物理学賞（ひとりで受賞）"],
    ["受賞のときの所属", "カリフォルニア大学バークレー校（アメリカ）"],
    ["学び", "1932年 シカゴ大学を卒業、1936年 博士"],
    ["しごと", "1936年から カリフォルニア大学の放射線研究所、のちに教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ウィルソンの霧箱やグレーザーの泡箱では、電気をもつ粒子が通ったあとに線がのこる。もっとたくさんの粒子を調べるにはどうすればよいか。",
      fig: "glaser-bubbles",
    },
    {
      title: "どう考えたか",
      body: "1950年代の後半、アルバレは液体の水素を使って泡箱を大きく発展させた。泡箱からは、毎年何百万枚もの写真がとられた。",
      fig: "alvarez-hydrogen",
    },
    {
      title: "どう確かめられたか",
      body: "たくさんのデータをはかり、コンピューターで調べる新しい方法をつくった。こうして、アルバレのグループは、まだ知られていなかった「共鳴状態」とよばれる粒子をたくさん見つけた。",
      fig: "alvarez-analysis",
    },
  ],
  stories: [
    {
      title: "宇宙線の「東西効果」",
      body: "若いころは、光学と宇宙線の研究を同時に進め、宇宙線の「東西効果」を見つけた1人になった。",
    },
    {
      title: "長さの基準のランプ",
      body: "仲間とつくった水銀198のランプは、のちにアメリカの標準局によって、世界共通の長さの基準になった。",
    },
    {
      title: "気球で宇宙線を",
      body: "1967年からは、気球と超伝導の磁石を使って、宇宙線の研究に多くの時間を使った。",
    },
  ],
  impact: {
    lead: "大きな泡箱とコンピューターによるデータ解析で、たくさんの新しい粒子を見つけました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "液体水素の泡箱",
        value: "1950年代の後半",
        note: "液体の水素を使って泡箱を発展させた。",
        source: {
          label: "NobelPrize.org「Luis Alvarez – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1968/alvarez/facts/",
        },
      },
      {
        label: "写真をはかる装置",
        value: "毎年何百万枚",
        note: "泡箱がとる何百万枚もの写真を、速くはかって調べる装置をつくった。",
        source: {
          label: "NobelPrize.org「Luis Alvarez – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1968/alvarez/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子のつくり）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・素粒子）", href: "/learn/ko-rika" },
    { label: "グレーザー（泡箱の発明）", href: "/learn/nobel/glaser" },
    { label: "C.T.R.ウィルソン（霧箱の発明）", href: "/learn/nobel/ctrwilson" },
    {
      label: "ブロッホ（中性子の磁気モーメントを共同で測定）",
      href: "/learn/nobel/bloch",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1968」",
      url: "https://www.nobelprize.org/prizes/physics/1968/summary/",
    },
    {
      label: "NobelPrize.org「Luis Alvarez – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1968/alvarez/facts/",
    },
    {
      label: "NobelPrize.org「Luis Alvarez – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1968/alvarez/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

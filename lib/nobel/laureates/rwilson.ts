import type { NobelLaureate } from "../types";

// ロバート・ウィルソン（1978年 物理学賞）。「世界の受賞者」。id は rwilson（ほかのウィルソンと区別するため）。
// 事実は nobelprize.org（1978年 物理学賞のウィルソンの facts、biographical）で確かめた（2026-12-11）。公式サイトに亡くなった日の記載がないので living: true。
// 研究の説明は facts のことばだけ。家族のことは書かない。

export const RWILSON: NobelLaureate = {
  id: "rwilson",
  group: "world",
  name: "ロバート・ウィルソン",
  reading: "ろばーと・うぃるそん",
  nameEn: "Robert Woodrow Wilson",
  year: 1978,
  field: "physics",
  share: 1 / 4,
  motivationEn: "for their discovery of cosmic microwave background radiation",
  motivationJa:
    "宇宙マイクロ波背景放射を発見したことに対して（アーノ・ペンジアスと4分の1ずつ。ピョートル・カピッツァが2分の1）",
  living: true,
  hitokoto:
    "ラジオやテレビを直すのが好きだった少年が、宇宙のはじまりの名ごりと考えられるマイクロ波を、ペンジアスといっしょに見つけた。",
  data: [
    ["生まれ", "1936年1月10日、アメリカのテキサス州ヒューストン"],
    ["受賞", "1978年 ノーベル物理学賞（ペンジアスと4分の1ずつ）"],
    [
      "受賞のときの所属",
      "ベル研究所（アメリカのニュージャージー州ホルムデル）",
    ],
    [
      "学び",
      "1957年 ライス大学 卒業（物理学）、1962年 カリフォルニア工科大学で博士",
    ],
    [
      "しごと",
      "1962〜63年 カリフォルニア工科大学、1963年からベル研究所（1976年から電波物理研究部門の長）",
    ],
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
      title: "ラジオを直す少年",
      body: "ピアノを習い、高校のマーチングバンドではトロンボーンをふいた。ラジオや、のちにはテレビを直すのが好きで、自分でオーディオ機器も組み立てた。",
    },
    {
      title: "電波天文学へ",
      body: "カリフォルニア工科大学で電波天文学に出会い、天の川の電波の地図づくりにかかわった。",
    },
    {
      title: "ペンジアスとの共同研究",
      body: "1963年にベル研究所に入り、ペンジアスといっしょに研究を始めた。",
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
          label: "NobelPrize.org「Robert Woodrow Wilson – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1978/wilson/facts/",
        },
      },
      {
        label: "ベル研究所",
        value: "1963年から",
        note: "ベル研究所で研究し、1976年から電波物理研究部門の長をつとめた。",
        source: {
          label: "NobelPrize.org「Robert Woodrow Wilson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1978/wilson/biographical/",
        },
      },
    ],
    moneyNote:
      "宇宙の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "アーノ・ペンジアス（同じ年に受賞・共同研究）",
      href: "/learn/nobel/penzias",
    },
    {
      label: "ピョートル・カピッツァ（同じ年に受賞）",
      href: "/learn/nobel/kapitsa",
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
      label: "NobelPrize.org「Robert Woodrow Wilson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1978/wilson/facts/",
    },
    {
      label: "NobelPrize.org「Robert Woodrow Wilson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1978/wilson/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

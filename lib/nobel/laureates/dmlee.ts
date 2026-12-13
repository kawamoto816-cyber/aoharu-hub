import type { NobelLaureate } from "../types";

// デビッド・リー（1996年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1996年 物理学賞の press release、デビッド・リーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const DMLEE: NobelLaureate = {
  id: "dmlee",
  group: "world",
  name: "デビッド・リー",
  reading: "でびっど・りー",
  nameEn: "David M. Lee",
  year: 1996,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their discovery of superfluidity in helium-3",
  motivationJa:
    "ヘリウム3の超流動を発見したことに対して（ダグラス・オシェロフ、ロバート・リチャードソンと3人で受賞）",
  living: true,
  hitokoto:
    "ヘリウム3がとても冷たいところで超流動になることを見つけた3人の1人。子どものころは生きものあつめと時刻表あつめが大すき。",
  data: [
    ["生まれ", "1931年1月20日、アメリカのニューヨーク州ライ"],
    ["受賞", "1996年 ノーベル物理学賞（オシェロフ、リチャードソンと3分の1ずつ）"],
    ["受賞のときの所属", "コーネル大学（アメリカ）"],
    ["学び", "1952年 ハーバード大学（物理学）、コネチカット大学で修士、1959年 イェール大学で物理学の博士"],
    ["しごと", "1959年1月からコーネル大学（のちに教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "とても冷たくすると、液体のヘリウム4は、少しもひっかからずに流れる「超流動」になることが知られていた。でも、ヘリウム3は量子のきまりがちがうので、超流動になるかどうか長いあいだ議論されていた。",
      fig: "he3-question",
    },
    {
      title: "どう考えたか",
      body: "1972年、リー、オシェロフ、リチャードソンの3人は、コーネル大学で、ヘリウム3を絶対零度より約1000分の2度だけ高い温度まで冷やし、ヘリウム3も超流動になることを確かめた。",
      fig: "he3-found",
    },
    {
      title: "どう確かめられたか",
      body: "超流動の液体は、中にまさつがなく、とても小さなすきまからも流れ出る。ノーベル財団の発表は、この研究が、宇宙のはじまりのころにできたかもしれないすじ（宇宙ひも）の考えをためす実験にも使われたと書いている。",
      fig: "he3-flow",
    },
  ],
  stories: [
    {
      title: "生きものあつめ",
      body: "家の近くでカエル、魚、サンショウウオ、ヘビ、ミミズを集めた。6歳ごろから夏は子どものキャンプですごした。",
    },
    {
      title: "時刻表の名人",
      body: "アメリカじゅうの鉄道の時刻表を集め、「小さな旅の名人」になった。",
    },
    {
      title: "1冊の本から",
      body: "10代のはじめに宇宙についての本を読み、物理学に興味をもった。",
    },
  ],
  impact: {
    lead: "ヘリウム3の超流動の発見は、とても低い温度の物理の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ヘリウム3の超流動",
        value: "1972年",
        note: "ヘリウム3も、とても低い温度で超流動になることを確かめた。",
        source: {
          label: "NobelPrize.org「David M. Lee – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1996/lee/facts/",
        },
      },
      {
        label: "コーネル大学",
        value: "1959年から",
        note: "コーネル大学でとても低い温度の研究をつづけた。",
        source: {
          label: "NobelPrize.org「David M. Lee – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1996/lee/biographical/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ダグラス・オシェロフ（同じ年に受賞・共同研究）", href: "/learn/nobel/osheroff" },
    { label: "ロバート・リチャードソン（同じ年に受賞・共同研究）", href: "/learn/nobel/rcrichardson" },
    { label: "ピョートル・カピッツァ（ヘリウムの超流動）", href: "/learn/nobel/kapitsa" },
    { label: "高校理科（物理・熱と物質）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1996年）」",
      url: "https://www.nobelprize.org/prizes/physics/1996/press-release/",
    },
    {
      label: "NobelPrize.org「David M. Lee – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1996/lee/facts/",
    },
    {
      label: "NobelPrize.org「David M. Lee – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1996/lee/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

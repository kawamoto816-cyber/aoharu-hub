import type { NobelLaureate } from "../types";

// ダグラス・オシェロフ（1996年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1996年 物理学賞の press release、ダグラス・オシェロフの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const OSHEROFF: NobelLaureate = {
  id: "osheroff",
  group: "world",
  name: "ダグラス・オシェロフ",
  reading: "だぐらす・おしぇろふ",
  nameEn: "Douglas D. Osheroff",
  year: 1996,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their discovery of superfluidity in helium-3",
  motivationJa:
    "ヘリウム3の超流動を発見したことに対して（デビッド・リー、ロバート・リチャードソンと3人で受賞）",
  living: true,
  hitokoto:
    "大学院生のとき、ヘリウム3の超流動を見つけた3人の1人。子どものころはおもちゃを分解してモーターで遊んだ。",
  data: [
    ["生まれ", "1945年8月1日、アメリカのワシントン州アバディーン"],
    ["受賞", "1996年 ノーベル物理学賞（リー、リチャードソンと3分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    ["学び", "カリフォルニア工科大学、1973年 コーネル大学で物理学の博士"],
    ["しごと", "1972〜87年 ベル研究所、1987年からスタンフォード大学（1993〜96年 物理学科の長）"],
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
      title: "おもちゃのモーター",
      body: "6歳ごろから、おもちゃを分解して、中の電気のモーターで遊んだ。",
    },
    {
      title: "ファインマンの授業",
      body: "カリフォルニア工科大学で、ファインマンの有名な2年間の物理の授業を受けた。宿題はとてもむずかしかったが、物理の感覚が育ったという。",
    },
    {
      title: "ベル研究所で15年",
      body: "1972年から約15年、ベル研究所で研究した。",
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
          label: "NobelPrize.org「Douglas D. Osheroff – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1996/osheroff/facts/",
        },
      },
      {
        label: "スタンフォード大学",
        value: "1987年から",
        note: "スタンフォード大学で研究し、物理学科の長もつとめた。",
        source: {
          label: "NobelPrize.org「Douglas D. Osheroff – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1996/osheroff/biographical/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "デビッド・リー（同じ年に受賞・共同研究）", href: "/learn/nobel/dmlee" },
    { label: "リチャード・ファインマン（大学の先生）", href: "/learn/nobel/feynman" },
    { label: "ピョートル・カピッツァ（ヘリウムの超流動）", href: "/learn/nobel/kapitsa" },
    { label: "高校理科（物理・熱と物質）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1996年）」",
      url: "https://www.nobelprize.org/prizes/physics/1996/press-release/",
    },
    {
      label: "NobelPrize.org「Douglas D. Osheroff – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1996/osheroff/facts/",
    },
    {
      label: "NobelPrize.org「Douglas D. Osheroff – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1996/osheroff/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

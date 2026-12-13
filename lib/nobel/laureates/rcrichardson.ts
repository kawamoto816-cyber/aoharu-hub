import type { NobelLaureate } from "../types";

// ロバート・リチャードソン（1996年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1996年 物理学賞の press release、ロバート・リチャードソンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const RCRICHARDSON: NobelLaureate = {
  id: "rcrichardson",
  group: "world",
  name: "ロバート・リチャードソン",
  reading: "ろばーと・りちゃーどそん",
  nameEn: "Robert C. Richardson",
  year: 1996,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their discovery of superfluidity in helium-3",
  motivationJa:
    "ヘリウム3の超流動を発見したことに対して（デビッド・リー、ダグラス・オシェロフと3人で受賞）",
  living: false,
  hitokoto:
    "ヘリウム3の超流動を見つけた3人の1人。ボーイスカウトで、朝日の中で鳥を見るカヌーの旅をひきいた。",
  data: [
    ["生まれ", "1937年6月26日、アメリカのワシントン"],
    ["亡くなった日", "2013年2月19日、アメリカのニューヨーク州イサカ"],
    ["受賞", "1996年 ノーベル物理学賞（リー、オシェロフと3分の1ずつ）"],
    ["受賞のときの所属", "コーネル大学（アメリカ）"],
    ["学び", "1954年からバージニア工科大学（物理学、修士）、1960年からデューク大学（物理学の博士）"],
    ["しごと", "1966年10月からコーネル大学（約30年）"],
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
      title: "学年をひとつとびこす",
      body: "1946年、4年生のとき、夏の学校の先生のまちがいで1学年上にあがった。",
    },
    {
      title: "朝の鳥とカヌー",
      body: "ボーイスカウトで最高のイーグル・スカウトになり、高校ではキャンプで、朝日の中で鳥を見るカヌーの旅をひきいた。",
    },
    {
      title: "化学から物理へ",
      body: "色の見分けがむずかしく、化学の実験がとても大変だったので、大学で物理学にかえた。",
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
          label: "NobelPrize.org「Robert C. Richardson – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1996/richardson/facts/",
        },
      },
      {
        label: "コーネル大学",
        value: "1966年から",
        note: "コーネル大学のとても低い温度の研究グループで約30年研究した。",
        source: {
          label: "NobelPrize.org「Robert C. Richardson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1996/richardson/biographical/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "デビッド・リー（同じ年に受賞・共同研究）", href: "/learn/nobel/dmlee" },
    { label: "ダグラス・オシェロフ（同じ年に受賞・共同研究）", href: "/learn/nobel/osheroff" },
    { label: "ピョートル・カピッツァ（ヘリウムの超流動）", href: "/learn/nobel/kapitsa" },
    { label: "高校理科（物理・熱と物質）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1996年）」",
      url: "https://www.nobelprize.org/prizes/physics/1996/press-release/",
    },
    {
      label: "NobelPrize.org「Robert C. Richardson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1996/richardson/facts/",
    },
    {
      label: "NobelPrize.org「Robert C. Richardson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1996/richardson/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

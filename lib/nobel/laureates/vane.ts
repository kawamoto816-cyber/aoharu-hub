import type { NobelLaureate } from "../types";

// ジョン・ベイン（1982年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1982年 生理学・医学賞の summary、press release、ベインの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// 子どものころの化学の実験の失敗の話は、まねされると危ないのでのせない。

export const VANE: NobelLaureate = {
  id: "vane",
  group: "world",
  name: "ジョン・ベイン",
  reading: "じょん・べいん",
  nameEn: "John R. Vane",
  year: 1982,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning prostaglandins and related biologically active substances",
  motivationJa:
    "プロスタグランジンと、それに関係する、体の中ではたらく物質についての発見に対して（スネ・ベリストローム、ベンクト・サムエルソンと3人で受賞）",
  living: false,
  hitokoto:
    "世界でいちばんよく使われているくすりの1つ、アスピリンが、プロスタグランジンができるのを止めることできいていると明らかにした人。",
  data: [
    ["生まれ", "1927年3月29日、イギリスのタードビッグ"],
    ["亡くなった日", "2004年11月19日、イギリスのファーンバラ"],
    ["受賞", "1982年 ノーベル生理学・医学賞（ベリストローム、サムエルソンと3分の1ずつ）"],
    ["受賞のときの所属", "ウェルカム研究所（イギリスのベッケナム）"],
    [
      "学び",
      "1944年からバーミンガム大学で化学、1946年からオックスフォード大学で薬理学（1953年 博士）",
    ],
    [
      "しごと",
      "1953年 アメリカのイェール大学、のちにロンドンの王立外科医師会の研究所で18年、1973年からウェルカム財団の研究開発の責任者",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "プロスタグランジンは、体のはたらきをととのえるホルモンのような物質で、体が傷ついたりしたときにはたらく。50年ほど前に、フォン・オイラーたちが、はじめてこのような物質を見つけていた。でも、どんなつくりで、どうできるのかはわかっていなかった。",
      fig: "pg-what",
    },
    {
      title: "どう考えたか",
      body: "1971年、ベインは、アスピリンが、プロスタグランジンができるのを止めることできいていることを示した。1976年には、細い血管を広げ、血のかたまりをできにくくする物質（プロスタサイクリン）を見つけた。",
      fig: "pg-aspirin",
    },
    {
      title: "どう確かめられたか",
      body: "プロスタグランジンのなかまのはたらきがわかり、くすりづくりにつながった。ノーベル財団の発表は、胃のかいようや、血の流れの病気、いたみをおさえることなどにかかわると書いている。また、アスピリンのはたらきもわかった。",
      fig: "pg-use",
    },
  ],
  stories: [
    {
      title: "12歳で化学に夢中",
      body: "12歳のころから化学の実験に夢中になり、庭の小屋を実験室にしていた。",
    },
    {
      title: "化学より薬理学",
      body: "大学で化学を学んだが、自分で工夫する実験が少ないと感じた。先生のすすめで、1946年にオックスフォード大学で薬理学を学ぶことになった。",
    },
    {
      title: "ふつうでないことを見のがさない",
      body: "オックスフォードの先生から、ふつうでないことを決して見のがさないようにと教わったという。",
    },
  ],
  impact: {
    lead: "プロスタグランジンのなかまの研究は、たくさんのくすりにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "アスピリンのしくみ",
        value: "1971年",
        note: "アスピリンが、プロスタグランジンができるのを止めることできいていると示した。",
        source: {
          label: "NobelPrize.org「John R. Vane – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1982/vane/facts/",
        },
      },
      {
        label: "プロスタサイクリン",
        value: "1976年",
        note: "細い血管を広げ、血小板が集まって固まるのをふせぐ物質を見つけた。",
        source: {
          label: "NobelPrize.org「John R. Vane – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1982/vane/facts/",
        },
      },
    ],
    moneyNote:
      "くすりの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "スネ・ベリストローム（同じ年に受賞）", href: "/learn/nobel/bergstrom" },
    { label: "ベンクト・サムエルソン（同じ年に受賞）", href: "/learn/nobel/samuelsson" },
    { label: "高校理科（生物・神経とホルモン）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1982」",
      url: "https://www.nobelprize.org/prizes/medicine/1982/summary/",
    },
    {
      label: "NobelPrize.org「Press release（1982年10月11日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1982/press-release/",
    },
    {
      label: "NobelPrize.org「John R. Vane – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1982/vane/facts/",
    },
    {
      label: "NobelPrize.org「John R. Vane – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1982/vane/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

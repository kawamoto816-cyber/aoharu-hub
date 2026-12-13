import type { NobelLaureate } from "../types";

// ジョン・ガードン（2012年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（ジョン・ガードンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const GURDON: NobelLaureate = {
  id: "gurdon",
  group: "world",
  name: "ジョン・ガードン",
  reading: "じょん・がーどん",
  nameEn: "John B. Gurdon",
  year: 2012,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for the discovery that mature cells can be reprogrammed to become pluripotent",
  motivationJa:
    "成熟した細胞を、何にでもなれる状態にもどせることの発見に対して（山中伸弥と2分の1ずつ）",
  living: false,
  hitokoto:
    "カエルの卵の核を入れかえる実験で、役わりの決まった細胞にも体をつくる情報が残っていることを示したイギリスの科学者。",
  data: [
    ["生まれ", "1933年10月2日、イギリスのディッペンホール"],
    ["亡くなった日", "2025年10月7日"],
    ["受賞", "2012年 ノーベル生理学・医学賞（山中伸弥と2分の1ずつ）"],
    ["受賞のときの所属", "ガードン研究所（イギリスのケンブリッジ）"],
    ["学び", "イートン校、1953年からオックスフォード大学（動物学）、同大学で博士"],
    ["しごと", "カリフォルニア工科大学、1962年からオックスフォード大学、1971年からケンブリッジ"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体の細胞は、成長するにつれて、皮ふや腸など役わりの決まった細胞になる。いちど役わりが決まった細胞の核には、体をまるごとつくる情報が残っているのだろうか。",
      fig: "yamanaka-clock",
    },
    {
      title: "どう考えたか",
      body: "1962年、ガードンは、カエルの卵の核を、オタマジャクシの腸の細胞の核と入れかえた。するとその卵は育って、新しいカエルになった。役わりの決まった細胞の核にも、体をつくるすべての情報が残っていることを示した。",
      fig: "gurdon-frog",
    },
    {
      title: "どう確かめられたか",
      body: "40年以上あとの2006年、山中伸弥は、いくつかの遺伝子を入れることで、マウスの細胞を何にでもなれる状態にもどせることを示した。2人は2012年のノーベル生理学・医学賞を分けあった。",
      fig: "yamanaka-use",
    },
  ],
  stories: [
    {
      title: "オレンジの絵",
      body: "8歳のとき、オレンジの絵をかくように言われ、オレンジは宙にうかないからと、へたの部分からかきはじめた。",
    },
    {
      title: "チョウとガ",
      body: "8歳のころ、チョウやガをあつめ、イモムシを育てた。",
    },
    {
      title: "新しいハチ",
      body: "学生のとき森でつかまえた虫が、イギリスで初めて見つかる種類のハバチだとわかった。",
    },
  ],
  impact: {
    lead: "細胞の核の入れかえ実験は、細胞を「もどす」研究の出発点になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "カエルの核の入れかえ",
        value: "1962年",
        note: "オタマジャクシの腸の細胞の核から、新しいカエルを育てた。",
        source: {
          label: "NobelPrize.org「John B. Gurdon – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2012/gurdon/facts/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "山中伸弥（同じ年に受賞）", href: "/learn/nobel/yamanaka" },
    { label: "中学理科（生物の成長とふえ方）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「John B. Gurdon – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2012/gurdon/facts/",
    },
    {
      label: "NobelPrize.org「John B. Gurdon – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2012/gurdon/biographical/",
    },
    {
      label: "NobelPrize.org「Shinya Yamanaka – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2012/yamanaka/facts/",
    },
  ],
  checkedAt: "2026-12-13",
};

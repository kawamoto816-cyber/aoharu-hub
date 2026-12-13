import type { NobelLaureate } from "../types";

// ドロシー・ホジキン（1964年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1964年の summary）で確かめた（2026-12-06）。
// インスリンの構造の年、コンピューターのことは読んだページにないので書かない。
// 戦争・政治のことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const DHODGKIN: NobelLaureate = {
  id: "dhodgkin",
  group: "world",
  name: "ドロシー・ホジキン",
  reading: "どろしー・ほじきん",
  nameEn: "Dorothy Crowfoot Hodgkin",
  year: 1964,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for her determinations by X-ray techniques of the structures of important biochemical substances",
  motivationJa:
    "X 線を使って、生き物にとって大切な物質の構造を決めたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "X 線を使って、薬のペニシリンやビタミンB12の原子のならびを明らかにしたイギリスの化学者。",
  data: [
    ["生まれ", "1910年5月12日、エジプトのカイロ"],
    ["亡くなった日", "1994年7月29日"],
    ["受賞", "1964年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "オックスフォード大学（イギリス）"],
    [
      "学び",
      "1928〜1932年 オックスフォード大学サマーヴィル・カレッジ、のちケンブリッジ大学でバナールのもとで研究",
    ],
    [
      "しごと",
      "1934年 オックスフォードにもどる、1956年 X 線結晶学の准教授、1960年 王立協会の研究教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "薬のペニシリンや、ビタミンB12のような、生き物にとって大切な物質がある。けれども、その原子がどうならんでいるのかはわかっていなかった。",
      fig: "dhodgkin-question",
    },
    {
      title: "どう考えたか",
      body: "結晶に X 線を当てると、模様ができる。その写真から結晶の形を決めることができる。ホジキンは、たくさんの X 線写真と、ばくだいな計算、するどい分析を組み合わせた。",
      fig: "dhodgkin-xray",
    },
    {
      title: "どう確かめられたか",
      body: "1946年にペニシリンの構造を、1956年にはビタミンB12の構造を明らかにした。ビタミンB12は、ビタミンの中でいちばん複雑な構造をしていた。",
      fig: "dhodgkin-results",
    },
  ],
  stories: [
    {
      title: "結晶の実験の本",
      body: "子どものころ、結晶の実験がのった化学の本をもらったことが、研究者への道の始まりだった。10歳ごろから化学に興味をもった。",
    },
    {
      title: "考古学にもひかれて",
      body: "1923年、少女のころにスーダンをおとずれ、その国が大好きになった。両親と遺跡の発掘に参加したあと、化学をやめて考古学に進もうかと本気で考えたこともあった。",
    },
    {
      title: "ケンブリッジの楽しい2年間",
      body: "ケンブリッジでバナールのもとで研究した2年間を、楽しい日々としてすごした。",
    },
  ],
  impact: {
    lead: "薬やビタミンなど、大切な物質の形を X 線でつきとめました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ペニシリンの構造",
        value: "1946年",
        note: "たくさんの X 線写真と計算で構造を明らかにした。",
        source: {
          label: "NobelPrize.org「Dorothy Crowfoot Hodgkin – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1964/hodgkin/facts/",
        },
      },
      {
        label: "ビタミンB12の構造",
        value: "1956年",
        note: "ビタミンの中でいちばん複雑な構造を明らかにした。",
        source: {
          label: "NobelPrize.org「Dorothy Crowfoot Hodgkin – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1964/hodgkin/facts/",
        },
      },
    ],
    moneyNote:
      "結晶の構造の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ハウプトマン、カール（X線から形をじかにもとめる方法）", href: "/learn/nobel/hauptman" },
    { label: "中学理科（物質のなりたち）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・結晶の構造）", href: "/learn/ko-rika" },
    { label: "フレミング（ペニシリンの発見）", href: "/learn/nobel/fleming" },
    { label: "ブラッグ父子（X 線で結晶を調べる）", href: "/learn/nobel/bragg" },
    { label: "ペルーツ（ヘモグロビンの構造）", href: "/learn/nobel/perutz" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1964」",
      url: "https://www.nobelprize.org/prizes/chemistry/1964/summary/",
    },
    {
      label: "NobelPrize.org「Dorothy Crowfoot Hodgkin – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1964/hodgkin/facts/",
    },
    {
      label: "NobelPrize.org「Dorothy Crowfoot Hodgkin – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1964/hodgkin/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

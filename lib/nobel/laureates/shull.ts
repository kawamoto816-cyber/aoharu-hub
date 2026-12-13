import type { NobelLaureate } from "../types";

// クリフォード・シャル（1994年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1994年 物理学賞の press release、クリフォード・シャルの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const SHULL: NobelLaureate = {
  id: "shull",
  group: "world",
  name: "クリフォード・シャル",
  reading: "くりふぉーど・しゃる",
  nameEn: "Clifford G. Shull",
  year: 1994,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the development of the neutron diffraction technique",
  motivationJa:
    "中性子回折の方法を発展させたことに対して（バートラム・ブロックハウスと2分の1ずつ）",
  living: false,
  hitokoto:
    "中性子を使って、物の中で原子がどこにあるのかを調べる方法をつくった物理学者。X線では見えにくい水素の原子も見つけられる。",
  data: [
    ["生まれ", "1915年9月23日、アメリカのペンシルベニア州ピッツバーグ"],
    ["亡くなった日", "2001年3月31日、アメリカのマサチューセッツ州メドフォード"],
    ["受賞", "1994年 ノーベル物理学賞（ブロックハウスと2分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（アメリカ）"],
    ["学び", "ピッツバーグのシェンリー高校、1933〜37年 カーネギー工科大学、1941年 ニューヨーク大学で物理学の博士"],
    ["しごと", "1941年から石油会社の研究所、1946〜55年 オークリッジの研究所、1955〜86年 マサチューセッツ工科大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物の中で原子がどうならび、どう動いているのかを知りたい。研究用の原子炉から出る中性子（電気をもたない粒子）を物に当てると、原子にはね返される。そのとき中性子の向きや速さがどうかわるかを調べれば、原子のようすがわかるはずだった。",
      fig: "neu-beam",
    },
    {
      title: "どう考えたか",
      body: "1946年から、シャルは、中性子が波のようにふるまい、規則正しくならんだ原子に当たるともようをつくること（回折）を使って、原子がどこにあるかを調べる方法をつくった。X線では見えにくい水素の原子の場所や、原子の磁石の向きもわかった。",
      fig: "neu-where",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、シャルが「原子がどこにあるか」、ブロックハウスが「原子が何をしているか」を調べる方法をつくったとまとめ、新しい超伝導の物質、排気ガスをきれいにする触媒、ウイルスのつくり、コンピューターの記憶の材料などの研究に使われていると書いている。",
      fig: "neu-use",
    },
  ],
  stories: [
    {
      title: "ボール遊びとローラースケート",
      body: "子どものころは、友だちと野球場やローラースケートで遊ぶ、ふつうで楽しい毎日だった。",
    },
    {
      title: "物理の先生",
      body: "高校3年のとき、実験を見せてそのわけを説明するのが大すきな物理の先生に出会い、物理学者になろうと思った。",
    },
    {
      title: "電子の実験",
      body: "ニューヨーク大学の大学院で、加速器を動かす手伝いをし、電子の性質を調べる実験で博士になった。",
    },
  ],
  impact: {
    lead: "中性子を使う方法は、物の中の原子のようすを調べる大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "中性子回折",
        value: "1946年から",
        note: "中性子のつくるもようから、原子がどこにあるかを調べる方法をつくった。",
        source: {
          label: "NobelPrize.org「Clifford G. Shull – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1994/shull/facts/",
        },
      },
      {
        label: "水素の原子を見る",
        value: "X線では見えにくい",
        note: "ノーベル財団の発表は、氷や金属の中の水素の原子の場所を調べられたと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1994年10月12日）」",
          url: "https://www.nobelprize.org/prizes/physics/1994/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "バートラム・ブロックハウス（同じ年に受賞）", href: "/learn/nobel/brockhouse" },
    { label: "ジェームズ・チャドウィック（中性子の発見）", href: "/learn/nobel/chadwick" },
    { label: "高校理科（物理・原子と原子核）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1994年10月12日）」",
      url: "https://www.nobelprize.org/prizes/physics/1994/press-release/",
    },
    {
      label: "NobelPrize.org「Clifford G. Shull – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1994/shull/facts/",
    },
    {
      label: "NobelPrize.org「Clifford G. Shull – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1994/shull/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

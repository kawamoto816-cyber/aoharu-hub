import type { NobelLaureate } from "../types";

// シャルル・エドゥアール・ギヨーム（1920年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1920年の summary）で確かめた（2026-12-05）。
// 亡くなった日は facts（6月13日）と biographical（5月13日）でちがうので、年と場所だけ書く。
// インバーの「のびちぢみの数値」や成分の割合は読んだページにないので書かない。

export const GUILLAUME: NobelLaureate = {
  id: "guillaume",
  group: "world",
  name: "シャルル・エドゥアール・ギヨーム",
  reading: "しゃるる・えどぅあーる・ぎよーむ",
  nameEn: "Charles Edouard Guillaume",
  year: 1920,
  field: "physics",
  share: 1,
  motivationEn:
    "in recognition of the service he has rendered to precision measurements in Physics by his discovery of anomalies in nickel steel alloys",
  motivationJa:
    "ニッケルと鋼の合金のふしぎな性質を発見し、物理学の精密な測定に役立てたことをたたえて（単独受賞）",
  living: false,
  hitokoto:
    "温度が変わっても、ほとんど長さが変わらない合金「インバー」を見つけた人。正確な時計やものさしなど、精密な道具に広く使われた。",
  photo: {
    src: "/media/nobel/guillaume.jpg",
    width: 280,
    height: 396,
    alt: "口ひげとあごひげの男性の白黒の肖像写真",
    caption: "シャルル・エドゥアール・ギヨーム（1920年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel 1920）",
      author: "A. B. Lagrelius & Westphal",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Guillaume_1920.jpg",
    },
  },
  data: [
    ["生まれ", "1861年2月15日、スイスのフルリエ"],
    ["亡くなった年", "1938年、フランスのセーヴル"],
    ["受賞", "1920年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "国際度量衡局（フランスのセーヴル）"],
    ["学び", "ヌーシャテル、チューリッヒ工科大学（博士）"],
    ["しごと", "1883年 国際度量衡局の助手、1902年 副局長、1915〜1936年 局長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "金属は、あたたまるとのび、冷えるとちぢむ。だから、金属のものさしや時計のふりこは、温度が変わると長さが変わって、はかる結果がずれてしまう。",
      fig: "guillaume-expand",
    },
    {
      title: "どう考えたか",
      body: "ギヨームは、国際度量衡局で、温度計や、長さの基準になるものさしののびちぢみを調べていた。あるとき、ニッケルと鉄の合金ののび方が、ふつうとちがうことにぐうぜん気づいた。そこで、ニッケルの量を変えた合金を、次々に調べていった。",
      fig: "guillaume-series",
    },
    {
      title: "どう確かめられたか",
      body: "1896年、温度が変わっても、長さや体積がほとんど変わらないニッケルと鋼の合金を見つけた。これが「インバー」だ。インバーは、温度調節の装置や、天文台の時計のふりこなど、精密な道具に広く使われた。",
      fig: "guillaume-invar",
    },
  ],
  stories: [
    {
      title: "時計職人の家",
      body: "祖父はフランス革命のころフランスをはなれ、ロンドンで時計の店を開いた。父はスイスのフルリエにうつり住んだ。",
    },
    {
      title: "時計のための合金「エリンバー」",
      body: "温度が変わっても、かたさ（弾性）がほとんど変わらない合金「エリンバー」も見つけた。エリンバーのひげぜんまいは、高級な時計や、とても正確な時計（クロノメーター）のくるいをへらした。",
    },
    {
      title: "大地をはかる",
      body: "インバーは、土地の長さを正確にはかる測量（測地）で、すばやくはかる方法にも使われるようになった。",
    },
  ],
  impact: {
    lead: "インバーは、精密な道具のくるいをへらしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "インバーの発見",
        value: "1896年",
        note: "温度が変わっても長さや体積がほとんど変わらない合金。",
        source: {
          label: "NobelPrize.org「Charles Edouard Guillaume – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1920/guillaume/facts/",
        },
      },
      {
        label: "国際度量衡局で",
        value: "1883〜1936年",
        note: "助手から局長まで、長さや温度の基準の仕事をつづけた。",
        source: {
          label: "NobelPrize.org「Charles Edouard Guillaume – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1920/guillaume/biographical/",
        },
      },
    ],
    moneyNote:
      "インバーの経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（金属の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・熱）", href: "/learn/ko-rika" },
    {
      label: "マイケルソン（光で長さを正確にはかる）",
      href: "/learn/nobel/michelson",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1920」",
      url: "https://www.nobelprize.org/prizes/physics/1920/summary/",
    },
    {
      label: "NobelPrize.org「Charles Edouard Guillaume – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1920/guillaume/facts/",
    },
    {
      label: "NobelPrize.org「Charles Edouard Guillaume – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1920/guillaume/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

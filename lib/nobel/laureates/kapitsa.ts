import type { NobelLaureate } from "../types";

// ピョートル・カピッツァ（1978年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1978年 物理学賞のカピッツァの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。政治・戦争・家族のことは書かない（モスクワにうつったことは短い事実だけ）。

export const KAPITSA: NobelLaureate = {
  id: "kapitsa",
  group: "world",
  name: "ピョートル・カピッツァ",
  reading: "ぴょーとる・かぴっつぁ",
  nameEn: "Pyotr Kapitsa",
  year: 1978,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his basic inventions and discoveries in the area of low-temperature physics",
  motivationJa:
    "とても低い温度の物理学での、基本となる発明と発見に対して（2分の1。ペンジアスとウィルソンが4分の1ずつ）",
  living: false,
  hitokoto:
    "液体ヘリウムを大量につくる方法を生み出し、とても低い温度で液体ヘリウムが少しもひっかからずに流れる「超流動」を見つけた人。",
  data: [
    ["生まれ", "1894年7月9日、ロシア帝国のクロンシュタット"],
    ["亡くなった日", "1984年4月8日、ソ連のモスクワ"],
    ["受賞", "1978年 ノーベル物理学賞（2分の1）"],
    ["受賞のときの所属", "ソ連科学アカデミー（モスクワ）"],
    ["学び", "1918年 ペトログラード工科大学、1923〜26年 ケンブリッジ大学"],
    [
      "しごと",
      "1921年 ケンブリッジのキャベンディッシュ研究所（ラザフォードのもと）、1930〜34年 王立協会モンド研究所の所長、1934年からモスクワで物理問題研究所をつくり所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質は、とても低い温度になると性質が変わる。液体ヘリウムは、それ自体の性質も、ものを冷やす道具としても注目されていた。でも、たくさんつくるのはむずかしかった。",
      fig: "kapitsa-cold",
    },
    {
      title: "どう考えたか",
      body: "1934年、カピッツァは、液体ヘリウムを大量につくる方法を生み出した。これは、たくさんの実験にとって大切だった。",
      fig: "kapitsa-liquefy",
    },
    {
      title: "どう確かめられたか",
      body: "1937年、カピッツァは、とても低い温度で、液体ヘリウムが少しもひっかからずに流れることを見つけた。これは「超流動」とよばれるようになった。",
      fig: "kapitsa-superfluid",
    },
  ],
  stories: [
    {
      title: "ラザフォードのもとへ",
      body: "1921年、先生のヨッフェにすすめられて、イギリスのケンブリッジでラザフォードのもとで研究を始めた。",
    },
    {
      title: "磁石の研究",
      body: "ケンブリッジでは、強い磁場の研究にも取り組み、研究所の副所長をつとめた。",
    },
    {
      title: "モスクワで研究所をつくる",
      body: "1934年からはモスクワで研究し、物理問題研究所をつくって所長をつとめた。",
    },
  ],
  impact: {
    lead: "液体ヘリウムを大量につくる方法と超流動の発見は、低い温度の物理学を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "液体ヘリウムを大量に",
        value: "1934年",
        note: "液体ヘリウムを大量につくる方法を生み出した。",
        source: {
          label: "NobelPrize.org「Pyotr Kapitsa – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1978/kapitsa/facts/",
        },
      },
      {
        label: "超流動の発見",
        value: "1937年",
        note: "液体ヘリウムが少しもひっかからずに流れることを見つけた。",
        source: {
          label: "NobelPrize.org「Pyotr Kapitsa – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1978/kapitsa/facts/",
        },
      },
    ],
    moneyNote:
      "低温物理の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "リー、オシェロフ、リチャードソン（ヘリウム3の超流動）", href: "/learn/nobel/dmlee" },
    {
      label: "アーネスト・ラザフォード（ケンブリッジでの先生）",
      href: "/learn/nobel/rutherford",
    },
    {
      label: "アーノ・ペンジアス（同じ年に受賞）",
      href: "/learn/nobel/penzias",
    },
    {
      label: "ロバート・ウィルソン（同じ年に受賞）",
      href: "/learn/nobel/rwilson",
    },
    { label: "中学理科（状態変化）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・熱）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1978」",
      url: "https://www.nobelprize.org/prizes/physics/1978/summary/",
    },
    {
      label: "NobelPrize.org「Pyotr Kapitsa – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1978/kapitsa/facts/",
    },
    {
      label: "NobelPrize.org「Pyotr Kapitsa – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1978/kapitsa/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

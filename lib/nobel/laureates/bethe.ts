import type { NobelLaureate } from "../types";

// ハンス・ベーテ（1967年 物理学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1967年の summary）で確かめた（2026-12-06）。
// 戦争中の研究所のしごと・兵器のことは書かない。ドイツをはなれたことは短い事実だけにする。
// 星の反応の名前（炭素・窒素サイクル、陽子・陽子反応）は biographical のことば。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const BETHE: NobelLaureate = {
  id: "bethe",
  group: "world",
  name: "ハンス・ベーテ",
  reading: "はんす・べーて",
  nameEn: "Hans Albrecht Bethe",
  year: 1967,
  field: "physics",
  share: 1,
  motivationEn:
    "for his contributions to the theory of nuclear reactions, especially his discoveries concerning the energy production in stars",
  motivationJa:
    "原子核の反応の理論への貢献、とくに星がエネルギーを生み出すしくみについての発見に対して",
  living: false,
  hitokoto:
    "太陽や星がかがやくエネルギーは、軽い原子核がくっつく「核融合」から生まれることを示した、ドイツ生まれのアメリカの物理学者。",
  data: [
    ["生まれ", "1906年7月2日、ストラスブール（当時のドイツ、今のフランス）"],
    ["亡くなった日", "2005年3月6日"],
    ["受賞", "1967年 ノーベル物理学賞（ひとりで受賞）"],
    ["受賞のときの所属", "コーネル大学（アメリカ）"],
    [
      "学び",
      "フランクフルト大学、ミュンヘン大学、1928年 ゾンマーフェルトのもとで博士",
    ],
    ["しごと", "1935年 コーネル大学、1937年 同大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "軽い原子核どうしがくっついて重い原子核になる「核融合」でも、エネルギーが出る。では、星がかがやく大きなエネルギーは、どこから来るのか。",
      fig: "bethe-fusion",
    },
    {
      title: "どう考えたか",
      body: "ベーテは1935〜1938年に原子核の反応の理論を調べ、それが星のエネルギーを生み出す反応の発見につながった。",
      fig: "bethe-star",
    },
    {
      title: "どう確かめられたか",
      body: "1938年、星が出す大きなエネルギーは核融合から生まれることを示した。明るい星では「炭素・窒素サイクル」が、太陽やもっと暗い星では、おもに「陽子・陽子反応」が大切だと考えた。",
      fig: "bethe-cycle",
    },
  ],
  stories: [
    {
      title: "ゾンマーフェルトの教え子",
      body: "1928年、ミュンヘン大学で、ゾンマーフェルトのもとで理論物理学の博士になった。",
    },
    {
      title: "コーネル大学で",
      body: "1933年にドイツをはなれ、イギリスをへてアメリカへわたった。1935年からはコーネル大学で研究と教育を続けた。",
    },
    {
      title: "ラムシフトの説明",
      body: "1947年、水素の光のスペクトルの小さなずれ（ラムシフト）を、はじめて理論で説明した。",
    },
  ],
  impact: {
    lead: "太陽や星がかがやくしくみを、原子核の反応で説明しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "星のエネルギー",
        value: "1938年",
        note: "星が出す大きなエネルギーは核融合から生まれることを示した。",
        source: {
          label: "NobelPrize.org「Hans Bethe – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1967/bethe/facts/",
        },
      },
      {
        label: "2つの反応",
        value: "炭素・窒素サイクルと陽子・陽子反応",
        note: "明るい星と、太陽のような星で、大切な反応がちがうことを示した。",
        source: {
          label: "NobelPrize.org「Hans Bethe – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1967/bethe/biographical/",
        },
      },
    ],
    moneyNote:
      "星のエネルギーの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ウィリアム・ファウラー（星の中の元素づくり）", href: "/learn/nobel/fowler" },
    { label: "中学理科（太陽と星）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
    { label: "ラム（ラムシフトの発見）", href: "/learn/nobel/lamb" },
    { label: "湯川秀樹（原子核の力）", href: "/learn/nobel/yukawa" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1967」",
      url: "https://www.nobelprize.org/prizes/physics/1967/summary/",
    },
    {
      label: "NobelPrize.org「Hans Bethe – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1967/bethe/facts/",
    },
    {
      label: "NobelPrize.org「Hans Bethe – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1967/bethe/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

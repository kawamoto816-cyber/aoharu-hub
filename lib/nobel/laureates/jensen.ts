import type { NobelLaureate } from "../types";

// ハンス・イェンゼン（1963年 物理学賞、4分の1。ゲッパート＝メイヤーが4分の1、ウィグナーが2分の1）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1963年の summary）で確かめた（2026-12-06）。
// 「魔法数」「スピン軌道相互作用」ということばは読んだページにないので使わない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const JENSEN: NobelLaureate = {
  id: "jensen",
  group: "world",
  name: "ハンス・イェンゼン",
  reading: "はんす・いぇんぜん",
  nameEn: "J. Hans D. Jensen",
  year: 1963,
  field: "physics",
  share: 1 / 4,
  motivationEn: "for their discoveries concerning nuclear shell structure",
  motivationJa:
    "原子核の殻の構造についての発見に対して（ゲッパート＝メイヤーとともに。ウィグナーも同じ年に受賞）",
  living: false,
  hitokoto:
    "原子核の中の陽子や中性子も、電子と同じように、エネルギーのちがう「殻」に分かれて入っていると考えた、ドイツの物理学者。",
  data: [
    ["生まれ", "1907年6月25日、ドイツのハンブルク"],
    ["亡くなった日", "1973年2月11日"],
    ["受賞", "1963年 ノーベル物理学賞（ゲッパート＝メイヤーとともに。4分の1）"],
    ["受賞のときの所属", "ハイデルベルク大学（ドイツ）"],
    ["学び", "ハンブルク大学とフライブルク大学、1932年 ハンブルクで博士"],
    [
      "しごと",
      "1941年 ハノーファー工科大学の理論物理学の教授、1949年 ハイデルベルク大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子は、陽子と中性子（核子）でできた原子核と、そのまわりの電子でできている。電子は、決まった数だけ入る「殻」に分かれている。",
      fig: "jensen-electron",
    },
    {
      title: "どう考えたか",
      body: "原子核の中の核子の数が、ちょうど電子の殻がいっぱいになる数と同じようなときに、原子核がとくに安定になることがわかってきた。",
      fig: "jensen-stable",
    },
    {
      title: "どう確かめられたか",
      body: "1949年、イェンゼンとゲッパート＝メイヤーは、核子もエネルギーのちがう殻に分かれているというモデルをつくった。このモデルは、核子が自分の軸のまわりと、原子核の中心のまわりを回る向きの観察にもとづいていた。",
      fig: "jensen-shells",
    },
  ],
  stories: [
    {
      title: "庭師の子",
      body: "ハンブルクで、庭師の父のもとに生まれた。大学では、物理学、数学、物理化学、哲学を学んだ。",
    },
    {
      title: "アメリカの大学をめぐる",
      body: "1951年からウィスコンシン、プリンストン、カリフォルニアなど、アメリカの大学で客員教授をつとめた。",
    },
    {
      title: "物理学の雑誌の編集",
      body: "1955年から、ハクセルとともに物理学の雑誌「Zeitschrift für Physik」の編集をつとめた。",
    },
  ],
  impact: {
    lead: "原子核の中の核子のならび方を、「殻」の考えで説明しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "原子核の殻のモデル",
        value: "1949年",
        note: "ゲッパート＝メイヤーとともに、核子が殻に分かれて入るモデルをつくった。",
        source: {
          label: "NobelPrize.org「J. Hans D. Jensen – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1963/jensen/facts/",
        },
      },
      {
        label: "ハイデルベルク大学",
        value: "1949年から",
        note: "ハイデルベルク大学の教授として研究と教育を続けた。",
        source: {
          label: "NobelPrize.org「J. Hans D. Jensen – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1963/jensen/biographical/",
        },
      },
    ],
    moneyNote:
      "原子核の殻のモデルの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子のつくり）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
    { label: "ボーア（原子のしくみ）", href: "/learn/nobel/bohr" },
    {
      label: "ホフスタッター（原子核の中のつくり）",
      href: "/learn/nobel/hofstadter",
    },
    {
      label: "ゲッパート＝メイヤー（いっしょに受賞）",
      href: "/learn/nobel/goeppertmayer",
    },
    { label: "ウィグナー（同じ年に受賞）", href: "/learn/nobel/wigner" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1963」",
      url: "https://www.nobelprize.org/prizes/physics/1963/summary/",
    },
    {
      label: "NobelPrize.org「J. Hans D. Jensen – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1963/jensen/facts/",
    },
    {
      label: "NobelPrize.org「J. Hans D. Jensen – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1963/jensen/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

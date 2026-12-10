import type { NobelLaureate } from "../types";

// イリヤ・プリゴジン（1977年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1977年 化学賞のプリゴジンの facts、biographical）で確かめた（2026-12-11）。
// 散逸構造の研究の時期は、facts が「1960年代」、biographical が「1947〜1967年（ことばは1967年に初めて使った）」。両方を書く。
// 国をうつったことは短い事実だけ。戦争、政治、家族のことは書かない。

export const PRIGOGINE: NobelLaureate = {
  id: "prigogine",
  group: "world",
  name: "イリヤ・プリゴジン",
  reading: "いりや・ぷりごじん",
  nameEn: "Ilya Prigogine",
  year: 1977,
  field: "chemistry",
  share: 1,
  motivationEn: "for his contributions to non-equilibrium thermodynamics, particularly the theory of dissipative structures",
  motivationJa: "つりあっていない状態の熱力学、とくに「散逸構造」の理論への貢献に対して（単独受賞）",
  living: false,
  hitokoto:
    "ばらばらな状態から、きちんとした形（秩序）が自然に生まれることがある、という「散逸構造」の理論をつくった化学者。ピアノが大好きだった。",
  data: [
    ["生まれ", "1917年1月25日、ロシアのモスクワ"],
    ["亡くなった日", "2003年5月28日、ベルギーのブリュッセル"],
    ["受賞", "1977年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ブリュッセル自由大学（ベルギー）、テキサス大学オースティン校（アメリカ）"],
    ["学び", "ブリュッセル自由大学で化学を学ぶ、1941年 博士"],
    ["くらした所", "1929年からベルギー（1949年にベルギー国籍）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "熱力学は、熱と、熱がほかのエネルギーに変わることをあつかう。もとにもどらない変化は一方向に進み、ふつうは、よりばらばら（無秩序）なほうへ向かう。では、きちんとした形は、どうして生まれるのだろうか。",
      fig: "prigogine-disorder",
    },
    {
      title: "どう考えたか",
      body: "プリゴジンは、変化がつりあいの状態にたどりつくずっと前に、ばらばらな状態から、安定したきちんとした形が生まれることがあると考えた。これを「散逸構造」の理論という。",
      fig: "prigogine-order",
    },
    {
      title: "どう確かめられたか",
      body: "この理論は、公式サイトのプロフィール欄では1960年代に、本人の文では1947年から1967年にかけて、なかまといっしょに育てられた（「散逸構造」ということばは1967年に初めて使われた）。この考えは、いろいろな分野で使われている。",
      fig: "prigogine-use",
    },
  ],
  stories: [
    {
      title: "字より先に楽譜",
      body: "母によると、字が読めるより先に楽譜が読めたという。ピアノをひくのが、いちばんの楽しみだった。",
    },
    {
      title: "歴史と考古学",
      body: "子どものころは、歴史や考古学にも心をひかれた。高校では、ギリシャ語やラテン語を学ぶコースにかよった。",
    },
    {
      title: "ブリュッセルの先生たち",
      body: "ブリュッセル自由大学で化学を学び、熱力学の研究で知られるド・ドンデや、実験の研究をしたティマーマンスに学んだ。",
    },
  ],
  impact: {
    lead: "散逸構造の理論は、化学だけでなく、いろいろな分野で使われています。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "散逸構造の理論",
        value: "1960年代（本人の文では1947〜1967年）",
        note: "ばらばらな状態から、安定したきちんとした形が生まれることがあることを示した。",
        source: {
          label: "NobelPrize.org「Ilya Prigogine – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1977/prigogine/facts/",
        },
      },
      {
        label: "ことばの初出",
        value: "1967年",
        note: "「散逸構造」ということばを、1967年の報告で初めて使った。",
        source: {
          label: "NobelPrize.org「Ilya Prigogine – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1977/prigogine/biographical/",
        },
      },
    ],
    moneyNote:
      "熱力学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（エネルギー・熱）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・物理・熱力学）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1977」",
      url: "https://www.nobelprize.org/prizes/chemistry/1977/summary/",
    },
    {
      label: "NobelPrize.org「Ilya Prigogine – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1977/prigogine/facts/",
    },
    {
      label: "NobelPrize.org「Ilya Prigogine – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1977/prigogine/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

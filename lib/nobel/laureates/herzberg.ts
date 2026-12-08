import type { NobelLaureate } from "../types";

// ゲルハルト・ヘルツベルク（1971年 化学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1971年の summary）で確かめた（2026-12-08）。
// フリーラジカル・光の吸収・1950〜60年代の説明は facts、メチル・メチレン・星や彗星の話は biographical のことば。
// ドイツを出たことは「1935年にドイツを出てカナダへ」と短く書く。家族のことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const HERZBERG: NobelLaureate = {
  id: "herzberg",
  group: "world",
  name: "ゲルハルト・ヘルツベルク",
  reading: "げるはると・へるつべるく",
  nameEn: "Gerhard Herzberg",
  year: 1971,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his contributions to the knowledge of electronic structure and geometry of molecules, particularly free radicals",
  motivationJa:
    "分子の電子のつくりと形、とくにフリーラジカルについての知識をふやしたことに対して",
  living: false,
  hitokoto:
    "分子が吸収する光（スペクトル）を調べて、すぐにほかの分子と結びついてしまう「フリーラジカル」の形を、たくさん明らかにした科学者。",
  data: [
    ["生まれ", "1904年12月25日、ドイツのハンブルク"],
    ["亡くなった日", "1999年3月3日"],
    ["受賞", "1971年 ノーベル化学賞（ひとりで受賞）"],
    ["受賞のときの所属", "カナダ国立研究機構（オタワ）"],
    ["学び", "1928年 ダルムシュタット工科大学で博士（物理学）"],
    [
      "しごと",
      "1935年 カナダのサスカチュワン大学、1945〜1948年 シカゴ大学ヤーキス天文台、1948年から カナダ国立研究機構",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "世界は、原子が集まった分子でできている。化学反応のとき、分子はこわれて小さな部分「フリーラジカル」になり、すぐにほかの部分と結びついて新しい分子になる。",
      fig: "herzberg-radical",
    },
    {
      title: "どう考えたか",
      body: "分子は、決まった波長の光を吸収する。この光のスペクトルを量子力学の計算と組み合わせると、分子がどんな形をしているかがわかる。",
      fig: "herzberg-spectrum",
    },
    {
      title: "どう確かめられたか",
      body: "ヘルツベルクはこの方法を育て、1950〜1960年代に、とても多くのフリーラジカルの形を明らかにした。メチルやメチレンなど、ほかの方法では調べにくいものもふくまれる。",
      fig: "herzberg-radicalmap",
    },
  ],
  stories: [
    {
      title: "クリスマス生まれ",
      body: "1904年12月25日、クリスマスの日にドイツのハンブルクで生まれた。",
    },
    {
      title: "フランクとボルンのもとで",
      body: "1928〜1930年、ゲッティンゲン大学でフランクとボルンのもとで研究した。1935年にドイツを出て、カナダのサスカチュワン大学へうつった。",
    },
    {
      title: "宇宙の分子も見つける",
      body: "スペクトルの研究を使って、惑星の大気、彗星、星と星のあいだの宇宙にある分子も見分けた。",
    },
  ],
  impact: {
    lead: "光で分子の形を調べ、フリーラジカルのすがたを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "フリーラジカル",
        value: "1950〜1960年代",
        note: "とても多くのフリーラジカルの形を明らかにした。",
        source: {
          label: "NobelPrize.org「Gerhard Herzberg – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1971/herzberg/facts/",
        },
      },
      {
        label: "宇宙の分子",
        value: "惑星・彗星・星のあいだ",
        note: "スペクトルの研究で、宇宙にある分子も見分けた。",
        source: {
          label: "NobelPrize.org「Gerhard Herzberg – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1971/herzberg/biographical/",
        },
      },
    ],
    moneyNote:
      "分子の分光学の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子と分子・光）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・分子の形）", href: "/learn/ko-rika" },
    {
      label: "ジェイムス・フランク（ゲッティンゲンでの先生）",
      href: "/learn/nobel/franck",
    },
    {
      label: "マックス・ボルン（ゲッティンゲンでの先生）",
      href: "/learn/nobel/born",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1971」",
      url: "https://www.nobelprize.org/prizes/chemistry/1971/summary/",
    },
    {
      label: "NobelPrize.org「Gerhard Herzberg – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1971/herzberg/facts/",
    },
    {
      label: "NobelPrize.org「Gerhard Herzberg – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1971/herzberg/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};

import type { NobelLaureate } from "../types";

// ウィリアム・ファウラー（1983年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1983年 物理学賞の summary、press release、ファウラーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const FOWLER: NobelLaureate = {
  id: "fowler",
  group: "world",
  name: "ウィリアム・ファウラー",
  reading: "うぃりあむ・ふぁうらー",
  nameEn: "William A. Fowler",
  year: 1983,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his theoretical and experimental studies of the nuclear reactions of importance in the formation of the chemical elements in the universe",
  motivationJa:
    "宇宙で元素ができるのに大切な原子核の反応を、理論と実験で研究したことに対して（スブラマニアン・チャンドラセカールと2分の1ずつ）",
  living: false,
  hitokoto:
    "星の中の原子核の反応で、水素からいろいろな元素がつくられるしくみを明らかにした人。子どものころから汽車が大すき。",
  data: [
    ["生まれ", "1911年8月9日、アメリカのペンシルベニア州ピッツバーグ"],
    ["亡くなった日", "1995年3月14日、アメリカのカリフォルニア州パサデナ"],
    ["受賞", "1983年 ノーベル物理学賞（チャンドラセカールと2分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカのパサデナ）"],
    ["学び", "オハイオ州のライマの高校、オハイオ州立大学（工学物理）、カリフォルニア工科大学の大学院"],
    ["しごと", "カリフォルニア工科大学で研究、1954〜55年 イギリスのケンブリッジ大学、1976年 アメリカ物理学会の会長にえらばれる"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "星は、ガスやちりの雲が重力でちぢんでできる。中心が熱くなると、原子核どうしの反応がおこり、水素がヘリウムにかわって、星は長いあいだ光りつづける。では、星はそのあとどうなり、星の中で何がおきているのだろうか。",
      fig: "star-life",
    },
    {
      title: "どう考えたか",
      body: "1950年代、ファウラーとなかまたちは、星の中心でおこる原子核の反応が、星の光のエネルギーを生むだけでなく、もとの水素からいろいろな元素をつくっていることを示した。",
      fig: "star-elements",
    },
    {
      title: "どう確かめられたか",
      body: "こうしてできた元素が、地球や宇宙のいろいろなものの材料になった。ノーベル財団の発表は、元素がどうできたかの理論が、のちの研究でさらに確かめられたと書いている。",
      fig: "star-earth",
    },
  ],
  stories: [
    {
      title: "操車場の汽車",
      body: "子どものころ、家の近くの鉄道の操車場で何時間もすごした。60歳の誕生日には、なかまから模型の機関車をおくられた。",
    },
    {
      title: "セメントの作文から",
      body: "大学では、セメントについての作文で賞をとったことから、はじめは窯業（セラミックス）の工学を学んだ。そのあと新しくできた工学物理のコースにうつった。",
    },
    {
      title: "星の反応とつながる",
      body: "カリフォルニア工科大学では、原子核の反応を研究していた。1939年にベーテが星の中の反応のしくみを発表し、研究していた反応が星とつながった。",
    },
  ],
  impact: {
    lead: "星の中で元素ができるしくみがわかり、わたしたちの体や地球の材料の生まれがわかってきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "星の中での元素づくり",
        value: "1950年代",
        note: "星の中の原子核の反応で、いろいろな元素ができることを示した。",
        source: {
          label: "NobelPrize.org「William A. Fowler – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1983/fowler/facts/",
        },
      },
      {
        label: "元素ができる理論",
        value: "1950年代",
        note: "ノーベル財団の発表は、なかまとともに、元素がどうできたかのまとまった理論をつくったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1983年10月19日）」",
          url: "https://www.nobelprize.org/prizes/physics/1983/press-release/",
        },
      },
    ],
    moneyNote:
      "宇宙の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "スブラマニアン・チャンドラセカール（同じ年に受賞）", href: "/learn/nobel/chandrasekhar" },
    { label: "ハンス・ベーテ（星の中の反応）", href: "/learn/nobel/bethe" },
    { label: "中学理科（地球と宇宙）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1983」",
      url: "https://www.nobelprize.org/prizes/physics/1983/summary/",
    },
    {
      label: "NobelPrize.org「Press release（1983年10月19日）」",
      url: "https://www.nobelprize.org/prizes/physics/1983/press-release/",
    },
    {
      label: "NobelPrize.org「William A. Fowler – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1983/fowler/facts/",
    },
    {
      label: "NobelPrize.org「William A. Fowler – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1983/fowler/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

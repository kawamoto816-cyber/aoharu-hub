import type { NobelLaureate } from "../types";

// スブラマニアン・チャンドラセカール（1983年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1983年 物理学賞の summary、press release、チャンドラセカールの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const CHANDRASEKHAR: NobelLaureate = {
  id: "chandrasekhar",
  group: "world",
  name: "スブラマニアン・チャンドラセカール",
  reading: "すぶらまにあん・ちゃんどらせかーる",
  nameEn: "Subrahmanyan Chandrasekhar",
  year: 1983,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his theoretical studies of the physical processes of importance to the structure and evolution of the stars",
  motivationJa:
    "星のつくりと、星がかわっていくようすにとって大切な物理のしくみを、理論で研究したことに対して（ウィリアム・ファウラーと2分の1ずつ）",
  living: false,
  hitokoto:
    "20代のころに、星が年をとってちぢみ、白色わい星になるしくみを理論で明らかにした天体物理学者。",
  data: [
    ["生まれ", "1910年10月19日、インドのラホール（いまのパキスタン）"],
    ["亡くなった日", "1995年8月21日、アメリカのイリノイ州シカゴ"],
    ["受賞", "1983年 ノーベル物理学賞（ファウラーと2分の1ずつ）"],
    ["受賞のときの所属", "シカゴ大学（アメリカ）"],
    ["学び", "1922〜25年 マドラスのヒンドゥー高校、1930年 マドラスのプレジデンシー・カレッジ卒業（物理学）、1933年 ケンブリッジ大学で博士"],
    ["しごと", "1933〜37年 ケンブリッジ大学トリニティ・カレッジのフェロー、1937年からシカゴ大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "星は、ガスやちりの雲が重力でちぢんでできる。中心が熱くなると、原子核どうしの反応がおこり、水素がヘリウムにかわって、星は長いあいだ光りつづける。では、星はそのあとどうなり、星の中で何がおきているのだろうか。",
      fig: "star-life",
    },
    {
      title: "どう考えたか",
      body: "1930年代から、チャンドラセカールは星の一生の終わりのころを理論で研究した。ある大きさの星は、水素が少なくなると、ちぢんで小さく明るい星（白色わい星）になることを示した。",
      fig: "chandra-whitedwarf",
    },
    {
      title: "どう確かめられたか",
      body: "白色わい星の物質は、1立方センチメートルで約1000キログラムにもなる。重い星は、さいごにブラックホールになることもある。かれの研究は、いまの天文学や宇宙の研究で、あらためて注目された。",
      fig: "star-ends",
    },
  ],
  stories: [
    {
      title: "12歳まで家で学ぶ",
      body: "12歳になるまでは、学校ではなく家で勉強した。1922年からマドラスの高校に通った。",
    },
    {
      title: "ディラックのすすめでコペンハーゲンへ",
      body: "ケンブリッジ大学で学んでいたころ、ディラックのすすめで、1年をコペンハーゲンの理論物理学研究所ですごした。",
    },
    {
      title: "数年ごとに新しいテーマ",
      body: "数年ごとに研究のテーマをかえた。最初の1929〜39年は、白色わい星などの星のつくりにとりくんだ。",
    },
  ],
  impact: {
    lead: "星の一生の終わりの理論は、宇宙の研究の大切な土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "白色わい星の理論",
        value: "1930年代",
        note: "星が水素を使いはたすと、ちぢんで白色わい星になることを示した。",
        source: {
          label: "NobelPrize.org「Subramanyan Chandrasekhar – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1983/chandrasekhar/facts/",
        },
      },
      {
        label: "シカゴ大学",
        value: "1937年から",
        note: "シカゴ大学で、星や宇宙の理論の研究をつづけた。",
        source: {
          label: "NobelPrize.org「Subramanyan Chandrasekhar – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1983/chandrasekhar/biographical/",
        },
      },
    ],
    moneyNote:
      "宇宙の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ウィリアム・ファウラー（同じ年に受賞）", href: "/learn/nobel/fowler" },
    { label: "ポール・ディラック（コペンハーゲン行きをすすめた）", href: "/learn/nobel/dirac" },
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
      label: "NobelPrize.org「Subramanyan Chandrasekhar – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1983/chandrasekhar/facts/",
    },
    {
      label: "NobelPrize.org「Subramanyan Chandrasekhar – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1983/chandrasekhar/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

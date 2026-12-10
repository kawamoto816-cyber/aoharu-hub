import type { NobelLaureate } from "../types";

// アントニー・ヒューイッシュ（1974年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1974年 物理学賞のヒューイッシュの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts と biographical のことばだけ。戦争中のしごと、家族のことは書かない。

export const HEWISH: NobelLaureate = {
  id: "hewish",
  group: "world",
  name: "アントニー・ヒューイッシュ",
  reading: "あんとにー・ひゅーいっしゅ",
  nameEn: "Antony Hewish",
  year: 1974,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their pioneering research in radio astrophysics: Ryle for his observations and inventions, in particular of the aperture synthesis technique, and Hewish for his decisive role in the discovery of pulsars",
  motivationJa:
    "電波天文学の先がけとなる研究に対して。ヒューイッシュは、パルサーの発見で決め手となるはたらきをしたことに対して（ライルと2人で受賞）",
  living: false,
  hitokoto:
    "とても決まった間かくで、電波をパッパッと出す天体「パルサー」を、大学院生のジョスリン・ベルといっしょに見つけた人。",
  data: [
    ["生まれ", "1924年5月11日、イギリスのコーンウォール州フォイ"],
    ["亡くなった日", "2021年9月13日"],
    ["受賞", "1974年 ノーベル物理学賞（マーティン・ライルと2分の1ずつ）"],
    ["受賞のときの所属", "ケンブリッジ大学（イギリス）"],
    ["学び", "キングズ・カレッジ（トーントン）、ケンブリッジ大学（1948年 卒業、1952年 博士）"],
    [
      "しごと",
      "1948年 キャベンディッシュ研究所のライルの研究チーム、1961年 チャーチル・カレッジ、1971〜89年 電波天文学の教授、1982〜88年 マラード電波天文台の長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "空のあちこちから電波がとどいている。ヒューイッシュのチームは、空を広く調べるために、たくさんのアンテナを並べた大きな装置をつくった。1967年に完成し、7月から空の調査が始まった。",
      fig: "hewish-antenna",
    },
    {
      title: "どう考えたか",
      body: "チームにいた大学院生のジョスリン・ベルが、ある電波の源が、週ごとに変わるようすに、すぐに気づいた。そのあとの観測で、その電波が「パルス」、つまり短い合図のように、とても決まった間かくでとどいていることがわかった。",
      fig: "hewish-pulse",
    },
    {
      title: "どう確かめられたか",
      body: "このような天体は「パルサー」と名づけられた。パルサーの中心には、とても小さくぎゅっとつまった星、中性子星がある。パルサーが見つかったことで、中性子星が本当にあることを示せるようになった。",
      fig: "hewish-neutron",
    },
  ],
  stories: [
    {
      title: "ライルのチームへ",
      body: "1948年、ケンブリッジ大学のキャベンディッシュ研究所で、マーティン・ライルの研究チームに加わった。のちに、2人はそろってノーベル物理学賞を受けた。",
    },
    {
      title: "海と船",
      body: "子どものころをすごしたニューキーで、海と船が大好きになった。",
    },
    {
      title: "話して伝える",
      body: "一般の人に向けた講演に長く力を入れた。英国王立研究所のクリスマス・レクチャーでも話した。",
    },
  ],
  impact: {
    lead: "パルサーの発見は、中性子星という、とても小さくてつまった星が本当にあることを示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "パルサーの発見",
        value: "1967年",
        note: "大学院生のジョスリン・ベルとともに、決まった間かくで電波のパルスを出す天体を見つけた。",
        source: {
          label: "NobelPrize.org「Antony Hewish – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1974/hewish/facts/",
        },
      },
      {
        label: "電波天文学の教授",
        value: "1971〜1989年",
        note: "ケンブリッジ大学で電波天文学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Antony Hewish – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1974/hewish/biographical/",
        },
      },
    ],
    moneyNote:
      "パルサーの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マーティン・ライル（同じ年に受賞・同じ研究グループ）", href: "/learn/nobel/ryle" },
    { label: "中学理科（光と音・宇宙）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電磁波）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1974」",
      url: "https://www.nobelprize.org/prizes/physics/1974/summary/",
    },
    {
      label: "NobelPrize.org「Antony Hewish – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1974/hewish/facts/",
    },
    {
      label: "NobelPrize.org「Antony Hewish – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1974/hewish/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

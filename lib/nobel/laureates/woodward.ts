import type { NobelLaureate } from "../types";

// ロバート・バーンズ・ウッドワード（1965年 化学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1965年の summary）で確かめた（2026-12-06）。
// つくった物質の名前は facts のとおり。それぞれの年は資料にないので書かない（「1950〜1960年代」とだけ書く）。
// 薬としての効き目は書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const WOODWARD: NobelLaureate = {
  id: "woodward",
  group: "world",
  name: "ロバート・バーンズ・ウッドワード",
  reading: "ろばーと・ばーんず・うっどわーど",
  nameEn: "Robert Burns Woodward",
  year: 1965,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his outstanding achievements in the art of organic synthesis",
  motivationJa: "有機合成の技での、すぐれた成果に対して",
  living: false,
  hitokoto:
    "キニーネやコレステロール、葉の緑色のもとのクロロフィルなど、自然の中の複雑な物質を、いくつもの段階をへて人の手でつくりあげた、アメリカの化学者。",
  data: [
    ["生まれ", "1917年4月10日、アメリカのボストン"],
    ["亡くなった日", "1979年7月8日"],
    ["受賞", "1965年 ノーベル化学賞（ひとりで受賞）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "1936年 マサチューセッツ工科大学を卒業、1937年 同大学で博士"],
    [
      "しごと",
      "1937年から ハーバード大学、1950年 教授、1963年から スイスのバーゼルのウッドワード研究所も指導",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "自然の中には、炭素をふくむ有機物がたくさんある。それらを人の手でつくる（合成する）には、こみいった、いくつもの段階が必要になる。",
      fig: "woodward-carbon",
    },
    {
      title: "どう考えたか",
      body: "ウッドワードは、このいくつもの段階をへる合成の技を身につけた。",
      fig: "woodward-steps",
    },
    {
      title: "どう確かめられたか",
      body: "1950年代から1960年代に、キニーネ、コレステロール、コルチゾン、いくつかの抗生物質、そして葉を緑色にするクロロフィルなど、たくさんの物質の合成に成功した。",
      fig: "woodward-list",
    },
  ],
  stories: [
    {
      title: "小さいころから化学",
      body: "とても小さいころから化学にひかれ、小学校から高校のあいだ、自分で化学を楽しんでいた。",
    },
    {
      title: "大学をいったん出て、もどる",
      body: "1933年にマサチューセッツ工科大学に入ったが、正規の勉強に身が入らなかったため、1934年の秋学期の終わりにいったん大学を出された。1935年の秋に再入学をゆるされ、1936年に卒業、1937年に博士になった。",
    },
    {
      title: "250人以上の仲間",
      body: "ケンブリッジ（ハーバード大学）と、のちにバーゼルで、250人以上の仲間と研究した。",
    },
  ],
  impact: {
    lead: "自然の中の複雑な物質を、人の手でつくる道を広げました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "たくさんの物質の合成",
        value: "1950〜1960年代",
        note: "キニーネ、コレステロール、コルチゾン、抗生物質、クロロフィルなど。",
        source: {
          label: "NobelPrize.org「Robert B. Woodward – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1965/woodward/facts/",
        },
      },
      {
        label: "ウッドワード研究所",
        value: "1963年から",
        note: "スイスのバーゼルの研究所でも研究を指導した。",
        source: {
          label: "NobelPrize.org「Robert B. Woodward – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1965/woodward/biographical/",
        },
      },
    ],
    moneyNote:
      "有機合成の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジャン＝マリー・レーン（ハーバードの教え子）", href: "/learn/nobel/lehn" },
    { label: "中学理科（有機物と無機物）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    { label: "ロビンソン（植物の物質の研究）", href: "/learn/nobel/robinson" },
    {
      label: "ヴィルシュテッター（クロロフィルの研究）",
      href: "/learn/nobel/willstatter",
    },
    {
      label: "ハンス・フィッシャー（色素の合成）",
      href: "/learn/nobel/hfischer",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1965」",
      url: "https://www.nobelprize.org/prizes/chemistry/1965/summary/",
    },
    {
      label: "NobelPrize.org「Robert B. Woodward – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1965/woodward/facts/",
    },
    {
      label: "NobelPrize.org「Robert B. Woodward – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1965/woodward/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

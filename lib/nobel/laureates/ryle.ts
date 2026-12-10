import type { NobelLaureate } from "../types";

// マーティン・ライル（1974年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1974年 物理学賞の summary、ライルの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争中のしごと、家族のことは書かない。

export const RYLE: NobelLaureate = {
  id: "ryle",
  group: "world",
  name: "マーティン・ライル",
  reading: "まーてぃん・らいる",
  nameEn: "Sir Martin Ryle",
  year: 1974,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their pioneering research in radio astrophysics: Ryle for his observations and inventions, in particular of the aperture synthesis technique, and Hewish for his decisive role in the discovery of pulsars",
  motivationJa:
    "電波天文学の先がけとなる研究に対して。ライルは観測と発明、とくに「開口合成」という方法に対して（ヒューイッシュと2人で受賞。ヒューイッシュはパルサーの発見に対して）",
  living: false,
  hitokoto:
    "星や銀河が出す電波をとらえる望遠鏡をつくり、何kmもはなれた望遠鏡をつないで、1つの大きな望遠鏡のようにはたらかせる方法を生み出した人。",
  data: [
    ["生まれ", "1918年9月27日、イギリスのブライトン"],
    ["亡くなった日", "1984年10月14日、イギリスのケンブリッジ"],
    [
      "受賞",
      "1974年 ノーベル物理学賞（アントニー・ヒューイッシュと2分の1ずつ）",
    ],
    ["受賞のときの所属", "ケンブリッジ大学（イギリス）"],
    [
      "学び",
      "ブラッドフィールド・カレッジ、オックスフォード大学（1939年 卒業）",
    ],
    [
      "しごと",
      "1945年 ケンブリッジのラトクリフのグループ、1948年 物理学の講師、1959年 電波天文学の教授、1972年 王室天文官",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "星などの天体は、目に見える光だけでなく、電波も出している。では、その電波をとらえて、宇宙のすがたをくわしく知るには、どうすればよいのだろうか。",
      fig: "ryle-radio",
    },
    {
      title: "どう考えたか",
      body: "1940年代、ライルは電波をとらえる望遠鏡をつくった。あわせて、受けとった電波のデータを読みとり、処理する方法も考えた。",
      fig: "ryle-telescope",
    },
    {
      title: "どう確かめられたか",
      body: "何kmもはなれたいくつもの望遠鏡をつなぐと、そのあいだの広さぜんぶと同じ大きさの、1つの望遠鏡のようにはたらく。これで、星や銀河の位置を正確に地図にでき、宇宙がどう変わってきたかも、よりはっきりわかるようになった。",
      fig: "ryle-synthesis",
    },
  ],
  stories: [
    {
      title: "太陽の電波から",
      body: "1945年、ケンブリッジのラトクリフのグループで、太陽が出す電波の研究を始めた。",
    },
    {
      title: "同じグループのヒューイッシュ",
      body: "1948年に、ヒューイッシュがライルのグループに加わった。1974年の物理学賞は、2人がそろって受けた。",
    },
    {
      title: "小さな船づくり",
      body: "小さな船で帆走するのが好きで、自分で2そうを設計してつくった。",
    },
  ],
  impact: {
    lead: "はなれた望遠鏡をつなぐ方法は、宇宙のすがたをくわしく調べる電波天文学を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "電波望遠鏡",
        value: "1940年代",
        note: "電波をとらえる望遠鏡と、データを読みとる方法をつくった。",
        source: {
          label: "NobelPrize.org「Martin Ryle – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1974/ryle/facts/",
        },
      },
      {
        label: "王室天文官",
        value: "1972年",
        note: "イギリスの王室天文官に任命された。",
        source: {
          label: "NobelPrize.org「Martin Ryle – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1974/ryle/biographical/",
        },
      },
    ],
    moneyNote:
      "電波天文学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ブラッグ父子（子のローレンスが研究を支えた）",
      href: "/learn/nobel/bragg",
    },
    { label: "中学理科（光と音・宇宙）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電磁波）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1974」",
      url: "https://www.nobelprize.org/prizes/physics/1974/summary/",
    },
    {
      label: "NobelPrize.org「Martin Ryle – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1974/ryle/facts/",
    },
    {
      label: "NobelPrize.org「Martin Ryle – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1974/ryle/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

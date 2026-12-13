import type { NobelLaureate } from "../types";

// マイケル・コスターリッツ（2016年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2016年 物理学賞の press release、マイケル・コスターリッツの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// いっしょに受賞したデイビッド・サウレスは、facts のページが読めなかったため、ページの作成を保留している。

export const KOSTERLITZ: NobelLaureate = {
  id: "kosterlitz",
  group: "world",
  name: "マイケル・コスターリッツ",
  reading: "まいける・こすたーりっつ",
  nameEn: "J. Michael Kosterlitz",
  year: 2016,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for theoretical discoveries of topological phase transitions and topological phases of matter",
  motivationJa:
    "トポロジーの考えで、物質の相転移と相を理論的に発見したことに対して（ダンカン・ホールデンと4分の1ずつ。残りの2分の1はデイビッド・サウレス）",
  living: true,
  hitokoto:
    "サウレスとともに、うすい層の中でおこる新しい相転移を示したイギリス生まれの物理学者。大学では岩登りに夢中になった。",
  data: [
    ["生まれ", "1943年6月22日、イギリスのアバディーン"],
    ["受賞", "2016年 ノーベル物理学賞（ホールデンと4分の1ずつ）"],
    ["受賞のときの所属", "ブラウン大学（アメリカ）"],
    ["学び", "1961〜65年 ケンブリッジ大学（自然科学）、1969年 オックスフォード大学で博士"],
    ["しごと", "イタリアのトリノ、1970年からバーミンガム大学、1973〜74年 コーネル大学、1982年からブラウン大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "とてもうすい層の中では、超伝導や超流動はおこらないと考えられていた。また、物質のふしぎなふるまいの中には、少しずつではなく「段」のように変わるものがあった。",
      fig: "topo-thin",
    },
    {
      title: "どう考えたか",
      body: "1970年代のはじめ、コスターリッツとサウレスは、うすい層でも低い温度なら超伝導がおこりうることと、温度が上がって消えるしくみを示した。1980年代、サウレスは電気の通りやすさが整数の段で変わる理由を、ホールデンは小さな磁石が並んだ鎖のふるまいを、「トポロジー」という数学で説明した。",
      fig: "topo-steps",
    },
    {
      title: "どう確かめられたか",
      body: "トポロジーは、少しずつではなく段のようにしか変わらない性質をあつかう数学だ。ノーベル財団の発表は、この研究が新しい電子部品や超伝導体、将来の量子コンピュータにつながると期待されていると書いている。",
      fig: "topo-use",
    },
  ],
  stories: [
    {
      title: "同じ色に見える",
      body: "学校の化学の時間に、友だちには色がちがって見える試験管が、自分には同じに見えることから、赤と緑の見分けがにがてだと知った。",
    },
    {
      title: "岩登り",
      body: "大学生のとき岩登りに出会い、週末にクラブの仲間と山へ出かけた。",
    },
  ],
  impact: {
    lead: "トポロジーで物質を考える研究は、新しい物質の研究を大きく広げました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "うすい層の相転移",
        value: "1970年代のはじめ",
        note: "うすい層でも低い温度なら超伝導がおこりうることを示した。",
        source: {
          label: "NobelPrize.org「Press release（2016年10月4日）」",
          url: "https://www.nobelprize.org/prizes/physics/2016/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ダンカン・ホールデン（同じ年に受賞）", href: "/learn/nobel/haldane" },
    { label: "クラウス・フォン・クリッツィング（量子ホール効果）", href: "/learn/nobel/klitzing" },
    { label: "高校理科（物理・電気と磁気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2016年10月4日）」",
      url: "https://www.nobelprize.org/prizes/physics/2016/press-release/",
    },
    {
      label: "NobelPrize.org「J. Michael Kosterlitz – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2016/kosterlitz/facts/",
    },
    {
      label: "NobelPrize.org「J. Michael Kosterlitz – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2016/kosterlitz/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

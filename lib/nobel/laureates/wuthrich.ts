import type { NobelLaureate } from "../types";

// クルト・ヴュートリッヒ（2002年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（クルト・ヴュートリッヒの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const WUTHRICH: NobelLaureate = {
  id: "wuthrich",
  group: "world",
  name: "クルト・ヴュートリッヒ",
  reading: "くると・う゛ゅーとりっひ",
  nameEn: "Kurt Wüthrich",
  year: 2002,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for his development of nuclear magnetic resonance spectroscopy for determining the three-dimensional structure of biological macromolecules in solution",
  motivationJa:
    "水にとけた生体の大きな分子の立体の形を、核磁気共鳴（NMR）で決める方法を開発したことに対して（受賞の2分の1。残りはフェンと田中耕一）",
  living: true,
  hitokoto:
    "NMR を使って、水にとけたままのたんぱく質の立体の形を決める方法をつくったスイスの化学者。若いころはスキーの先生もした。",
  data: [
    ["生まれ", "1938年10月4日、スイスのアールベルク"],
    ["受賞", "2002年 ノーベル化学賞（受賞の2分の1）"],
    ["受賞のときの所属", "スイス連邦工科大学チューリッヒ校、スクリプス研究所（アメリカのラホヤ）"],
    ["学び", "1957年からベルン大学、1964年 バーゼル大学で化学の博士、スポーツの先生の資格も取った"],
    ["しごと", "1965〜67年 カリフォルニア大学バークレー校、1967年からベル研究所、1969年からスイス連邦工科大学チューリッヒ校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子核の中には、小さな磁石のような性質をもつものがある。強い磁石の中で電波を当てると、原子ごとにちがう信号を出す。これが核磁気共鳴（NMR）だ。",
      fig: "nmr-spin",
    },
    {
      title: "どう考えたか",
      body: "1980年代、ヴュートリッヒは、NMR の信号から、水にとけたままのたんぱく質の立体の形を決める方法を開発した。1984年には、この方法で初めて丸い形のたんぱく質の構造を示した。",
      fig: "nmr-protein",
    },
    {
      title: "どう確かめられたか",
      body: "結晶にしなくても、体の中に近い、水にとけた状態でたんぱく質の形を調べられるようになった。2002年の化学賞の半分は、ヴュートリッヒのこの方法にあたえられた。",
      fig: "nmr-use",
    },
  ],
  stories: [
    {
      title: "川の生き物",
      body: "子どものころ、マスのすむ川で水の生き物を観察した。",
    },
    {
      title: "スキーの先生",
      body: "1957年から62年まで、毎年冬にスイスのスキー場でスキーの先生をした。",
    },
    {
      title: "森の仕事",
      body: "若いころは森林の技術者になろうと考えていた。",
    },
  ],
  impact: {
    lead: "NMR でたんぱく質の形を決める方法は、生命科学の大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "NMR でたんぱく質の形",
        value: "1984年",
        note: "NMR で初めて丸い形のたんぱく質の構造を示した。",
        source: {
          label: "NobelPrize.org「Kurt Wüthrich – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/2002/wuthrich/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョン・フェン（同じ年に受賞）", href: "/learn/nobel/fenn" },
    { label: "田中耕一（同じ年に受賞）", href: "/learn/nobel/tanaka" },
    { label: "リヒャルト・エルンスト（NMR の方法）", href: "/learn/nobel/rernst" },
    { label: "高校理科（化学・高分子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Kurt Wüthrich – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2002/wuthrich/facts/",
    },
    {
      label: "NobelPrize.org「Kurt Wüthrich – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2002/wuthrich/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

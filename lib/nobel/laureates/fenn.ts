import type { NobelLaureate } from "../types";

// ジョン・フェン（2002年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（ジョン・フェンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const FENN: NobelLaureate = {
  id: "fenn",
  group: "world",
  name: "ジョン・フェン",
  reading: "じょん・ふぇん",
  nameEn: "John B. Fenn",
  year: 2002,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for their development of soft desorption ionisation methods for mass spectrometric analyses of biological macromolecules",
  motivationJa:
    "生体の大きな分子の質量分析のために、分子をこわさずにイオンにする方法を開発したことに対して（田中耕一と4分の1ずつ。残りの2分の1はヴュートリッヒ）",
  living: false,
  hitokoto:
    "液体をきりのようにふき出す「エレクトロスプレー」で、たんぱく質の重さをこわさずにはかれるようにした化学者。田中耕一と同じ年に受賞した。",
  data: [
    ["生まれ", "1917年6月15日、アメリカのニューヨーク"],
    ["亡くなった日", "2010年12月10日、アメリカのバージニア州リッチモンド"],
    ["受賞", "2002年 ノーベル化学賞（田中耕一と4分の1ずつ）"],
    ["受賞のときの所属", "バージニア・コモンウェルス大学（アメリカ）"],
    ["学び", "1937年 ベリア大学、イェール大学で博士"],
    ["しごと", "化学会社、プリンストン大学などで研究、受賞のときはバージニア・コモンウェルス大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質の重さを分子1つずつ調べる「質量分析」では、分子を電気をおびた粒（イオン）にして飛ばす。ところが、たんぱく質のような大きな分子は、イオンにしようとするとこわれてしまった。",
      fig: "tanaka-problem",
    },
    {
      title: "どう考えたか",
      body: "1988年、フェンは、試料をふくむ液体を電気の力の中できりのようにふき出すと、小さな電気をおびたしずくができ、水が蒸発してもイオンが気体のまま残ることを示した（エレクトロスプレー）。",
      fig: "esi-spray",
    },
    {
      title: "どう確かめられたか",
      body: "こうして、大きな生体の分子もこわさずに重さをはかれるようになった。2002年の化学賞は、半分をフェンと田中耕一が分け、のこり半分を、分子の立体の形を調べる方法を開発したヴュートリッヒが受けた。",
      fig: "ms-use",
    },
  ],
  stories: [
    {
      title: "20さつの百科事典",
      body: "8歳ごろから、20さつの子ども向け百科事典を読みつづけた。その本は「使いこんだ魔法のじゅうたん」になった。",
    },
    {
      title: "先生の冗談",
      body: "大学院の先生は、明かりや道具を持ってとたのまれると「にげだす」と冗談を言われるほど、実験は学生まかせだった。",
    },
  ],
  impact: {
    lead: "分子をこわさずにはかる方法は、たんぱく質の研究の大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "エレクトロスプレー",
        value: "1988年",
        note: "液体をきりのようにふき出して、大きな分子をイオンにする方法を示した。",
        source: {
          label: "NobelPrize.org「John B. Fenn – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/2002/fenn/facts/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "田中耕一（同じ年に受賞）", href: "/learn/nobel/tanaka" },
    { label: "クルト・ヴュートリッヒ（同じ年に受賞）", href: "/learn/nobel/wuthrich" },
    { label: "高校理科（化学・物質の量）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「John B. Fenn – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2002/fenn/facts/",
    },
    {
      label: "NobelPrize.org「John B. Fenn – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2002/fenn/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

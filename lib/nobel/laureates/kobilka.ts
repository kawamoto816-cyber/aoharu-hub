import type { NobelLaureate } from "../types";

// ブライアン・コビルカ（2012年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2012年 化学賞の press release、ブライアン・コビルカの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const KOBILKA: NobelLaureate = {
  id: "kobilka",
  group: "world",
  name: "ブライアン・コビルカ",
  reading: "ぶらいあん・こびるか",
  nameEn: "Brian K. Kobilka",
  year: 2012,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for studies of G-protein-coupled receptors",
  motivationJa:
    "G たんぱく質共役受容体の研究に対して（ロバート・レフコウィッツと2分の1ずつ）",
  living: true,
  hitokoto:
    "アドレナリンの受容体の遺伝子をとり出し、はたらく受容体の立体の像を写したアメリカの医学者。14歳で自転車の大旅行をした。",
  data: [
    ["生まれ", "1955年5月30日、アメリカのミネソタ州リトルフォールズ"],
    ["受賞", "2012年 ノーベル化学賞（レフコウィッツと2分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード大学医学部（アメリカ）"],
    ["学び", "1973年からミネソタ大学ダルース校、1981年 イェール大学で医学の学位"],
    ["しごと", "セントルイスの病院で研修、1984年からデューク大学のレフコウィッツの研究室、1989年からスタンフォード大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体の細胞は、表面の「受容体」で、ホルモンなどの合図を受けとる。たとえばアドレナリンは心臓を速く動かすが、その合図を受けとる受容体は長いあいだ見つかっていなかった。",
      fig: "gpcr-question",
    },
    {
      title: "どう考えたか",
      body: "1968年から、レフコウィッツは目印をつけた物質を使って、アドレナリンの受容体を見つけた。1980年代、コビルカはその遺伝子をとり出し、にたつくりの受容体がたくさんある大きな仲間（G たんぱく質共役受容体）だとわかった。2011年には、はたらいている受容体の立体の像も写しとられた。",
      fig: "gpcr-found",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この受容体をつくる遺伝子が約1000あり、くすりの約半分がこの受容体を通してはたらくと書いている。",
      fig: "gpcr-drugs",
    },
  ],
  stories: [
    {
      title: "自転車でイエローストーン",
      body: "14歳のとき、友だちと自転車で、町からイエローストーンまで往復約2200キロを走った。道ばたで大きなヘラジカを見た。",
    },
    {
      title: "読むのが苦手",
      body: "小学校では字を読むのが苦手だったが、高校になるころには乗りこえ、数学や物理、化学が大すきになった。",
    },
    {
      title: "2年がかりの成功",
      body: "研究室での最初の何か月も失敗がつづいたが、2年近くたって、ついに受容体の遺伝子をまるごと手に入れた。",
    },
  ],
  impact: {
    lead: "細胞の受容体の研究は、くすりのはたらきを理解する土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "受容体の遺伝子",
        value: "1980年代",
        note: "アドレナリンの受容体の遺伝子をとり出した。",
        source: {
          label: "NobelPrize.org「Press release（2012年10月10日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2012/press-release/",
        },
      },
      {
        label: "はたらく受容体の像",
        value: "2011年",
        note: "はたらいている受容体の立体の像を写しとった。",
        source: {
          label: "NobelPrize.org「Press release（2012年10月10日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2012/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロバート・レフコウィッツ（同じ年に受賞）", href: "/learn/nobel/lefkowitz" },
    { label: "アール・サザランド（ホルモンのはたらき）", href: "/learn/nobel/sutherland" },
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2012年10月10日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2012/press-release/",
    },
    {
      label: "NobelPrize.org「Brian K. Kobilka – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2012/kobilka/facts/",
    },
    {
      label: "NobelPrize.org「Brian K. Kobilka – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2012/kobilka/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

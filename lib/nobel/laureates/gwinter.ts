import type { NobelLaureate } from "../types";

// グレゴリー・ウィンター（2018年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2018年 化学賞の press release、グレゴリー・ウィンターの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const GWINTER: NobelLaureate = {
  id: "gwinter",
  group: "world",
  name: "グレゴリー・ウィンター",
  reading: "ぐれごりー・うぃんたー",
  nameEn: "Gregory P. Winter",
  year: 2018,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for the phage display of peptides and antibodies",
  motivationJa:
    "ペプチドと抗体のファージディスプレイに対して（ジョージ・スミスと4分の1ずつ。残りの2分の1はアーノルド）",
  living: true,
  hitokoto:
    "ファージディスプレイで抗体を進化させ、新しいくすりにつなげたイギリスの科学者。",
  data: [
    ["生まれ", "1951年4月14日、イギリスのレスター"],
    ["受賞", "2018年 ノーベル化学賞（スミスと4分の1ずつ）"],
    ["受賞のときの所属", "MRC分子生物学研究所（イギリスのケンブリッジ）"],
    ["学び", "1970〜73年 ケンブリッジ大学トリニティ・カレッジ（自然科学）、MRC分子生物学研究所で博士"],
    ["しごと", "1973年からMRC分子生物学研究所、2012〜19年 ケンブリッジ大学トリニティ・カレッジの学寮長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物は、長い時間をかけて、遺伝子の変化と自然の選択によって進化してきた。この進化のしくみを使って、役に立つたんぱく質をつくれないだろうか。",
      fig: "evo-question",
    },
    {
      title: "どう考えたか",
      body: "1993年、アーノルドは、遺伝子に変化を起こしてよいものを選ぶことをくり返し、酵素を「進化」させた（指向性進化）。1985年、スミスは、細菌に感染するウイルス（ファージ）の表面にたんぱく質を出させる方法（ファージディスプレイ）を開発し、ウィンターはそれを使って抗体を進化させた。",
      fig: "evo-method",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、進化させた酵素がくすりや再生可能な燃料を環境にやさしくつくるのに使われ、2002年にはファージディスプレイから生まれた初めてのくすり（アダリムマブ）がみとめられたと書いている。",
      fig: "evo-use",
    },
  ],
  stories: [
    {
      title: "酵素の模型",
      body: "夏の研究で、酵素トリプシンの模型をつくったことが、たんぱく質の形への興味のはじまりになった。",
    },
    {
      title: "自転車の名前",
      body: "研究から生まれた輪が2つある小さな分子にちなんで、会社に「自転車」という意味の名前をつけた。",
    },
  ],
  impact: {
    lead: "進化のしくみを使ったたんぱく質づくりは、化学に新しい道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "くすりになった抗体",
        value: "2002年",
        note: "ファージディスプレイから生まれた初めてのくすりがみとめられた。",
        source: {
          label: "NobelPrize.org「Press release（2018年10月3日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2018/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョージ・スミス（同じ年に受賞）", href: "/learn/nobel/gpsmith" },
    { label: "フランシス・アーノルド（同じ年に受賞）", href: "/learn/nobel/farnold" },
    { label: "ケーラーとミルスタイン（モノクローナル抗体）", href: "/learn/nobel/kohler" },
    { label: "高校理科（生物・遺伝子とたんぱく質）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2018年10月3日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2018/press-release/",
    },
    {
      label: "NobelPrize.org「Gregory P. Winter – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2018/winter/facts/",
    },
    {
      label: "NobelPrize.org「Gregory P. Winter – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2018/winter/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

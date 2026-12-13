import type { NobelLaureate } from "../types";

// ジョージ・スミス（2018年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2018年 化学賞の press release、ジョージ・スミスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const GPSMITH: NobelLaureate = {
  id: "gpsmith",
  group: "world",
  name: "ジョージ・スミス",
  reading: "じょーじ・すみす",
  nameEn: "George P. Smith",
  year: 2018,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for the phage display of peptides and antibodies",
  motivationJa:
    "ペプチドと抗体のファージディスプレイに対して（グレゴリー・ウィンターと4分の1ずつ。残りの2分の1はアーノルド）",
  living: true,
  hitokoto:
    "ウイルスの表面にたんぱく質を出させる「ファージディスプレイ」を開発したアメリカの科学者。子どものころヘビをお茶会に持ちこんだ。",
  data: [
    ["生まれ", "1941年3月10日、アメリカのコネチカット州ノーウォーク"],
    ["受賞", "2018年 ノーベル化学賞（ウィンターと4分の1ずつ）"],
    ["受賞のときの所属", "ミズーリ大学（アメリカ）"],
    ["学び", "ハバフォード大学（生物学）、1970年 ハーバード大学で博士"],
    ["しごと", "1970年からウィスコンシン大学でスミシーズのもとで研究、1975年からミズーリ大学"],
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
      title: "お茶会のヘビ",
      body: "8歳ごろ、夏の休みにつかまえた緑のヘビをお茶会の部屋に持ちこみ、外に出されてしまった。",
    },
    {
      title: "50年後の暗唱",
      body: "高校を出て50年以上たっても、古い英語で書かれた物語の最初の18行をそらで言えた。",
    },
  ],
  impact: {
    lead: "進化のしくみを使ったたんぱく質づくりは、化学に新しい道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ファージディスプレイ",
        value: "1985年",
        note: "ウイルスの表面にたんぱく質を出させる方法を開発した。",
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
    { label: "フランシス・アーノルド（同じ年に受賞）", href: "/learn/nobel/farnold" },
    { label: "グレゴリー・ウィンター（同じ年に受賞）", href: "/learn/nobel/gwinter" },
    { label: "オリバー・スミシーズ（研究の先生）", href: "/learn/nobel/smithies" },
    { label: "高校理科（生物・遺伝子とたんぱく質）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2018年10月3日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2018/press-release/",
    },
    {
      label: "NobelPrize.org「George P. Smith – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2018/smith/facts/",
    },
    {
      label: "NobelPrize.org「George P. Smith – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2018/smith/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

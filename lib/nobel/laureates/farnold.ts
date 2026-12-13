import type { NobelLaureate } from "../types";

// フランシス・アーノルド（2018年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2018年 化学賞の press release、フランシス・アーノルドの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const FARNOLD: NobelLaureate = {
  id: "farnold",
  group: "world",
  name: "フランシス・アーノルド",
  reading: "ふらんしす・あーのるど",
  nameEn: "Frances H. Arnold",
  year: 2018,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for the directed evolution of enzymes",
  motivationJa:
    "酵素の指向性進化に対して（受賞の2分の1。残りはスミスとウィンター）",
  living: true,
  hitokoto:
    "遺伝子の変化と選択をくり返して、酵素を「進化」させたアメリカの化学者。10代のころはタクシーの運転手をした。",
  data: [
    ["生まれ", "1956年7月25日、アメリカのペンシルベニア州ピッツバーグ"],
    ["受賞", "2018年 ノーベル化学賞（受賞の2分の1）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    ["学び", "1979年 プリンストン大学（機械・航空宇宙工学）、1985年 カリフォルニア大学バークレー校で化学工学の博士"],
    ["しごと", "1979〜80年 太陽エネルギー研究所、1986年からカリフォルニア工科大学、2005年に再生可能な燃料の会社をつくる"],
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
      title: "ザリガニさがし",
      body: "小さいころ、桟橋の下にもぐってザリガニをほり出していた。",
    },
    {
      title: "外科医の夢",
      body: "移植の外科医になりたかったが、血を見ると気分が悪くなるので、その夢はやめた。",
    },
    {
      title: "タクシーの運転手",
      body: "10代のころタクシーを運転し、ピッツバーグのせまい坂道を頭の中の地図でおぼえた。",
    },
  ],
  impact: {
    lead: "進化のしくみを使ったたんぱく質づくりは、化学に新しい道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "酵素の指向性進化",
        value: "1993年",
        note: "遺伝子の変化と選択をくり返して、酵素を進化させた。",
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
    { label: "グレゴリー・ウィンター（同じ年に受賞）", href: "/learn/nobel/gwinter" },
    { label: "高校理科（生物・遺伝子とたんぱく質）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2018年10月3日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2018/press-release/",
    },
    {
      label: "NobelPrize.org「Frances H. Arnold – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2018/arnold/facts/",
    },
    {
      label: "NobelPrize.org「Frances H. Arnold – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2018/arnold/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

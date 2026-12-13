import type { NobelLaureate } from "../types";

// ガートルード・エリオン（1988年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1988年 生理学・医学賞の press release、エリオンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const ELION: NobelLaureate = {
  id: "elion",
  group: "world",
  name: "ガートルード・エリオン",
  reading: "がーとるーど・えりおん",
  nameEn: "Gertrude B. Elion",
  year: 1988,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of important principles for drug treatment",
  motivationJa:
    "くすりによる治療の大切な考え方を発見したことに対して（ジェームズ・ブラック、ジョージ・ヒッチングスと3人で受賞）",
  living: false,
  hitokoto:
    "ヒッチングスといっしょに、白血病やヘルペスなど、たくさんの病気のくすりを生み出した化学者。オペラと写真が大すき。",
  data: [
    ["生まれ", "1918年1月23日、アメリカのニューヨーク"],
    ["亡くなった日", "1999年2月21日、アメリカのノースカロライナ州チャペルヒル"],
    ["受賞", "1988年 ノーベル生理学・医学賞（ブラック、ヒッチングスと3分の1ずつ）"],
    ["受賞のときの所属", "ウェルカム研究所（アメリカのノースカロライナ州）"],
    ["学び", "1933年 ハンター・カレッジに入学（化学）、1941年 ニューヨーク大学で化学の修士"],
    ["しごと", "学校で理科を教える先生、食品会社などをへて、1944年からバローズ・ウェルカム社でヒッチングスの助手、1967〜83年 実験治療部門の長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "それまでのくすりの多くは、自然にある物質を少しずつかえてつくられていた。体の細胞のはたらきや、病気の細胞とふつうの細胞のちがいを知って、そこからくすりを考えることはできないだろうか。",
      fig: "drug-receptor",
    },
    {
      title: "どう考えたか",
      body: "1945年ごろから、エリオンとヒッチングスは、ふつうの細胞と、がんの細胞、細菌、ウイルスなどで、DNA などのもと（核酸）のつくり方がちがうことに目をつけた。そのちがいをねらって、病気の細胞だけのはたらきを止めるくすりを考えた。",
      fig: "drug-nucleic",
    },
    {
      title: "どう確かめられたか",
      body: "こうして、白血病（1950〜51年）、マラリア（1950年）、移植のときの拒絶をおさえるくすり（1957年）、痛風（1963年）、細菌の感染（1956年）、ヘルペスウイルスの感染（1977年）などのくすりが生まれた。",
      fig: "drug-list",
    },
  ],
  stories: [
    {
      title: "動物園が大すき",
      body: "1920年代、ニューヨークのブロンクスで育ち、ブロンクス動物園が大すきだった。",
    },
    {
      title: "がんを治したい",
      body: "1933年、ハンター・カレッジで科学を学ぶと決めた。目標は、がんを治すことだった。",
    },
    {
      title: "写真と旅とオペラ",
      body: "写真をとることと旅行が大すきで、40年以上メトロポリタン・オペラにかよった。",
    },
  ],
  impact: {
    lead: "体のしくみから考えてくすりをつくる方法は、たくさんの病気の治療を大きくかえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "病気の細胞をねらうくすり",
        value: "1950年代から",
        note: "ふつうの細胞と病気の細胞のちがいをもとに、くすりをつくる方法を生み出した。",
        source: {
          label: "NobelPrize.org「Gertrude B. Elion – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1988/elion/facts/",
        },
      },
      {
        label: "ヒッチングスとの研究",
        value: "1944年から",
        note: "ヒッチングスの助手として研究を始め、のちに部門の長になった。",
        source: {
          label: "NobelPrize.org「Gertrude B. Elion – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1988/elion/biographical/",
        },
      },
    ],
    moneyNote:
      "くすりの研究の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョージ・ヒッチングス（同じ年に受賞・共同研究）", href: "/learn/nobel/hitchings" },
    { label: "ジェームズ・ブラック（同じ年に受賞）", href: "/learn/nobel/jblack" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1988年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1988/press-release/",
    },
    {
      label: "NobelPrize.org「Gertrude B. Elion – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1988/elion/facts/",
    },
    {
      label: "NobelPrize.org「Gertrude B. Elion – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1988/elion/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

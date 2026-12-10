import type { NobelLaureate } from "../types";

// サミュエル・ティン（丁肇中、1976年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1976年 物理学賞のティンの facts、biographical）で確かめた（2026-12-11）。
// 公式サイトに亡くなった日の記載がないので living: true にしている（2026-12-11 時点）。研究の説明は facts のことばだけ。戦争、家族のことは書かない。

export const TING: NobelLaureate = {
  id: "ting",
  group: "world",
  name: "サミュエル・ティン（丁肇中）",
  reading: "さみゅえる・てぃん",
  nameEn: "Samuel C.C. Ting",
  year: 1976,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their pioneering work in the discovery of a heavy elementary particle of a new kind",
  motivationJa:
    "新しい種類の重い素粒子を発見した、先がけとなる研究に対して（バートン・リヒターと2人で受賞）",
  living: true,
  hitokoto:
    "リヒターとはべつに、同じ新しい重い素粒子を見つけ、4つめのクォークがあることを示した人。",
  data: [
    ["生まれ", "1936年1月27日、アメリカのミシガン州アナーバー"],
    ["受賞", "1976年 ノーベル物理学賞（バートン・リヒターと2分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（MIT、アメリカ）"],
    ["学び", "ミシガン大学で数学と物理学を3年で修め、1962年 博士"],
    [
      "しごと",
      "CERN（スイス）、1965年 コロンビア大学、1966年 ドイツのDESY、1969年 MIT、1971年からブルックヘブン国立研究所で実験",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1970年ごろまでに、たくさんの素粒子が見つかっていた。その多くは、2つか3つのクォークというさらに小さなつぶでできていた。では、クォークは何種類あるのだろうか。",
      fig: "richter-quarks",
    },
    {
      title: "どう考えたか",
      body: "1974年、ティンとバートン・リヒターは、それぞれべつに、とても大きなエネルギーで粒子をぶつける実験をした。",
      fig: "richter-collide",
    },
    {
      title: "どう確かめられたか",
      body: "そして、新しい重い素粒子「J/ψ（ジェイ・プサイ）」を見つけた。これで、4つめのクォークがあることが実験で示された。このクォークは、のちに「チャーム」と名づけられた。",
      fig: "richter-charm",
    },
  ],
  stories: [
    {
      title: "大学の暮らしにあこがれて",
      body: "両親も学問の仕事をしていて、子どものころに多くの学者と出会った。そのため、ずっと大学で学びたいと思っていた。",
    },
    {
      title: "3年で2つの学位",
      body: "1956年にアメリカのデトロイトに着き、ミシガン大学で数学と物理学の学位を3年でとった。",
    },
    {
      title: "ブルックヘブンでの発見",
      body: "1971年に研究グループごとブルックヘブン国立研究所にうつって実験を始め、1974年の秋に新しい粒子の手がかりをつかんだ。",
    },
  ],
  impact: {
    lead: "新しい重い素粒子の発見は、4つめのクォークがあることを実験で示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "J/ψ の発見",
        value: "1974年",
        note: "粒子をぶつける実験で、新しい重い素粒子を見つけた。",
        source: {
          label: "NobelPrize.org「Samuel C.C. Ting – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1976/ting/facts/",
        },
      },
      {
        label: "ブルックヘブンでの実験",
        value: "1971年から",
        note: "研究グループをブルックヘブン国立研究所にうつして実験を始めた。",
        source: {
          label: "NobelPrize.org「Samuel C.C. Ting – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1976/ting/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "バートン・リヒター（同じ年に受賞・べつに同じ発見）",
      href: "/learn/nobel/richter",
    },
    {
      label: "マレー・ゲルマン（クォークの考え）",
      href: "/learn/nobel/gellmann",
    },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1976」",
      url: "https://www.nobelprize.org/prizes/physics/1976/summary/",
    },
    {
      label: "NobelPrize.org「Samuel C.C. Ting – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1976/ting/facts/",
    },
    {
      label: "NobelPrize.org「Samuel C.C. Ting – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1976/ting/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

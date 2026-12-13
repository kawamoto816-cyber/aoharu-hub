import type { NobelLaureate } from "../types";

// ダン・シェヒトマン（2011年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2011年 化学賞の press release、ダン・シェヒトマンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// biographical に本人の文章がないため、エピソードは press release と facts に書かれている研究のできごとからえらんだ。

export const SHECHTMAN: NobelLaureate = {
  id: "shechtman",
  group: "world",
  name: "ダン・シェヒトマン",
  reading: "だん・しぇひとまん",
  nameEn: "Dan Shechtman",
  year: 2011,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for the discovery of quasicrystals",
  motivationJa:
    "準結晶の発見に対して（単独受賞）",
  living: true,
  hitokoto:
    "規則正しいのにくり返さない、ふしぎな結晶「準結晶」を見つけたイスラエルの科学者。",
  data: [
    ["生まれ", "1941年1月24日、テルアビブ（いまのイスラエル）"],
    ["受賞", "2011年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "テクニオン・イスラエル工科大学（ハイファ）"],
    ["学び", "1972年 テクニオンで材料科学の博士"],
    ["しごと", "1980年代のはじめにアメリカのジョンズ・ホプキンス大学で研究、テクニオン、2004年からアイオワ州立大学にもかかわる"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "固体の結晶では、原子が同じもようをくり返してならんでいると考えられていた。くり返しのない結晶はありえないとされていた。",
      fig: "qc-repeat",
    },
    {
      title: "どう考えたか",
      body: "1982年4月8日、シェヒトマンは電子顕微鏡で、規則正しいのに、けっしてくり返さないもようをもつ結晶を見た。これが「準結晶」だ。",
      fig: "qc-found",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、準結晶のもようが黄金比や、イスラムのモザイク模様と関係していると書いている。スウェーデンの会社は、準結晶が鋼をよろいのように強くすることを見つけ、フライパンやディーゼルエンジンへの利用も試されている。",
      fig: "qc-use",
    },
  ],
  stories: [
    {
      title: "1982年4月8日",
      body: "電子顕微鏡の画像を見て、ありえないはずのもようの結晶を見つけた。",
    },
    {
      title: "アメリカでの発見",
      body: "発見は、研究のために行っていたアメリカのジョンズ・ホプキンス大学でのことだった。",
    },
  ],
  impact: {
    lead: "準結晶の発見は、結晶とは何かという考え方を変えました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "準結晶",
        value: "1982年",
        note: "くり返さないもようの結晶を電子顕微鏡で見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2011年10月5日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2011/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ブラッグ父子（X 線で結晶を調べる）", href: "/learn/nobel/bragg" },
    { label: "中学理科（物質のすがた）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2011年10月5日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2011/press-release/",
    },
    {
      label: "NobelPrize.org「Dan Shechtman – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2011/shechtman/facts/",
    },
    {
      label: "NobelPrize.org「Dan Shechtman – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2011/shechtman/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

import type { NobelLaureate } from "../types";

// ピーター・ラトクリフ（2019年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2019年 生理学・医学賞の press release、ピーター・ラトクリフの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const RATCLIFFE: NobelLaureate = {
  id: "ratcliffe",
  group: "world",
  name: "ピーター・ラトクリフ",
  reading: "ぴーたー・らとくりふ",
  nameEn: "Peter J. Ratcliffe",
  year: 2019,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of how cells sense and adapt to oxygen availability",
  motivationJa:
    "細胞が酸素の量を感じとり、それに合わせるしくみの発見に対して（ウィリアム・ケーリン、グレッグ・セメンザと3人で受賞）",
  living: true,
  hitokoto:
    "細胞が酸素の量を感じとるしくみを明らかにしたイギリスの医学者。子どものころは木の上の家をつくって遊んだ。",
  data: [
    ["生まれ", "1954年5月14日、イギリスのランカシャー"],
    ["受賞", "2019年 ノーベル生理学・医学賞（ケーリン、セメンザと3分の1ずつ）"],
    ["受賞のときの所属", "オックスフォード大学、フランシス・クリック研究所（イギリス）"],
    ["学び", "ケンブリッジ大学ゴンビル・アンド・キーズ・カレッジ（医学）、1987年 ケンブリッジ大学で博士"],
    ["しごと", "オックスフォードで腎臓の医師の研修、1996年からオックスフォード大学の教授、2016年からフランシス・クリック研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞は、酸素を使ってエネルギーをつくる。酸素が少なくなったとき、細胞がどうやってそれに気づき、体の反応を変えているのかはわかっていなかった。",
      fig: "o2-question",
    },
    {
      title: "どう考えたか",
      body: "1991年、セメンザは低酸素で遺伝子のスイッチを入れるしくみの研究を発表し、1995年に HIF-1 というたんぱく質を見つけた。酸素が少ないと HIF-1α はこわされずに残り、赤血球をふやすホルモン（EPO）などの遺伝子のスイッチを入れる。2001年、ケーリンとラトクリフは、酸素がふつうにあるとき HIF-1α にしるしがつき、VHL というたんぱく質によってこわされるしくみを示した。",
      fig: "o2-hif",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、貧血やがんなど多くの病気とたたかう新しい方法につながると書いている。",
      fig: "o2-use",
    },
  ],
  stories: [
    {
      title: "木の上の家",
      body: "子どものころ、木の上の家をつくったり、いろいろなものをつくったりして遊んだ。",
    },
    {
      title: "先生のことば",
      body: "化学の先生に、大切なのは「ふくざつな中に単純さを見つけること」だと教わった。",
    },
  ],
  impact: {
    lead: "酸素を感じとるしくみの発見は、多くの病気の治療の研究につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "HIF がこわされるしくみ",
        value: "2001年",
        note: "酸素があるとき HIF-1α がこわされるしくみを示した。",
        source: {
          label: "NobelPrize.org「Press release（2019年10月7日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2019/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ウィリアム・ケーリン（同じ年に受賞）", href: "/learn/nobel/kaelin" },
    { label: "グレッグ・セメンザ（同じ年に受賞）", href: "/learn/nobel/semenza" },
    { label: "オットー・ワールブルク（細胞の呼吸）", href: "/learn/nobel/warburg" },
    { label: "中学理科（呼吸と血液のはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2019年10月7日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2019/press-release/",
    },
    {
      label: "NobelPrize.org「Peter J. Ratcliffe – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2019/ratcliffe/facts/",
    },
    {
      label: "NobelPrize.org「Peter J. Ratcliffe – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2019/ratcliffe/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

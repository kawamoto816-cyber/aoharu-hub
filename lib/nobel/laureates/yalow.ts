import type { NobelLaureate } from "../types";

// ロザリン・ヤロー（1977年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1977年 生理学・医学賞のヤローの facts、biographical）で確かめた（2026-12-11）。
// facts の「Life」にある両親についての1文は、biographical と食いちがい文がこわれているので使わない。
// 研究の説明は facts のことばだけ（2型糖尿病についての1文は biographical にないので、のせない）。家族のことは書かない。

export const YALOW: NobelLaureate = {
  id: "yalow",
  group: "world",
  name: "ロザリン・ヤロー",
  reading: "ろざりん・やろー",
  nameEn: "Rosalyn Yalow",
  year: 1977,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for the development of radioimmunoassays of peptide hormones",
  motivationJa: "ペプチドホルモンの「ラジオイムノアッセイ（放射免疫測定法）」を開発したことに対して（2分の1）",
  living: false,
  hitokoto:
    "放射線を出す目印を使って、血液の中のとてもわずかなホルモンの量をはかる方法を、ソロモン・バーソンといっしょに開発した物理学者。",
  data: [
    ["生まれ", "1921年7月19日、アメリカのニューヨーク"],
    ["亡くなった日", "2011年5月30日、アメリカのニューヨーク"],
    ["受賞", "1977年 ノーベル生理学・医学賞（2分の1）"],
    ["受賞のときの所属", "退役軍人局病院（アメリカのニューヨーク州ブロンクス）"],
    ["学び", "1941年 ハンター・カレッジ 卒業、1945年 イリノイ大学で原子核物理学の博士"],
    ["しごと", "1946〜50年 ハンター・カレッジで物理を教える、1947年からブロンクスの退役軍人局病院（1950年から常勤）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "血液の中のホルモンは、とてもわずかな量しかない。その量を正しくはかる方法がなかった。",
      fig: "yalow-tiny",
    },
    {
      title: "どう考えたか",
      body: "原子核物理学者のヤローは、ソロモン・バーソンといっしょに、放射線を出すヨウ素を目印にして、インスリンなどのホルモンを追いかける方法を考えた。",
      fig: "yalow-tracer",
    },
    {
      title: "どう確かめられたか",
      body: "こうして生まれたのが「ラジオイムノアッセイ」だ。血液の中のホルモンのような、ごくわずかな物質の量をはかることができるようになった。",
      fig: "yalow-measure",
    },
  ],
  stories: [
    {
      title: "早くから本を読む子",
      body: "幼稚園に入る前から字が読めた。中学1年生のころには、数学の道に進もうと決めていた。",
    },
    {
      title: "化学から物理へ",
      body: "高校で化学の先生に化学の楽しさを教わった。大学では物理学、とくに原子核物理学に夢中になった。",
    },
    {
      title: "22年の共同研究",
      body: "1950年から、医師のソロモン・バーソンといっしょに研究した。2人の共同研究は22年つづいた。",
    },
  ],
  impact: {
    lead: "ラジオイムノアッセイは、血液の中のごくわずかな物質の量をはかる方法として広く使われました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ラジオイムノアッセイ",
        value: "1959年から",
        note: "血液の中のインスリンの量をはかることから始め、ごくわずかなホルモンの量をはかれるようにした。",
        source: {
          label: "NobelPrize.org「Rosalyn Yalow – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1977/yalow/biographical/",
        },
      },
      {
        label: "バーソンとの共同研究",
        value: "1950〜1972年",
        note: "退役軍人局病院で、ソロモン・バーソンと22年間いっしょに研究した。",
        source: {
          label: "NobelPrize.org「Rosalyn Yalow – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1977/yalow/facts/",
        },
      },
    ],
    moneyNote:
      "ラジオイムノアッセイの経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（ヒトの体・血液）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・ホルモン）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1977」",
      url: "https://www.nobelprize.org/prizes/medicine/1977/summary/",
    },
    {
      label: "NobelPrize.org「Rosalyn Yalow – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1977/yalow/facts/",
    },
    {
      label: "NobelPrize.org「Rosalyn Yalow – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1977/yalow/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

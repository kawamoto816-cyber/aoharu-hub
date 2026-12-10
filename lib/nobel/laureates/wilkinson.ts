import type { NobelLaureate } from "../types";

// ジェフリー・ウィルキンソン（1973年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1973年 化学賞の summary、facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争中のしごと（カナダでの原子力の研究）は書かない。家族のことは書かない。

export const WILKINSON: NobelLaureate = {
  id: "wilkinson",
  group: "world",
  name: "ジェフリー・ウィルキンソン",
  reading: "じぇふりー・うぃるきんそん",
  nameEn: "Geoffrey Wilkinson",
  year: 1973,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their pioneering work, performed independently, on the chemistry of the organometallic, so called sandwich compounds",
  motivationJa:
    "「サンドイッチ化合物」とよばれる、金属と炭素の化合物（有機金属化合物）の化学を、それぞれ別に切りひらいたことに対して（フィッシャーと2人で受賞）",
  living: false,
  hitokoto:
    "2つの輪の形の炭素の化合物が、1つの金属原子を両側からはさむ「サンドイッチ」の形の化合物を、1952年にフィッシャーとは別に見つけた化学者。",
  data: [
    [
      "生まれ",
      "1921年7月14日、イギリスのトッドモーデン（の近くのスプリングサイド）",
    ],
    ["亡くなった日", "1996年9月26日、ロンドン"],
    [
      "受賞",
      "1973年 ノーベル化学賞（エルンスト・オットー・フィッシャーと2分の1ずつ）",
    ],
    ["受賞のときの所属", "インペリアル・カレッジ（ロンドン）"],
    [
      "学び",
      "トッドモーデンの中等学校、1939年 インペリアル・カレッジに入学、1941年 卒業",
    ],
    [
      "しごと",
      "1946年から カリフォルニア大学バークレー校（シーボーグのもと）、1950年 マサチューセッツ工科大学、1951〜55年 ハーバード大学、1956年から インペリアル・カレッジの無機化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "身のまわりのものはみな、原子が結びついた分子でできている。自然には数えきれない分子があり、化学者は、自然にはない分子を実験室でつくることもできる。では、炭素の化合物と金属原子は、どんなふうに結びつくことができるのだろうか。",
      fig: "wilkinson-question",
    },
    {
      title: "どう考えたか",
      body: "1952年、ウィルキンソンは、ドイツのフィッシャーとは別々に、炭素の化合物と金属原子でできた、新しい種類の化合物を見つけた。",
      fig: "wilkinson-new",
    },
    {
      title: "どう確かめられたか",
      body: "この化合物は「サンドイッチ」の形をしていて、自然にはない。輪の形をした2つの炭素の化合物が、1つの金属原子を両側からはさんでいる。",
      fig: "wilkinson-sandwich",
    },
  ],
  stories: [
    {
      title: "おじさんの小さな実験室",
      body: "母の兄の親せきが、塩をつくる小さな化学の会社をもっていた。少年のころ、その小さな実験室で遊び、おじさんといっしょに化学の会社を見に行った。",
    },
    {
      title: "物理は好きな科目ではなかった",
      body: "中等学校では、のちのノーベル賞学者コッククロフトと同じ物理の先生に習った。けれど本人は、物理はいちばん好きな科目ではなかったと書いている。",
    },
    {
      title: "アメリカからロンドンへ",
      body: "アメリカのバークレーやハーバードで研究したあと、1956年からロンドンのインペリアル・カレッジで無機化学の教授をつとめた。",
    },
  ],
  impact: {
    lead: "金属と炭素がつくるサンドイッチの形の化合物は、有機金属化学という分野を大きく広げました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "サンドイッチ化合物",
        value: "1952年",
        note: "フィッシャーとは別々に、炭素の化合物と金属原子でできた新しい化合物を見つけた。",
        source: {
          label: "NobelPrize.org「Geoffrey Wilkinson – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1973/wilkinson/facts/",
        },
      },
      {
        label: "賞の分け方",
        value: "2分の1",
        note: "1973年の化学賞を、フィッシャーと半分ずつ分け合った。",
        source: {
          label: "NobelPrize.org「The Nobel Prize in Chemistry 1973」",
          url: "https://www.nobelprize.org/prizes/chemistry/1973/summary/",
        },
      },
    ],
    moneyNote:
      "サンドイッチ化合物の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "エルンスト・オットー・フィッシャー（1973年に一緒に受賞）",
      href: "/learn/nobel/eofischer",
    },
    {
      label: "アルフレート・ヴェルナー（金属のまわりの原子のならび方）",
      href: "/learn/nobel/werner",
    },
    {
      label: "ジョン・コッククロフト（中等学校で同じ物理の先生に習った）",
      href: "/learn/nobel/cockcroft",
    },
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・化学結合）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1973」",
      url: "https://www.nobelprize.org/prizes/chemistry/1973/summary/",
    },
    {
      label: "NobelPrize.org「Geoffrey Wilkinson – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1973/wilkinson/facts/",
    },
    {
      label: "NobelPrize.org「Geoffrey Wilkinson – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1973/wilkinson/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

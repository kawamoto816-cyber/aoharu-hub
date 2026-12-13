import type { NobelLaureate } from "../types";

// グレッグ・セメンザ（2019年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2019年 生理学・医学賞の press release、グレッグ・セメンザの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const SEMENZA: NobelLaureate = {
  id: "semenza",
  group: "world",
  name: "グレッグ・セメンザ",
  reading: "ぐれっぐ・せめんざ",
  nameEn: "Gregg L. Semenza",
  year: 2019,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of how cells sense and adapt to oxygen availability",
  motivationJa:
    "細胞が酸素の量を感じとり、それに合わせるしくみの発見に対して（ウィリアム・ケーリン、ピーター・ラトクリフと3人で受賞）",
  living: true,
  hitokoto:
    "酸素が少ないときに遺伝子のスイッチを入れるたんぱく質 HIF-1 を見つけたアメリカの医学者。高校の生物の先生の話にひきこまれた。",
  data: [
    ["生まれ", "1956年、アメリカのニューヨーク"],
    ["受賞", "2019年 ノーベル生理学・医学賞（ケーリン、ラトクリフと3分の1ずつ）"],
    ["受賞のときの所属", "ジョンズ・ホプキンス大学（アメリカ）"],
    ["学び", "ハーバード大学（生物学）、1984年 ペンシルベニア大学で医学の学位と博士"],
    ["しごと", "デューク大学で小児科の研修、ジョンズ・ホプキンス大学（1999年から教授）"],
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
      title: "物語のような授業",
      body: "高校1年の生物の先生は、発見とその科学者の物語をいきいきと話してくれた。",
    },
    {
      title: "はじめての実験",
      body: "夏の研究プログラムで初めて実験をした。ピペットの使い方はぎこちなかったが、大すきになった。",
    },
    {
      title: "地下鉄の音",
      body: "大学の寮の部屋の下を地下鉄が通り、床がゴトゴトゆれた。",
    },
  ],
  impact: {
    lead: "酸素を感じとるしくみの発見は、多くの病気の治療の研究につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "HIF-1",
        value: "1995年",
        note: "酸素が少ないときに遺伝子のスイッチを入れる HIF-1 を見つけた。",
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
    { label: "ピーター・ラトクリフ（同じ年に受賞）", href: "/learn/nobel/ratcliffe" },
    { label: "オットー・ワールブルク（細胞の呼吸）", href: "/learn/nobel/warburg" },
    { label: "中学理科（呼吸と血液のはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2019年10月7日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2019/press-release/",
    },
    {
      label: "NobelPrize.org「Gregg L. Semenza – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2019/semenza/facts/",
    },
    {
      label: "NobelPrize.org「Gregg L. Semenza – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2019/semenza/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

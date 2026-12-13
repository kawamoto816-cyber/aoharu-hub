import type { NobelLaureate } from "../types";

// アブラム・ハーシュコ（2004年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2004年 化学賞の press release、アブラム・ハーシュコの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const HERSHKO: NobelLaureate = {
  id: "hershko",
  group: "world",
  name: "アブラム・ハーシュコ",
  reading: "あぶらむ・はーしゅこ",
  nameEn: "Avram Hershko",
  year: 2004,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the discovery of ubiquitin-mediated protein degradation",
  motivationJa:
    "ユビキチンによるたんぱく質の分解を発見したことに対して（アーロン・チェハノバー、アーウィン・ローズと3人で受賞）",
  living: true,
  hitokoto:
    "チェハノバーやローズとともに、たんぱく質の「死のキス」ユビキチンを見つけたハンガリー生まれの医学者。",
  data: [
    ["生まれ", "1937年12月31日、ハンガリーのカルツァグ"],
    ["受賞", "2004年 ノーベル化学賞（チェハノバー、ローズと3分の1ずつ）"],
    ["受賞のときの所属", "テクニオン・イスラエル工科大学（ハイファ）"],
    ["学び", "1956年からヘブライ大学医学部、1969年 医学の学位"],
    ["しごと", "1969〜71年 カリフォルニア大学サンフランシスコ校、1971年からテクニオン、1977〜78年 ローズの研究所で研究"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中では、たんぱく質がつくられるだけでなく、いらなくなったものは分解される。でも、細胞がどうやって分解するたんぱく質を選んでいるのかはわかっていなかった。",
      fig: "ub-question",
    },
    {
      title: "どう考えたか",
      body: "1980年代のはじめ、チェハノバー、ハーシュコ、ローズは、分解されるたんぱく質に「ユビキチン」という小さなたんぱく質の札がつけられることを見つけた。ノーベル財団の発表は、これを「死のキス」とよんでいる。",
      fig: "ub-tag",
    },
    {
      title: "どう確かめられたか",
      body: "札のついたたんぱく質は、細胞の「ごみ処理場」であるプロテアソームに運ばれて切りきざまれ、札ははずされてまた使われる。ノーベル財団の発表は、このしくみが細胞分裂や DNA の修復などにかかわり、病気のくすりの研究につながると書いている。",
      fig: "ub-proteasome",
    },
  ],
  stories: [
    {
      title: "「レッド」というあだ名",
      body: "研究室では、ユビキチンを「レッド」とよんでいた。赤い色の血液の成分からとり出したからだ。",
    },
    {
      title: "専門家の意見",
      body: "たんぱく質の専門家に「それはたんぱく質ではない」と言われたが、じつはたんぱく質だった。「専門家にたずねるのはあぶない」と笑って話している。",
    },
  ],
  impact: {
    lead: "ユビキチンの発見は、細胞がたんぱく質を管理するしくみを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ユビキチンの札",
        value: "1980年代はじめ",
        note: "分解されるたんぱく質にユビキチンの札がつくことを見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2004年10月6日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2004/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アーロン・チェハノバー（同じ年に受賞）", href: "/learn/nobel/ciechanover" },
    { label: "アーウィン・ローズ（同じ年に受賞）", href: "/learn/nobel/irose" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2004年10月6日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2004/press-release/",
    },
    {
      label: "NobelPrize.org「Avram Hershko – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2004/hershko/facts/",
    },
    {
      label: "NobelPrize.org「Avram Hershko – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2004/hershko/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

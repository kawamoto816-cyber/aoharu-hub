import type { NobelLaureate } from "../types";

// アーウィン・ローズ（2004年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2004年 化学賞の press release、アーウィン・ローズの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const IROSE: NobelLaureate = {
  id: "irose",
  group: "world",
  name: "アーウィン・ローズ",
  reading: "あーうぃん・ろーず",
  nameEn: "Irwin Rose",
  year: 2004,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the discovery of ubiquitin-mediated protein degradation",
  motivationJa:
    "ユビキチンによるたんぱく質の分解を発見したことに対して（アーロン・チェハノバー、アブラム・ハーシュコと3人で受賞）",
  living: false,
  hitokoto:
    "ハーシュコたちを研究所にむかえ、いっしょにユビキチンのしくみを明らかにしたアメリカの生化学者。",
  data: [
    ["生まれ", "1926年7月16日、アメリカのニューヨーク州ブルックリン"],
    ["亡くなった日", "2015年6月3日、アメリカのマサチューセッツ州ディアフィールド"],
    ["受賞", "2004年 ノーベル化学賞（チェハノバー、ハーシュコと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学アーバイン校（アメリカ）"],
    ["学び", "ワシントン州立大学、1952年 シカゴ大学で博士"],
    ["しごと", "1955〜63年 イェール大学、1963年からフォックス・チェイスがんセンター、1997年に退職、その後カリフォルニア大学アーバイン校"],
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
      title: "かべ打ちハンドボール",
      body: "子どものころ、アパートのかべのあいだでハンドボールをして遊んだ。",
    },
    {
      title: "「発表することなんてない」",
      body: "ハーシュコにたんぱく質の分解についてたずねられ、「発表する価値のあることなんて何もないよ」と答えた。そのテーマで、のちにいっしょにノーベル賞を受けた。",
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
    { label: "アブラム・ハーシュコ（同じ年に受賞）", href: "/learn/nobel/hershko" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2004年10月6日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2004/press-release/",
    },
    {
      label: "NobelPrize.org「Irwin Rose – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2004/rose/facts/",
    },
    {
      label: "NobelPrize.org「Irwin Rose – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2004/rose/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

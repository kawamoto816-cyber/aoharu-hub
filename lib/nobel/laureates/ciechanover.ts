import type { NobelLaureate } from "../types";

// アーロン・チェハノバー（2004年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2004年 化学賞の press release、アーロン・チェハノバーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const CIECHANOVER: NobelLaureate = {
  id: "ciechanover",
  group: "world",
  name: "アーロン・チェハノバー",
  reading: "あーろん・ちぇはのばー",
  nameEn: "Aaron Ciechanover",
  year: 2004,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the discovery of ubiquitin-mediated protein degradation",
  motivationJa:
    "ユビキチンによるたんぱく質の分解を発見したことに対して（アブラム・ハーシュコ、アーウィン・ローズと3人で受賞）",
  living: true,
  hitokoto:
    "いらなくなったたんぱく質に「ユビキチン」の札がつき、分解されるしくみを見つけたイスラエルの医学者。11歳ごろ顕微鏡でタマネギの細胞を見た。",
  data: [
    ["生まれ", "1947年10月1日、ハイファ（いまのイスラエル）"],
    ["受賞", "2004年 ノーベル化学賞（ハーシュコ、ローズと3分の1ずつ）"],
    ["受賞のときの所属", "テクニオン・イスラエル工科大学（ハイファ）"],
    ["学び", "1965年からヘブライ大学医学部、1975年 医学の学位、1982年 テクニオンで生物学の博士"],
    ["しごと", "1976年からハーシュコのもとで研究、マサチューセッツ工科大学、テクニオン"],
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
      title: "タマネギの細胞",
      body: "11歳ごろ顕微鏡をもらい、タマネギの細胞をのぞいた。",
    },
    {
      title: "塩水の実験",
      body: "タマネギの皮を、こさのちがう塩水にひたして、細胞の大きさがどう変わるかを調べた。",
    },
    {
      title: "押し花",
      body: "花をあつめて、古い本のページにはさんで押し花にした。",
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
    { label: "アブラム・ハーシュコ（同じ年に受賞）", href: "/learn/nobel/hershko" },
    { label: "アーウィン・ローズ（同じ年に受賞）", href: "/learn/nobel/irose" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2004年10月6日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2004/press-release/",
    },
    {
      label: "NobelPrize.org「Aaron Ciechanover – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2004/ciechanover/facts/",
    },
    {
      label: "NobelPrize.org「Aaron Ciechanover – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2004/ciechanover/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

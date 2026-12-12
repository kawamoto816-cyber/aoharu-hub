import type { NobelLaureate } from "../types";

// ポール・バーグ（1980年 化学賞、2分の1）。「世界の受賞者」。
// 事実は nobelprize.org（バーグの facts、1980年 化学賞の press release）で確かめた（2026-12-12）。
// 細菌やウイルスのくわしい名前（大腸菌、ラムダファージ）、アシロマ会議、インスリンは、読んだページにないので書かない。
// 戦争中のことは書かない。写真は入れていない。

export const BERG: NobelLaureate = {
  id: "berg",
  group: "world",
  name: "ポール・バーグ",
  reading: "ぽーる・ばーぐ",
  nameEn: "Paul Berg",
  year: 1980,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for his fundamental studies of the biochemistry of nucleic acids, with particular regard to recombinant-DNA",
  motivationJa:
    "核酸の生化学についての基礎的な研究、とくに組換え DNA についての研究に対して（バーグが2分の1。ギルバートとサンガーが4分の1ずつ）",
  living: false,
  hitokoto:
    "細菌の DNA をウイルスの DNA に組みこみ、べつべつの生きものの部品でできた DNA（組換え DNA）を、はじめてつくった人。",
  data: [
    ["生まれ", "1926年6月30日、アメリカのニューヨーク"],
    ["亡くなった日", "2023年2月15日、アメリカのカリフォルニア州スタンフォード"],
    ["受賞", "1980年 ノーベル化学賞（バーグが2分の1）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    [
      "学び",
      "ペンシルベニア州立大学で生化学（1948年に学位）、ケース・ウェスタン・リザーブ大学で博士",
    ],
    [
      "しごと",
      "コペンハーゲンで研究したあと、セントルイスでアーサー・コーンバーグと研究。受賞の発見はスタンフォード大学で",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "DNA は、生きものの設計図（ゲノム）をになっている。もし DNA を人の手で組みかえることができれば、新しい性質をもつ生きものをつくる道がひらける。けれども、べつべつの生きものの DNA をつなぐことは、まだだれもしていなかった。",
      fig: "berg-question",
    },
    {
      title: "どう考えたか",
      body: "バーグは、SV40 というサルのウイルスの染色体をくわしく調べていた。ウイルスの DNA は小さく、DNA のつくりとはたらきの関係を調べるのに向いている。この研究の中で、ウイルスの DNA に、細菌の DNA を組みこむことを試みた。",
      fig: "berg-join",
    },
    {
      title: "どう確かめられたか",
      body: "1972年、バーグは細菌の DNA をウイルスの DNA に組みこむことに成功した。べつべつの生きものの部品でできた、はじめての DNA の分子である。このような分子は「組換え DNA」とよばれるようになった。この方法は、薬に使われる物質をつくる細菌をつくる道をひらいた。",
      fig: "berg-use",
    },
  ],
  stories: [
    {
      title: "ブルックリンで育つ",
      body: "ニューヨークのブルックリンで育った。ペンシルベニア州立大学で生化学を学び、1948年に学位をとった。",
    },
    {
      title: "コーンバーグのもとで",
      body: "博士をとったあと、コペンハーゲンで研究し、そのあとセントルイスで、アーサー・コーンバーグといっしょに研究した。",
    },
    {
      title: "同じ年の、もう半分",
      body: "1980年の化学賞の残りの半分は、DNA のならび方を読む方法をつくったギルバートとサンガーにおくられた。ノーベル財団の発表は、DNA を読む方法と組換え DNA の技術を、遺伝のしくみを調べる道具として組み合わせて使えると書いている。",
    },
  ],
  impact: {
    lead: "組換え DNA は、「遺伝子工学」とよばれる新しい技術のはじまりになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "はじめての組換え DNA",
        value: "1972年",
        note: "細菌の DNA をウイルスの DNA に組みこんだ。",
        source: {
          label: "NobelPrize.org「Paul Berg – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1980/berg/facts/",
        },
      },
      {
        label: "ひらけた道",
        value: "薬になる物質をつくる細菌",
        note: "ノーベル財団の発表は、実用の例として、細菌を使って人のホルモンをつくることをあげている。",
        source: {
          label: "NobelPrize.org「Press release: The 1980 Nobel Prize in Chemistry」",
          url: "https://www.nobelprize.org/prizes/chemistry/1980/press-release/",
        },
      },
    ],
    moneyNote:
      "組換え DNA の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ウォルター・ギルバート（同じ年に受賞・DNA の読み方）",
      href: "/learn/nobel/gilbert",
    },
    {
      label: "フレデリック・サンガー（同じ年に受賞・DNA の読み方）",
      href: "/learn/nobel/sanger",
    },
    {
      label: "アーサー・コーンバーグ（いっしょに研究した）",
      href: "/learn/nobel/kornberg",
    },
    { label: "中学理科（遺伝）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Paul Berg – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1980/berg/facts/",
    },
    {
      label: "NobelPrize.org「Press release: The 1980 Nobel Prize in Chemistry」",
      url: "https://www.nobelprize.org/prizes/chemistry/1980/press-release/",
    },
  ],
  checkedAt: "2026-12-12",
};

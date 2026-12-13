import type { NobelLaureate } from "../types";

// ベンジャミン・リスト（2021年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2021年 化学賞の press release、ベンジャミン・リストの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// いっしょに受賞したデイビッド・マクミランは biographical が読めなかったため、ページの作成を保留している。

export const BLIST: NobelLaureate = {
  id: "blist",
  group: "world",
  name: "ベンジャミン・リスト",
  reading: "べんじゃみん・りすと",
  nameEn: "Benjamin List",
  year: 2021,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for the development of asymmetric organocatalysis",
  motivationJa:
    "不斉有機触媒の開発に対して（デイビッド・マクミランと2分の1ずつ）",
  living: true,
  hitokoto:
    "小さな有機分子を触媒に使う「有機触媒」を開発したドイツの化学者。11歳で化学者になると決めた。",
  data: [
    ["生まれ", "1968年1月11日、ドイツのフランクフルト"],
    ["受賞", "2021年 ノーベル化学賞（マクミランと2分の1ずつ）"],
    ["受賞のときの所属", "マックス・プランク石炭研究所（ドイツ）"],
    ["学び", "1993年 ベルリン自由大学（化学）、1997年 フランクフルト大学で博士"],
    ["しごと", "1997年からアメリカのスクリプス研究所、2003年からマックス・プランク石炭研究所（2年後に所長）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "触媒は、自分は変わらずに化学反応を速める物質だ。それまで化学者は、触媒には金属と酵素の2種類しかないと考えていた。",
      fig: "organo-two",
    },
    {
      title: "どう考えたか",
      body: "2000年、リストとマクミランは、それぞれ別に、小さな有機分子を触媒に使う3つめの方法（有機触媒）を開発した。この触媒は、鏡うつしの2つの形のうち、片方だけをつくることができる。",
      fig: "organo-third",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、有機触媒が安くて環境にやさしく、くすりの研究や、太陽電池で光をとらえる分子づくりなどに使われていると書いている。",
      fig: "organo-use",
    },
  ],
  stories: [
    {
      title: "11歳の決心",
      body: "11歳で化学者になると決めた。化学者は物質のいちばん小さな部分を調べるので、何でも説明できると思っていた。",
    },
    {
      title: "何でもは説明できない",
      body: "のちに、科学でも何でも説明できるわけではないと考えるようになった。",
    },
    {
      title: "1999年の発見",
      body: "1999年、アミノ酸のプロリンが触媒としてはたらく反応を見つけた。",
    },
  ],
  impact: {
    lead: "有機触媒は、化学に新しい道具をくわえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "有機触媒",
        value: "2000年",
        note: "小さな有機分子を触媒に使う方法を開発した。",
        source: {
          label: "NobelPrize.org「Press release（2021年10月6日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2021/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ノールズ、野依、シャープレス（片方の形だけをつくる触媒）", href: "/learn/nobel/noyori" },
    { label: "高校理科（化学・反応の速さと触媒）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2021年10月6日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2021/press-release/",
    },
    {
      label: "NobelPrize.org「Benjamin List – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2021/list/facts/",
    },
    {
      label: "NobelPrize.org「Benjamin List – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2021/list/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

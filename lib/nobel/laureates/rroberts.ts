import type { NobelLaureate } from "../types";

// リチャード・ロバーツ（1993年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1993年 生理学・医学賞の press release、リチャード・ロバーツの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const RROBERTS: NobelLaureate = {
  id: "rroberts",
  group: "world",
  name: "リチャード・ロバーツ",
  reading: "りちゃーど・ろばーつ",
  nameEn: "Richard J. Roberts",
  year: 1993,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries of split genes",
  motivationJa:
    "分断された遺伝子の発見に対して（フィリップ・シャープと2分の1ずつ）",
  living: true,
  hitokoto:
    "1つの遺伝子がばらばらに分かれていることを見つけた人。子どものころは探偵になりたかった。洞窟探検とパズルも大すき。",
  data: [
    ["生まれ", "1943年9月6日、イギリスのダービー"],
    ["受賞", "1993年 ノーベル生理学・医学賞（シャープと2分の1ずつ）"],
    ["受賞のときの所属", "ニューイングランド・バイオラボ社（アメリカのマサチューセッツ州）"],
    ["学び", "バースの学校、1965年 シェフィールド大学（化学）、同じ大学で博士"],
    ["しごと", "1969〜72年 ハーバード大学、1972年からコールド・スプリング・ハーバー研究所、1992年からニューイングランド・バイオラボ社"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "遺伝子の情報は DNA から RNA に写され、それをもとにたんぱく質がつくられる。それまで、1つの遺伝子は DNA の上にひとつながりにならんでいると考えられていた。",
      fig: "split-question",
    },
    {
      title: "どう考えたか",
      body: "1977年、ロバーツとシャープは、それぞれ別々に、かぜのウイルス（アデノウイルス）を調べ、1つの遺伝子がいくつかのばらばらの部分に分かれていることを見つけた（分断された遺伝子）。",
      fig: "split-gene",
    },
    {
      title: "どう確かめられたか",
      body: "RNA に写したあと、いらない部分を切りとって、必要な部分をつなぎ合わせる（スプライシング）。つなぎ方をかえると、1つの遺伝子からちがうたんぱく質がつくれる。ノーベル財団の発表は、ある貧血や白血病などの病気の研究にも役立つと書いている。",
      fig: "split-splice",
    },
  ],
  stories: [
    {
      title: "探偵から化学へ",
      body: "はじめは、なぞを解いてお金がもらえる探偵になりたかった。化学の実験セットで、化学に夢中になった。",
    },
    {
      title: "パズルは楽しい",
      body: "小学校の校長先生が数学の問題やパズルを出してくれ、筋道立てて考えるのは楽しいと知った。チェスやビリヤードも大すきだった。",
    },
    {
      title: "洞窟たんけん",
      body: "洞窟たんけんを始め、週末のほとんどを地下ですごした。",
    },
  ],
  impact: {
    lead: "分断された遺伝子の発見は、遺伝子のはたらき方の考えを大きくかえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "分断された遺伝子",
        value: "1977年",
        note: "1つの遺伝子がばらばらの部分に分かれていることを見つけた。",
        source: {
          label: "NobelPrize.org「Richard J. Roberts – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1993/roberts/facts/",
        },
      },
      {
        label: "かぜのウイルスで",
        value: "アデノウイルス",
        note: "ノーベル財団の発表は、かぜのウイルスを使って調べたと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1993年）」",
          url: "https://www.nobelprize.org/prizes/medicine/1993/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "フィリップ・シャープ（同じ年に受賞）", href: "/learn/nobel/psharp" },
    { label: "高校理科（生物・遺伝子とそのはたらき）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1993年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1993/press-release/",
    },
    {
      label: "NobelPrize.org「Richard J. Roberts – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1993/roberts/facts/",
    },
    {
      label: "NobelPrize.org「Richard J. Roberts – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1993/roberts/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

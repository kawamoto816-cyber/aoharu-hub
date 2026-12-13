import type { NobelLaureate } from "../types";

// ジョン・オキーフ（2014年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2014年 生理学・医学賞の press release、ジョン・オキーフの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const OKEEFE: NobelLaureate = {
  id: "okeefe",
  group: "world",
  name: "ジョン・オキーフ",
  reading: "じょん・おきーふ",
  nameEn: "John O'Keefe",
  year: 2014,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries of cells that constitute a positioning system in the brain",
  motivationJa:
    "脳の中で位置をはかるしくみをつくる細胞の発見に対して（受賞の2分の1。残りはモーザーたち）",
  living: true,
  hitokoto:
    "ネズミの脳で、決まった場所にいるときだけはたらく「場所細胞」を見つけた科学者。電極がそれたことが発見のきっかけになった。",
  data: [
    ["生まれ", "1939年11月18日、アメリカのニューヨーク"],
    ["受賞", "2014年 ノーベル生理学・医学賞（受賞の2分の1）"],
    ["受賞のときの所属", "ロンドン大学ユニバーシティ・カレッジ（イギリス）"],
    ["学び", "働きながら夜に航空工学を学ぶ、1963年 ニューヨーク市立大学（心理学）、1967年 カナダのマギル大学で博士"],
    ["しごと", "1967年からロンドン大学ユニバーシティ・カレッジ（1987年 教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちは、いま自分がどこにいるのか、どう進めば目的地に着くのかがわかる。脳がどのようにして「地図」をつくっているのかは、なぞだった。",
      fig: "gps-question",
    },
    {
      title: "どう考えたか",
      body: "1971年、オキーフは、ネズミの脳の海馬に、ネズミが部屋の決まった場所にいるときだけはたらく「場所細胞」を見つけた。2005年、モーザーたちは、六角形のあみ目のような点ではたらく「グリッド細胞」を見つけた。これが、位置をはかる目もりになる。",
      fig: "gps-cells",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、これを脳の中の「GPS」とよんでいる。アルツハイマー病では、この部分が早くからいたむことが多く、道がわからなくなるしくみの理解につながると書いている。",
      fig: "gps-use",
    },
  ],
  stories: [
    {
      title: "それた電極",
      body: "ネズミの脳のある部分をねらった電極が海馬にそれてしまい、それが場所細胞の研究のきっかけになった。",
    },
    {
      title: "カーテンを動かすと",
      body: "ネズミのまわりのカーテンを動かすと、脳の細胞のはたらき方が変わった。",
    },
  ],
  impact: {
    lead: "脳の GPS の発見は、記憶や考えるしくみの研究に新しい道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "場所細胞",
        value: "1971年",
        note: "ネズミの海馬で、決まった場所ではたらく細胞を見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2014年10月6日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2014/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "メイ＝ブリット・モーザー（同じ年に受賞）", href: "/learn/nobel/mbmoser" },
    { label: "エドバルド・モーザー（同じ年に受賞）", href: "/learn/nobel/eimoser" },
    { label: "ヒューベルとウィーセル（脳が見るしくみ）", href: "/learn/nobel/hubel" },
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2014年10月6日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2014/press-release/",
    },
    {
      label: "NobelPrize.org「John O'Keefe – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2014/okeefe/facts/",
    },
    {
      label: "NobelPrize.org「John O'Keefe – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2014/okeefe/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

import type { NobelLaureate } from "../types";

// 小林誠（2008年 物理学賞。益川敏英と賞の半分を分け、取り分は4分の1。のこり半分は南部陽一郎）。
// 事実は nobelprize.org（facts・プレスリリース）、アメリカ物理学協会（AIP）の Physics History Network、Physics Today の益川追悼文（2021年11月）で確かめた（2026-12-04）。
// ノーベル財団の facts に亡くなった日の記載がなく、AIP も「present」としているので存命としてあつかい、肖像写真と私生活はのせない。
// 図は益川敏英のページと同じもの（2人の共同研究なので）。クォークの名前や見つかった年は今回読んだページにないので書かない。

export const KOBAYASHI: NobelLaureate = {
  id: "kobayashi",
  name: "小林誠",
  reading: "こばやし まこと",
  nameEn: "Makoto Kobayashi",
  year: 2008,
  field: "physics",
  share: 0.25,
  motivationEn:
    "for the discovery of the origin of the broken symmetry which predicts the existence of at least three families of quarks in nature",
  motivationJa:
    "クォークが自然界に少なくとも3つの家族（世代）あることを予言する、対称性の破れのもとを発見したこと（益川敏英と賞の半分を分けた）",
  living: true,
  hitokoto:
    "京都大学の助手になってすぐ、益川敏英との共同研究で「クォークは6種類ある」と予言した人。約30年後、その予言は日本とアメリカの実験で確かめられた。",
  data: [
    ["生まれ", "1944年4月7日、名古屋"],
    [
      "受賞",
      "2008年 ノーベル物理学賞（賞の半分を益川敏英と分け、のこり半分は南部陽一郎）",
    ],
    ["受賞のときの所属", "高エネルギー加速器研究機構（KEK、つくば）"],
    ["大学", "1972年 名古屋大学で博士号"],
    [
      "研究の場所",
      "1972年 京都大学の助手。1979年から高エネルギー加速器研究機構（1989〜2003年 物理部門の長、2003〜2006年 素粒子原子核研究所の所長、2006年 名誉教授）",
    ],
    ["海外", "1982〜1983年 CERN（ジュネーブ）の研究員"],
    [
      "そのほかの賞",
      "1979年 仁科記念賞、1985年 J・J・サクライ賞、2001年 文化功労者、2007年 ヨーロッパ物理学会の高エネルギー・素粒子物理学賞、2008年 文化勲章",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物理学者は長いあいだ、自然の法則には対称性があると考えてきた。ところが、K中間子という粒子のこわれ方に、かたよりがあることが見つかった。物質と、その反対の性質をもつ「反物質」とで、ふるまいがほんの少しちがう。ノーベル財団は、宇宙のはじまりに、反物質100億個につき物質が1個だけ多かった、というわずかなずれを紹介している。このちがいは、どこから来るのか。",
      fig: "maskawa-balance",
    },
    {
      title: "どう考えたか",
      body: "小林は1972年に名古屋大学で博士号をとり、その年の4月に京都大学の助手になった。5月のはじめ、先に京都大学にいた益川敏英との共同研究がはじまる。2人は、クォークが6種類あれば、この対称性の破れを理論にとり入れられることを示した。クォークの家族（世代）が、少なくとも3つ必要だということだ。論文は1973年2月に、日本の雑誌「Progress of Theoretical Physics」にのった。",
      fig: "maskawa-six",
    },
    {
      title: "どう確かめられたか",
      body: "2人が予言した新しいクォークは、そののち実験で見つかっていった。そして2001年、アメリカのスタンフォードにある BaBar と、日本のつくばにある Belle という2つの検出器が、べつべつに対称性の破れをとらえた。ノーベル財団は、結果が、小林と益川が約30年前に予言したとおりだったと説明している。Belle があるのは、小林が1979年からつとめた高エネルギー加速器研究機構である。",
      fig: "maskawa-check",
    },
  ],
  stories: [
    {
      title: "助手になって1か月",
      body: "小林が京都大学の助手になったのは1972年4月。益川との共同研究は5月のはじめに始まった。博士号をとったのも同じ1972年である。",
    },
    {
      title: "予言を確かめた研究所で",
      body: "小林は1979年に高エネルギー加速器研究機構へ移り、物理部門の長や、素粒子原子核研究所の所長をつとめた。2001年に予言を確かめた検出器の1つ Belle は、つくばにある。",
      image: {
        src: "/media/nobel/kobayashi-belle.jpg",
        width: 1200,
        height: 900,
        alt: "横にねかせた大きな円筒形の装置。丸い面に、細い線が放射状にびっしりならんでいる",
        caption: "Belle 検出器の部品（中央飛跡検出器）。国立科学博物館の展示",
        credit: {
          via: "Wikimedia Commons",
          author: "Photaro",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          source:
            "https://commons.wikimedia.org/wiki/File:Belle_Central_Drift_Chamber.jpg",
        },
      },
    },
    {
      title: "予言から約30年",
      body: "1972年の理論が実験ではっきり確かめられたのは2001年。ノーベル財団は、科学者が2人の説明を十分に確かめられたのは近年になってからだと書いている。ノーベル賞は、そのあとの2008年だった。",
    },
  ],
  impact: {
    lead: "この研究は、ものを作る技術ではなく、自然を理解するための理論です。2人の理論は、素粒子物理の標準模型を、クォークの3つの家族へ広げるものでした。",
    items: [
      {
        label: "確かめた実験",
        value: "BaBar（アメリカ）と Belle（日本）",
        note: "2001年、2つの検出器がべつべつに対称性の破れをとらえた。結果は、2人の予言どおりだったとノーベル財団は説明している。",
        source: {
          label: "NobelPrize.org 2008年物理学賞 Press release",
          url: "https://nobelprize.org/prizes/physics/2008/press-release",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子のつくり）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
    { label: "益川敏英（共同研究の相手）", href: "/learn/nobel/maskawa" },
    { label: "南部陽一郎（同じ年の物理学賞）", href: "/learn/nobel/nambu" },
    { label: "ゲルマン（クォークを考えた）", href: "/learn/nobel/gellmann" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Makoto Kobayashi – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2008/kobayashi/facts/",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Physics 2008 – Press release」",
      url: "https://nobelprize.org/prizes/physics/2008/press-release",
    },
    {
      label: "AIP Physics History Network「Kobayashi, Makoto」",
      url: "https://history.aip.org/phn/11802001.html",
    },
    {
      label: "Physics Today「Toshihide Maskawa」追悼文（2021年11月）",
      url: "https://physicstoday.aip.org/obituaries/toshihide-maskawa",
    },
  ],
  checkedAt: "2026-12-04",
};

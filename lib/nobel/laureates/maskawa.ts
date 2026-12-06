import type { NobelLaureate } from "../types";

// 益川敏英（2008年 物理学賞。小林誠と賞の半分を分け、取り分は4分の1。のこり半分は南部陽一郎）。2021年7月23日に亡くなった（ノーベル財団の facts）。
// 事実は nobelprize.org（facts・プレスリリース）と Physics Today の追悼文（東島清、2021年11月）で確かめた（2026-12-04）。私生活と政治的な発言にはふれない。
// クォークの名前や、それぞれが見つかった年は今回読んだページにないので書かない（4つめが1974年、とだけ追悼文にある）。
// Belle II は Belle のあとの装置なので写真は使わない。肖像は日本学士院（CC BY 4.0）。

export const MASKAWA: NobelLaureate = {
  id: "maskawa",
  name: "益川敏英",
  reading: "ますかわ としひで",
  nameEn: "Toshihide Maskawa",
  year: 2008,
  field: "physics",
  share: 0.25,
  motivationEn:
    "for the discovery of the origin of the broken symmetry which predicts the existence of at least three families of quarks in nature",
  motivationJa:
    "クォークが自然界に少なくとも3つの家族（世代）あることを予言する、対称性の破れのもとを発見したこと（小林誠と賞の半分を分けた）",
  living: false,
  hitokoto:
    "物質と反物質のふるまいが、ほんの少しだけちがう。そのわけを説明するには、クォークが6種類必要だと、小林誠といっしょに予言した人。",
  photo: {
    src: "/media/nobel/maskawa.jpg",
    width: 320,
    height: 426,
    alt: "めがねをかけ、スーツにネクタイをしめた益川敏英の肖像写真",
    caption: "益川敏英（日本学士院の写真）",
    credit: {
      via: "Wikimedia Commons",
      author: "日本学士院",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Toshihide_Maskawa_20101213.jpg",
    },
  },
  data: [
    ["生まれ", "1940年2月7日、名古屋"],
    ["亡くなった日", "2021年7月23日、京都"],
    [
      "受賞",
      "2008年 ノーベル物理学賞（賞の半分を小林誠と分け、のこり半分は南部陽一郎）",
    ],
    ["受賞のときの所属", "京都産業大学、京都大学 基礎物理学研究所"],
    [
      "大学",
      "1958年 名古屋大学に入学。坂田昌一の素粒子論のグループに入る。1967年 名古屋大学で博士号",
    ],
    [
      "研究の場所",
      "1970年 京都大学の助手、1976年 東京大学の助教授。そののち京都大学 基礎物理学研究所の教授（1997〜2003年 所長）。京都産業大学で2019年まで研究グループをひきいた",
    ],
    [
      "名古屋大学",
      "2010〜2018年 素粒子宇宙起源研究機構（小林・益川の名前がついた研究所）の機構長",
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
      body: "1972年4月、小林誠が京都大学の助手になり、5月のはじめに益川との共同研究がはじまった。2人は、クォークが6種類あれば、この対称性の破れを理論にとり入れられることを示した。クォークの家族（世代）が、少なくとも3つ必要だということだ。論文は1973年2月に、日本の雑誌「Progress of Theoretical Physics」にのった。",
      fig: "maskawa-six",
    },
    {
      title: "どう確かめられたか",
      body: "2人が予言した新しいクォークは、そののち実験で見つかっていった。そして2001年、アメリカのスタンフォードにある BaBar と、日本のつくばにある Belle という2つの検出器が、べつべつに対称性の破れをとらえた。ノーベル財団は、結果が、小林と益川が約30年前に予言したとおりだったと説明している。",
      fig: "maskawa-check",
    },
  ],
  stories: [
    {
      title: "2人の助手の共同研究",
      body: "益川は1970年に京都大学の助手になり、小林誠は1972年4月に同じ助手になった。共同研究は5月のはじめに始まり、論文は次の年の2月に雑誌にのった。",
    },
    {
      title: "坂田昌一のグループから",
      body: "益川は1958年に名古屋大学に入り、「坂田模型」で知られる坂田昌一の素粒子論のグループに加わった。1967年に博士号をとり、3年間は名古屋大学の研究員をつとめた。",
    },
    {
      title: "予言から約30年",
      body: "1972年の理論が実験ではっきり確かめられたのは2001年。ノーベル財団は、科学者が2人の説明を十分に確かめられたのは近年になってからだと書いている。ノーベル賞は、そのあとの2008年だった。",
    },
    {
      title: "名前のついた研究所",
      body: "名古屋大学には、小林と益川の名前がついた研究所「素粒子宇宙起源研究機構」がある。益川は2010年から2018年まで、その機構長をつとめた。",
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
    { label: "小林誠（共同研究の相手）", href: "/learn/nobel/kobayashi" },
    { label: "南部陽一郎（同じ年の物理学賞）", href: "/learn/nobel/nambu" },
    { label: "ゲルマン（クォークを考えた）", href: "/learn/nobel/gellmann" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Toshihide Maskawa – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2008/maskawa/facts/",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Physics 2008 – Press release」",
      url: "https://nobelprize.org/prizes/physics/2008/press-release",
    },
    {
      label: "Physics Today「Toshihide Maskawa」追悼文（2021年11月）",
      url: "https://physicstoday.aip.org/obituaries/toshihide-maskawa",
    },
  ],
  checkedAt: "2026-12-04",
};

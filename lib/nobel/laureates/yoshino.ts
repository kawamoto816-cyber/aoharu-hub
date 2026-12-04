import type { NobelLaureate } from "../types";

// 吉野彰（2019年 化学賞。グッドイナフ、ウィッティンガムと3人で受賞、取り分は3分の1）。
// 事実は nobelprize.org（facts・プレスリリース）で確かめた（2026-12-04）。
// ノーベル財団の facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 電池の市場規模などの金額は、今回読んだページにないので書かない。

export const YOSHINO: NobelLaureate = {
  id: "yoshino",
  name: "吉野彰",
  reading: "よしの あきら",
  nameEn: "Akira Yoshino",
  year: 2019,
  field: "chemistry",
  share: 1 / 3,
  motivationEn: "for the development of lithium-ion batteries",
  motivationJa:
    "リチウムイオン電池の開発（グッドイナフ、ウィッティンガムと3人で受賞）",
  living: true,
  hitokoto:
    "スマートフォンやノートパソコン、電気自動車を動かす「リチウムイオン電池」。それを、くり返し使えるじょうぶな形にして、世の中に出せるようにした人。",
  data: [
    ["生まれ", "1948年1月30日、吹田"],
    [
      "受賞",
      "2019年 ノーベル化学賞（グッドイナフ、ウィッティンガムと3人で、3分の1ずつ）",
    ],
    ["受賞のときの所属", "旭化成、名城大学"],
    ["大学", "京都大学で工学を学ぶ。2005年 大阪大学で博士号"],
    [
      "研究の場所",
      "1972年 旭化成に入社。2005年から旭化成で自分の研究室をひきいる。2017年から名城大学の教授",
    ],
    ["つくった電池", "1985年、世の中で使える最初のリチウムイオン電池"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "くり返し充電できて、軽くて、強い電池がほしい。1970年代の石油危機のころ、ウィッティンガムは、リチウムを使った新しい電池のもとをつくった。電圧は2ボルトあまり。けれども、負極に使った金属のリチウムは、はげしく反応する性質をもっていて、電池は爆発しやすく、そのままでは使えなかった。1980年には、グッドイナフが、コバルトの酸化物を正極に使えば4ボルトもの電圧を出せることを示した。あとは、負極をどうするかだった。",
      fig: "yoshino-relay",
    },
    {
      title: "どう考えたか",
      body: "吉野は、会社（旭化成）の研究者だった。グッドイナフの正極をもとにして、負極には、はげしく反応する金属のリチウムのかわりに、石油コークスという炭素の材料を使った。正極と負極のあいだを、リチウムイオンが行ったり来たりすることで、電気をためたり出したりする。はげしく反応する金属のリチウムを、負極に使わずにすむ。",
      fig: "yoshino-cell",
    },
    {
      title: "どう確かめられたか",
      body: "1985年、吉野は、世の中で使える最初のリチウムイオン電池をつくった。軽くて、じょうぶで、性能が落ちるまでに何百回も充電できる電池だった。リチウムイオン電池は1991年に発売され、いまでは、けいたい電話からノートパソコン、電気自動車まで、あらゆるものに使われている。",
      fig: "yoshino-use",
    },
  ],
  stories: [
    {
      title: "3人のリレー",
      body: "リチウムイオン電池は、1人の発明ではない。ウィッティンガムが土台をつくり、グッドイナフが強い正極を見つけ、吉野が世の中で使える電池に仕上げた。3人はノーベル賞を3分の1ずつ受けた。",
      image: {
        src: "/media/nobel/yoshino-cell.jpg",
        width: 1200,
        height: 1110,
        alt: "金属のつつと、そこに入れる巻いたシートのかたまり、丸いふた。後ろに小さな硬貨",
        caption:
          "ふたをする前の円筒形のリチウムイオン電池。巻いたシートを金属のつつに入れる（後ろは大きさをくらべるための硬貨）",
        credit: {
          via: "Wikimedia Commons",
          author: "RudolfSimon",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
          source:
            "https://commons.wikimedia.org/wiki/File:Lithium-Ion_Cell_cylindric.JPG",
        },
      },
    },
    {
      title: "会社の研究者として",
      body: "吉野は京都大学を出て、1972年に旭化成に入った。それからずっと、会社の研究者として仕事をつづけた。博士号をとったのは2005年である。",
    },
    {
      title: "電気をためる",
      body: "ノーベル財団は、リチウムイオン電池が、太陽光や風力でつくった電気をためることもできると説明している。それによって、化石燃料にたよらない社会が可能になる、とも書いている。",
    },
  ],
  impact: {
    lead: "リチウムイオン電池は、私たちのくらしを大きく変えました。ノーベル財団は、使われている場面を挙げています。",
    items: [
      {
        label: "使われているもの",
        value: "けいたい電話・ノートパソコン・電気自動車",
        note: "リチウムイオン電池は1991年に発売され、いまでは、けいたい電話からノートパソコン、電気自動車まで、あらゆるものに使われている。",
        source: {
          label: "NobelPrize.org 2019年化学賞 Press release",
          url: "https://nobelprize.org/prizes/chemistry/2019/press-release/",
        },
      },
      {
        label: "エネルギー",
        value: "太陽光・風力の電気をためられる",
        note: "太陽光や風力でつくった電気をためることができ、化石燃料にたよらない社会を可能にすると説明されている。",
        source: {
          label: "NobelPrize.org 2019年化学賞 Press release",
          url: "https://nobelprize.org/prizes/chemistry/2019/press-release/",
        },
      },
    ],
    moneyNote:
      "リチウムイオン電池の市場の大きさなど、金額で示した資料は、今回読んだノーベル財団のページにはありませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（化学変化とイオン・電池）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・電池と酸化還元）", href: "/learn/ko-rika" },
    { label: "白川英樹（化学賞）", href: "/learn/nobel/shirakawa" },
    { label: "北川進（2025年 化学賞）", href: "/learn/nobel/kitagawa" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Akira Yoshino – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2019/yoshino/facts/",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Chemistry 2019 – Press release」",
      url: "https://nobelprize.org/prizes/chemistry/2019/press-release/",
    },
  ],
  checkedAt: "2026-12-04",
};

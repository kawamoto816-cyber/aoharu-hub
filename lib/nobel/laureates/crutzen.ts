import type { NobelLaureate } from "../types";

// パウル・クルッツェン（1995年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1995年 化学賞の press release、パウル・クルッツェンの facts、biographical）で確かめた（2026-12-13）。戦争、核実験、家族のことは書かない。

export const CRUTZEN: NobelLaureate = {
  id: "crutzen",
  group: "world",
  name: "パウル・クルッツェン",
  reading: "ぱうる・くるっつぇん",
  nameEn: "Paul J. Crutzen",
  year: 1995,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their work in atmospheric chemistry, particularly concerning the formation and decomposition of ozone",
  motivationJa:
    "大気の化学、とくにオゾンができたりこわれたりするしくみの研究に対して（マリオ・モリーナ、シャーウッド・ローランドと3人で受賞）",
  living: false,
  hitokoto:
    "窒素の酸化物がオゾンをこわすことを示した気象学者。橋をつくる仕事から、新聞の広告をきっかけに大気の研究へ進んだ。",
  data: [
    ["生まれ", "1933年12月3日、オランダのアムステルダム"],
    ["亡くなった日", "2021年1月28日、ドイツのマインツ"],
    ["受賞", "1995年 ノーベル化学賞（モリーナ、ローランドと3分の1ずつ）"],
    ["受賞のときの所属", "マックス・プランク化学研究所（ドイツのマインツ）"],
    ["学び", "アムステルダムの学校、技術学校（土木）、1963年 ストックホルム大学で修士にあたる学位、1973年 同大学で気象学の博士"],
    ["しごと", "アムステルダム市の橋をつくる部署、1959年からストックホルム大学でコンピューターのプログラマー、1977〜80年 アメリカ国立大気研究センター、1980年からマックス・プランク化学研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "空の高いところにあるオゾン層は、太陽からの有害な紫外線をほとんど吸いとってくれる。地上の気圧におしちぢめると、厚さはたった3ミリほどしかない。何がオゾンをつくり、こわすのだろうか。",
      fig: "oz-layer",
    },
    {
      title: "どう考えたか",
      body: "1970年、クルッツェンは、窒素の酸化物が、オゾンがふつうの酸素にかわる反応を速めることを示した。",
      fig: "oz-nox",
    },
    {
      title: "どう確かめられたか",
      body: "1985年、南極の上空でオゾンが大きくへった「オゾンホール」が見つかった。おもに、工業で使われたガスからの塩素や臭素のはたらきだった。1987年にモントリオール議定書が結ばれ、オゾンをこわすガスが規制された。ノーベル財団の発表は、オゾン層がもとにもどるには少なくとも100年かかると書いている。",
      fig: "oz-hole",
    },
  ],
  stories: [
    {
      title: "運河でスケート",
      body: "学校のころ、オランダの運河や湖での長いきょりのスケートがいちばんの楽しみだった。チェスもした。",
    },
    {
      title: "本が大すき",
      body: "旅行、天文学、橋やトンネルについての本をたくさん読んだ。",
    },
    {
      title: "新聞の広告から",
      body: "1958年、新聞でストックホルムのコンピューターのプログラマーぼしゅうの広告を見た。経験はなかったが応募して選ばれ、1959年にストックホルムへうつった。",
    },
  ],
  impact: {
    lead: "オゾン層の研究は、オゾンをこわすガスを世界で規制することにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "窒素の酸化物とオゾン",
        value: "1970年",
        note: "窒素の酸化物がオゾンをこわす反応を速めることを示した。",
        source: {
          label: "NobelPrize.org「Paul J. Crutzen – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1995/crutzen/facts/",
        },
      },
      {
        label: "モントリオール議定書",
        value: "1987年",
        note: "オゾンをこわすガスを規制する国際的なとりきめが結ばれた。",
        source: {
          label: "NobelPrize.org「Press release（1995年10月11日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1995/press-release/",
        },
      },
    ],
    moneyNote:
      "大気の研究の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マリオ・モリーナ（同じ年に受賞）", href: "/learn/nobel/molina" },
    { label: "シャーウッド・ローランド（同じ年に受賞）", href: "/learn/nobel/rowland" },
    { label: "中学理科（天気と大気）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1995年10月11日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1995/press-release/",
    },
    {
      label: "NobelPrize.org「Paul J. Crutzen – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1995/crutzen/facts/",
    },
    {
      label: "NobelPrize.org「Paul J. Crutzen – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1995/crutzen/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

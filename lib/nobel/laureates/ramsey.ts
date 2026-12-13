import type { NobelLaureate } from "../types";

// ノーマン・ラムジー（1989年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1989年 物理学賞の press release、ノーマン・ラムジーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const RAMSEY: NobelLaureate = {
  id: "ramsey",
  group: "world",
  name: "ノーマン・ラムジー",
  reading: "のーまん・らむじー",
  nameEn: "Norman F. Ramsey",
  year: 1989,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the invention of the separated oscillatory fields method and its use in the hydrogen maser and other atomic clocks",
  motivationJa:
    "はなれた2か所で原子に電波を当てる方法を発明し、水素メーザーやほかの原子時計に使ったことに対して（受賞の2分の1。残りはデーメルトとパウル）",
  living: false,
  hitokoto:
    "原子をはかる方法をとても正確にして、いまの「1秒」を決める原子時計のもとをつくった物理学者。",
  data: [
    ["生まれ", "1915年8月27日、アメリカのワシントン"],
    ["亡くなった日", "2011年11月4日、アメリカのマサチューセッツ州ウェイランド"],
    ["受賞", "1989年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "1935年 コロンビア大学 卒業、イギリスのケンブリッジ大学で物理学、コロンビア大学でラビのもとで博士の研究"],
    ["しごと", "1946年 ブルックヘブン国立研究所の初代物理部長、1947年からハーバード大学（40年間教える、1986年に退職）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子は、決まった振動数の電波だけを吸いこむ。その振動数をはかれば、原子のことがくわしくわかり、時計にも使える。でも、それまでの方法では、はかる正確さに限界があった。",
      fig: "osc-question",
    },
    {
      title: "どう考えたか",
      body: "1949年、ラムジーは、原子の通り道のはなれた2か所で電波を当てる方法を考えた。2つの電波がかさなり合ってできるもようがするどくなり、ずっと正確にはかれるようになった。",
      fig: "osc-two",
    },
    {
      title: "どう確かめられたか",
      body: "この方法は、セシウム原子時計のもとになった。1967年からは、セシウム原子のふるえ91億9263万1770回を「1秒」と決めている。ラムジーたちがつくった水素メーザーは、大陸の動きをはかることなどにも使われた。",
      fig: "osc-clock",
    },
  ],
  stories: [
    {
      title: "15歳で高校を卒業",
      body: "2学年とびこして、15歳で高校を卒業した。",
    },
    {
      title: "物理学が仕事になると知る",
      body: "コロンビア大学では数学のコンテストで毎年賞をとった。1935年に卒業したあと、物理学者という仕事があることを知った。",
    },
    {
      title: "1つの作文から",
      body: "ケンブリッジ大学で先生のために書いた作文がきっかけで、原子の流れ（分子線）の研究に興味をもった。",
    },
  ],
  impact: {
    lead: "ラムジーの方法は、世界の時間の基準になる原子時計を生みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "はなれた2つの電波の方法",
        value: "1949年",
        note: "原子にはなれた2か所で電波を当て、とても正確にはかれるようにした。",
        source: {
          label: "NobelPrize.org「Norman F. Ramsey – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1989/ramsey/facts/",
        },
      },
      {
        label: "セシウム原子時計",
        value: "1秒の基準",
        note: "ノーベル財団の発表は、この方法をもとにしたセシウム原子時計が、時間の基準になっていると書いている。",
        source: {
          label: "NobelPrize.org「Press release（1989年10月12日）」",
          url: "https://www.nobelprize.org/prizes/physics/1989/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ハンス・デーメルト（同じ年に受賞）", href: "/learn/nobel/dehmelt" },
    { label: "ヴォルフガング・パウル（同じ年に受賞）", href: "/learn/nobel/wpaul" },
    { label: "チャールズ・タウンズ（メーザー）", href: "/learn/nobel/townes" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1989年10月12日）」",
      url: "https://www.nobelprize.org/prizes/physics/1989/press-release/",
    },
    {
      label: "NobelPrize.org「Norman F. Ramsey – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1989/ramsey/facts/",
    },
    {
      label: "NobelPrize.org「Norman F. Ramsey – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1989/ramsey/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

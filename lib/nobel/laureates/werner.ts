import type { NobelLaureate } from "../types";

// アルフレート・ヴェルナー（1913年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1913年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 「夜中に思いついた」話は読んだページにないので書かない。学位の年は biographical の中で 1890年と1892年がまじるので書かない。
// 配位数は、biographical「3・4・6・8（とくに6）」、スピーチ「1913年に確かめられていたのは4と6」。本文は「とくに6」で書く。

export const WERNER: NobelLaureate = {
  id: "werner",
  group: "world",
  name: "アルフレート・ヴェルナー",
  reading: "あるふれーと・ゔぇるなー",
  nameEn: "Alfred Werner",
  year: 1913,
  field: "chemistry",
  share: 1,
  motivationEn:
    "in recognition of his work on the linkage of atoms in molecules by which he has thrown new light on earlier investigations and opened up new fields of research especially in inorganic chemistry",
  motivationJa:
    "分子の中で原子がどうつながるかの研究で、それまでの研究に新しい光をあて、とくに無機化学に新しい研究の分野をひらいたことをたたえて（単独受賞）",
  living: false,
  hitokoto:
    "中心の金属原子のまわりに、決まった数の原子や分子が、立体的にならぶ「配位説」をとなえた人。無機化学に、立体の考え方（立体化学）をもちこんだ。",
  photo: {
    src: "/media/nobel/werner.jpg",
    width: 400,
    height: 587,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "アルフレート・ヴェルナー（1915年ごろ）",
    credit: {
      via: "Wikimedia Commons（ETH Zürich）",
      author: "ETH Zürich",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Alfred_Werner_ETH-Bib_Portr_09965.jpg",
    },
  },
  data: [
    ["生まれ", "1866年12月12日、ミュールーズ（アルザス。いまのフランス）"],
    ["亡くなった日", "1919年11月15日、スイスのチューリッヒ"],
    ["受賞", "1913年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "チューリッヒ大学"],
    ["学び", "チューリッヒ連邦工科大学（1889年 卒業）、チューリッヒ大学"],
    ["しごと", "1893年 チューリッヒ大学の員外教授、1895年 29歳で化学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "当時は、原子が結びつく手の数（原子価）は決まっている、というケクレの考えがあった。ヴェルナーは1891年、結びつく力は原子の中心から一様にはたらくと考え、原子どうしのつながり方を考え直した。",
      fig: "werner-puzzle",
    },
    {
      title: "どう考えたか",
      body: "ヴェルナーは1893年、中心の原子のまわりに、決まった数の原子や分子が、立体的にならぶと考えた。そのまわりの数を「配位数」と名づけた。とくに多いのは配位数6で、まわりの原子は八面体の頂点にならぶ。",
      fig: "werner-octahedron",
    },
    {
      title: "どう確かめられたか",
      body: "八面体の考えから、ある化合物には、鏡にうつしたように左右が逆の2つの形があるはずだと予想した。約20年の研究のすえ、そうした化合物を40以上の系列で取り出し、考えが正しいことを示した。",
      fig: "werner-mirror",
    },
  ],
  stories: [
    {
      title: "18歳で最初の研究",
      body: "ミュールーズで学び、18歳で、自分で考えた最初の化学の研究をした。",
    },
    {
      title: "チューリッヒにのこる",
      body: "1895年にスイスの国籍をとった。ウィーンやバーゼルなどの大学からさそわれたが、ことわってチューリッヒにのこった。",
    },
    {
      title: "150本の論文",
      body: "biographical によると、ヴェルナー本人が書いた論文は150本。1904年には、無機化学の新しい考え方と、立体化学の教科書を出した。",
    },
  ],
  impact: {
    lead: "配位説は、金属をふくむ化合物（錯体）を理解する土台になり、無機化学の立体化学をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "光学活性な錯体",
        value: "40系列以上",
        note: "配位数6の八面体の錯体で、左右が逆の形を取り出した系列の数。",
        source: {
          label: "NobelPrize.org「Alfred Werner – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1913/werner/biographical/",
        },
      },
      {
        label: "論文",
        value: "150本",
        note: "ヴェルナー本人が書いた論文の数。",
        source: {
          label: "NobelPrize.org「Alfred Werner – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1913/werner/biographical/",
        },
      },
    ],
    moneyNote:
      "配位説の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・錯イオン）", href: "/learn/ko-rika" },
    {
      label: "ファント・ホッフ（炭素の立体化学）",
      href: "/learn/nobel/vanthoff",
    },
    { label: "カラー（教え子）", href: "/learn/nobel/karrer" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1913」",
      url: "https://www.nobelprize.org/prizes/chemistry/1913/summary/",
    },
    {
      label: "NobelPrize.org「Alfred Werner – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1913/werner/facts/",
    },
    {
      label: "NobelPrize.org「Alfred Werner – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1913/werner/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1913年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1913/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

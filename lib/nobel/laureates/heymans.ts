import type { NobelLaureate } from "../types";

// コルネイユ・ハイマンス（1938年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1938年の summary）で確かめた（2026-12-05）。
// 動物を使った実験のくわしいことは書かない。戦争のことは書かない。亡くなった場所は facts だけなので書かない。
// 写真はウェルカム・コレクションの CC BY 4.0 の肖像（Francken 撮影、1957年）。

export const HEYMANS: NobelLaureate = {
  id: "heymans",
  group: "world",
  name: "コルネイユ・ハイマンス",
  reading: "こるねいゆ・はいまんす",
  nameEn: "Corneille Jean François Heymans",
  year: 1938,
  field: "medicine",
  share: 1,
  motivationEn:
    "for the discovery of the role played by the sinus and aortic mechanisms in the regulation of respiration",
  motivationJa:
    "呼吸の調節で、頸動脈洞と大動脈のしくみが果たす役割を発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "首の動脈のそばにある小さな器官が、血液の成分を「はかって」、呼吸の調節に役立っていることを明らかにした人。",
  photo: {
    src: "/media/nobel/heymans.jpg",
    width: 400,
    height: 614,
    alt: "横を向いた男性の白黒の肖像写真",
    caption: "コルネイユ・ハイマンス（1957年）",
    credit: {
      via: "Wikimedia Commons（ウェルカム・コレクション）",
      author: "Francken",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Corneille_Heymans._Photograph_by_Francken,_1957._Wellcome_V0026549.jpg",
    },
  },
  data: [
    ["生まれ", "1892年3月28日、ベルギーのヘント"],
    ["亡くなった日", "1968年7月18日"],
    ["受賞", "1938年 ノーベル生理学・医学賞（単独受賞、1939年に授与）"],
    ["受賞のときの所属", "ヘント大学（ベルギー）"],
    [
      "学び",
      "ヘント大学（1920年 博士）、そのあとパリ・ローザンヌ・ウィーン・ロンドン・アメリカで研究",
    ],
    [
      "しごと",
      "1930年 父のあとをついでヘント大学の薬理学の教授、父がつくった研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちは考えなくても息をしている。呼吸は、脳の延髄にある「呼吸中枢」が調節している。では、呼吸中枢は、体の状態をどうやって知るのだろうか。",
      fig: "heymans-question",
    },
    {
      title: "どう考えたか",
      body: "ハイマンスは、父や仲間とともに、呼吸が神経の反射や、血液の成分によってどう調節されるかを調べた。そして、首の頸動脈洞のあたりと、心臓の近くの大動脈のあたりに注目した。",
      fig: "heymans-sensor",
    },
    {
      title: "どう確かめられたか",
      body: "1931年、頸動脈の細い血管でできた小さな球のような器官（頸動脈小体）が、血液の成分を「はかる」ことで、呼吸の調節に大切な役割をもつことを示した。これらの場所には、血液の成分を感じとる「化学受容器」があることがわかった。",
      fig: "heymans-reflex",
    },
  ],
  stories: [
    {
      title: "父のあとをついで",
      body: "父も薬理学の教授で、ヘント大学の学長もつとめ、研究所をつくった人だった。1930年、ハイマンスは父のあとをついで教授になり、その研究所の所長になった。",
    },
    {
      title: "次の年にわたされた賞",
      body: "1938年の生理学・医学賞は、その年の選考では決まらず、次の1939年にハイマンスに授与された。",
    },
    {
      title: "日本へも",
      body: "国際的な機関の仕事で世界各地をおとずれ、1960年には日本にも来た。絵画を愛し、古い文献や医学の歴史にも興味をもっていた。",
    },
  ],
  impact: {
    lead: "呼吸の調節のしくみの発見は、体が自分を整えるしくみの理解を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "書いた論文",
        value: "約800本",
        note: "1920年から、呼吸や血圧、薬のはたらきなどについて書いた。",
        source: {
          label: "NobelPrize.org「Corneille Heymans – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1938/heymans/biographical/",
        },
      },
      {
        label: "頸動脈小体の役割を示した年",
        value: "1931年",
        note: "血液の成分をはかって、呼吸の調節に役立つことを示した。",
        source: {
          label: "NobelPrize.org「Corneille Heymans – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1938/heymans/facts/",
        },
      },
    ],
    moneyNote:
      "呼吸の調節の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（呼吸と血液の循環）", href: "/learn/chu-rika" },
    { label: "シェリントン（反射のしくみ）", href: "/learn/nobel/sherrington" },
    { label: "クローグ（毛細血管）", href: "/learn/nobel/krogh" },
    { label: "エイドリアン（神経の信号）", href: "/learn/nobel/adrian" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1938」",
      url: "https://www.nobelprize.org/prizes/medicine/1938/summary/",
    },
    {
      label: "NobelPrize.org「Corneille Heymans – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1938/heymans/facts/",
    },
    {
      label: "NobelPrize.org「Corneille Heymans – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1938/heymans/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

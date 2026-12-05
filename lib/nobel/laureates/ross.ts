import type { NobelLaureate } from "../types";

// ロス（1902年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1902年の授賞式のスピーチ）で確かめた（2026-12-05）。summary のページは読めなかった。
// 蚊の種類（ハマダラカ）は読んだページにないので書かない（スピーチの「やや珍しい種類の蚊」）。亡くなった場所は facts と biographical で書き方がちがうので書かない。
// スピーチの数字（イタリアの患者・死者、イギリス陸軍の入院、インドの熱病の死者）は、ロスの研究の効果ではなく、当時のマラリアの大きさとして書く。授賞式に出たかは書かない。

export const ROSS: NobelLaureate = {
  id: "ross",
  group: "world",
  name: "ロス",
  reading: "ろす",
  nameEn: "Ronald Ross",
  year: 1902,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his work on malaria, by which he has shown how it enters the organism and thereby has laid the foundation for successful research on this disease and methods of combating it",
  motivationJa:
    "マラリアの研究によって、病気が体にどう入るかを示し、この病気の研究と、たたかう方法の土台をきずいたことをたたえて（単独受賞）",
  living: false,
  hitokoto:
    "マラリアの原虫が蚊の体の中で育つことを、インドでの実験で確かめた人。蚊が病気を運ぶしくみがわかり、マラリアとたたかう道が開けた。",
  photo: {
    src: "/media/nobel/ross.jpg",
    width: 634,
    height: 900,
    alt: "口ひげのある男性の、だ円形にふちどられた白黒の肖像",
    caption: "ロス",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Ronald_Ross.jpg",
    },
  },
  data: [
    ["生まれ", "1857年5月13日、インドのアルモラ"],
    ["亡くなった日", "1932年9月16日"],
    ["受賞", "1902年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "リバプールのユニバーシティ・カレッジ"],
    ["学び", "1875年 ロンドンのセント・バーソロミュー病院で医学を学びはじめる"],
    [
      "しごと",
      "1881年 インド医務局、1899年 リバプール熱帯医学校、1926年 ロス熱帯病研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "フランスの軍医ラヴランが、マラリアの患者の血の中に原虫がいることを見つけていた。でも、原虫がどうやって人の体に入るのかはわからなかった。イギリスのマンソンは「蚊が運ぶのではないか」と考えていた。",
      fig: "ross-question",
    },
    {
      title: "どう考えたか",
      body: "ロスは1894年、インドでこの考えを確かめる実験を始めた。1897年8月、やや珍しい種類の蚊の胃のかべに、人のマラリア原虫の段階と思われるものを見つけた。人での研究には限りがあったので、鳥のマラリアで研究を続け、原虫が蚊の体の中で育っていく段階を明らかにした。",
      fig: "ross-cycle",
    },
    {
      title: "どう確かめられたか",
      body: "そのあとイタリアのグラッシらが、人のマラリア原虫も、ロスが鳥で示したのと同じように蚊の体の中で育つことを示し、人のマラリアを運ぶ蚊の種類をつきとめた。ロスはその後、西アフリカやスエズ運河、ギリシャなど各地で、マラリアをふせぐ取り組みを進めた。",
      fig: "ross-timeline",
    },
  ],
  stories: [
    {
      title: "数学で病気の広がりを",
      body: "ロスは、病気がどう広がるかを数学のモデルで表した。1908年のモーリシャスの報告から始まり、1911年の本『マラリアの予防』、1915年・1916年の論文で発展させた。",
    },
    {
      title: "詩人・劇作家でもあった",
      body: "ノーベル財団の経歴ページによると、ロスは詩人・劇作家・作家・画家としても活動した。とくに詩は、医学や数学とは別に、広く評価された。",
    },
    {
      title: "インド生まれの軍医",
      body: "ロスはインドで、イギリス陸軍の将軍の息子として生まれた。1881年にインド医務局に入り、軍医としてはたらきながら研究を進めた。",
    },
  ],
  impact: {
    lead: "授賞式のスピーチは、当時のマラリアがどれほど大きな病気だったかを数字で示しています。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "イタリアのマラリア",
        value: "患者 年約200万人",
        note: "授賞式のスピーチは、イタリアでは年に約1万5000人がマラリアで亡くなり、患者は年約200万人と計算されているとのべている。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1902年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1902/ceremony-speech/",
        },
      },
      {
        label: "イギリス陸軍",
        value: "約17万8000人中 約7万6000人",
        note: "スピーチによると、1897年、イギリス陸軍の約17万8000人のうち、約7万6000人がマラリアの熱で入院した。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1902年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1902/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "マラリア対策の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（生物と環境）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・病気とからだ）", href: "/learn/ko-rika" },
    { label: "大村智（寄生虫の病気の薬）", href: "/learn/nobel/omura" },
    { label: "コッホ（結核菌の発見）", href: "/learn/nobel/koch" },
    {
      label: "ラヴラン（マラリアの原虫を見つけた）",
      href: "/learn/nobel/laveran",
    },
    { label: "ニコル（シラミと発疹チフス）", href: "/learn/nobel/nicolle" },
    { label: "パウル・ミュラー（DDT と蚊）", href: "/learn/nobel/pmuller" },
    { label: "タイラー（黄熱のワクチン）", href: "/learn/nobel/theiler" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Ronald Ross – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1902/ross/facts/",
    },
    {
      label: "NobelPrize.org「Ronald Ross – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1902/ross/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1902年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1902/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

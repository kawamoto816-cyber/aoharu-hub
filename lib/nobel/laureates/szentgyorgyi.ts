import type { NobelLaureate } from "../types";

// セント＝ジェルジ・アルベルト（1937年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1937年の summary）で確かめた（2026-12-05）。
// 戦争・政治のことは書かない。動物を使った実験のくわしいことは書かない。亡くなった場所は facts だけなので書かない。
// ノーベル財団の肖像は撮影者（Kováts）の著作権が確かめられないので、アメリカ国立衛生研究所（NIH）の写真（パブリックドメイン）を使う。

export const SZENTGYORGYI: NobelLaureate = {
  id: "szentgyorgyi",
  group: "world",
  name: "セント＝ジェルジ・アルベルト",
  reading: "せんと＝じぇるじ・あるべると",
  nameEn: "Albert Szent-Györgyi",
  year: 1937,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discoveries in connection with the biological combustion processes, with special reference to vitamin C and the catalysis of fumaric acid",
  motivationJa:
    "体の中でものを「燃やす」しくみについての発見、とくにビタミンCとフマル酸のはたらきに対して（単独受賞）",
  living: false,
  hitokoto:
    "ビタミンC（アスコルビン酸）をとり出して、そのはたらきを調べた人。パプリカにビタミンCがたくさんふくまれていることも見つけた。",
  photo: {
    src: "/media/nobel/szentgyorgyi.jpg",
    width: 400,
    height: 508,
    alt: "白髪の男性の白黒写真",
    caption: "セント＝ジェルジ・アルベルト（1948〜1950年ごろ）",
    credit: {
      via: "Wikimedia Commons（アメリカ国立衛生研究所）",
      author: "J. W. McGuire",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Albert_Szent-Gy%C3%B6rgyi_cropped.jpg",
    },
  },
  data: [
    ["生まれ", "1893年9月16日、ハンガリーのブダペスト"],
    ["亡くなった日", "1986年10月22日"],
    ["受賞", "1937年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "セゲド大学（ハンガリー）"],
    ["学び", "ブダペスト（1911年に大学へ）"],
    [
      "しごと",
      "1930年 セゲド大学の医化学の教授、1947年 アメリカのウッズホールの筋肉研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体の中では、食べ物を少しずつ「燃やす」（酸化する）ことで、エネルギーをとり出している。このしくみは、どのように進んでいるのだろうか。",
      fig: "szentgyorgyi-question",
    },
    {
      title: "どう考えたか",
      body: "セント＝ジェルジは1930年代のはじめ、この体の中の反応を調べ、自分は変わらずに反応を助ける物質（触媒）が、反応の順番に関わることを示した。フマル酸などの物質が大切な役目をすることもわかった。",
      fig: "szentgyorgyi-catalyst",
    },
    {
      title: "どう確かめられたか",
      body: "ケンブリッジやアメリカで研究していたころ、副腎（腎臓の上にある器官）から、ある物質をとり出した。これがいまアスコルビン酸（ビタミンC）とよばれるものだ。ハンガリーにもどってからは、それが壊血病をふせぐはたらきをもつことを示し、パプリカにビタミンCがたくさんふくまれていることを見つけた。",
      fig: "szentgyorgyi-paprika",
    },
  ],
  stories: [
    {
      title: "ヨーロッパの研究所をめぐる",
      body: "オランダのライデンやフローニンゲン、イギリスのケンブリッジ（ホプキンスのもと）、アメリカなど、いろいろな国の研究所で研究した。",
    },
    {
      title: "筋肉のなぞにも",
      body: "1938年からは筋肉の研究を始め、アクチンとミオシンというタンパク質と、その2つが合わさったものを見つけた。",
    },
    {
      title: "ヨットと登山",
      body: "スポーツが大好きで、とくにヨット（帆走）と登山が好きだった。",
    },
  ],
  impact: {
    lead: "ビタミンCの発見と、体の中の酸化のしくみの研究は、栄養と体のはたらきの理解を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ビタミンCが多い野菜",
        value: "パプリカ",
        note: "パプリカがビタミンCのゆたかな供給源であることを見つけた。",
        source: {
          label: "NobelPrize.org「Albert Szent-Györgyi – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1937/szent-gyorgyi/biographical/",
        },
      },
      {
        label: "筋肉の研究",
        value: "1938年から",
        note: "アクチンとミオシンを見つけた。",
        source: {
          label: "NobelPrize.org「Albert Szent-Györgyi – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1937/szent-gyorgyi/biographical/",
        },
      },
    ],
    moneyNote:
      "ビタミンCの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    { label: "ホプキンス（ビタミン）", href: "/learn/nobel/hopkins" },
    { label: "エイクマン（ビタミンB1）", href: "/learn/nobel/eijkman" },
    { label: "ワールブルク（呼吸の酵素）", href: "/learn/nobel/warburg" },
    { label: "ハース（ビタミンCの形）", href: "/learn/nobel/haworth" },
    {
      label: "クレブス（クエン酸回路の全体を示した）",
      href: "/learn/nobel/krebs",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1937」",
      url: "https://www.nobelprize.org/prizes/medicine/1937/summary/",
    },
    {
      label: "NobelPrize.org「Albert Szent-Györgyi – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1937/szent-gyorgyi/facts/",
    },
    {
      label: "NobelPrize.org「Albert Szent-Györgyi – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1937/szent-gyorgyi/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

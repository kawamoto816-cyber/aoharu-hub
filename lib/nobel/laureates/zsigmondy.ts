import type { NobelLaureate } from "../types";

// リヒャルト・ジグモンディ（1925年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1925年の summary）で確かめた（2026-12-05）。
// summary によると、1925年の化学賞は1年あとにまわされ、1926年にさずけられた。
// 限外顕微鏡のしくみは、facts の「見る向きと直角の方向から光を当てる」だけを書く（「光の波長より小さいものが見える」などは読んだページにない）。

export const ZSIGMONDY: NobelLaureate = {
  id: "zsigmondy",
  group: "world",
  name: "リヒャルト・ジグモンディ",
  reading: "りひゃると・じぐもんでぃ",
  nameEn: "Richard Adolf Zsigmondy",
  year: 1925,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his demonstration of the heterogenous nature of colloid solutions and for the methods he used, which have since become fundamental in modern colloid chemistry",
  motivationJa:
    "コロイドの液が、つぶのまざった不均一なものであることを示し、その研究方法がコロイド化学の土台になったことに対して（単独受賞）",
  living: false,
  hitokoto:
    "ふつうの顕微鏡では見えない、とても小さなつぶ（コロイド）を見る「限外顕微鏡」を考えた人。金のつぶがまざった液などを調べ、コロイド化学の土台をつくった。",
  photo: {
    src: "/media/nobel/zsigmondy.jpg",
    width: 400,
    height: 506,
    alt: "白いひげの男性の白黒の肖像写真",
    caption: "リヒャルト・ジグモンディ（1926年ごろ）",
    credit: {
      via: "Wikimedia Commons（アメリカ議会図書館）",
      author: "Walter Gircke",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Richard_Adolf_Zsigmondy_LOC.jpg",
    },
  },
  data: [
    ["生まれ", "1865年4月1日、オーストリアのウィーン"],
    ["亡くなった日", "1929年9月24日、ドイツのゲッティンゲン"],
    ["受賞", "1925年 ノーベル化学賞（単独受賞。実際にさずけられたのは1926年）"],
    ["受賞のときの所属", "ゲッティンゲン大学"],
    ["学び", "ウィーン工科大学、1887年からミュンヘンで有機化学"],
    [
      "しごと",
      "1893年 グラーツ工科大学、イェーナのショット社のガラス工場（1900年まで）、1907年 ゲッティンゲン大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "「コロイド」は、とても小さなつぶが、ほかの物質の中に細かく散らばったものだ。つぶが小さすぎて、ふつうの顕微鏡では見えなかった。コロイドの液は、ただの水溶液と同じなのか、それともつぶがまざったものなのか。",
      fig: "zsigmondy-colloid",
    },
    {
      title: "どう考えたか",
      body: "ジグモンディは、1902年、見る向きと直角の方向から光を当てるというアイデアを出した。そして、なかまのジーデントップといっしょに、それを使う「限外顕微鏡」をつくった。",
      fig: "zsigmondy-ultra",
    },
    {
      title: "どう確かめられたか",
      body: "限外顕微鏡で見ると、コロイドの液の中に、つぶがあることがわかった。コロイドは不均一な（つぶがまざった）ものだと示した。この方法は、コロイド化学の土台になった。",
      fig: "zsigmondy-particles",
    },
  ],
  stories: [
    {
      title: "ガラス工場で金のコロイド",
      body: "ガラスや陶器にかがやく色をつける研究から、イェーナのガラス工場ではたらくことになった。そこで、金のつぶがまざった液（金のコロイド）を、いつも同じようにつくる方法を見つけた。",
    },
    {
      title: "山が好きな兄弟",
      body: "父は歯医者で、ジグモンディが15歳のときになくなった。母は外で遊ぶことをすすめ、兄弟といっしょに山登りや水泳、もぐりを楽しんだ。",
    },
    {
      title: "ノーベル賞のお金で研究所を",
      body: "第一次世界大戦のあと、研究所はもの不足に苦しんでいた。ノーベル賞のお金が、そのこまりごとを乗りこえる助けになった。",
    },
  ],
  impact: {
    lead: "限外顕微鏡とコロイドの研究は、とても小さなつぶを調べる科学の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "限外顕微鏡のアイデア",
        value: "1902年",
        note: "見る向きと直角の方向から光を当てる。",
        source: {
          label: "NobelPrize.org「Richard Zsigmondy – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1925/zsigmondy/facts/",
        },
      },
      {
        label: "本",
        value: "『コロイド化学の教科書』",
        note: "コロイド化学の教科書を書いた。",
        source: {
          label: "NobelPrize.org「Richard Zsigmondy – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1925/zsigmondy/biographical/",
        },
      },
    ],
    moneyNote:
      "コロイドの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（水溶液）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・コロイド）", href: "/learn/ko-rika" },
    {
      label: "ペラン（つぶの実験で原子の実在を示した）",
      href: "/learn/nobel/perrin",
    },
    { label: "ゼルニケ（位相差顕微鏡）", href: "/learn/nobel/zernike" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1925」",
      url: "https://www.nobelprize.org/prizes/chemistry/1925/summary/",
    },
    {
      label: "NobelPrize.org「Richard Zsigmondy – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1925/zsigmondy/facts/",
    },
    {
      label: "NobelPrize.org「Richard Zsigmondy – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1925/zsigmondy/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

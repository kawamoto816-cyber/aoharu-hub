import type { NobelLaureate } from "../types";

// カハール（1906年 生理学・医学賞、ゴルジと2人で等分）。「世界の受賞者」。ゴルジは「いっしょに受賞」として同じページで説明する。
// 事実は nobelprize.org（カハールの facts、ゴルジの facts・biographical、1906年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。カハールの biographical は読めなかった。
// 「ニューロン説」「網状説」「ゴルジ体」という言葉は読んだページにないので使わない（中身だけ、ページの言い方で書く）。
// 子どものころの話、受賞講演の中身、授賞式に出たかは資料にないので書かない。

export const CAJAL: NobelLaureate = {
  id: "cajal",
  group: "world",
  name: "カハール",
  reading: "かはーる",
  nameEn: "Santiago Ramón y Cajal",
  year: 1906,
  field: "medicine",
  share: 0.5,
  motivationEn:
    "in recognition of their work on the structure of the nervous system",
  motivationJa:
    "神経系のつくりについての研究をたたえて（イタリアのゴルジと2人で受賞）",
  living: false,
  hitokoto:
    "ゴルジが見つけた銀の染め方で脳や神経を調べ、神経細胞は1つひとつが独立していることを示した人。神経はつながった網だと考えたゴルジと、同じ年にノーベル賞を分けあった。",
  photo: {
    src: "/media/nobel/cajal.jpg",
    width: 700,
    height: 952,
    alt: "あごひげのある男性の白黒の肖像",
    caption: "カハール（1899年に公表された肖像）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明（クラーク大学が1899年に公表）",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Santiago_Ram%C3%B3n_y_Cajal_(1852-1934)_portrait_(restored).jpg",
    },
  },
  data: [
    ["生まれ", "1852年5月1日、スペインのペティリャ・デ・アラゴン"],
    ["亡くなった日", "1934年10月17日、マドリード"],
    ["受賞", "1906年 ノーベル生理学・医学賞（ゴルジと2人で受賞）"],
    ["受賞のときの所属", "マドリード大学"],
    ["学び", "サラゴサ大学で医学。1877年 マドリードで博士"],
    [
      "しごと",
      "1883年 バレンシア大学の解剖学の教授。のちにバルセロナ大学、マドリード大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "脳や神経は、どんなつくりになっているのか。細胞がとても細かく入りくんでいて、ふつうの顕微鏡では、1つひとつの形を見分けることができなかった。",
      fig: "cajal-question",
    },
    {
      title: "どう考えたか",
      body: "1870年代、イタリアのゴルジは、神経細胞が硝酸銀で染まることを見つけた（黒い反応）。細胞から出る突起や細い枝までたどれる方法だった。カハールは1887年からこの方法を使い、たくさんの神経を調べた。",
      fig: "cajal-stain",
    },
    {
      title: "どう確かめられたか",
      body: "カハールは、神経細胞は1つひとつが独立したものであり、細胞と細胞のあいだのつなぎ目（シナプス）で、神経の信号が次の細胞へ伝わることを示した。ゴルジは、神経細胞は切れ目なくつながった網をつくっていると考え、2人の議論は長く続いた。ノーベル財団のページは、最後にはカハールの考えが認められたと書いている。",
      fig: "cajal-two",
    },
  ],
  stories: [
    {
      title: "芸術と医学",
      body: "ノーベル財団のページによると、カハールには芸術の才能があったが、医師だった父の影響で医学を選んだ。",
    },
    {
      title: "台所の実験室",
      body: "ゴルジは、1872年に病院の主任医官になると、小さな台所を実験室にして神経の研究を始めた。のちにパヴィア大学の教授になり、マラリアの研究もした。",
    },
    {
      title: "村の名前に",
      body: "ゴルジが生まれたイタリアの村コルテーノは、1956年に「コルテーノ・ゴルジ」と名前を変えた。",
    },
    {
      title: "授賞式のスピーチ",
      body: "授賞式のスピーチは、ゴルジの銀の染め方を神経の解剖学の基礎となる発見とたたえ、カハールについては、神経系の研究にいまの形をあたえたとのべた。",
    },
  ],
  impact: {
    lead: "神経細胞のつくりがわかったことは、脳や神経の研究の出発点になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ゴルジの染め方",
        value: "1870年代",
        note: "神経細胞が硝酸銀で染まることを見つけた。突起や細い枝をたどるのに役立った。",
        source: {
          label: "NobelPrize.org「Camillo Golgi – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1906/golgi/facts/",
        },
      },
      {
        label: "カハールの発見",
        value: "1つひとつ独立した神経細胞",
        note: "神経細胞は独立したもので、シナプスで信号が細胞から細胞へ伝わることを示した。",
        source: {
          label: "NobelPrize.org「Santiago Ramón y Cajal – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1906/cajal/facts/",
        },
      },
    ],
    moneyNote:
      "神経のつくりの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（刺激と反応・神経）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・神経系）", href: "/learn/ko-rika" },
    { label: "パブロフ（消化と条件反射）", href: "/learn/nobel/pavlov" },
    { label: "ロス（マラリアと蚊）", href: "/learn/nobel/ross" },
    { label: "シェリントン（反射のしくみ）", href: "/learn/nobel/sherrington" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1906」",
      url: "https://www.nobelprize.org/prizes/medicine/1906/summary/",
    },
    {
      label: "NobelPrize.org「Santiago Ramón y Cajal – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1906/cajal/facts/",
    },
    {
      label: "NobelPrize.org「Camillo Golgi – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1906/golgi/facts/",
    },
    {
      label: "NobelPrize.org「Camillo Golgi – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1906/golgi/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1906年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1906/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

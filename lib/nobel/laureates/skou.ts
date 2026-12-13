import type { NobelLaureate } from "../types";

// イェンス・スコウ（1997年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1997年 化学賞の press release、イェンス・スコウの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const SKOU: NobelLaureate = {
  id: "skou",
  group: "world",
  name: "イェンス・スコウ",
  reading: "いぇんす・すこう",
  nameEn: "Jens C. Skou",
  year: 1997,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for the first discovery of an ion-transporting enzyme, Na+, K+ -ATPase",
  motivationJa:
    "イオンを運ぶ酵素（ナトリウム・カリウムポンプ）を初めて発見したことに対して（受賞の2分の1。残りはボイヤーとウォーカー）",
  living: false,
  hitokoto:
    "細胞の中と外でナトリウムとカリウムのバランスをたもつ「ポンプ」の酵素を、初めて見つけたデンマークの医学者。",
  data: [
    ["生まれ", "1918年10月8日、デンマークのレムヴィ"],
    ["亡くなった日", "2018年5月28日、デンマークのオーフス"],
    ["受賞", "1997年 ノーベル化学賞（受賞の2分の1）"],
    ["受賞のときの所属", "オーフス大学（デンマーク）"],
    ["学び", "1944年 コペンハーゲン大学で医学の学位、1954年 オーフス大学で博士"],
    ["しごと", "1947年からオーフス大学の生理学研究所、1963年 生理学の教授、1988年に退職"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中にはカリウムが多く、外にはナトリウムが多い。このちがいをたもつには ATP のエネルギーがいる。でも、それをになうしくみはわかっていなかった。",
      fig: "pump-question",
    },
    {
      title: "どう考えたか",
      body: "1957年、スコウは、ATP のエネルギーを使って、ナトリウムを外へ、カリウムを中へ運ぶ酵素（ナトリウム・カリウムポンプ）を見つけた。イオンを運ぶ酵素の、初めての発見だった。",
      fig: "pump-enzyme",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、このポンプが、休んでいるときには体でつくられる ATP の3分の1も使うと書いている。にたポンプは、胃かいようのくすりのねらいにもなっている。",
      fig: "pump-use",
    },
  ],
  stories: [
    {
      title: "材木置き場で遊ぶ",
      body: "子どものころ、家の材木置き場が、すばらしい遊び場だった。",
    },
    {
      title: "テニスで決めた道",
      body: "1937年の夏、テニスをしていたとき、医学生にすすめられて医学を学ぶことにした。",
    },
    {
      title: "研究の訓練なしで",
      body: "1947年に生理学の研究所に入ったときは、研究の訓練を受けていなかったという。",
    },
  ],
  impact: {
    lead: "イオンを運ぶポンプの発見は、細胞のはたらきの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ナトリウム・カリウムポンプ",
        value: "1957年",
        note: "ATP のエネルギーでイオンを運ぶ酵素を初めて見つけた。",
        source: {
          label: "NobelPrize.org「Jens C. Skou – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1997/skou/facts/",
        },
      },
      {
        label: "ATP の3分の1",
        value: "休んでいるとき",
        note: "ノーベル財団の発表は、休んでいるときにつくられる ATP の3分の1をこのポンプが使うと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1997年10月15日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1997/press-release/",
        },
      },
    ],
    moneyNote:
      "生化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ポール・ボイヤー（同じ年に受賞）", href: "/learn/nobel/pdboyer" },
    { label: "ジョン・ウォーカー（同じ年に受賞）", href: "/learn/nobel/jewalker" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1997年10月15日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1997/press-release/",
    },
    {
      label: "NobelPrize.org「Jens C. Skou – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1997/skou/facts/",
    },
    {
      label: "NobelPrize.org「Jens C. Skou – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1997/skou/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

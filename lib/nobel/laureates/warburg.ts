import type { NobelLaureate } from "../types";

// オットー・ワールブルク（1931年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1931年の summary）で確かめた（2026-12-05）。
// 一酸化炭素と光を使った方法、検圧計（マノメーター）、弟子の名前は読んだページにないので書かない。
// 亡くなった場所は facts だけなので書かない。

export const WARBURG: NobelLaureate = {
  id: "warburg",
  group: "world",
  name: "オットー・ワールブルク",
  reading: "おっとー・わーるぶるく",
  nameEn: "Otto Heinrich Warburg",
  year: 1931,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discovery of the nature and mode of action of the respiratory enzyme",
  motivationJa: "呼吸酵素の正体とはたらき方の発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "細胞が酸素を使って呼吸するときにはたらく「呼吸酵素」が、血の色素ににた、鉄をふくむ赤い色素だとつきとめた人。がん細胞の研究でも知られる。",
  photo: {
    src: "/media/nobel/warburg.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "オットー・ワールブルク（1931年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "作者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Otto_Warburg.jpg",
    },
  },
  data: [
    ["生まれ", "1883年10月8日、ドイツのフライブルク"],
    ["亡くなった日", "1970年8月1日"],
    ["受賞", "1931年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "カイザー・ヴィルヘルム研究所（ベルリン）"],
    [
      "学び",
      "1906年 ベルリンで化学の博士（エミール・フィッシャーのもと）、1911年 ハイデルベルクで医学博士",
    ],
    [
      "しごと",
      "1918年 カイザー・ヴィルヘルム生物学研究所の教授、1931年 カイザー・ヴィルヘルム細胞生理学研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中では、栄養が分解されて、細胞をつくるためのエネルギーが取り出される。この「呼吸」には酵素が必要だ。けれど、どんな酵素がはたらいているのかはわかっていなかった。",
      fig: "warburg-question",
    },
    {
      title: "どう考えたか",
      body: "ワールブルクは、はじめはウニなどの、生まれたばかりの生き物の呼吸を研究した。そして、生きた細胞が使う酸素の量をはかり、どの酵素が反応しているのかを調べた。",
      fig: "warburg-oxygen",
    },
    {
      title: "どう確かめられたか",
      body: "1928年、さがしていた呼吸酵素は、血の色素ヘモグロビンににた、鉄をふくむ赤い色素だと結論した。この発見は、細胞の代謝や呼吸を調べる新しい道を開いた。",
      fig: "warburg-iron",
    },
  ],
  stories: [
    {
      title: "物理学者の父",
      body: "父のエミール・ワールブルクは物理学者で、ドイツの国立物理工学研究所の所長だった。オットーは化学と医学の両方の博士号をとった。",
    },
    {
      title: "がん細胞の研究",
      body: "がん細胞は、酸素がなくても生きのび、育つことができることを示した。光合成の研究も行い、晩年は、がんの化学療法やX線のはたらきのしくみも研究した。",
    },
    {
      title: "馬が好き",
      body: "ずっと独身で、趣味として馬のスポーツ（馬術）を楽しんだ。",
    },
  ],
  impact: {
    lead: "呼吸酵素の発見は、細胞がエネルギーを取り出すしくみを知る土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "呼吸酵素の正体",
        value: "1928年",
        note: "鉄をふくむ赤い色素だと結論した。",
        source: {
          label: "NobelPrize.org「Otto Warburg – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1931/warburg/facts/",
        },
      },
      {
        label: "本『がん細胞の成り立ち』",
        value: "1955年",
        note: "がん細胞についての研究をまとめた本。",
        source: {
          label: "NobelPrize.org「Otto Warburg – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1931/warburg/biographical/",
        },
      },
    ],
    moneyNote:
      "呼吸酵素の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（呼吸と血液）", href: "/learn/chu-rika" },
    {
      label: "エミール・フィッシャー（ワールブルクの先生）",
      href: "/learn/nobel/efischer",
    },
    { label: "ハンス・フィッシャー（ヘミン）", href: "/learn/nobel/hfischer" },
    {
      label: "クレブス（ベルリンでの助手・クエン酸回路）",
      href: "/learn/nobel/krebs",
    },
    {
      label: "テオレル（ベルリンで学んだ。酸化酵素）",
      href: "/learn/nobel/theorell",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1931」",
      url: "https://www.nobelprize.org/prizes/medicine/1931/summary/",
    },
    {
      label: "NobelPrize.org「Otto Warburg – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1931/warburg/facts/",
    },
    {
      label: "NobelPrize.org「Otto Warburg – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1931/warburg/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

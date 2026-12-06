import type { NobelLaureate } from "../types";

// ジョン・エクルズ（1963年 生理学・医学賞、3分の1。ホジキン、ハクスリーとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-06）。1963年の summary は読めなかった。
// 動物の実験はふれない。戦争中のしごと、心と脳の哲学・宗教にかかわる話は書かない。
// 亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const ECCLES: NobelLaureate = {
  id: "eccles",
  group: "world",
  name: "ジョン・エクルズ",
  reading: "じょん・えくるず",
  nameEn: "John Carew Eccles",
  year: 1963,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the ionic mechanisms involved in excitation and inhibition in the peripheral and central portions of the nerve cell membrane",
  motivationJa:
    "神経細胞の膜の、末しょうと中枢の部分で起こる興奮と抑制にかかわる、イオンのしくみについての発見に対して（ホジキン、ハクスリーとともに）",
  living: false,
  hitokoto:
    "神経細胞から神経細胞へ、信号がどのように伝わるのかを、つなぎ目（シナプス）の小さな電気の変化をはかって明らかにした、オーストラリアの生理学者。",
  data: [
    ["生まれ", "1903年1月27日、オーストラリアのメルボルン"],
    ["亡くなった日", "1997年5月2日"],
    ["受賞", "1963年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "オーストラリア国立大学（キャンベラ）"],
    [
      "学び",
      "1925年 メルボルン大学で医学を卒業、オックスフォード大学でシェリントンのもとで学び、1929年 博士",
    ],
    [
      "しごと",
      "1944〜1951年 オタゴ大学（ニュージーランド）、1952〜1966年 オーストラリア国立大学の生理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "神経は、たくさんの神経細胞でできている。細胞の中では、信号は小さな電流と化学物質で伝えられる。では、細胞から細胞へは、どう伝わるのか。",
      fig: "eccles-cells",
    },
    {
      title: "どう考えたか",
      body: "1951年、エクルズたちは、脳やせきずいの神経細胞に、はじめてとても細い電極を入れ、つなぎ目（シナプス）で起こる電気の反応を記録することに成功した。",
      fig: "eccles-electrode",
    },
    {
      title: "どう確かめられたか",
      body: "シナプスには、相手の細胞を「興奮させる」ものと「おさえる」ものがある。1つの神経細胞は、たくさんのシナプスから信号を受け取り、どちらの種類が多いかで、はたらきが決まることを示した。",
      fig: "eccles-balance",
    },
  ],
  stories: [
    {
      title: "先生の子",
      body: "父も母も教師だった。とくに父から受けた、小さいころの教えに多くを負っているという。",
    },
    {
      title: "博士論文の題",
      body: "1929年にオックスフォード大学で書いた博士論文の題は「興奮と抑制」。のちの受賞の研究と同じことばだった。",
    },
    {
      title: "まちがいも成功",
      body: "ニュージーランドで哲学者ポパーと出会い、科学者と仮説の関係を学んだ。大事にしていた説がまちがいとわかっても、それも科学の成功だと喜べるようになった。",
    },
  ],
  impact: {
    lead: "神経細胞のつなぎ目で、信号がどのように伝わるのかを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "細い電極での記録",
        value: "1951年",
        note: "脳やせきずいの神経細胞に、はじめて細い電極を入れて記録した。",
        source: {
          label: "NobelPrize.org「John Carew Eccles – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1963/eccles/biographical/",
        },
      },
      {
        label: "受賞の研究",
        value: "1953〜1955年",
        note: "シナプスで信号が伝わるときの、物理的な性質を調べた。",
        source: {
          label: "NobelPrize.org「John Carew Eccles – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1963/eccles/biographical/",
        },
      },
    ],
    moneyNote:
      "神経の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（神経のはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・神経）", href: "/learn/ko-rika" },
    {
      label: "シェリントン（オックスフォードでの先生）",
      href: "/learn/nobel/sherrington",
    },
    { label: "デール（神経と化学物質）", href: "/learn/nobel/dale" },
    { label: "エードリアン（神経の信号）", href: "/learn/nobel/adrian" },
  ],
  sources: [
    {
      label: "NobelPrize.org「John Carew Eccles – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1963/eccles/facts/",
    },
    {
      label: "NobelPrize.org「John Carew Eccles – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1963/eccles/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

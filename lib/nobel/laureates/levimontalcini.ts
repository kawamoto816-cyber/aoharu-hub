import type { NobelLaureate } from "../types";

// リータ・レーヴィ＝モンタルチーニ（1986年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1986年 生理学・医学賞の press release、レーヴィ＝モンタルチーニの facts、biographical）で確かめた（2026-12-13）。戦争、迫害、家族のことは書かない。

export const LEVIMONTALCINI: NobelLaureate = {
  id: "levimontalcini",
  group: "world",
  name: "リータ・レーヴィ＝モンタルチーニ",
  reading: "りーた・れーゔぃ＝もんたるちーに",
  nameEn: "Rita Levi-Montalcini",
  year: 1986,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries of growth factors",
  motivationJa:
    "細胞のふえ方をきめる物質「成長因子」の発見に対して（スタンリー・コーエンと2分の1ずつ）",
  living: false,
  hitokoto:
    "神経をのばす物質（神経成長因子）を見つけた、イタリアの神経学者。作家になることも考えていた。",
  data: [
    ["生まれ", "1909年4月22日、イタリアのトリノ"],
    ["亡くなった日", "2012年12月30日、イタリアのローマ"],
    ["受賞", "1986年 ノーベル生理学・医学賞（コーエンと2分の1ずつ）"],
    ["受賞のときの所属", "イタリア学術研究会議 細胞生物学研究所（ローマ）"],
    ["学び", "1936年 トリノ大学 医学部 卒業"],
    ["しごと", "1947年からアメリカのセントルイスのワシントン大学（1958年 教授）、1969〜78年 ローマの細胞生物学研究所の所長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "人の体は、1つの細胞が分かれてふえ、少しずつちがう種類の細胞になってできていく。細胞がいつ、どれだけふえ、何になるのかは、何が決めているのだろうか。",
      fig: "gf-question",
    },
    {
      title: "どう考えたか",
      body: "1952年、レーヴィ＝モンタルチーニは、ネズミのがんの細胞が、ニワトリの胚（ひなになる前）の神経をぐんぐんのばすことを見つけた。それは神経をのばす物質「神経成長因子（NGF）」のはたらきだった。",
      fig: "gf-ngf",
    },
    {
      title: "どう確かめられたか",
      body: "細胞のふえ方をきめる物質「成長因子」がわかったことで、生まれつきの形の異常、認知症、きずの治りのおそさ、がんなどの理解が進んだ。ノーベル財団の発表は、神経のきずや、皮ふのきずを治すことにも役立つかもしれないと書いている。",
      fig: "gf-use",
    },
  ],
  stories: [
    {
      title: "作家にあこがれる",
      body: "若いころ、スウェーデンの作家ラーゲルレーヴにあこがれ、作家になることも考えた。",
    },
    {
      title: "8か月で高校の勉強",
      body: "20歳ごろ、8か月でラテン語、ギリシャ語、数学などを学びなおして高校の試験に合格し、トリノ大学の医学部に入った。",
    },
    {
      title: "1年のつもりが30年",
      body: "1947年、アメリカのセントルイスにまねかれた。10〜12か月のつもりだったが、研究がうまくいき、およそ30年とどまった。",
    },
  ],
  impact: {
    lead: "成長因子の発見は、細胞がふえるしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "神経成長因子（NGF）",
        value: "1952年",
        note: "ネズミのがんの細胞から、ニワトリの胚の神経をのばす物質を見つけた。",
        source: {
          label: "NobelPrize.org「Rita Levi-Montalcini – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1986/levi-montalcini/facts/",
        },
      },
      {
        label: "ローマの細胞生物学研究所",
        value: "1969〜1978年",
        note: "研究所の所長をつとめた。",
        source: {
          label: "NobelPrize.org「Rita Levi-Montalcini – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1986/levi-montalcini/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "スタンリー・コーエン（同じ年に受賞・共同研究）", href: "/learn/nobel/scohen" },
    { label: "高校理科（生物・細胞と発生）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1986年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1986/press-release/",
    },
    {
      label: "NobelPrize.org「Rita Levi-Montalcini – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1986/levi-montalcini/facts/",
    },
    {
      label: "NobelPrize.org「Rita Levi-Montalcini – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1986/levi-montalcini/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

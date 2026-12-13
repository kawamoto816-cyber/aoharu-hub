import type { NobelLaureate } from "../types";

// スタンリー・コーエン（1986年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1986年 生理学・医学賞の press release、コーエンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const SCOHEN: NobelLaureate = {
  id: "scohen",
  group: "world",
  name: "スタンリー・コーエン",
  reading: "すたんりー・こーえん",
  nameEn: "Stanley Cohen",
  year: 1986,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries of growth factors",
  motivationJa:
    "細胞のふえ方をきめる物質「成長因子」の発見に対して（リータ・レーヴィ＝モンタルチーニと2分の1ずつ）",
  living: false,
  hitokoto:
    "皮ふなどの細胞をふやす物質（上皮成長因子）を見つけた生化学者。学生のころはミミズを5000びき以上集めて研究した。",
  data: [
    ["生まれ", "1922年11月17日、アメリカのニューヨーク州ブルックリン"],
    ["亡くなった日", "2020年2月5日、アメリカのテネシー州ナッシュビル"],
    ["受賞", "1986年 ノーベル生理学・医学賞（レーヴィ＝モンタルチーニと2分の1ずつ）"],
    ["受賞のときの所属", "ヴァンダービルト大学医学部（アメリカのナッシュビル）"],
    ["学び", "ブルックリン・カレッジ（生物学と化学）、1945年 オバリン大学で修士、1948年 ミシガン大学で生化学の博士"],
    ["しごと", "1952年 セントルイスのワシントン大学、1953年からレーヴィ＝モンタルチーニと研究、1959年からヴァンダービルト大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "人の体は、1つの細胞が分かれてふえ、少しずつちがう種類の細胞になってできていく。細胞がいつ、どれだけふえ、何になるのかは、何が決めているのだろうか。",
      fig: "gf-question",
    },
    {
      title: "どう考えたか",
      body: "1953年から、コーエンはレーヴィ＝モンタルチーニと研究し、1956年に神経をのばす物質（NGF）をとり出した。さらに、ネズミのだ液せんからとったものを生まれたばかりのネズミに注射すると、目が早くひらき、歯が早く生えることに気づいた。これが皮ふなどの細胞をふやす「上皮成長因子（EGF）」だった。",
      fig: "gf-egf",
    },
    {
      title: "どう確かめられたか",
      body: "細胞のふえ方をきめる物質「成長因子」がわかったことで、生まれつきの形の異常、認知症、きずの治りのおそさ、がんなどの理解が進んだ。ノーベル財団の発表は、神経のきずや、皮ふのきずを治すことにも役立つかもしれないと書いている。",
      fig: "gf-use",
    },
  ],
  stories: [
    {
      title: "授業料のいらない大学",
      body: "授業料のいらないブルックリン・カレッジで、生物学と化学の両方を学んだ。化学を生物に使えることに気づいた。",
    },
    {
      title: "5000びきのミミズ",
      body: "1948年までの博士の研究では、大学の芝生からミミズを5000びき以上集め、えさがないときのミミズのからだのはたらきを調べた。",
    },
    {
      title: "研究のお金をためる",
      body: "大学院に行くお金をためるため、牛乳の工場で細菌を調べる仕事をしたことがある。",
    },
  ],
  impact: {
    lead: "成長因子の発見は、細胞がふえるしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "上皮成長因子（EGF）",
        value: "1950年代から",
        note: "皮ふや目の角膜の細胞をふやす成長因子を見つけた。",
        source: {
          label: "NobelPrize.org「Stanley Cohen – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1986/cohen/facts/",
        },
      },
      {
        label: "NGF をとり出す",
        value: "1956年",
        note: "レーヴィ＝モンタルチーニと、神経をのばす物質をとり出した。",
        source: {
          label: "NobelPrize.org「Press release（1986年）」",
          url: "https://www.nobelprize.org/prizes/medicine/1986/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "リータ・レーヴィ＝モンタルチーニ（同じ年に受賞・共同研究）", href: "/learn/nobel/levimontalcini" },
    { label: "高校理科（生物・細胞と発生）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1986年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1986/press-release/",
    },
    {
      label: "NobelPrize.org「Stanley Cohen – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1986/cohen/facts/",
    },
    {
      label: "NobelPrize.org「Stanley Cohen – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1986/cohen/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

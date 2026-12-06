import type { NobelLaureate } from "../types";

// アーサー・コーンバーグ（1959年 生理学・医学賞、半分。のこり半分はオチョア）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1959年の summary）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。海軍の船医だったことは書かない。
// 息子のロジャーの受賞のことは読んだページにないので書かない。
// 写真はアメリカ国立衛生研究所（NIH）の1950年ごろの写真（アメリカ政府の著作物でパブリックドメイン）。

export const KORNBERG: NobelLaureate = {
  id: "kornberg",
  group: "world",
  name: "アーサー・コーンバーグ",
  reading: "あーさー・こーんばーぐ",
  nameEn: "Arthur Kornberg",
  year: 1959,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discovery of the mechanisms in the biological synthesis of ribonucleic acid and deoxyribonucleic acid",
  motivationJa:
    "生物の体の中で RNA と DNA がつくられるしくみの発見に対して（オチョアと半分ずつ）",
  living: false,
  hitokoto:
    "細菌から、DNA をつくる酵素「DNA ポリメラーゼ」を取り出した人。この酵素は、もとの DNA を手本にして、その写しをつくる。",
  photo: {
    src: "/media/nobel/kornberg.jpg",
    width: 280,
    height: 396,
    alt: "白衣にネクタイの男性の白黒の肖像写真。うしろに実験の器具が見える",
    caption: "アーサー・コーンバーグ（1950年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "アメリカ国立衛生研究所（NIH）歴史室",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Arthur_Kornberg_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1918年3月3日、アメリカのニューヨーク（ブルックリン）"],
    ["亡くなった日", "2007年10月26日"],
    ["受賞", "1959年 ノーベル生理学・医学賞（オチョアとともに。半分）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    [
      "学び",
      "1937年 ニューヨーク市立大学、1941年 ロチェスター大学で医学の学位",
    ],
    [
      "しごと",
      "1942〜1953年 アメリカ国立衛生研究所（NIH）、1953年 ワシントン大学（セントルイス）、1959年 スタンフォード大学の生化学科をつくる",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "DNA と RNA は、生き物の遺伝の情報を伝え、体のはたらきを決めている物質だ。コーンバーグは、これらがどうやってつくられるのか、どの酵素がそれを進めるのかに興味をもった。",
      fig: "kornberg-question",
    },
    {
      title: "どう考えたか",
      body: "細菌を調べて、1956年、DNA をつくるときにはたらく酵素「DNA ポリメラーゼ」を取り出すことに成功した。",
      fig: "kornberg-bacteria",
    },
    {
      title: "どう確かめられたか",
      body: "この酵素は、もとの DNA 分子を手本にして、DNA の部品であるヌクレオチドをつなぎ、その DNA の写しをつくる。",
      fig: "kornberg-copy",
    },
  ],
  stories: [
    {
      title: "オチョアのもとで学ぶ",
      body: "1946年、ニューヨーク大学で、のちにいっしょにノーベル賞を受けるオチョアのもとで、酵素の研究を学んだ。1947年には、セントルイスでカール・コリのもとでも学んだ。",
    },
    {
      title: "バイオテクノロジーのもとに",
      body: "biographical によると、こうした酵素は、遺伝子組みかえの技術の発見のもとになり、バイオテクノロジーが大きく広がるきっかけになった。",
    },
    {
      title: "テニスと音楽",
      body: "テニス、旅行、音楽、家族とすごす時間を楽しんだ。3人の息子がいた。",
    },
  ],
  impact: {
    lead: "DNA が手本をもとに写しとられるしくみを、酵素から明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "DNA ポリメラーゼ",
        value: "1956年",
        note: "細菌から、DNA をつくる酵素を取り出した。",
        source: {
          label: "NobelPrize.org「Arthur Kornberg – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1959/kornberg/facts/",
        },
      },
      {
        label: "その後の広がり",
        value: "遺伝子組みかえ",
        note: "こうした酵素が、遺伝子組みかえの技術の発見のもとになった。",
        source: {
          label: "NobelPrize.org「Arthur Kornberg – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1959/kornberg/biographical/",
        },
      },
    ],
    moneyNote:
      "DNA ポリメラーゼの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（遺伝のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・DNAの複製）", href: "/learn/ko-rika" },
    { label: "オチョア（いっしょに受賞・先生）", href: "/learn/nobel/ochoa" },
    {
      label: "カール・コリ（セントルイスでの先生）",
      href: "/learn/nobel/ccori",
    },
    {
      label: "クリック、ワトソン、ウィルキンス（DNAの二重らせん）",
      href: "/learn/nobel/dna",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1959」",
      url: "https://www.nobelprize.org/prizes/medicine/1959/summary/",
    },
    {
      label: "NobelPrize.org「Arthur Kornberg – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1959/kornberg/facts/",
    },
    {
      label: "NobelPrize.org「Arthur Kornberg – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1959/kornberg/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

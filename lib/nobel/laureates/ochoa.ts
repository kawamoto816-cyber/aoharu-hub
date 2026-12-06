import type { NobelLaureate } from "../types";

// セベロ・オチョア（1959年 生理学・医学賞、半分。のこり半分はコーンバーグ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1959年の summary）で確かめた（2026-12-06）。
// 「試験管の中で RNA をつくった」という書き方は読んだページにないので使わない。
// facts にある「はじめは DNA の情報をもとに RNA をつくる酵素と考えられたが、のちにそうではないとわかった」ことも、そのまま書く。
// 亡くなった場所は facts だけなので書かない。アメリカへ移ったことは短い事実だけ書く。
// 写真は AP 通信の1959年以前の報道写真（著作権表示がないためアメリカでパブリックドメイン。撮影者の名前はのっていない）。

export const OCHOA: NobelLaureate = {
  id: "ochoa",
  group: "world",
  name: "セベロ・オチョア",
  reading: "せべろ・おちょあ",
  nameEn: "Severo Ochoa",
  year: 1959,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discovery of the mechanisms in the biological synthesis of ribonucleic acid and deoxyribonucleic acid",
  motivationJa:
    "生物の体の中で RNA と DNA がつくられるしくみの発見に対して（コーンバーグと半分ずつ）",
  living: false,
  hitokoto:
    "細菌を調べて、DNA や RNA の部品（ヌクレオチド）をつなげる酵素を見つけた、スペイン生まれの生化学者。",
  photo: {
    src: "/media/nobel/ochoa.jpg",
    width: 280,
    height: 396,
    alt: "実験室で、白衣を着てガラスのびんを手に持つ男性の白黒写真",
    caption: "セベロ・オチョア（1959年以前）",
    credit: {
      via: "Wikimedia Commons",
      author: "AP通信（撮影者不明）",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Severo_Ochoa_1959.jpg",
    },
  },
  data: [
    ["生まれ", "1905年9月24日、スペインのルアルカ"],
    ["亡くなった日", "1993年11月1日"],
    ["受賞", "1959年 ノーベル生理学・医学賞（コーンバーグとともに。半分）"],
    ["受賞のときの所属", "ニューヨーク大学 医学部（アメリカ）"],
    ["学び", "1929年 マドリード大学の医学部を卒業"],
    [
      "しごと",
      "1929年 ハイデルベルクでマイヤーホフのもとで研究、1938〜1941年 オックスフォード大学、1942年 ニューヨーク大学、1954年 同じ大学の生化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "DNA と RNA は、生き物の遺伝の情報を伝え、体のはたらきを決めている物質だ。けれども、これらがどうやってつくられるのか、どの酵素がそれを進めるのかは、わかっていなかった。",
      fig: "ochoa-question",
    },
    {
      title: "どう考えたか",
      body: "オチョアは、グルンベルグ＝マナゴとともに、細菌を調べた。",
      fig: "ochoa-bacteria",
    },
    {
      title: "どう確かめられたか",
      body: "1955年、RNA や DNA の部品であるヌクレオチドをつなげることができる酵素を見つけた。はじめは、DNA の情報をもとに RNA をつくる酵素だと考えられたが、のちにそうではないとわかった。それでも、この酵素にはほかの大切なはたらきがあった。",
      fig: "ochoa-enzyme",
    },
  ],
  stories: [
    {
      title: "カハールの本にひかれて",
      body: "スペインの神経学者ラモン・イ・カハールの書いたものを読んで、生物学に心をひかれた。",
    },
    {
      title: "ヨーロッパの研究所をめぐる",
      body: "マドリードで医学を学んだあと、ドイツのハイデルベルク、ロンドン、イギリスのプリマス、オックスフォードの研究所で研究を重ねた。",
    },
    {
      title: "アメリカで研究を続ける",
      body: "1941年にアメリカへわたり、セントルイスでコリ夫妻とともに研究した。その後ニューヨーク大学に移り、1956年にアメリカの市民になった。",
    },
  ],
  impact: {
    lead: "DNA や RNA がどうつくられるかを、酵素から調べる道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "部品をつなげる酵素",
        value: "1955年",
        note: "細菌の研究から、ヌクレオチドをつなげる酵素を見つけた。",
        source: {
          label: "NobelPrize.org「Severo Ochoa – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1959/ochoa/facts/",
        },
      },
      {
        label: "研究したテーマ",
        value: "核酸のつくられ方など",
        note: "ビタミン B1、遺伝暗号、クエン酸回路の酵素なども研究した。",
        source: {
          label: "NobelPrize.org「Severo Ochoa – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1959/ochoa/biographical/",
        },
      },
    ],
    moneyNote:
      "核酸がつくられるしくみの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（遺伝のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・DNAとRNA）", href: "/learn/ko-rika" },
    {
      label: "マイヤーホフ（ハイデルベルクでの先生）",
      href: "/learn/nobel/meyerhof",
    },
    {
      label: "ラモン・イ・カハール（生物学にひかれたきっかけ）",
      href: "/learn/nobel/cajal",
    },
    {
      label: "カール・コリ（セントルイスでいっしょに研究）",
      href: "/learn/nobel/ccori",
    },
    { label: "クレブス（クエン酸回路）", href: "/learn/nobel/krebs" },
    { label: "トッド（DNA・RNAの部品）", href: "/learn/nobel/todd" },
    { label: "コーンバーグ（いっしょに受賞）", href: "/learn/nobel/kornberg" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1959」",
      url: "https://www.nobelprize.org/prizes/medicine/1959/summary/",
    },
    {
      label: "NobelPrize.org「Severo Ochoa – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1959/ochoa/facts/",
    },
    {
      label: "NobelPrize.org「Severo Ochoa – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1959/ochoa/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

import type { NobelLaureate } from "../types";

// ジョン・ケンドリュー（1962年 化学賞、半分。のこり半分はペルーツ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-06）。
// クジラのこと、重原子の方法は読んだページにないので書かない。戦争中のしごと、国防のしごとは書かない。
// 亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const KENDREW: NobelLaureate = {
  id: "kendrew",
  group: "world",
  name: "ジョン・ケンドリュー",
  reading: "じょん・けんどりゅー",
  nameEn: "John Cowdery Kendrew",
  year: 1962,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for their studies of the structures of globular proteins",
  motivationJa: "球状のタンパク質の構造の研究に対して（ペルーツと半分ずつ）",
  living: false,
  hitokoto:
    "筋肉で酸素をたくわえるタンパク質「ミオグロビン」の原子のならびを、X 線で、世界ではじめて明らかにした人。",
  data: [
    ["生まれ", "1917年3月24日、イギリスのオックスフォード"],
    ["亡くなった日", "1997年8月23日"],
    ["受賞", "1962年 ノーベル化学賞（ペルーツとともに。半分）"],
    [
      "受賞のときの所属",
      "医学研究会議（MRC）分子生物学研究所（イギリスのケンブリッジ）",
    ],
    [
      "学び",
      "1939年 ケンブリッジ大学トリニティ・カレッジで化学を卒業、1949年 博士",
    ],
    [
      "しごと",
      "1946年 ケンブリッジでペルーツと研究、1954年 ロンドンの王立研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ミオグロビンは、筋肉の細胞で酸素をたくわえるタンパク質だ。けれども、タンパク質の原子がどうならんでいるのかは、だれも明らかにできていなかった。",
      fig: "kendrew-question",
    },
    {
      title: "どう考えたか",
      body: "結晶に X 線を当てると、模様ができる。その模様を写真にとって調べれば、結晶をつくる分子の形がわかる。ケンドリューは、この方法でミオグロビンを調べた。1957年に立体の模型をつくり、1960年にはほぼ全体の構造を明らかにした。",
      fig: "kendrew-steps",
    },
    {
      title: "どう確かめられたか",
      body: "facts によると、1957年、ケンドリューは、タンパク質の原子の構造を明らかにした世界ではじめての人になった。",
      fig: "kendrew-first",
    },
  ],
  stories: [
    {
      title: "美術史家の母",
      body: "母は美術史家で、長くイタリアのフィレンツェに住んでいた。父はオックスフォード大学で気候学を教えた。",
    },
    {
      title: "バナールとポーリングにひかれて",
      body: "しだいに生物に興味をもつようになり、とくにバナールとポーリングのえいきょうで、タンパク質の構造を研究しようと決めた。",
    },
    {
      title: "音楽とイタリア",
      body: "楽しみは、音楽、美術史（とくにイタリアの美術）、イタリアを旅することだった。",
    },
  ],
  impact: {
    lead: "タンパク質の原子のならびを明らかにする道を、はじめて開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "タンパク質の原子の構造",
        value: "1957年",
        note: "ミオグロビンで、世界ではじめて明らかにした。",
        source: {
          label: "NobelPrize.org「John C. Kendrew – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1962/kendrew/facts/",
        },
      },
      {
        label: "ほぼ全体の構造",
        value: "1960年",
        note: "ミオグロビンのほぼ全体の構造を明らかにした。",
        source: {
          label: "NobelPrize.org「John C. Kendrew – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1962/kendrew/biographical/",
        },
      },
    ],
    moneyNote:
      "タンパク質の構造の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（からだのしくみ・筋肉）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・タンパク質）", href: "/learn/ko-rika" },
    {
      label: "ペルーツ（いっしょに受賞・ヘモグロビン）",
      href: "/learn/nobel/perutz",
    },
    { label: "ポーリング（タンパク質の構造）", href: "/learn/nobel/pauling" },
    {
      label: "ドロシー・ホジキン（X 線で分子の形を調べた）",
      href: "/learn/nobel/dhodgkin",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「John C. Kendrew – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1962/kendrew/facts/",
    },
    {
      label: "NobelPrize.org「John C. Kendrew – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1962/kendrew/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

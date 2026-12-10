import type { NobelLaureate } from "../types";

// ダニエル・ネイサンズ（1978年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1978年 生理学・医学賞のネイサンズの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。家族のことは書かない。

export const NATHANS: NobelLaureate = {
  id: "nathans",
  group: "world",
  name: "ダニエル・ネイサンズ",
  reading: "だにえる・ねいさんず",
  nameEn: "Daniel Nathans",
  year: 1978,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of restriction enzymes and their application to problems of molecular genetics",
  motivationJa:
    "制限酵素の発見と、それを分子遺伝学の問題に使ったことに対して（ヴェルナー・アーバー、ハミルトン・スミスと3人で受賞）",
  living: false,
  hitokoto:
    "いろいろな制限酵素で、あるウイルスの DNA を切り分けて調べ、そのウイルスの遺伝子の地図をつくった人。",
  data: [
    ["生まれ", "1928年10月30日、アメリカのデラウェア州ウィルミントン"],
    ["亡くなった日", "1999年11月16日、アメリカのメリーランド州ボルティモア"],
    ["受賞", "1978年 ノーベル生理学・医学賞（アーバー、スミスと3分の1ずつ）"],
    ["受賞のときの所属", "ジョンズ・ホプキンス大学 医学部（アメリカ）"],
    [
      "学び",
      "1950年 デラウェア大学 卒業（化学）、1954年 ワシントン大学で医学の学位",
    ],
    [
      "しごと",
      "1959〜62年 ロックフェラー研究所、1962年からジョンズ・ホプキンス大学 医学部（1972年から微生物学教室の長）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "アーバーが制限酵素を見つけた。では、この道具を使って、遺伝子のことをどう調べればよいのだろうか。",
      fig: "rz-long",
    },
    {
      title: "どう考えたか",
      body: "ネイサンズは、いろいろな種類の制限酵素で、SV40 というウイルスの DNA を切り、その切れはしを調べた。",
      fig: "rz-cut",
    },
    {
      title: "どう確かめられたか",
      body: "切れはしを調べることで、そのウイルスの遺伝子の地図（どこに何があるか）をつくることができた。",
      fig: "rz-use",
    },
  ],
  stories: [
    {
      title: "化学と、哲学と文学",
      body: "デラウェア大学では化学を学び、哲学や文学も学んだ。",
    },
    {
      title: "医師から研究者へ",
      body: "医学の学位をとって病院でつとめたあと、ロックフェラー研究所で研究を始めた。",
    },
    {
      title: "スミスからの知らせ",
      body: "1969年に、同じ大学のハミルトン・スミスから、制限酵素についての知らせを受けとった。",
    },
  ],
  impact: {
    lead: "制限酵素は、DNA を決まった場所で切る道具として、遺伝子の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ウイルスの遺伝子の地図",
        value: "1978年に受賞",
        note: "制限酵素で SV40 ウイルスの DNA を切り分け、遺伝子の地図をつくった。",
        source: {
          label: "NobelPrize.org「Daniel Nathans – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1978/nathans/facts/",
        },
      },
      {
        label: "ジョンズ・ホプキンス大学",
        value: "1962年から",
        note: "医学部で研究し、のちに微生物学教室の長をつとめた。",
        source: {
          label: "NobelPrize.org「Daniel Nathans – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1978/nathans/biographical/",
        },
      },
    ],
    moneyNote:
      "遺伝子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ヴェルナー・アーバー（同じ年に受賞）",
      href: "/learn/nobel/arber",
    },
    {
      label: "ハミルトン・スミス（同じ年に受賞・同じ大学）",
      href: "/learn/nobel/hsmith",
    },
    { label: "高校理科（生物・遺伝子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1978」",
      url: "https://www.nobelprize.org/prizes/medicine/1978/summary/",
    },
    {
      label: "NobelPrize.org「Daniel Nathans – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1978/nathans/facts/",
    },
    {
      label: "NobelPrize.org「Daniel Nathans – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1978/nathans/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

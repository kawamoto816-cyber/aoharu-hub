import type { NobelLaureate } from "../types";

// アルフレッド・ハーシー（1969年 生理学・医学賞、3分の1。デルブリュック、ルリアとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1969年の summary）で確かめた（2026-12-07）。
// 1952年のマーサ・チェイスとの研究は facts のことば。「ハーシー・チェイスの実験」という名前は読んだページにないので書かない。
// 家族のことは書かない。亡くなった場所は facts だけなので書かない。図の1・2枚目はデルブリュックのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const HERSHEY: NobelLaureate = {
  id: "hershey",
  group: "world",
  name: "アルフレッド・ハーシー",
  reading: "あるふれっど・はーしー",
  nameEn: "Alfred D. Hershey",
  year: 1969,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the replication mechanism and the genetic structure of viruses",
  motivationJa:
    "ウイルスがふえるしくみと、ウイルスの遺伝のつくりについての発見に対して（デルブリュック、ルリアとともに）",
  living: false,
  hitokoto:
    "1952年、マーサ・チェイスとともに、ファージから細菌へ DNA がわたることを示し、DNA が遺伝の情報をになうことを確かめた、アメリカの科学者。",
  data: [
    ["生まれ", "1908年12月4日、アメリカのオーウォッソ（ミシガン州）"],
    ["亡くなった日", "1997年5月22日"],
    ["受賞", "1969年 ノーベル生理学・医学賞（3分の1）"],
    [
      "受賞のときの所属",
      "カーネギー研究所（アメリカ・ニューヨーク州ロングアイランド）",
    ],
    ["学び", "ミシガン州立カレッジで、1930年 卒業、1934年 博士"],
    [
      "しごと",
      "1934〜1950年 ワシントン大学医学部、1950年 カーネギー研究所の遺伝学部門、1962年 遺伝学研究部門の長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "バクテリオファージ（ファージ）は、細菌にとりついて自分の遺伝物質を細菌の中に入れるウイルスである。すると細菌の中で、新しいファージがどんどんつくられる。",
      fig: "delbruck-phage",
    },
    {
      title: "どう考えたか",
      body: "デルブリュック、ルリア、ハーシーは、ファージの研究に、遺伝の考え方と統計の方法をもちこみ、遺伝の答えの出ていない問題に新しい光をあてた。",
      fig: "delbruck-stats",
    },
    {
      title: "どう確かめられたか",
      body: "1952年、ハーシーとマーサ・チェイスは、ファージから細菌へ DNA がわたることを示した。これで、DNA が遺伝の情報をになうものだと確かめられた。",
      fig: "hershey-dna",
    },
  ],
  stories: [
    {
      title: "ミシガンで学ぶ",
      body: "ミシガン州のオーウォッソで生まれ、ミシガン州立カレッジで学んで、1934年に博士になった。",
    },
    {
      title: "コールド・スプリング・ハーバーへ",
      body: "1950年から、ニューヨーク州のコールド・スプリング・ハーバーにあるカーネギー研究所の遺伝学部門で研究した。",
    },
    {
      title: "1965年の賞",
      body: "1965年、アメリカ科学アカデミーのキンバー遺伝学賞を受けた。",
    },
  ],
  impact: {
    lead: "遺伝の情報をになうのが DNA だと確かめました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "DNA がわたる",
        value: "1952年",
        note: "ファージから細菌へ DNA がわたることを、マーサ・チェイスとともに示した。",
        source: {
          label: "NobelPrize.org「Alfred D. Hershey – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1969/hershey/facts/",
        },
      },
      {
        label: "遺伝の情報をになうもの",
        value: "DNA",
        note: "この発見で、DNA が遺伝の情報をになうことが確かめられた。",
        source: {
          label: "NobelPrize.org「Alfred D. Hershey – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1969/hershey/facts/",
        },
      },
    ],
    moneyNote:
      "ウイルスの遺伝の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（遺伝のしくみ・DNA）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝情報とウイルス）", href: "/learn/ko-rika" },
    { label: "デルブリュック（同じ年に受賞）", href: "/learn/nobel/delbruck" },
    { label: "ルリア（同じ年に受賞）", href: "/learn/nobel/luria" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1969」",
      url: "https://www.nobelprize.org/prizes/medicine/1969/summary/",
    },
    {
      label: "NobelPrize.org「Alfred D. Hershey – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1969/hershey/facts/",
    },
    {
      label: "NobelPrize.org「Alfred D. Hershey – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1969/hershey/biographical/",
    },
  ],
  checkedAt: "2026-12-07",
};

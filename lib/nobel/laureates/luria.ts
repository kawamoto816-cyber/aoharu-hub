import type { NobelLaureate } from "../types";

// サルバドール・ルリア（1969年 生理学・医学賞、3分の1。デルブリュック、ハーシーとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1969年の summary）で確かめた（2026-12-08）。
// 1943年の結果は facts のことば。biographical は経歴と賞だけで、研究の説明はない。
// 家族のことは書かない。アメリカの国籍は1947年からという事実だけ短く書く。
// 亡くなった場所は facts だけなので書かない。図はすべてデルブリュックのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const LURIA: NobelLaureate = {
  id: "luria",
  group: "world",
  name: "サルバドール・ルリア",
  reading: "さるばどーる・るりあ",
  nameEn: "Salvador E. Luria",
  year: 1969,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the replication mechanism and the genetic structure of viruses",
  motivationJa:
    "ウイルスがふえるしくみと、ウイルスの遺伝のつくりについての発見に対して（デルブリュック、ハーシーとともに）",
  living: false,
  hitokoto:
    "1943年、デルブリュックとともに、細菌も突然変異によって変わっていくことを統計の調べ方で示した、イタリア生まれの科学者。",
  data: [
    ["生まれ", "1912年8月13日、イタリアのトリノ"],
    ["亡くなった日", "1991年2月6日"],
    ["受賞", "1969年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（アメリカ）"],
    ["学び", "1935年 トリノ大学で医学を修める（最優等）"],
    [
      "しごと",
      "1938〜1940年 パリのラジウム研究所、1943〜1950年 インディアナ大学、1950年 イリノイ大学、1959年から マサチューセッツ工科大学",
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
      body: "ルリア、デルブリュック、ハーシーは、ファージの研究に、遺伝の考え方と統計の方法をもちこみ、遺伝の答えの出ていない問題に新しい光をあてた。",
      fig: "delbruck-stats",
    },
    {
      title: "どう確かめられたか",
      body: "1943年、ルリアとデルブリュックは統計の調べ方で、細菌も、もっと複雑な生き物と同じように、突然変異によって変わっていくことを示した。",
      fig: "delbruck-mutation",
    },
  ],
  stories: [
    {
      title: "医学から研究へ",
      body: "1929年にトリノ大学で医学を学びはじめ、1935年に最優等で修めた。",
    },
    {
      title: "2度のパリ",
      body: "1938〜1940年にパリのラジウム研究所で研究し、1963〜1964年にはパリのパスツール研究所でふたたび研究した。",
    },
    {
      title: "学会の会長",
      body: "1967〜1968年、アメリカ微生物学会の会長をつとめた。1947年からアメリカの国籍をもっていた。",
    },
  ],
  impact: {
    lead: "細菌の遺伝を、統計の方法で調べる道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "細菌の突然変異",
        value: "1943年",
        note: "細菌も突然変異で変わっていくことを、デルブリュックと統計で示した。",
        source: {
          label: "NobelPrize.org「Salvador E. Luria – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1969/luria/facts/",
        },
      },
      {
        label: "マサチューセッツ工科大学",
        value: "1959年から",
        note: "微生物学、のちに生物学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Salvador E. Luria – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1969/luria/biographical/",
        },
      },
    ],
    moneyNote:
      "ウイルスの遺伝の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "フィリップ・シャープ（MIT にまねかれた）", href: "/learn/nobel/psharp" },
    { label: "中学理科（遺伝のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝情報とウイルス）", href: "/learn/ko-rika" },
    { label: "デルブリュック（同じ年に受賞）", href: "/learn/nobel/delbruck" },
    { label: "ハーシー（同じ年に受賞）", href: "/learn/nobel/hershey" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1969」",
      url: "https://www.nobelprize.org/prizes/medicine/1969/summary/",
    },
    {
      label: "NobelPrize.org「Salvador E. Luria – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1969/luria/facts/",
    },
    {
      label: "NobelPrize.org「Salvador E. Luria – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1969/luria/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};

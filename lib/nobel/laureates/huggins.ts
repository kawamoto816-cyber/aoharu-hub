import type { NobelLaureate } from "../types";

// チャールズ・ハギンズ（1966年 生理学・医学賞、半分。のこり半分はラウス）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1966年の summary）で確かめた（2026-12-06）。
// 手術の方法のくわしいことは書かず、「男性ホルモンがつくられるのをおさえる」とだけ書く。治る・助かるなどの効果は書かない。
// 亡くなった場所は facts だけなので書かない。図の1枚目はラウスのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const HUGGINS: NobelLaureate = {
  id: "huggins",
  group: "world",
  name: "チャールズ・ハギンズ",
  reading: "ちゃーるず・はぎんず",
  nameEn: "Charles Brenton Huggins",
  year: 1966,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for his discoveries concerning hormonal treatment of prostatic cancer",
  motivationJa:
    "前立腺がんの、ホルモンを使った治療についての発見に対して（ラウスと半分ずつ）",
  living: false,
  hitokoto:
    "前立腺がんの進み方が、ホルモンによって変わることを示した、カナダ生まれのアメリカの医師・研究者。",
  data: [
    ["生まれ", "1901年9月22日、カナダのハリファックス"],
    ["亡くなった日", "1997年1月12日"],
    ["受賞", "1966年 ノーベル生理学・医学賞（ラウスとともに。半分）"],
    ["受賞のときの所属", "シカゴ大学 ベン・メイがん研究所（アメリカ）"],
    ["学び", "1920年 アカディア大学を卒業、1924年 ハーバード大学で医学の学位"],
    [
      "しごと",
      "1927年から シカゴ大学、1936年 外科の教授、1951年から ベン・メイがん研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "がんでは、細胞がふつうの決まりをこえてふえていく。前立腺がんは、よく見られるがんの1つである。",
      fig: "rous-cell",
    },
    {
      title: "どう考えたか",
      body: "1940年ごろ、ハギンズは、この病気の進み方が、ホルモンによって変わることを示した。",
      fig: "huggins-hormone",
    },
    {
      title: "どう確かめられたか",
      body: "男性ホルモンがつくられるのをおさえたり、女性ホルモンを加えたりすると、がんの進み方をおさえることができた。ホルモンを使った治療は、すぐに広まった。",
      fig: "huggins-balance",
    },
  ],
  stories: [
    {
      title: "薬剤師の子",
      body: "父は薬剤師だった。",
    },
    {
      title: "シカゴ大学ひとすじ",
      body: "1927年から、ずっとシカゴ大学で教え、研究した。",
    },
    {
      title: "乳がんの研究も",
      body: "前立腺がんだけでなく、乳がんのホルモンを使った治療も開発した。",
    },
  ],
  impact: {
    lead: "がんの進み方がホルモンで変わることを示し、ホルモンを使った治療につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ホルモンとがん",
        value: "1940年ごろ",
        note: "前立腺がんの進み方がホルモンで変わることを示した。",
        source: {
          label: "NobelPrize.org「Charles B. Huggins – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1966/huggins/facts/",
        },
      },
      {
        label: "ホルモンを使った治療",
        value: "すぐに広まった",
        note: "前立腺がんのホルモンを使った治療は、すぐに広まった。",
        source: {
          label: "NobelPrize.org「Charles B. Huggins – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1966/huggins/facts/",
        },
      },
    ],
    moneyNote:
      "がんのホルモン治療の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・ホルモン）", href: "/learn/ko-rika" },
    { label: "ラウス（同じ年に受賞）", href: "/learn/nobel/rous" },
    {
      label: "ブーテナント（性ホルモンの研究）",
      href: "/learn/nobel/butenandt",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1966」",
      url: "https://www.nobelprize.org/prizes/medicine/1966/summary/",
    },
    {
      label: "NobelPrize.org「Charles B. Huggins – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1966/huggins/facts/",
    },
    {
      label: "NobelPrize.org「Charles B. Huggins – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1966/huggins/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

import type { NobelLaureate } from "../types";

// ギュンター・ブローベル（1999年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1999年 生理学・医学賞の press release、ギュンター・ブローベルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const BLOBEL: NobelLaureate = {
  id: "blobel",
  group: "world",
  name: "ギュンター・ブローベル",
  reading: "ぎゅんたー・ぶろーべる",
  nameEn: "Günter Blobel",
  year: 1999,
  field: "medicine",
  share: 1,
  motivationEn:
    "for the discovery that proteins have intrinsic signals that govern their transport and localization in the cell",
  motivationJa:
    "たんぱく質には、細胞の中での運ばれ方と行き先を決める信号が組みこまれていることを発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "たんぱく質には行き先を示す「住所の札」がついていることを見つけた医学者。音楽が大すきで、教会でバッハの曲を歌った。",
  data: [
    ["生まれ", "1936年5月21日、ドイツのワルタースドルフ（いまのポーランドのニェゴスワビツェ）"],
    ["亡くなった日", "2018年2月18日、アメリカのニューヨーク"],
    ["受賞", "1999年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "ロックフェラー大学、ハワード・ヒューズ医学研究所（アメリカのニューヨーク）"],
    ["学び", "1960年 テュービンゲン大学で医学の学位、1966年 アメリカのウィスコンシン大学で博士"],
    ["しごと", "1966年からロックフェラー大学（パラーデの研究室）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中では、たくさんのたんぱく質がつくられ、それぞれ決まった場所へ運ばれてはたらく。でも、たんぱく質がどうやって行き先を知るのかはわかっていなかった。",
      fig: "signal-question",
    },
    {
      title: "どう考えたか",
      body: "1971年、ブローベルは、たんぱく質には行き先を示す「住所の札（郵便番号）」のような信号が、はじめから組みこまれているという考え（シグナル仮説）を出した。1975年にはそのしくみの段階を、1980年には仕分けの一般的なしくみをまとめた。",
      fig: "signal-tag",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、信号のまちがいで起こる病気の理解、細胞を「たんぱく質の工場」にしてくすりをつくること、細胞の決まった場所にとどくくすりの設計などに役立つと書いている。",
      fig: "signal-use",
    },
  ],
  stories: [
    {
      title: "バッハを歌う",
      body: "フライベルクの大聖堂で、バッハの「マタイ受難曲」の合唱に参加した。",
    },
    {
      title: "研究の道へ",
      body: "病院で患者さんをみるより、医学のまだ解かれていない問題のほうがおもしろいと感じ、研究の道を選んだ。",
    },
    {
      title: "研究の土台",
      body: "1945年にロックフェラー研究所で、電子顕微鏡で細胞の中の小胞体が見つかったことを、自分の研究の土台だとしている。",
    },
  ],
  impact: {
    lead: "たんぱく質の「住所の札」の発見は、細胞のしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "シグナル仮説",
        value: "1971年",
        note: "たんぱく質に行き先を示す信号がついているという考えを出した。",
        source: {
          label: "NobelPrize.org「Press release（1999年10月11日）」",
          url: "https://www.nobelprize.org/prizes/medicine/1999/press-release/",
        },
      },
      {
        label: "仕分けのしくみ",
        value: "1980年",
        note: "たんぱく質の仕分けの一般的なしくみをまとめた。",
        source: {
          label: "NobelPrize.org「Press release（1999年10月11日）」",
          url: "https://www.nobelprize.org/prizes/medicine/1999/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョージ・パラーデ（研究の先生）", href: "/learn/nobel/palade" },
    { label: "アルベール・クロード（細胞の中を調べる）", href: "/learn/nobel/claude" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1999年10月11日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1999/press-release/",
    },
    {
      label: "NobelPrize.org「Günter Blobel – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1999/blobel/facts/",
    },
    {
      label: "NobelPrize.org「Günter Blobel – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1999/blobel/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

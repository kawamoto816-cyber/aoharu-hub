import type { NobelLaureate } from "../types";

// マイケル・ビショップ（1989年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1989年 生理学・医学賞の press release、マイケル・ビショップの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const BISHOP: NobelLaureate = {
  id: "bishop",
  group: "world",
  name: "マイケル・ビショップ",
  reading: "まいける・びしょっぷ",
  nameEn: "J. Michael Bishop",
  year: 1989,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discovery of the cellular origin of retroviral oncogenes",
  motivationJa:
    "ウイルスのがん遺伝子が、もともとふつうの細胞から来ていることを発見したことに対して（ハロルド・ヴァーマスと2分の1ずつ）",
  living: false,
  hitokoto:
    "ヴァーマスといっしょに、がんをおこすウイルスの遺伝子が、もとはふつうの細胞の遺伝子だったことを見つけた人。音楽が大すき。",
  data: [
    ["生まれ", "1936年2月22日、アメリカのペンシルベニア州ヨーク"],
    ["亡くなった日", "2026年3月20日、アメリカのカリフォルニア州サンフランシスコ"],
    ["受賞", "1989年 ノーベル生理学・医学賞（ヴァーマスと2分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学サンフランシスコ校 医学部（アメリカ）"],
    ["学び", "ゲティスバーグ大学（化学）、ハーバード大学医学部"],
    ["しごと", "アメリカ国立衛生研究所、ドイツのハンブルクをへて、1968年からカリフォルニア大学サンフランシスコ校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ウイルスの中には、生き物にがんをおこすものがある。そのウイルスは、がんをおこす遺伝子（がん遺伝子）をもっている。では、この遺伝子は、もともとどこから来たのだろうか。",
      fig: "onc-question",
    },
    {
      title: "どう考えたか",
      body: "1970年代のなかごろ、ビショップとヴァーマスは、がんをおこすウイルスの遺伝子とにたものを探す道具（プローブ）をつくった。すると、いろいろな生き物のふつうの細胞の中にも、にた遺伝子があることがわかった。",
      fig: "onc-probe",
    },
    {
      title: "どう確かめられたか",
      body: "ウイルスのがん遺伝子は、もともとふつうの細胞の遺伝子で、ウイルスが取りこんで運んでいたのだった。この発見で、がんは、体の中の自分の遺伝子がかわることでおこることがあるとわかり、がんのしくみの理解が大きく進んだ。",
      fig: "onc-cell",
    },
  ],
  stories: [
    {
      title: "ピアノとオルガンと歌",
      body: "ペンシルベニアのいなかで育ち、ピアノ、オルガン、歌をならい、音楽をずっと好きになった。",
    },
    {
      title: "お医者さんの友だち",
      body: "10代のころ、近くのお医者さんと仲よくなり、医学と人の体に興味をもった。",
    },
    {
      title: "ウイルスの授業",
      body: "医学部の3年生のとき、動物のウイルスの授業をとり、それが研究の道へのきっかけになった。",
    },
  ],
  impact: {
    lead: "がん遺伝子がふつうの細胞から来たことがわかり、がんの研究が大きくかわりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "がん遺伝子のもと",
        value: "1970年代のなかごろ",
        note: "ウイルスのがん遺伝子が、ふつうの細胞の遺伝子から来たことを示した。",
        source: {
          label: "NobelPrize.org「J. Michael Bishop – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1989/bishop/facts/",
        },
      },
      {
        label: "カリフォルニア大学サンフランシスコ校",
        value: "1968年から",
        note: "教授として研究し、のちに大学の学長もつとめた。",
        source: {
          label: "NobelPrize.org「J. Michael Bishop – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1989/bishop/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ハロルド・ヴァーマス（同じ年に受賞・共同研究）", href: "/learn/nobel/varmus" },
    { label: "ペイトン・ラウス（がんをおこすウイルスの発見）", href: "/learn/nobel/rous" },
    { label: "高校理科（生物・遺伝子とそのはたらき）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1989年10月9日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1989/press-release/",
    },
    {
      label: "NobelPrize.org「J. Michael Bishop – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1989/bishop/facts/",
    },
    {
      label: "NobelPrize.org「J. Michael Bishop – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1989/bishop/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

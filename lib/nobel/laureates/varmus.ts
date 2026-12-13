import type { NobelLaureate } from "../types";

// ハロルド・ヴァーマス（1989年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1989年 生理学・医学賞の press release、ハロルド・ヴァーマスの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const VARMUS: NobelLaureate = {
  id: "varmus",
  group: "world",
  name: "ハロルド・ヴァーマス",
  reading: "はろるど・ゔぁーます",
  nameEn: "Harold E. Varmus",
  year: 1989,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discovery of the cellular origin of retroviral oncogenes",
  motivationJa:
    "ウイルスのがん遺伝子が、もともとふつうの細胞から来ていることを発見したことに対して（マイケル・ビショップと2分の1ずつ）",
  living: true,
  hitokoto:
    "ビショップといっしょに、がん遺伝子がふつうの細胞から来たことを見つけた人。大学では文学を学び、大学新聞の編集もした。",
  data: [
    ["生まれ", "1939年12月18日、アメリカのニューヨーク州オーシャンサイド"],
    ["受賞", "1989年 ノーベル生理学・医学賞（ビショップと2分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学サンフランシスコ校 医学部（アメリカ）"],
    ["学び", "1957年からアマースト大学、ハーバード大学の大学院（英文学）、コロンビア大学医学部"],
    ["しごと", "アメリカ国立衛生研究所をへて、1970年からカリフォルニア大学サンフランシスコ校でビショップと研究（1979年 教授）"],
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
      title: "本が大すき",
      body: "ニューヨークで育ち、チームのスポーツより本を読むほうが好きだった。",
    },
    {
      title: "科学から文学へ",
      body: "アマースト大学では医者をめざしていたが、勉強は哲学、そして英文学へとうつった。大学新聞の編集長もつとめた。",
    },
    {
      title: "医学部で基礎の科学へ",
      body: "コロンビア大学医学部の先生たちの講義にひかれ、基礎の科学の研究に進んだ。",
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
          label: "NobelPrize.org「Harold E. Varmus – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1989/varmus/facts/",
        },
      },
      {
        label: "ビショップとの研究",
        value: "1970年から",
        note: "カリフォルニア大学サンフランシスコ校で、ビショップと共同研究を始めた。",
        source: {
          label: "NobelPrize.org「Harold E. Varmus – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1989/varmus/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マイケル・ビショップ（同じ年に受賞・共同研究）", href: "/learn/nobel/bishop" },
    { label: "ペイトン・ラウス（がんをおこすウイルスの発見）", href: "/learn/nobel/rous" },
    { label: "高校理科（生物・遺伝子とそのはたらき）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1989年10月9日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1989/press-release/",
    },
    {
      label: "NobelPrize.org「Harold E. Varmus – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1989/varmus/facts/",
    },
    {
      label: "NobelPrize.org「Harold E. Varmus – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1989/varmus/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

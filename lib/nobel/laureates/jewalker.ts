import type { NobelLaureate } from "../types";

// ジョン・ウォーカー（1997年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1997年 化学賞の press release、ジョン・ウォーカーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const JEWALKER: NobelLaureate = {
  id: "jewalker",
  group: "world",
  name: "ジョン・ウォーカー",
  reading: "じょん・うぉーかー",
  nameEn: "John E. Walker",
  year: 1997,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for their elucidation of the enzymatic mechanism underlying the synthesis of adenosine triphosphate (ATP)",
  motivationJa:
    "エネルギーのもと ATP をつくる酵素のしくみを明らかにしたことに対して（ポール・ボイヤーと4分の1ずつ。残りの2分の1はイェンス・スコウ）",
  living: true,
  hitokoto:
    "X 線を使って、ATP をつくる酵素の立体の形を明らかにした生化学者。学校ではサッカーとクリケットのキャプテンだった。",
  data: [
    ["生まれ", "1941年1月7日、イギリスのハリファックス"],
    ["受賞", "1997年 ノーベル化学賞（ボイヤーと4分の1ずつ）"],
    ["受賞のときの所属", "MRC分子生物学研究所（イギリスのケンブリッジ）"],
    ["学び", "1964年 オックスフォード大学（化学）、1969年 同大学で博士"],
    ["しごと", "1969〜71年 アメリカのウィスコンシン大学、1971〜74年 フランスの研究所、1974年からケンブリッジのMRC分子生物学研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物はみな、ATP という分子でエネルギーをたくわえ、運ぶ。光合成や呼吸でできた水素イオンの流れを使って、ATP をつくる酵素（ATP 合成酵素）がはたらく。でも、その酵素がどうやって ATP をつくるのかはわかっていなかった。",
      fig: "pmitchell-atp",
    },
    {
      title: "どう考えたか",
      body: "1974年ごろ、ボイヤーは、酵素の一部がくるくる回ることで ATP がつくられるという考えを出した。",
      fig: "atp-rotate",
    },
    {
      title: "どう確かめられたか",
      body: "1994年、ウォーカーは X 線で酵素の立体の形を明らかにし、ボイヤーの考えが正しいことを確かめた。",
      fig: "atp-structure",
    },
  ],
  stories: [
    {
      title: "サッカーとクリケット",
      body: "スポーツが大すきで、学校ではサッカーとクリケットのキャプテンをつとめた。",
    },
    {
      title: "テレビの番組から",
      body: "ケンドルーの分子生物学のテレビ番組を見て、もっと学びたいと思った。",
    },
    {
      title: "サンガーのさそい",
      body: "1974年、会議の夕食でサンガーのとなりにすわり、イギリスにもどって研究しないかとさそわれ、すぐにとびついた。",
    },
  ],
  impact: {
    lead: "ATP をつくる酵素のしくみがわかり、生き物のエネルギーの理解が深まりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "酵素の立体の形",
        value: "1994年",
        note: "X 線で ATP をつくる酵素の形を明らかにし、ボイヤーの考えを確かめた。",
        source: {
          label: "NobelPrize.org「John E. Walker – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1997/walker/facts/",
        },
      },
      {
        label: "MRC分子生物学研究所",
        value: "1974年から",
        note: "ケンブリッジの研究所で研究をつづけた。",
        source: {
          label: "NobelPrize.org「John E. Walker – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1997/walker/biographical/",
        },
      },
    ],
    moneyNote:
      "生化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ポール・ボイヤー（同じ年に受賞）", href: "/learn/nobel/pdboyer" },
    { label: "イェンス・スコウ（同じ年に受賞）", href: "/learn/nobel/skou" },
    { label: "ジョン・ケンドルー（テレビ番組で知った）", href: "/learn/nobel/kendrew" },
    { label: "フレデリック・サンガー（さそってくれた）", href: "/learn/nobel/sanger" },
    { label: "高校理科（生物・代謝とエネルギー）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1997年10月15日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1997/press-release/",
    },
    {
      label: "NobelPrize.org「John E. Walker – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1997/walker/facts/",
    },
    {
      label: "NobelPrize.org「John E. Walker – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1997/walker/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

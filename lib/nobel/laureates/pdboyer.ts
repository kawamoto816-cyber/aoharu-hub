import type { NobelLaureate } from "../types";

// ポール・ボイヤー（1997年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1997年 化学賞の press release、ポール・ボイヤーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const PDBOYER: NobelLaureate = {
  id: "pdboyer",
  group: "world",
  name: "ポール・ボイヤー",
  reading: "ぽーる・ぼいやー",
  nameEn: "Paul D. Boyer",
  year: 1997,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for their elucidation of the enzymatic mechanism underlying the synthesis of adenosine triphosphate (ATP)",
  motivationJa:
    "エネルギーのもと ATP をつくる酵素のしくみを明らかにしたことに対して（ジョン・ウォーカーと4分の1ずつ。残りの2分の1はイェンス・スコウ）",
  living: false,
  hitokoto:
    "ATP をつくる酵素が、くるくる回りながらはたらくという考えを出した化学者。子どものころは木の上の家やトンネルをつくった。",
  data: [
    ["生まれ", "1918年7月31日、アメリカのユタ州プロボ"],
    ["亡くなった日", "2018年6月2日、アメリカのカリフォルニア州ロサンゼルス"],
    ["受賞", "1997年 ノーベル化学賞（ウォーカーと4分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学ロサンゼルス校（アメリカ）"],
    ["学び", "1943年 ウィスコンシン大学で博士"],
    ["しごと", "1946年 ミネソタ大学、1963〜89年 カリフォルニア大学ロサンゼルス校"],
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
      title: "クリスマスの化学セット",
      body: "子どものころ、クリスマスに化学の実験セットをもらい、地下室で模型の電車や組み立てのおもちゃといっしょに遊んだ。",
    },
    {
      title: "木の上の家",
      body: "子どものころ、木の上の家やトンネルをつくって遊んだ。",
    },
    {
      title: "学年をとびこす",
      body: "学校で学年をひとつとびこした。",
    },
  ],
  impact: {
    lead: "ATP をつくる酵素のしくみがわかり、生き物のエネルギーの理解が深まりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "回る酵素の考え",
        value: "1974年",
        note: "ATP をつくる酵素が、回りながらはたらくという考えを出した。",
        source: {
          label: "NobelPrize.org「Paul D. Boyer – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1997/boyer/facts/",
        },
      },
      {
        label: "UCLA",
        value: "1963〜1989年",
        note: "カリフォルニア大学ロサンゼルス校で研究をつづけた。",
        source: {
          label: "NobelPrize.org「Paul D. Boyer – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1997/boyer/biographical/",
        },
      },
    ],
    moneyNote:
      "生化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョン・ウォーカー（同じ年に受賞）", href: "/learn/nobel/jewalker" },
    { label: "イェンス・スコウ（同じ年に受賞）", href: "/learn/nobel/skou" },
    { label: "ピーター・ミッチェル（化学浸透説）", href: "/learn/nobel/pmitchell" },
    { label: "高校理科（生物・代謝とエネルギー）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1997年10月15日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1997/press-release/",
    },
    {
      label: "NobelPrize.org「Paul D. Boyer – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1997/boyer/facts/",
    },
    {
      label: "NobelPrize.org「Paul D. Boyer – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1997/boyer/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

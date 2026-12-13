import type { NobelLaureate } from "../types";

// アハメッド・ズウェイル（1999年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1999年 化学賞の press release、アハメッド・ズウェイルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const ZEWAIL: NobelLaureate = {
  id: "zewail",
  group: "world",
  name: "アハメッド・ズウェイル",
  reading: "あはめっど・ずうぇいる",
  nameEn: "Ahmed H. Zewail",
  year: 1999,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his studies of the transition states of chemical reactions using femtosecond spectroscopy",
  motivationJa:
    "フェムト秒の分光法で、化学反応の途中のようすを調べたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "とても短い時間だけ光るレーザーを「世界一速いカメラ」にして、化学反応の途中の原子の動きを見たエジプト生まれの化学者。",
  data: [
    ["生まれ", "1946年2月26日、エジプトのダマンフール"],
    ["亡くなった日", "2016年8月2日、アメリカのカリフォルニア州パサデナ"],
    ["受賞", "1999年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    ["学び", "アレクサンドリア大学、1974年 ペンシルベニア大学で博士"],
    ["しごと", "1974年からカリフォルニア大学バークレー校、1976年からカリフォルニア工科大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応では、原子がはなれたりくっついたりする。その途中の一瞬はとても短く、それまでは見ることができなかった。",
      fig: "femto-question",
    },
    {
      title: "どう考えたか",
      body: "1980年代のおわりから、ズウェイルは、フェムト秒（1000兆分の1秒）しか光らないレーザーの光を使って、反応の途中で原子が動くようすを調べた。ノーベル財団の発表は、これを「世界一速いカメラ」で「スローモーション」のように見るものだとたとえている。",
      fig: "femto-camera",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この方法が、触媒のはたらき、分子でつくる電子部品の設計、生き物のしくみ、くすりのつくり方の研究などに役立つと書いている。",
      fig: "femto-use",
    },
  ],
  stories: [
    {
      title: "力学の問題",
      body: "坂をのぼる車にどんな力がはたらくかなど、むずかしい力学の問題を解くのが楽しかった。",
    },
    {
      title: "ファインマンのつづり",
      body: "カリフォルニア工科大学の面接で、黒板にファインマンの名前をまちがえて書いてしまった。「つづりはみなさんがご存じですよね」と言うと、会場は笑いにつつまれた。",
    },
  ],
  impact: {
    lead: "フェムト秒の化学は、反応のしくみを調べる新しい道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "フェムト秒の化学",
        value: "1980年代のおわり",
        note: "とても短いレーザーの光で、反応の途中の原子の動きを調べはじめた。",
        source: {
          label: "NobelPrize.org「Press release（1999年10月12日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1999/press-release/",
        },
      },
      {
        label: "ライナス・ポーリング記念教授",
        value: "1990年から",
        note: "カリフォルニア工科大学で研究をつづけた。",
        source: {
          label: "NobelPrize.org「Press release（1999年10月12日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1999/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ライナス・ポーリング（化学結合）", href: "/learn/nobel/pauling" },
    { label: "リチャード・ファインマン（面接のエピソード）", href: "/learn/nobel/feynman" },
    { label: "高校理科（化学・化学反応）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1999年10月12日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1999/press-release/",
    },
    {
      label: "NobelPrize.org「Ahmed H. Zewail – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1999/zewail/facts/",
    },
    {
      label: "NobelPrize.org「Ahmed H. Zewail – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1999/zewail/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

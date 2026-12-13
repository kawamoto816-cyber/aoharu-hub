import type { NobelLaureate } from "../types";

// バートラム・ブロックハウス（1994年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1994年 物理学賞の press release、バートラム・ブロックハウスの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const BROCKHOUSE: NobelLaureate = {
  id: "brockhouse",
  group: "world",
  name: "バートラム・ブロックハウス",
  reading: "ばーとらむ・ぶろっくはうす",
  nameEn: "Bertram N. Brockhouse",
  year: 1994,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the development of neutron spectroscopy",
  motivationJa:
    "中性子分光法を発展させたことに対して（クリフォード・シャルと2分の1ずつ）",
  living: false,
  hitokoto:
    "中性子を使って、物の中の原子がどうふるえているのかを調べる方法をつくった物理学者。若いころはラジオの修理の仕事をしていた。",
  data: [
    ["生まれ", "1918年7月15日、カナダのアルバータ州レスブリッジ"],
    ["亡くなった日", "2003年10月13日、カナダのオンタリオ州ハミルトン"],
    ["受賞", "1994年 ノーベル物理学賞（シャルと2分の1ずつ）"],
    ["受賞のときの所属", "マクマスター大学（カナダのハミルトン）"],
    ["学び", "バンクーバーの学校、1945年からブリティッシュ・コロンビア大学（物理学と数学）、トロント大学で博士（1950年）"],
    ["しごと", "1950〜62年 カナダのチョークリバー研究所、1962年からマクマスター大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物の中で原子がどうならび、どう動いているのかを知りたい。研究用の原子炉から出る中性子（電気をもたない粒子）を物に当てると、原子にはね返される。そのとき中性子の向きや速さがどうかわるかを調べれば、原子のようすがわかるはずだった。",
      fig: "neu-beam",
    },
    {
      title: "どう考えたか",
      body: "1950年代、ブロックハウスは、中性子が物に当たったときに速さ（エネルギー）がどうかわるかをくわしくはかる装置をつくった。これで、原子がいっせいにふるえるようす（フォノン）などを調べた。1955年に初めて結果を発表した。",
      fig: "neu-what",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、シャルが「原子がどこにあるか」、ブロックハウスが「原子が何をしているか」を調べる方法をつくったとまとめ、新しい超伝導の物質、排気ガスをきれいにする触媒、ウイルスのつくり、コンピューターの記憶の材料などの研究に使われていると書いている。",
      fig: "neu-use",
    },
  ],
  stories: [
    {
      title: "いつのまにか読み書き",
      body: "字の読み方やかんたんな計算を、教わったおぼえがないほど早くからできたという。",
    },
    {
      title: "ラジオの修理",
      body: "1930年代、夜の学校でラジオの修理や組み立てを学び、小さなラジオ修理の仕事をした。これと数学が得意だったことが、物理学への道につながった。",
    },
    {
      title: "1951年のひらめき",
      body: "1951年のはじめ、中性子のはね返り方から原子のふるえを調べられると気づいた。",
    },
  ],
  impact: {
    lead: "中性子を使う方法は、物の中の原子のようすを調べる大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "中性子分光法",
        value: "1950年代",
        note: "中性子の速さのかわり方から、原子のふるえを調べる方法をつくった。",
        source: {
          label: "NobelPrize.org「Bertram N. Brockhouse – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1994/brockhouse/facts/",
        },
      },
      {
        label: "初めての発表",
        value: "1955年",
        note: "原子がいっせいにふるえるようすをはかった結果を発表した。",
        source: {
          label: "NobelPrize.org「Press release（1994年10月12日）」",
          url: "https://www.nobelprize.org/prizes/physics/1994/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "クリフォード・シャル（同じ年に受賞）", href: "/learn/nobel/shull" },
    { label: "ジェームズ・チャドウィック（中性子の発見）", href: "/learn/nobel/chadwick" },
    { label: "高校理科（物理・原子と原子核）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1994年10月12日）」",
      url: "https://www.nobelprize.org/prizes/physics/1994/press-release/",
    },
    {
      label: "NobelPrize.org「Bertram N. Brockhouse – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1994/brockhouse/facts/",
    },
    {
      label: "NobelPrize.org「Bertram N. Brockhouse – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1994/brockhouse/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

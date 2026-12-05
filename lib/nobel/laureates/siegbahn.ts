import type { NobelLaureate } from "../types";

// マンネ・シーグバーン（1924年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1924年の summary）で確かめた（2026-12-05）。
// summary によると、1924年の物理学賞は1年あとにまわされ、1925年にさずけられた。
// 見つけた「M系列」などの名前は読んだページにないので書かない。息子カイの1981年のノーベル賞は facts による。

export const SIEGBAHN: NobelLaureate = {
  id: "siegbahn",
  group: "world",
  name: "マンネ・シーグバーン",
  reading: "まんね・しーぐばーん",
  nameEn: "Karl Manne Georg Siegbahn",
  year: 1924,
  field: "physics",
  share: 1,
  motivationEn:
    "for his discoveries and research in the field of X-ray spectroscopy",
  motivationJa:
    "X線のスペクトル（X線分光）の分野での発見と研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "元素が出すX線の「波長」を、それまでにない正確さではかる装置と方法をつくった人。原子の中の電子が、どんなエネルギーの段にいるかを明らかにした。",
  photo: {
    src: "/media/nobel/siegbahn.jpg",
    width: 280,
    height: 396,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "マンネ・シーグバーン（1924年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:1924_Karl_Manne_Siegbahn.jpg",
    },
  },
  data: [
    ["生まれ", "1886年12月3日、スウェーデンのエーレブルー"],
    ["亡くなった日", "1978年9月26日、スウェーデンのストックホルム"],
    [
      "受賞",
      "1924年 ノーベル物理学賞（単独受賞。実際にさずけられたのは1925年）",
    ],
    ["受賞のときの所属", "ウプサラ大学"],
    ["学び", "ルンド大学（1911年 博士）"],
    [
      "しごと",
      "1920年 ルンド大学の教授、1923年 ウプサラ大学の教授、1937年 ノーベル研究所の物理学部長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "バークラは、元素ごとに決まったX線（特性X線）があることを見つけた。では、そのX線の波長は、正確にはどれくらいなのか。それがわかれば、原子の中のようすがわかるはずだった。",
      fig: "siegbahn-question",
    },
    {
      title: "どう考えたか",
      body: "シーグバーンは、X線を強く出す管や空気をぬくポンプを改良し、たくさんの分光器（スペクトルをはかる装置）をつくった。分光器を一定の温度にたもち、角度をとても細かく読みとって、はかる正確さを大きく上げた。",
      fig: "siegbahn-spectrograph",
    },
    {
      title: "どう確かめられたか",
      body: "元素の特性X線の中に、新しい系列をたくさん見つけた。これによって、原子の中の電子がもつエネルギーのようすが、ほぼすべてわかるようになった。",
      fig: "siegbahn-levels",
    },
  ],
  stories: [
    {
      title: "駅長の子",
      body: "父は国鉄の駅長だった。ルンド大学で学び、物理学者リュードベリの助手として研究を始めた。",
    },
    {
      title: "父と同じ席で",
      body: "息子のカイ・シーグバーンも物理学者になり、父と同じウプサラ大学の教授の席につき、1981年にノーベル物理学賞を受けた。",
    },
    {
      title: "サイクロトロンも",
      body: "1937年からは、ストックホルムのノーベル研究所で、原子核の研究のためのサイクロトロンや電子顕微鏡などをつくった。",
    },
  ],
  impact: {
    lead: "X線分光の正確な測定は、原子のしくみを理解する土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "X線分光の研究",
        value: "1912〜1937年",
        note: "おもにX線のスペクトルを研究した期間。",
        source: {
          label: "NobelPrize.org「Manne Siegbahn – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1924/siegbahn/biographical/",
        },
      },
      {
        label: "親子でノーベル賞",
        value: "1924年・1981年",
        note: "父マンネと息子カイが、それぞれノーベル物理学賞を受けた。",
        source: {
          label: "NobelPrize.org「Manne Siegbahn – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1924/siegbahn/facts/",
        },
      },
    ],
    moneyNote:
      "X線分光の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子）", href: "/learn/ko-rika" },
    { label: "バークラ（特性X線）", href: "/learn/nobel/barkla" },
    { label: "レントゲン（X線の発見）", href: "/learn/nobel/rontgen" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1924」",
      url: "https://www.nobelprize.org/prizes/physics/1924/summary/",
    },
    {
      label: "NobelPrize.org「Manne Siegbahn – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1924/siegbahn/facts/",
    },
    {
      label: "NobelPrize.org「Manne Siegbahn – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1924/siegbahn/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

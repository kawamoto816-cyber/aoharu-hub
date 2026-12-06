import type { NobelLaureate } from "../types";

// 楊振寧（チェン・ニン・ヤン。1957年 物理学賞、半分。のこり半分は李政道）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1957年の summary）で確かめた（2026-12-06）。
// 亡くなった日は biographical だけにあるので、出典名をつけて書く。場所は書かない。
// 戦争のこと、国籍のことは書かない。コバルトの実験をした人の名前は読んだページにないので書かない。
// ノーベル財団の肖像は撮影者の名前がのっていて権利が残るおそれがあるので使わない。
// 写真は1957年の授賞式の写真（スウェーデンの写真の保護期間が切れたパブリックドメイン）から、本人だけを切りとった。

export const YANG: NobelLaureate = {
  id: "yang",
  group: "world",
  name: "楊振寧（ヤン）",
  reading: "よう・しんねい（ちぇん・にん・やん）",
  nameEn: "Chen Ning Yang",
  year: 1957,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their penetrating investigation of the so-called parity laws which has led to important discoveries regarding the elementary particles",
  motivationJa:
    "いわゆる「パリティの法則」を深く調べ、素粒子についての大切な発見につなげたことに対して（李政道と半分ずつ）",
  living: false,
  hitokoto:
    "「鏡にうつした世界でも、物理の法則は同じ」という考えが、弱い力（弱い相互作用）でははたらかないかもしれない、という理論を李政道とともに出した人。",
  photo: {
    src: "/media/nobel/yang.jpg",
    width: 168,
    height: 235,
    alt: "えんび服に白い蝶ネクタイの男性の白黒写真",
    caption: "楊振寧（1957年、授賞式で）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明（スヴェンスカ・ダーグブラーデット）",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Chen_Ning_Yang_1957.jpg",
    },
  },
  data: [
    ["生まれ", "1922年9月22日、中国の安徽省合肥"],
    ["亡くなった日", "2025年10月18日（biographical）"],
    ["受賞", "1957年 ノーベル物理学賞（李政道とともに。半分）"],
    ["受賞のときの所属", "プリンストン高等研究所（アメリカ）"],
    [
      "学び",
      "1942年 昆明の西南連合大学、1944年 清華大学で修士、1948年 シカゴ大学で博士",
    ],
    ["しごと", "1949年 プリンストン高等研究所、1955年 同じ研究所の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物理学者たちは長いあいだ、自然にはいろいろな「対称性」があると考えてきた。右と左を入れかえ、物質を反物質に入れかえた「鏡の世界」でも、同じ物理の法則が成り立つはずだと。けれども、ある素粒子がこわれるときのようすから、それに疑いが出てきた。",
      fig: "yang-mirror",
    },
    {
      title: "どう考えたか",
      body: "1956年、楊振寧と李政道は、「右と左の対称性の法則は、弱い力（弱い相互作用）ではやぶられている」という理論を考えた。",
      fig: "yang-weak",
    },
    {
      title: "どう確かめられたか",
      body: "コバルトの原子核がベータ崩壊するとき、出てくる電子が進む向きを測ったところ、この理論が正しいことが確かめられた。",
      fig: "yang-cobalt",
    },
  ],
  stories: [
    {
      title: "大学のキャンパスで育つ",
      body: "父が数学の教授だった清華大学のキャンパスで育った。",
    },
    {
      title: "シカゴでフェルミのもとに",
      body: "1946年にアメリカのシカゴ大学に入り、フェルミの影響を受けて研究した。",
    },
    {
      title: "「フランク」とよばれて",
      body: "「フランク」や「フランクリン」ともよばれた。おだやかでひかえめな人で、休みをほとんどとらずに研究した。",
    },
  ],
  impact: {
    lead: "自然の対称性が、弱い力ではやぶられていることを理論で示し、素粒子の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "パリティの理論",
        value: "1956年",
        note: "右と左の対称性が、弱い力ではやぶられているという理論を出した。",
        source: {
          label: "NobelPrize.org「Chen Ning Yang – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1957/yang/facts/",
        },
      },
      {
        label: "確かめた実験",
        value: "コバルトのベータ崩壊",
        note: "電子が進む向きを測って、理論が確かめられた。",
        source: {
          label: "NobelPrize.org「Chen Ning Yang – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1957/yang/facts/",
        },
      },
    ],
    moneyNote:
      "パリティの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光の反射と鏡）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核と素粒子）", href: "/learn/ko-rika" },
    { label: "湯川秀樹（素粒子の理論）", href: "/learn/nobel/yukawa" },
    { label: "南部陽一郎（対称性の自発的な破れ）", href: "/learn/nobel/nambu" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1957」",
      url: "https://www.nobelprize.org/prizes/physics/1957/summary/",
    },
    {
      label: "NobelPrize.org「Chen Ning Yang – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1957/yang/facts/",
    },
    {
      label: "NobelPrize.org「Chen Ning Yang – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1957/yang/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

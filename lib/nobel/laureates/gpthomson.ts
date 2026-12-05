import type { NobelLaureate } from "../types";

// ジョージ・パジェット・トムソン（1937年 物理学賞、デヴィッソンと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1937年の summary）で確かめた（2026-12-05）。
// 戦争・原子力に関わる仕事は書かない。亡くなった場所は facts だけなので書かない。
// ノーベル財団の肖像は撮影者（Bassano Ltd.）の著作権が確かめられないので、
// ヴィリー・プラーガーの1965年の写真（CC BY 4.0、バーデン＝ヴュルテンベルク州立文書館）を使う。

export const GPTHOMSON: NobelLaureate = {
  id: "gpthomson",
  group: "world",
  name: "G・P・トムソン",
  reading: "じょーじ・ぱじぇっと・とむそん",
  nameEn: "George Paget Thomson",
  year: 1937,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their experimental discovery of the diffraction of electrons by crystals",
  motivationJa:
    "結晶による電子の回折を実験で発見したことに対して（デヴィッソンと半分ずつ）",
  living: false,
  hitokoto:
    "電子をとてもうすい金属の膜に通して、電子が「つぶ」なのに波のようにふるまうことを示した人。父は電子を見つけたJ・J・トムソン。",
  photo: {
    src: "/media/nobel/gpthomson.jpg",
    width: 400,
    height: 560,
    alt: "白髪の男性の白黒写真。胸に名札をつけている",
    caption: "G・P・トムソン（1965年）",
    credit: {
      via: "Wikimedia Commons（バーデン＝ヴュルテンベルク州立文書館）",
      author: "Willy Pragher",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:15._Tagung_1965_Physiker;_Maik%C3%A4ferrede-_Sir_George_P._Thomson_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._078952a.jpeg",
    },
  },
  data: [
    ["生まれ", "1892年5月3日、イギリスのケンブリッジ"],
    ["亡くなった日", "1975年9月10日"],
    ["受賞", "1937年 ノーベル物理学賞（デヴィッソンと半分ずつ）"],
    ["受賞のときの所属", "ロンドン大学"],
    [
      "学び",
      "ケンブリッジ大学トリニティ・カレッジ（数学を学んだあと物理学へ）",
    ],
    [
      "しごと",
      "アバディーン大学の教授（8年間）、1930〜1952年 ロンドンのインペリアル・カレッジの教授、1952〜1962年 ケンブリッジのコーパス・クリスティ・カレッジの学寮長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電子は小さな「つぶ」だと考えられていた。でも、量子物理学では、つぶも波としてふるまうかもしれないと考えられるようになった。電子は本当に波としてふるまうのだろうか。",
      fig: "gpthomson-question",
    },
    {
      title: "どう考えたか",
      body: "トムソンはアバディーン大学で、電子の流れを、とてもうすい金属の膜に通す実験をした。電子が波なら、膜を通りぬけたあとに、波ならではのもようがあらわれるはずだ。",
      fig: "gpthomson-film",
    },
    {
      title: "どう確かめられたか",
      body: "1927年、膜を通った電子は、波の「回折」として説明できるもようを作った。電子はつぶなのに、波のようにふるまうことが示された。同じころ、デヴィッソンも別の種類の実験で同じことを示した。電子の回折は、のちに固体の表面を調べる方法として広く使われるようになった。",
      fig: "gpthomson-rings",
    },
  ],
  stories: [
    {
      title: "父も物理学者",
      body: "父のJ・J・トムソンはケンブリッジ大学の教授で、電子を見つけた人とされる。トムソンは若いころ、父のもとで1年間研究した。",
    },
    {
      title: "アメリカの大学へ",
      body: "1929〜1930年の冬には、アメリカのコーネル大学をおとずれた。",
    },
    {
      title: "船の模型",
      body: "船の模型づくりが趣味だった。「The Atom」（原子）など、一般の人向けの本も書いた。",
    },
  ],
  impact: {
    lead: "電子の回折の発見は、電子が波としてもふるまうことを実験で示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "電子が波であることを示した年",
        value: "1927年",
        note: "デヴィッソンとは別に、ちがう種類の実験で示した。",
        source: {
          label: "NobelPrize.org「George Paget Thomson – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1937/thomson/facts/",
        },
      },
      {
        label: "電子の回折の使い道",
        value: "固体の表面を調べる",
        note: "電子の回折は、固体の表面の研究に広く使われるようになった。",
        source: {
          label: "NobelPrize.org「George Paget Thomson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1937/thomson/biographical/",
        },
      },
    ],
    moneyNote:
      "電子の回折の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・粒子と波動）", href: "/learn/ko-rika" },
    {
      label: "J・J・トムソン（父・電子の発見）",
      href: "/learn/nobel/jjthomson",
    },
    { label: "デヴィッソン（同じ年の受賞）", href: "/learn/nobel/davisson" },
    { label: "ド・ブロイ（電子の波）", href: "/learn/nobel/broglie" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1937」",
      url: "https://www.nobelprize.org/prizes/physics/1937/summary/",
    },
    {
      label: "NobelPrize.org「George Paget Thomson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1937/thomson/facts/",
    },
    {
      label: "NobelPrize.org「George Paget Thomson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1937/thomson/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { NobelLaureate } from "../types";

// パウル・カラー（1937年 化学賞、ハースと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1937年の speed read）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。
// ノーベル財団の肖像は撮影スタジオ（Atelier Schmelhaus）の著作権が確かめられないので、
// ヴィリー・プラーガーの1958年の写真（CC BY 4.0、バーデン＝ヴュルテンベルク州立文書館）を切りぬいて使う。

export const KARRER: NobelLaureate = {
  id: "karrer",
  group: "world",
  name: "パウル・カラー",
  reading: "ぱうる・からー",
  nameEn: "Paul Karrer",
  year: 1937,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for his investigations on carotenoids, flavins and vitamins A and B2",
  motivationJa:
    "カロテノイド、フラビン、ビタミンAとB2についての研究に対して（ハースと半分ずつ）",
  living: false,
  hitokoto:
    "植物の黄色い色素「カロテノイド」の形を明らかにし、それが体の中でビタミンAに変わることを示した人。ビタミンB2の形も決めた。",
  photo: {
    src: "/media/nobel/karrer.jpg",
    width: 400,
    height: 520,
    alt: "テーブルについたスーツ姿の白髪の男性の白黒写真",
    caption: "パウル・カラー（1958年）",
    credit: {
      via: "Wikimedia Commons（バーデン＝ヴュルテンベルク州立文書館）",
      author: "Willy Pragher",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Chemiker%3B_Maik%C3%A4ferrede-_Paul_Karrer_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._052452.jpeg",
    },
  },
  data: [
    ["生まれ", "1889年4月21日、ロシアのモスクワ（両親はスイス人）"],
    ["亡くなった日", "1971年6月18日"],
    ["受賞", "1937年 ノーベル化学賞（ハースと半分ずつ）"],
    ["受賞のときの所属", "チューリッヒ大学（スイス）"],
    ["学び", "チューリッヒ大学（ヴェルナーのもと、1911年 博士）"],
    [
      "しごと",
      "1912年 フランクフルトでエールリッヒのもとの化学者、1919年 チューリッヒ大学の化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体には、ビタミンとよばれる物質が必要だとわかってきた。でも、ビタミンがどんな分子の形をしているのかは、まだ一つもわかっていなかった。",
      fig: "karrer-question",
    },
    {
      title: "どう考えたか",
      body: "カラーは、植物の色素、とくに黄色いカロテノイドを調べた。そして、その一部が動物の体の中でビタミンAに変わることを示した。1930年には、ビタミンAのもとになるβ-カロテンの正しい構造式を決めた。",
      fig: "karrer-carotene",
    },
    {
      title: "どう確かめられたか",
      body: "1931年、タラの肝油からビタミンAをとり出し、その組み立てを決めた。ビタミンAは、構造が決められた最初のビタミンになった。1933年にはビタミンB2の構造も決め、人の手で作れるようにした。",
      fig: "karrer-vitamins",
    },
  ],
  stories: [
    {
      title: "モスクワ生まれのスイス人",
      body: "両親はスイス人で、カラーはモスクワで生まれた。1892年に家族でスイスにもどった。",
    },
    {
      title: "6か国語に訳された教科書",
      body: "1930年に書いた有機化学の教科書は13版まで版を重ね、英語・イタリア語・スペイン語・フランス語・ポーランド語・日本語に訳された。",
    },
    {
      title: "1000本をこえる論文",
      body: "ビタミンや植物の色素、アミノ酸、炭水化物など、はば広い研究で、1000本をこえる論文を書いた。",
    },
  ],
  impact: {
    lead: "ビタミンの形を明らかにしたことは、ビタミンを人の手で作ることにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "構造が決められた最初のビタミン",
        value: "ビタミンA（1931年）",
        note: "タラの肝油からとり出し、組み立てを決めた。",
        source: {
          label: "NobelPrize.org「Paul Karrer – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1937/karrer/facts/",
        },
      },
      {
        label: "論文の数",
        value: "1000本以上",
        note: "ビタミン、植物の色素、アミノ酸など。",
        source: {
          label: "NobelPrize.org「Paul Karrer – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1937/karrer/biographical/",
        },
      },
    ],
    moneyNote:
      "ビタミンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    { label: "ハース（同じ年の受賞）", href: "/learn/nobel/haworth" },
    { label: "ヴェルナー（先生）", href: "/learn/nobel/werner" },
    { label: "エールリッヒ（フランクフルトで）", href: "/learn/nobel/ehrlich" },
    { label: "クーン（カロテノイドとビタミン）", href: "/learn/nobel/kuhn" },
    { label: "ダム（ビタミンK）", href: "/learn/nobel/dam" },
    {
      label: "ヴィルタネン（牛乳のビタミンを守る）",
      href: "/learn/nobel/virtanen",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1937 – Speed read」",
      url: "https://www.nobelprize.org/prizes/chemistry/1937/speedread/",
    },
    {
      label: "NobelPrize.org「Paul Karrer – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1937/karrer/facts/",
    },
    {
      label: "NobelPrize.org「Paul Karrer – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1937/karrer/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

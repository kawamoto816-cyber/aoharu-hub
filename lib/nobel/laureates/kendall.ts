import type { NobelLaureate } from "../types";

// エドワード・ケンダル（1950年 生理学・医学賞、3分の1。ほかにヘンチ、ライヒシュタイン）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1950年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。チロキシンをとり出した年はページにないので書かない。
// 写真は1940年代の肖像（イタリアの写真の保護期間が切れたパブリックドメイン、撮影者不明）。

export const KENDALL: NobelLaureate = {
  id: "kendall",
  group: "world",
  name: "エドワード・ケンダル",
  reading: "えどわーど・けんだる",
  nameEn: "Edward Calvin Kendall",
  year: 1950,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries relating to the hormones of the adrenal cortex, their structure and biological effects",
  motivationJa:
    "副腎皮質のホルモンについて、そのつくりと体へのはたらきを発見したことに対して（ヘンチ、ライヒシュタインと3分の1ずつ）",
  living: false,
  hitokoto:
    "腎臓の上にある副腎の、外がわ（皮質）から出るホルモンをとり出した化学者。そのひとつ「コルチゾン」は、ヘンチとともに関節の炎症の治療に使われた。",
  photo: {
    src: "/media/nobel/kendall.jpg",
    width: 400,
    height: 540,
    alt: "めがねをかけたスーツの男性の白黒の肖像写真",
    caption: "エドワード・ケンダル（1940年代）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明（Mondadori）",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Edward_Calvin_Kendall_1940s.jpg",
    },
  },
  data: [
    ["生まれ", "1886年3月8日、アメリカのコネチカット州サウスノーウォーク"],
    ["亡くなった日", "1972年5月4日"],
    [
      "受賞",
      "1950年 ノーベル生理学・医学賞（ヘンチ、ライヒシュタインと3分の1ずつ）",
    ],
    ["受賞のときの所属", "メイヨー・クリニック（アメリカ）"],
    ["学び", "コロンビア大学（1908年 卒業、1910年 化学の博士）"],
    [
      "しごと",
      "1910年 製薬会社で甲状腺の研究、1914年 メイヨー財団の生化学部門の責任者、1951年 プリンストン大学の客員教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "腎臓の上には、副腎という小さな2つの器官がある。そのはたらきは長いあいだわからなかった。副腎の外がわ（皮質）からは、どんな物質が出ているのだろうか。",
      fig: "kendall-question",
    },
    {
      title: "どう考えたか",
      body: "ケンダルは、アメリカのロチェスターで副腎皮質のホルモンを化学的に調べた。同じころ、スイスのチューリッヒではライヒシュタインが、別々に同じ研究を進めていた。",
      fig: "kendall-isolate",
    },
    {
      title: "どう確かめられたか",
      body: "1930年代の半ば、ケンダルとライヒシュタインは、副腎皮質から似たホルモンをいくつもとり出し、そのつくりを調べた。1940年代の終わりには、そのひとつ「コルチゾン」が、ヘンチとともに関節リウマチなどの炎症の治療に使われた。",
      fig: "kendall-cortisone",
    },
  ],
  stories: [
    {
      title: "甲状腺の研究から",
      body: "はじめは甲状腺を研究し、甲状腺のはたらきのもとになる物質「チロキシン」をとり出したことで知られる。",
    },
    {
      title: "同じ研究所のヘンチと",
      body: "同じメイヨー財団のヘンチは、関節リウマチの患者が、黄疸になったときや妊娠したときに、症状が軽くなることがあると気づいていた。ヘンチが副腎皮質のホルモンを患者に使ったことで、コルチゾンの炎症をおさえるはたらきがわかった。",
    },
    {
      title: "治すのではなく、おさえる",
      body: "のちに、コルチゾンはインスリンと同じように、使っているあいだだけきき、病気そのものを治すわけではないことがわかった。それでも、大きな一歩だったとされる。",
    },
  ],
  impact: {
    lead: "副腎皮質のホルモンを明らかにし、炎症の治療に使う道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "副腎皮質のホルモン",
        value: "1930年代の半ば",
        note: "ライヒシュタインとともに、似たホルモンをいくつもとり出し、そのつくりを調べた。",
        source: {
          label: "NobelPrize.org「Edward C. Kendall – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1950/kendall/facts/",
        },
      },
      {
        label: "コルチゾンの治療",
        value: "1940年代の終わり",
        note: "ヘンチとともに、関節リウマチなどの炎症の治療に使われた。",
        source: {
          label: "NobelPrize.org「Edward C. Kendall – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1950/kendall/facts/",
        },
      },
    ],
    moneyNote:
      "副腎皮質ホルモンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（からだのつくりとはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・ホルモン）", href: "/learn/ko-rika" },
    { label: "コッハー（甲状腺の手術）", href: "/learn/nobel/kocher" },
    {
      label: "バンティングとマクラウド（インスリン）",
      href: "/learn/nobel/insulin",
    },
    {
      label: "デュ・ヴィニョー（ホルモンをはじめて人工でつくった）",
      href: "/learn/nobel/vigneaud",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1950」",
      url: "https://www.nobelprize.org/prizes/medicine/1950/summary/",
    },
    {
      label: "NobelPrize.org「Edward C. Kendall – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1950/kendall/facts/",
    },
    {
      label: "NobelPrize.org「Edward C. Kendall – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1950/kendall/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

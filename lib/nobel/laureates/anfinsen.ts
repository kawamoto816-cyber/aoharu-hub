import type { NobelLaureate } from "../types";

// クリスチャン・アンフィンセン（1972年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1972年 化学賞の summary、facts、biographical）で確かめた（2026-12-09）。
// 研究の説明は facts のことばだけ。実験のくわしい手順は資料にないので書かない。
// テオレルのいた研究所の場所は biographical に書かれていないので書かない。
// 写真は、このとき Commons の画像の権利を確かめていないので、のせない。

export const ANFINSEN: NobelLaureate = {
  id: "anfinsen",
  group: "world",
  name: "クリスチャン・アンフィンセン",
  reading: "くりすちゃん・あんふぃんせん",
  nameEn: "Christian B. Anfinsen",
  year: 1972,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for his work on ribonuclease, especially concerning the connection between the amino acid sequence and the biologically active conformation",
  motivationJa:
    "リボヌクレアーゼの研究、とくにアミノ酸のならび方と、はたらきをもつ形とのつながりの研究に対して（賞の半分。残りの半分はムーアとスタイン）",
  living: false,
  hitokoto:
    "タンパク質のくさりがどう折りたたまれるかは、アミノ酸のならび方だけで決まることを、酵素リボヌクレアーゼを使って示した生化学者。",
  data: [
    ["生まれ", "1916年3月26日、アメリカのペンシルベニア州モネッセン"],
    ["亡くなった日", "1995年5月14日、アメリカのメリーランド州ランダルズタウン"],
    [
      "受賞",
      "1972年 ノーベル化学賞（賞の半分。残りの半分はスタンフォード・ムーアとウィリアム・スタイン）",
    ],
    ["受賞のときの所属", "アメリカ国立衛生研究所（NIH。ベセスダ）"],
    [
      "学び",
      "1937年 スワースモア大学、1939年 ペンシルベニア大学で修士（有機化学）、1943年 ハーバード大学医学部で博士（生化学）",
    ],
    [
      "しごと",
      "ハーバード大学医学部で約7年、1950年から NIH の国立心臓研究所の研究室長、1962〜63年 ハーバード大学医学部の教授、そのあと NIH にもどる",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "タンパク質は、アミノ酸が長くつながったくさりで、決まった形に折りたたまれている。では、その折りたたまれ方は、何によって決まるのだろうか。",
      fig: "anfinsen-chain",
    },
    {
      title: "どう考えたか",
      body: "アンフィンセンは、リボヌクレアーゼという酵素を研究した。RNA を小さな部品に分けるはたらきをもつ酵素だ。酵素はタンパク質のなかまで、細胞の中の化学の変化を調節している。",
      fig: "anfinsen-rnase",
    },
    {
      title: "どう確かめられたか",
      body: "1961年、アンフィンセンは、くさりの折りたたまれ方が、アミノ酸のならび方だけで決まることを示した。折りたたむために、ほかの遺伝の情報はいらない。",
      fig: "anfinsen-fold",
    },
  ],
  stories: [
    {
      title: "有機化学から生化学へ",
      body: "スワースモア大学を出たあと、ペンシルベニア大学で有機化学の修士になった。1939〜40年にはコペンハーゲンのカールスバーグ研究所で研究し、1943年にハーバード大学医学部で生化学の博士になった。",
    },
    {
      title: "テオレルのもとで",
      body: "1947〜48年、アメリカがん協会の研究員として、フーゴ・テオレルのもとで研究した。テオレルは、のちに1955年のノーベル生理学・医学賞を受けた人だ。",
    },
    {
      title: "形とはたらきの研究へ",
      body: "ノーベル財団の経歴ページによると、1950年代のなかばから、タンパク質の形とはたらきのつながりの研究に進んだ。リボヌクレアーゼの研究は、セラやホワイトといっしょに行った。",
    },
    {
      title: "本と学会",
      body: "1959年に『The Molecular Basis of Evolution』という本を書いた。1971〜72年には、アメリカ生化学会の会長にえらばれた。",
    },
  ],
  impact: {
    lead: "タンパク質の形がアミノ酸のならび方で決まるという考えは、タンパク質を理解する土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "折りたたみの決まり",
        value: "1961年",
        note: "くさりの折りたたまれ方は、アミノ酸のならび方だけで決まると示した。",
        source: {
          label: "NobelPrize.org「Christian B. Anfinsen – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1972/anfinsen/facts/",
        },
      },
      {
        label: "賞の分け方",
        value: "2分の1",
        note: "1972年の化学賞の半分。残りの半分は、ムーアとスタインが4分の1ずつ。",
        source: {
          label: "NobelPrize.org「The Nobel Prize in Chemistry 1972」",
          url: "https://www.nobelprize.org/prizes/chemistry/1972/summary/",
        },
      },
    ],
    moneyNote:
      "タンパク質の折りたたみの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マーティン・ロッドベル（研究室で研究した）", href: "/learn/nobel/rodbell" },
    { label: "中学理科（からだのしくみ・消化）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・タンパク質とDNA）", href: "/learn/ko-rika" },
    {
      label: "フレデリック・サンガー（タンパク質のアミノ酸のならび方）",
      href: "/learn/nobel/sanger",
    },
    {
      label: "ジェームズ・サムナー（酵素はタンパク質）",
      href: "/learn/nobel/sumner",
    },
    {
      label: "フーゴ・テオレル（1947〜48年の研究の先生）",
      href: "/learn/nobel/theorell",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1972」",
      url: "https://www.nobelprize.org/prizes/chemistry/1972/summary/",
    },
    {
      label: "NobelPrize.org「Christian B. Anfinsen – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1972/anfinsen/facts/",
    },
    {
      label: "NobelPrize.org「Christian B. Anfinsen – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1972/anfinsen/biographical/",
    },
  ],
  checkedAt: "2026-12-09",
};

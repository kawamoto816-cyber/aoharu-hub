import type { NobelLaureate } from "../types";

// レナート・ダルベッコ（1975年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1975年 生理学・医学賞のダルベッコの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争、家族のこと、動物を使った実験のくわしいことは書かない。

export const DULBECCO: NobelLaureate = {
  id: "dulbecco",
  group: "world",
  name: "レナート・ダルベッコ",
  reading: "れなーと・だるべっこ",
  nameEn: "Renato Dulbecco",
  year: 1975,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the interaction between tumour viruses and the genetic material of the cell",
  motivationJa:
    "がんウイルスと、細胞の遺伝のもととのはたらき合いについての発見に対して（デビッド・ボルティモア、ハワード・テミンと3人で受賞）",
  living: false,
  hitokoto:
    "がんをひきおこすウイルスの遺伝のもとが、細胞の遺伝子の中に入りこむことを示した人。",
  data: [
    ["生まれ", "1914年2月22日、イタリアのカタンザーロ"],
    ["亡くなった日", "2012年2月19日、アメリカのカリフォルニア州ラホヤ"],
    [
      "受賞",
      "1975年 ノーベル生理学・医学賞（ボルティモア、テミンと3分の1ずつ）",
    ],
    ["受賞のときの所属", "王立がん研究基金研究所（イギリスのロンドン）"],
    ["学び", "1930年 16歳で高校を卒業、トリノ大学で医学を学ぶ（1936年 卒業）"],
    [
      "しごと",
      "1947年 アメリカへ（インディアナでルリアと研究）、1949年 カリフォルニア工科大学、1962年 ソーク研究所、1972年 ロンドンの王立がん研究基金研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1910年に、ラウスが、がんをひきおこすウイルスがあることを示していた。では、そのウイルスは、どのようにして細胞をがんにするのだろうか。",
      fig: "dulbecco-virus",
    },
    {
      title: "どう考えたか",
      body: "1950年代、ダルベッコとなかまは、ウイルスの遺伝のもと（DNA）が、細胞の遺伝子の中に入りこむことを示した。",
      fig: "dulbecco-insert",
    },
    {
      title: "どう確かめられたか",
      body: "細胞の遺伝子の中に入りこんだウイルスの遺伝のもとは、細胞がふつうではないふえ方をするもとになる。この研究は、のちの RNA のウイルスの発見の土台にもなった。",
      fig: "dulbecco-growth",
    },
  ],
  stories: [
    {
      title: "地震計をつくった少年",
      body: "子どものころは物理学が好きで、イタリアのインペリアにある小さな気象台で、電子式の地震計をつくった。",
    },
    {
      title: "医学を選ぶ",
      body: "トリノ大学では、物理学や数学ではなく医学を選び、1936年に卒業した。",
    },
    {
      title: "ウイルスとの出会い",
      body: "1947年にアメリカにわたり、インディアナでルリアのもとでウイルスの研究を始めた。のちにテミンは、ダルベッコの研究室の学生だった。",
    },
  ],
  impact: {
    lead: "がんウイルスの研究は、がんと遺伝子のつながりの理解を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "がんウイルスの研究",
        value: "1950年代",
        note: "ウイルスの遺伝のもとが、細胞の遺伝子の中に入りこむことを示した。",
        source: {
          label: "NobelPrize.org「Renato Dulbecco – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1975/dulbecco/facts/",
        },
      },
      {
        label: "ソーク研究所",
        value: "1962年から",
        note: "ソーク研究所にうつり、のちに所長もつとめた（1988〜1992年）。",
        source: {
          label: "NobelPrize.org「Renato Dulbecco – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1975/dulbecco/biographical/",
        },
      },
    ],
    moneyNote:
      "がんウイルスの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ハワード・テミン（同じ年に受賞・ダルベッコの研究室の学生）",
      href: "/learn/nobel/temin",
    },
    {
      label: "デビッド・ボルティモア（同じ年に受賞）",
      href: "/learn/nobel/baltimore",
    },
    {
      label: "ペイトン・ラウス（がんをひきおこすウイルスを示した）",
      href: "/learn/nobel/rous",
    },
    {
      label: "サルバドール・ルリア（ウイルスの研究に導いた）",
      href: "/learn/nobel/luria",
    },
    {
      label: "マックス・デルブリュック（カリフォルニア工科大学のグループ）",
      href: "/learn/nobel/delbruck",
    },
    { label: "高校理科（生物・遺伝子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1975」",
      url: "https://www.nobelprize.org/prizes/medicine/1975/summary/",
    },
    {
      label: "NobelPrize.org「Renato Dulbecco – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1975/dulbecco/facts/",
    },
    {
      label: "NobelPrize.org「Renato Dulbecco – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1975/dulbecco/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

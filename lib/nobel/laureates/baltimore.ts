import type { NobelLaureate } from "../types";

// デビッド・ボルティモア（1975年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1975年 生理学・医学賞のボルティモアの facts、biographical）で確かめた（2026-12-11）。
// 亡くなった日（2025年9月6日）は facts による（ソーク研究所・カリフォルニア工科大学のお知らせでも亡くなったことを確かめた）。
// 研究の説明は facts のことばだけ。戦争、家族のこと、動物を使った実験のくわしいことは書かない。

export const BALTIMORE: NobelLaureate = {
  id: "baltimore",
  group: "world",
  name: "デビッド・ボルティモア",
  reading: "でびっど・ぼるてぃもあ",
  nameEn: "David Baltimore",
  year: 1975,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the interaction between tumour viruses and the genetic material of the cell",
  motivationJa:
    "がんウイルスと、細胞の遺伝のもととのはたらき合いについての発見に対して（レナート・ダルベッコ、ハワード・テミンと3人で受賞）",
  living: false,
  hitokoto:
    "RNA でできたウイルスの遺伝のもとが、「逆転写酵素」のはたらきで細胞の DNA に入りこめることを見つけた人。",
  data: [
    ["生まれ", "1938年3月7日、アメリカのニューヨーク"],
    ["亡くなった日", "2025年9月6日、アメリカのマサチューセッツ州ウッズホール"],
    ["受賞", "1975年 ノーベル生理学・医学賞（ダルベッコ、テミンと3分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（MIT、アメリカ）"],
    [
      "学び",
      "1960年 スワースモア大学 卒業（化学）、1964年 ロックフェラー大学で博士",
    ],
    [
      "しごと",
      "1965〜68年 ソーク研究所、1968年 MIT（1972年 教授）、のちにカリフォルニア工科大学の学長（1997年から）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ダルベッコは、がんウイルスの遺伝のもと（DNA）が、細胞の遺伝子の中に入りこむことを示していた。では、遺伝のもとが RNA でできているウイルスも、細胞の DNA の中に入りこめるのだろうか。",
      fig: "temin-question",
    },
    {
      title: "どう考えたか",
      body: "ボルティモアとテミンは、それぞれべつに研究し、RNA のウイルスも細胞の DNA の中に入りこめることを見つけた。そのときにはたらくのが「逆転写酵素」という酵素だった。",
      fig: "temin-enzyme",
    },
    {
      title: "どう確かめられたか",
      body: "遺伝の情報は DNA から RNA へ、一方向にだけ流れると考えられていた。RNA から DNA へうつることがわかり、この考えを見なおす必要が出てきた。",
      fig: "temin-flow",
    },
  ],
  stories: [
    {
      title: "夏の研究所で",
      body: "高校生のとき、夏に研究所ですごしたことがきっかけで、生物学に進むことにした。",
    },
    {
      title: "化学から分子生物学へ",
      body: "大学では化学で研究の論文を書いた。コールド・スプリング・ハーバーですごした夏をきっかけに、分子生物学に進んだ。",
    },
    {
      title: "ダルベッコのいたソーク研究所で",
      body: "1965年から68年まで、ソーク研究所で、ダルベッコとかかわりながら、はじめて自分の研究を進めた。",
    },
  ],
  impact: {
    lead: "逆転写酵素の発見は、遺伝の情報の流れの考え方を見なおすきっかけになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "逆転写酵素のはたらき",
        value: "1975年に受賞",
        note: "RNA のウイルスも、逆転写酵素のはたらきで細胞の DNA に入りこめることを見つけた。",
        source: {
          label: "NobelPrize.org「David Baltimore – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1975/baltimore/facts/",
        },
      },
      {
        label: "MITの教授",
        value: "1972年",
        note: "マサチューセッツ工科大学の生物学の教授になった。",
        source: {
          label: "NobelPrize.org「David Baltimore – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1975/baltimore/biographical/",
        },
      },
    ],
    moneyNote:
      "がんウイルスの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ハワード・テミン（同じ年に受賞・べつに同じ発見）",
      href: "/learn/nobel/temin",
    },
    {
      label: "レナート・ダルベッコ（同じ年に受賞）",
      href: "/learn/nobel/dulbecco",
    },
    {
      label: "サルバドール・ルリア（MITのがん研究センター）",
      href: "/learn/nobel/luria",
    },
    { label: "高校理科（生物・遺伝子の発現）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1975」",
      url: "https://www.nobelprize.org/prizes/medicine/1975/summary/",
    },
    {
      label: "NobelPrize.org「David Baltimore – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1975/baltimore/facts/",
    },
    {
      label: "NobelPrize.org「David Baltimore – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1975/baltimore/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

import type { NobelLaureate } from "../types";

// ハワード・テミン（1975年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1975年 生理学・医学賞のテミンの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争、家族のこと、動物を使った実験のくわしいことは書かない。

export const TEMIN: NobelLaureate = {
  id: "temin",
  group: "world",
  name: "ハワード・テミン",
  reading: "はわーど・てみん",
  nameEn: "Howard M. Temin",
  year: 1975,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the interaction between tumour viruses and the genetic material of the cell",
  motivationJa:
    "がんウイルスと、細胞の遺伝のもととのはたらき合いについての発見に対して（レナート・ダルベッコ、デビッド・ボルティモアと3人で受賞）",
  living: false,
  hitokoto:
    "RNA でできたウイルスの遺伝のもとが、細胞の DNA に入りこめることを、ボルティモアとはべつに見つけた人。",
  data: [
    ["生まれ", "1934年12月10日、アメリカのペンシルベニア州フィラデルフィア"],
    ["亡くなった日", "1994年2月9日、アメリカのウィスコンシン州マディソン"],
    [
      "受賞",
      "1975年 ノーベル生理学・医学賞（ダルベッコ、ボルティモアと3分の1ずつ）",
    ],
    ["受賞のときの所属", "ウィスコンシン大学（アメリカ）"],
    [
      "学び",
      "1955年 スワースモア大学 卒業（生物学）、1959年 カリフォルニア工科大学で博士（ダルベッコの研究室）",
    ],
    [
      "しごと",
      "1959〜60年 ダルベッコの研究室、1960年 ウィスコンシン大学のマッカードル研究所",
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
      body: "テミンとボルティモアは、それぞれべつに研究し、RNA のウイルスも細胞の DNA の中に入りこめることを見つけた。そのときにはたらくのが「逆転写酵素」という酵素だった。",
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
      title: "高校生の夏の研究所",
      body: "1949年から52年まで、高校生の夏の講座で研究所にかよい、生物の研究に心をひかれた。",
    },
    {
      title: "ダルベッコの研究室へ",
      body: "カリフォルニア工科大学の大学院で、はじめは発生学を学んだが、ダルベッコの研究室で動物のウイルスの研究にうつった。",
    },
    {
      title: "ウィスコンシンで",
      body: "1960年からウィスコンシン大学のマッカードル研究所で研究をつづけた。",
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
          label: "NobelPrize.org「Howard M. Temin – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1975/temin/facts/",
        },
      },
      {
        label: "ウィスコンシン大学",
        value: "1960年から",
        note: "マッカードル研究所で、がんの研究の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Howard M. Temin – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1975/temin/biographical/",
        },
      },
    ],
    moneyNote:
      "がんウイルスの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "デビッド・ボルティモア（同じ年に受賞・べつに同じ発見）",
      href: "/learn/nobel/baltimore",
    },
    {
      label: "レナート・ダルベッコ（同じ年に受賞・博士の研究の先生）",
      href: "/learn/nobel/dulbecco",
    },
    {
      label: "マックス・デルブリュック（カリフォルニア工科大学）",
      href: "/learn/nobel/delbruck",
    },
    { label: "高校理科（生物・遺伝子の発現）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1975」",
      url: "https://www.nobelprize.org/prizes/medicine/1975/summary/",
    },
    {
      label: "NobelPrize.org「Howard M. Temin – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1975/temin/facts/",
    },
    {
      label: "NobelPrize.org「Howard M. Temin – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1975/temin/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

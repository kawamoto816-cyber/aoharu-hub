import type { NobelLaureate } from "../types";

// ジョン・コーンフォース（1975年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1975年 化学賞のコーンフォースの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争、家族のことは書かない（共同研究者としての妻の名前は出さない）。

export const CORNFORTH: NobelLaureate = {
  id: "cornforth",
  group: "world",
  name: "ジョン・コーンフォース",
  reading: "じょん・こーんふぉーす",
  nameEn: "John Cornforth",
  year: 1975,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for his work on the stereochemistry of enzyme-catalyzed reactions",
  motivationJa: "酵素がはたらく反応の立体化学（分子の形の向き）の研究に対して（ウラジミール・プレローグと2人で受賞）",
  living: false,
  hitokoto:
    "酵素が分子を変えるとき、どの水素原子を入れかえるのかを、重さのちがう水素を目印にして調べた化学者。",
  data: [
    ["生まれ", "1917年9月7日、オーストラリアのシドニー"],
    ["亡くなった日", "2013年12月8日"],
    ["受賞", "1975年 ノーベル化学賞（プレローグと2分の1ずつ）"],
    ["受賞のときの所属", "サセックス大学（イギリス）"],
    ["学び", "1937年 シドニー大学 卒業、そのあとオックスフォード大学でロバート・ロビンソンのもとで研究"],
    [
      "しごと",
      "1946年 イギリスの医学研究会議の研究所、1962年 シェル社の酵素化学の研究所（共同所長）、1975年 サセックス大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "酵素は、体の中の化学反応を助けるが、できあがったものの一部にはならない。では、酵素は分子をどのように変えているのだろうか。たとえば、反応する分子の中の、どの水素原子を入れかえているのだろうか。",
      fig: "cornforth-enzyme",
    },
    {
      title: "どう考えたか",
      body: "1950年代のなかばから、コーンフォースは、重さのちがう水素（水素の同位体）を使った。重さがちがうと、反応する速さもちがう。これを目印にして、酵素がどの水素原子を入れかえるのかを調べた。",
      fig: "cornforth-isotope",
    },
    {
      title: "どう確かめられたか",
      body: "こうしてわかったことをもとに、コーンフォースは、生き物にとって大切な物質をいくつもつくることができた。",
      fig: "cornforth-make",
    },
  ],
  stories: [
    {
      title: "先生がみちびいた化学",
      body: "シドニーの高校で、化学の先生に化学の道へみちびかれた。14歳ごろには、家に手づくりの実験室をつくって、化学の実験をしていた。",
    },
    {
      title: "耳がきこえなくなっても",
      body: "10歳ごろから耳がきこえにくくなり、やがてまったくきこえなくなった。16歳で大学に入ると、講義はきこえなかったが、実験と、もとの論文を読むことに力を入れた。",
    },
    {
      title: "オックスフォードへ",
      body: "シドニー大学を出たあと、奨学金を得て、イギリスのオックスフォード大学で、のちのノーベル賞学者ロバート・ロビンソンのもとで研究した。",
    },
  ],
  impact: {
    lead: "酵素がはたらく反応を、分子の形の向きまで調べる研究は、生き物の体の中の化学の理解を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "同位体を使った研究",
        value: "1950年代なかばから",
        note: "重さのちがう水素を目印にして、酵素がどの水素を入れかえるのかを調べた。",
        source: {
          label: "NobelPrize.org「John Cornforth – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1975/cornforth/facts/",
        },
      },
      {
        label: "サセックス大学の教授",
        value: "1975年",
        note: "王立協会の研究教授として、サセックス大学にうつった。",
        source: {
          label: "NobelPrize.org「John Cornforth – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1975/cornforth/biographical/",
        },
      },
    ],
    moneyNote:
      "酵素の反応の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ウラジミール・プレローグ（同じ年に受賞・分子の立体化学）", href: "/learn/nobel/prelog" },
    { label: "ロバート・ロビンソン（オックスフォードでの先生）", href: "/learn/nobel/robinson" },
    { label: "ロバート・バーンズ・ウッドワード（同じころにステロイドの合成）", href: "/learn/nobel/woodward" },
    { label: "高校理科（化学・酵素と反応）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1975」",
      url: "https://www.nobelprize.org/prizes/chemistry/1975/summary/",
    },
    {
      label: "NobelPrize.org「John Cornforth – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1975/cornforth/facts/",
    },
    {
      label: "NobelPrize.org「John Cornforth – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1975/cornforth/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

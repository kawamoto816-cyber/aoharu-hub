import type { NobelLaureate } from "../types";

// ラッセル・ハルス（1993年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1993年 物理学賞の press release、ラッセル・ハルスの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 共同受賞者のジョセフ・テイラーは biographical のページが読めなかったので、ページはまだつくっていない。

export const HULSE: NobelLaureate = {
  id: "hulse",
  group: "world",
  name: "ラッセル・ハルス",
  reading: "らっせる・はるす",
  nameEn: "Russell A. Hulse",
  year: 1993,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the discovery of a new type of pulsar, a discovery that has opened up new possibilities for the study of gravitation",
  motivationJa:
    "新しい種類のパルサーを発見し、重力の研究に新しい道をひらいたことに対して（ジョセフ・テイラーと2分の1ずつ）",
  living: true,
  hitokoto:
    "大学院生のとき、たがいのまわりを回る2つの星（連星パルサー）を見つけ、アインシュタインの理論をためす「宇宙の実験室」をひらいた人。",
  data: [
    ["生まれ", "1950年11月28日、アメリカのニューヨーク"],
    ["受賞", "1993年 ノーベル物理学賞（テイラーと2分の1ずつ）"],
    ["受賞のときの所属", "プリンストン大学（アメリカ）"],
    ["学び", "1963年 ブロンクス科学高校に入学、1970年 クーパー・ユニオン大学（物理学）、1975年 マサチューセッツ大学で博士"],
    ["しごと", "1975〜77年 アメリカ国立電波天文台、1977年からプリンストン大学のプラズマ物理研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "パルサーは、とても小さく重い星で、灯台のように規則正しく電波を出す。アインシュタインの理論では、重いものが回ると「重力波」が出て、エネルギーを失うはずだった。でも、それをためす方法がなかった。",
      fig: "psr-pulsar",
    },
    {
      title: "どう考えたか",
      body: "1974年、大学院生だったハルスは、先生のテイラーとともに、プエルトリコの直径300メートルの電波望遠鏡で、もう1つの星とたがいのまわりを8時間たらずで回るパルサーを見つけた。",
      fig: "psr-orbit",
    },
    {
      title: "どう確かめられたか",
      body: "パルサーは原子時計に負けないほど正確な時計のようにはたらく。2つの星の回り方は少しずつ速くなり、それはアインシュタインの理論で重力波が出る場合の予想とよく合った。1978年の終わりに、テイラーたちが発表した。",
      fig: "psr-shrink",
    },
  ],
  stories: [
    {
      title: "たくさんの趣味",
      body: "子どものころ、化学の実験セット、組み立ておもちゃ、チョウの採集、写真、望遠鏡など、たくさんの趣味を楽しんだ。",
    },
    {
      title: "手づくりの電波望遠鏡",
      body: "1963年からの高校時代、本を見ながらアンテナをつくり、電波望遠鏡を組み立てた。うまく動かなかったが、多くのことを学んだ。",
    },
    {
      title: "コンピューターで星の軌道",
      body: "大学では、コンピューターで星の軌道を計算するプログラムを自分で書いて、プログラミングをおぼえた。",
    },
  ],
  impact: {
    lead: "連星パルサーの発見は、重力波を調べる道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "連星パルサーの発見",
        value: "1974年",
        note: "たがいのまわりを回る2つの星のうち、1つがパルサーであるものを見つけた。",
        source: {
          label: "NobelPrize.org「Russell A. Hulse – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1993/hulse/facts/",
        },
      },
      {
        label: "重力波のしるし",
        value: "理論と0.5%ほどで一致",
        note: "ノーベル財団の発表は、軌道の変化がアインシュタインの理論の予想と、約0.5%のちがいで合ったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1993年）」",
          url: "https://www.nobelprize.org/prizes/physics/1993/press-release/",
        },
      },
    ],
    moneyNote:
      "天文学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アルベルト・アインシュタイン（相対性理論）", href: "/learn/nobel/einstein" },
    { label: "中学理科（地球と宇宙）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1993年）」",
      url: "https://www.nobelprize.org/prizes/physics/1993/press-release/",
    },
    {
      label: "NobelPrize.org「Russell A. Hulse – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1993/hulse/facts/",
    },
    {
      label: "NobelPrize.org「Russell A. Hulse – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1993/hulse/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

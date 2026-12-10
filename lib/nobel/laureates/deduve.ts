import type { NobelLaureate } from "../types";

// クリスチャン・ド・デューブ（1974年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1974年 生理学・医学賞のド・デューブの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts と biographical のことばだけ。戦争、家族のことは書かない。

export const DEDUVE: NobelLaureate = {
  id: "deduve",
  group: "world",
  name: "クリスチャン・ド・デューブ",
  reading: "くりすちゃん・ど・でゅーぶ",
  nameEn: "Christian de Duve",
  year: 1974,
  field: "medicine",
  share: 1 / 3,
  motivationEn: "for their discoveries concerning the structural and functional organization of the cell",
  motivationJa:
    "細胞のつくりと、はたらきのしくみについての発見に対して（アルベール・クロード、ジョージ・パラーデと3人で受賞）",
  living: false,
  hitokoto:
    "細胞の中で、いらなくなったものや細菌を分解する部品「リソソーム」を見つけた人。",
  data: [
    ["生まれ", "1917年10月2日、イギリスのテムズ・ディットン（ロンドンの近く）"],
    ["亡くなった日", "2013年5月4日、ベルギーのネテン"],
    ["受賞", "1974年 ノーベル生理学・医学賞（クロード、パラーデと3分の1ずつ）"],
    ["受賞のときの所属", "ロックフェラー大学（アメリカ）、ルーヴァン・カトリック大学（ベルギー）"],
    ["学び", "1934年 ルーヴァン・カトリック大学に入る、1941年 医学の学位、そのあと化学も学ぶ"],
    [
      "しごと",
      "1946〜47年 ストックホルムのノーベル医学研究所とアメリカのワシントン大学で研究、1947年 ルーヴァンで教える（1951年 教授）、1962年 ロックフェラー研究所の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "アルベール・クロードが、電子顕微鏡と、遠心分離機で細胞を部品ごとに分ける方法を使えるようにしたことで、細胞の中をくわしく調べる道がひらけた。では、細胞の中には、ほかにどんな部品があるのだろうか。",
      fig: "deduve-parts",
    },
    {
      title: "どう考えたか",
      body: "ド・デューブは、細胞を部品ごとに分ける方法を使って、細胞の中の小さな部品を調べた。そして、ものを分解するはたらきをもつ部品があることを見つけた。",
      fig: "deduve-lysosome",
    },
    {
      title: "どう確かめられたか",
      body: "1955年、ド・デューブはこの部品を「リソソーム」と名づけた。リソソームは、細菌や、古くなった細胞の部品などを分解する。のちに、ペルオキシソームという部品も見つけた。",
      fig: "deduve-digest",
    },
  ],
  stories: [
    {
      title: "4つのことば",
      body: "ベルギーのアントワープで育った。学校では4つのことばを話した。文学にもひかれたが、医学を選んだ。",
    },
    {
      title: "化学も学ぶ",
      body: "医学の学位をとったあと、さらに化学も学び、インスリンのはたらくしくみを研究した。",
    },
    {
      title: "本を書いて伝える",
      body: "のちに、細胞のしくみや、生命のはじまりについて、一般の人に向けた本を3冊書いた。",
    },
  ],
  impact: {
    lead: "リソソームの発見は、細胞が中でものを分解するしくみの理解につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "リソソームの発見",
        value: "1955年",
        note: "細菌や古くなった細胞の部品などを分解する、細胞の中の部品を見つけた。",
        source: {
          label: "NobelPrize.org「Christian de Duve – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1974/duve/facts/",
        },
      },
      {
        label: "ロックフェラー研究所",
        value: "1962年から",
        note: "ルーヴァンでのしごとをつづけながら、ニューヨークのロックフェラー研究所の教授になった。",
        source: {
          label: "NobelPrize.org「Christian de Duve – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1974/duve/biographical/",
        },
      },
    ],
    moneyNote:
      "細胞の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アルベール・クロード（同じ年に受賞・細胞を分ける方法）", href: "/learn/nobel/claude" },
    { label: "ジョージ・パラーデ（同じ年に受賞・リボソーム）", href: "/learn/nobel/palade" },
    { label: "フーゴ・テオレル（ストックホルムでいっしょに研究した）", href: "/learn/nobel/theorell" },
    { label: "カール・コリ（ワシントン大学でいっしょに研究した）", href: "/learn/nobel/ccori" },
    { label: "ゲルティー・コリ（ワシントン大学でいっしょに研究した）", href: "/learn/nobel/gcori" },
    { label: "中学理科（生物の体のつくり・細胞）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・細胞の構造）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1974」",
      url: "https://www.nobelprize.org/prizes/medicine/1974/summary/",
    },
    {
      label: "NobelPrize.org「Christian de Duve – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1974/duve/facts/",
    },
    {
      label: "NobelPrize.org「Christian de Duve – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1974/duve/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

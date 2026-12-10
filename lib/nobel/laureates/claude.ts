import type { NobelLaureate } from "../types";

// アルベール・クロード（1974年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1974年 生理学・医学賞の summary、クロードの facts、biographical）で確かめた（2026-12-11）。
// 生まれた年は、同じサイトの中で facts が1898年、biographical（本人の文）が1899年と食いちがうので、両方を書く。
// 研究の説明は facts のことばだけ。戦争、家族のことは書かない。

export const CLAUDE: NobelLaureate = {
  id: "claude",
  group: "world",
  name: "アルベール・クロード",
  reading: "あるべーる・くろーど",
  nameEn: "Albert Claude",
  year: 1974,
  field: "medicine",
  share: 1 / 3,
  motivationEn: "for their discoveries concerning the structural and functional organization of the cell",
  motivationJa:
    "細胞のつくりと、はたらきのしくみについての発見に対して（クリスチャン・ド・デューブ、ジョージ・パラーデと3人で受賞）",
  living: false,
  hitokoto:
    "できたばかりの電子顕微鏡と、細胞をこわして部品ごとに分ける方法で、細胞の中の小さな部品（細胞小器官）を調べはじめた人。",
  data: [
    [
      "生まれ",
      "1898年8月24日、ベルギーのロングリエ（ノーベル賞の公式サイトの Facts による。同じサイトの本人の文では1899年）",
    ],
    ["亡くなった日", "1983年5月22日、ベルギーのブリュッセル"],
    ["受賞", "1974年 ノーベル生理学・医学賞（ド・デューブ、パラーデと3分の1ずつ）"],
    ["受賞のときの所属", "ルーヴァン・カトリック大学（ベルギー）"],
    ["学び", "リエージュ大学（ベルギー）で医学を学ぶ（1928年）"],
    [
      "しごと",
      "1928〜29年 ベルリンの研究所、1929年 アメリカのロックフェラー研究所、のちにベルギーのジュール・ボルデ研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中には、いろいろな小さな部品（細胞小器官）がある。でも、ふつうの顕微鏡では小さすぎて、そのつくりやはたらきは、よくわからなかった。",
      fig: "claude-cell",
    },
    {
      title: "どう考えたか",
      body: "1945年ごろ、クロードは、できたばかりの電子顕微鏡を使った。電子顕微鏡では、それまでよりずっとくわしく見ることができた。",
      fig: "claude-em",
    },
    {
      title: "どう確かめられたか",
      body: "クロードは、細胞をくだいて、遠心分離機でぐるぐる回し、部品ごとに分ける方法も考えた。分けた部品を1つずつくわしく調べられるようになり、細胞の研究が大きく進んだ。",
      fig: "claude-centrifuge",
    },
  ],
  stories: [
    {
      title: "森の村の小さな学校",
      body: "ベルギーのアルデンヌ地方の小さな村で育ち、教室が1つだけの村の学校にかよった。子どものころ、教会の鐘をならす役もしていた。",
    },
    {
      title: "本の中の世界",
      body: "8歳半のころ、学校に行っていた兄の本を見て、「本の中の世界」に心をひかれた。",
    },
    {
      title: "いのちを知りたくて",
      body: "医学部に入ったのは、いのちとは何か、どこから来たのか、どんな病気があるのかを学びたかったからだと、本人が書いている。",
    },
  ],
  impact: {
    lead: "細胞を部品ごとに分けて調べる方法は、細胞の研究（細胞生物学）を大きく前に進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "細胞の部品の研究",
        value: "1945年ごろ",
        note: "電子顕微鏡と、遠心分離機で部品を分ける方法で、細胞小器官を調べはじめた。",
        source: {
          label: "NobelPrize.org「Albert Claude – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1974/claude/facts/",
        },
      },
      {
        label: "ロックフェラー研究所",
        value: "1929年から",
        note: "アメリカのロックフェラー研究所（いまのロックフェラー大学）で研究した。",
        source: {
          label: "NobelPrize.org「Albert Claude – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1974/claude/biographical/",
        },
      },
    ],
    moneyNote:
      "細胞の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "クリスチャン・ド・デューブ（同じ年に受賞・リソソーム）", href: "/learn/nobel/deduve" },
    { label: "ジョージ・パラーデ（同じ年に受賞・リボソーム）", href: "/learn/nobel/palade" },
    { label: "ジュール・ボルデ（名前のついた研究所の所長をつとめた）", href: "/learn/nobel/bordet" },
    { label: "中学理科（生物の体のつくり・細胞）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・細胞の構造）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1974」",
      url: "https://www.nobelprize.org/prizes/medicine/1974/summary/",
    },
    {
      label: "NobelPrize.org「Albert Claude – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1974/claude/facts/",
    },
    {
      label: "NobelPrize.org「Albert Claude – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1974/claude/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

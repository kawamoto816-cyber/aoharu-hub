import type { NobelLaureate } from "../types";

// ライナス・ポーリング（1954年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。「電気陰性度」「混成軌道」は読んだページにないので書かない。
// 平和賞の年は「1962年」（facts）と「1963年」（biographical）で書き方がちがうので、出典名をつけて短く書く。政治の話は書かない。
// 写真は1954年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団）。

export const PAULING: NobelLaureate = {
  id: "pauling",
  group: "world",
  name: "ライナス・ポーリング",
  reading: "らいなす・ぽーりんぐ",
  nameEn: "Linus Carl Pauling",
  year: 1954,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his research into the nature of the chemical bond and its application to the elucidation of the structure of complex substances",
  motivationJa:
    "化学結合の性質を研究し、それを使って複雑な物質の構造を明らかにしたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "量子力学を使って、原子どうしがどうやって結びついて分子になるのか（化学結合）を説明した人。タンパク質の基本の形「αヘリックス」も発表した。",
  photo: {
    src: "/media/nobel/pauling.jpg",
    width: 280,
    height: 396,
    alt: "本だなの前で、あごに手をあててほほえむ男性の白黒の肖像写真",
    caption: "ライナス・ポーリング（1954年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Linus_Pauling.jpg",
    },
  },
  data: [
    ["生まれ", "1901年2月28日、アメリカのオレゴン州ポートランド"],
    ["亡くなった日", "1994年8月19日"],
    ["受賞", "1954年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    [
      "学び",
      "1922年 オレゴン州立大学（化学工学）、1925年 カリフォルニア工科大学で博士",
    ],
    [
      "しごと",
      "1931年 カリフォルニア工科大学の教授、1936〜1958年 化学・化学工学部門の部門長",
    ],
    [
      "もう1つのノーベル賞",
      "ノーベル平和賞（facts では1962年、biographical では1963年）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子は結びついて分子になる。1920年代に量子力学が生まれ、物理学だけでなく化学にも大きな影響をあたえた。けれども、原子どうしがどうやって結びつくのかは、まだくわしく説明できていなかった。",
      fig: "pauling-question",
    },
    {
      title: "どう考えたか",
      body: "1919年から、原子どうしが電子を2個ずつ分けあって結びつくという考えをもとに、分子の形と化学結合に興味をもった。1930年代、量子力学を使って化学結合を説明した先がけの一人になった。",
      fig: "pauling-bond",
    },
    {
      title: "どう確かめられたか",
      body: "化学結合の考えを、生き物にとって大切な物質の形を調べることにも使った。1951年には、多くのタンパク質の基本の部品となる「αヘリックス（らせん）」の構造を発表した。",
      fig: "pauling-helix",
    },
  ],
  stories: [
    {
      title: "学生のうちに先生に",
      body: "オレゴン州立大学の学生だった1919年から1920年にかけて、大学で化学の分析を教える先生をつとめた。",
    },
    {
      title: "ヨーロッパで学ぶ",
      body: "1926年から1927年にかけて、ヨーロッパの大学で、ゾンマーフェルト、シュレーディンガー、ボーアのもとで研究した。",
    },
    {
      title: "9か国語になった教科書",
      body: "1939年に本『The Nature of the Chemical Bond（化学結合の性質）』を出した。1947年の教科書『General Chemistry』は、9つの言葉に訳された。書いた論文などは、およそ350になる。",
    },
  ],
  impact: {
    lead: "量子力学を化学に使い、原子の結びつきとタンパク質の形を明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "化学結合の説明",
        value: "1930年代",
        note: "量子力学を使って、原子が結びついて分子になるしくみを説明した先がけの一人。",
        source: {
          label: "NobelPrize.org「Linus Pauling – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1954/pauling/facts/",
        },
      },
      {
        label: "αヘリックス",
        value: "1951年",
        note: "多くのタンパク質の基本の部品となる構造を発表した。",
        source: {
          label: "NobelPrize.org「Linus Pauling – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1954/pauling/facts/",
        },
      },
    ],
    moneyNote:
      "化学結合の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・化学結合、タンパク質）", href: "/learn/ko-rika" },
    {
      label: "ラングミュア（電子を分けあう結合の論文に刺激を受けた）",
      href: "/learn/nobel/langmuir",
    },
    {
      label: "シュレーディンガー（ヨーロッパで学んだ）",
      href: "/learn/nobel/schrodinger",
    },
    { label: "ボーア（ヨーロッパで学んだ）", href: "/learn/nobel/bohr" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Linus Pauling – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1954/pauling/facts/",
    },
    {
      label: "NobelPrize.org「Linus Pauling – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1954/pauling/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

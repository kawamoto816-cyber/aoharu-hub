import type { NobelLaureate } from "../types";

// ヴェルナー・ハイゼンベルク（1932年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1932年の summary）で確かめた（2026-12-05）。
// summary によると、1932年の物理学賞は1年あとにまわされ、1933年にさずけられた。
// 水素の「同素体」のくわしい説明は読んだページにないので書かない。戦争中のことは書かない。
// 亡くなった場所は facts だけなので書かない。

export const HEISENBERG: NobelLaureate = {
  id: "heisenberg",
  group: "world",
  name: "ヴェルナー・ハイゼンベルク",
  reading: "ゔぇるなー・はいぜんべるく",
  nameEn: "Werner Karl Heisenberg",
  year: 1932,
  field: "physics",
  share: 1,
  motivationEn:
    "for the creation of quantum mechanics, the application of which has, inter alia, led to the discovery of the allotropic forms of hydrogen",
  motivationJa:
    "量子力学をつくりあげたことに対して。その応用から、水素の同素体が見つかった（単独受賞）",
  living: false,
  hitokoto:
    "23歳で、原子の世界をあらわす新しい物理学「量子力学」をつくった人。粒子の位置と速さは、同時にかぎりなく正確には決められないという「不確定性関係」でも知られる。",
  photo: {
    src: "/media/nobel/heisenberg.jpg",
    width: 426,
    height: 560,
    alt: "男性の白黒の肖像写真",
    caption: "ヴェルナー・ハイゼンベルク（1933年）",
    credit: {
      via: "Wikimedia Commons（ドイツ連邦公文書館 Bild 183-R57262）",
      author: "作者不明",
      license: "CC BY-SA 3.0 de",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/",
      source:
        "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild183-R57262,_Werner_Heisenberg_(cropped,_upright).jpg",
    },
  },
  data: [
    ["生まれ", "1901年12月5日、ドイツのヴュルツブルク"],
    ["亡くなった日", "1976年2月1日"],
    [
      "受賞",
      "1932年 ノーベル物理学賞（単独受賞。実際にさずけられたのは1933年）",
    ],
    ["受賞のときの所属", "ライプツィヒ大学"],
    ["学び", "ミュンヘン大学（1923年 博士）、ゲッティンゲン大学"],
    [
      "しごと",
      "1927年 ライプツィヒ大学の教授（26歳）、1958年 ミュンヘン大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ボーアの原子のモデルは、水素の光をうまく説明できた。けれど、もっと複雑な原子や分子には広げられなかった。電子は本当に、惑星のような決まった軌道を回っているのだろうか。",
      fig: "heisenberg-question",
    },
    {
      title: "どう考えたか",
      body: "ハイゼンベルクは、電子の軌道のような見えないものではなく、原子が出す光のように、実際に観測できる量だけで理論をつくろうと考えた。1925年、位置や速さなどを「行列」であらわす量子力学をつくった。",
      fig: "heisenberg-matrix",
    },
    {
      title: "どう確かめられたか",
      body: "1927年には「不確定性関係」を発表した。動いている粒子の位置と運動量は、同時にかぎりなく正確には決められない。人間の大きさの世界では気にならないが、原子の世界ではとても大切なことだった。",
      fig: "heisenberg-uncertainty",
    },
  ],
  stories: [
    {
      title: "ボーアのもとで",
      body: "ゲッティンゲンでマックス・ボルンの助手をつとめたあと、コペンハーゲンでボーアのもとで研究した。",
    },
    {
      title: "日本にも来た",
      body: "1929年には、アメリカ、日本、インドをまわって講演をした。",
    },
    {
      title: "ピアノの名手",
      body: "趣味はクラシック音楽で、すぐれたピアニストだった。7人の子どもにめぐまれた。",
    },
  ],
  impact: {
    lead: "量子力学は、原子や分子、電子のふるまいを理解する現代の物理学の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "行列の量子力学",
        value: "1925年",
        note: "観測できる量だけを使って、原子の世界をあらわした。",
        source: {
          label: "NobelPrize.org「Werner Heisenberg – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1932/heisenberg/facts/",
        },
      },
      {
        label: "不確定性関係",
        value: "1927年",
        note: "位置と速さを同時に正確に決められる限界を示した。",
        source: {
          label: "NobelPrize.org「Werner Heisenberg – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1932/heisenberg/facts/",
        },
      },
    ],
    moneyNote:
      "量子力学の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子）", href: "/learn/ko-rika" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
    { label: "ド・ブロイ（電子の波）", href: "/learn/nobel/broglie" },
    {
      label: "シュレーディンガー（波動方程式）",
      href: "/learn/nobel/schrodinger",
    },
    {
      label: "ブロッホ（ライプツィヒでの教え子・核磁気）",
      href: "/learn/nobel/bloch",
    },
    { label: "ボルン（いっしょに行列力学を発表）", href: "/learn/nobel/born" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1932」",
      url: "https://www.nobelprize.org/prizes/physics/1932/summary/",
    },
    {
      label: "NobelPrize.org「Werner Heisenberg – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1932/heisenberg/facts/",
    },
    {
      label: "NobelPrize.org「Werner Heisenberg – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1932/heisenberg/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

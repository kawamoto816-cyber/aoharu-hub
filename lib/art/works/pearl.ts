import type { ArtWork } from "../types";

// 真珠の耳飾りの少女。基本データはマウリッツハイス美術館の作品ページで確認（2026-12-01）。
// 試作の「フェルメールの作品は30数点」は確かめられなかったので書かない。

export const PEARL: ArtWork = {
  id: "pearl",
  group: "seiyo",
  title: "真珠の耳飾りの少女",
  artist: "ヨハネス・フェルメール",
  hitokoto:
    "暗い背景に、光の点がいくつか。それだけで、ふり向いた一瞬がとまる。",
  data: [
    ["制作", "1665年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦44.5×横39cm"],
    ["所蔵", "マウリッツハイス美術館（デン・ハーグ）"],
  ],
  image: {
    src: "/media/art/pearl.jpg",
    width: 1013,
    height: 1200,
    alt: "暗い背景の前で、青と黄の布を頭に巻いた少女がふり向く。耳に大きな真珠が光る",
    credit: {
      via: "Wikimedia Commons",
      author: "ヨハネス・フェルメール",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:1665_Girl_with_a_Pearl_Earring.jpg",
    },
  },
  official: {
    label: "マウリッツハイス美術館「Girl with a Pearl Earring」",
    url: "https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring/",
  },
  points: [
    {
      title: "光の点",
      body: "真珠、目、唇に置かれた小さな明るい点が、光を受けたつやを表します。少ない点で、しっとりした質感が出ます。",
      kata: ["light", "mat"],
    },
    {
      title: "暗い背景",
      body: "背景を暗く沈めたことで、顔と布の色が前に浮かびます。",
      kata: ["light", "comp"],
    },
    {
      title: "高価な青",
      body: "ターバンの青には、天然のウルトラマリン（ラピスラズリという石からつくる、当時とても高価な絵の具）が使われています。",
      kata: ["color", "mat"],
    },
  ],
  stories: [
    {
      title: "だれかの肖像ではない",
      body: "特定の人の肖像ではなく、表情や衣装を描いた「トローニー」とよばれる種類の絵だと考えられています。モデルがだれかは分かっていません。",
    },
    {
      title: "左上の小さなサイン",
      body: "画面の左上に「IVMeer」と、名前の一部を組み合わせたサインが書かれています。",
    },
    {
      title: "寄贈で美術館へ",
      body: "この作品は1902年に寄贈され、マウリッツハイス美術館の所蔵になりました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "少ない光の点で質感と一瞬の表情をとらえた",
    },
    { key: "技術", score: 5, why: "光の点と、なめらかな色の重なり" },
    { key: "希少性", score: 5, why: "フェルメールの作品は数が少なく、代表作" },
    { key: "物語", score: 4, why: "モデルがだれか分からないなぞ" },
    {
      key: "影響",
      score: 5,
      why: "フェルメールを代表する1枚として、広く親しまれている",
    },
  ],
  price: {
    anchor: {
      title: "ヴァージナルの前に座る若い女",
      artist: "ヨハネス・フェルメール",
      sale: "2004年7月、サザビーズ（ロンドン）。1,620万ポンド",
      year: 2004,
      usd: 30_000_000,
      usdLabel: "約3,000万ドル（報道のドル換算）",
      source: {
        label: "Fox News「Vermeer Painting Sells for $30M at Auction」",
        url: "https://www.foxnews.com/story/vermeer-painting-sells-for-30m-at-auction",
      },
      rule: "① 同じ作者の作品。フェルメールの絵画の、近年の落札記録",
      scoreTotal: 15,
      scoreWhy:
        "革新性3・技術3・希少性4・物語3・影響2（フェルメール作かどうか議論があった）",
      views: 7_506,
    },
    views: 535_507,
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "monalisa",
      text: "こちらを見る人物の絵どうし。ぼかしのレオナルドと、光の点のフェルメール。",
    },
  ],
  kata: ["light", "color", "mat", "compare"],
  quiz: [
    {
      q: "特定の人の肖像ではなく、表情や衣装を描いた絵の種類を何といいますか。",
      a: "トローニー",
      why: "真珠の耳飾りの少女は、この種類の絵だと考えられている。",
    },
    {
      q: "ターバンの青に使われた、ラピスラズリからつくる高価な絵の具を何といいますか。",
      a: "ウルトラマリン",
      why: "天然のものは当時とても高価だった。",
    },
    {
      q: "真珠や目、唇に置かれた小さな明るい点は、何を表していますか。",
      a: "光を受けたつや（ハイライト）",
      why: "少ない点で、しっとりした質感を出している。",
    },
  ],
  related: [
    {
      label: "中学美術：バロックから印象派へ",
      href: "/learn/lecture/j-art-baroque-insho",
    },
    { label: "中学美術：明暗と立体感", href: "/learn/lecture/j-art-meian" },
  ],
  sources: [
    {
      label: "Mauritshuis「Girl with a Pearl Earring」",
      url: "https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring/",
    },
    {
      label:
        "Wikipedia「Girl with a Pearl Earring」（トローニー・ウルトラマリン・1902年の寄贈）",
      url: "https://en.wikipedia.org/wiki/Girl_with_a_Pearl_Earring",
    },
  ],
  checkedAt: "2026-12-01",
};

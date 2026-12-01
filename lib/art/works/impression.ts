import type { ArtWork } from "../types";

// 印象・日の出（モネ）。基本データ・描いた場所と経緯・1874年の展示と「印象派」の名の由来は、マルモッタン・モネ美術館の作品ページ（notice/4014）で確認（2026-12-02）。
// 1872年・油彩・カンヴァス・50×65cm・左下に署名、「72」はあとから・1940年にドノップ・ド・モンシー夫妻が寄贈・
// 1872年11月ごろ、ル・アーヴルのホテルの部屋の窓から早朝の外港を描いた、数時間で描いた、手前の舟と橙色の太陽・その反射は最後に加えた・
// 1874年の第1回展（ナダールの旧アトリエ）に出品、題を聞かれて「印象」と付けた、ルイ・ルロワが4月25日の『シャリヴァリ』でからかい、数日後カスタニャリが肯定的に「印象派」と使った。
// 画像は Wikimedia Commons（PD-Art）。推定価格は docs/art-price.md の規則。

export const IMPRESSION: ArtWork = {
  id: "impression",
  group: "seiyo",
  title: "印象・日の出",
  artist: "クロード・モネ",
  hitokoto:
    "靄の港に、オレンジの太陽がひとつ。この絵の題名から「印象派」という名前が生まれた。",
  data: [
    ["制作", "1872年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦50×横65cm"],
    ["所蔵", "マルモッタン・モネ美術館（パリ）"],
  ],
  image: {
    src: "/media/art/impression.jpg",
    width: 1400,
    height: 1086,
    alt: "青灰色の靄に包まれた港。空にオレンジ色の太陽が浮かび、水面にその光が映る。手前に小舟",
    credit: {
      via: "Wikimedia Commons",
      author: "クロード・モネ",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Monet_-_Impression,_Sunrise.jpg",
    },
  },
  official: {
    label: "マルモッタン・モネ美術館「Impression, soleil levant」",
    url: "https://marmottan.fr/en/notice/4014",
  },
  points: [
    {
      title: "最後に置いた太陽",
      body: "手前の小舟と、オレンジ色の太陽、その水面への映りこみは、仕上げの段階で最後に描き加えられました。青灰色の画面の中で、なぜ太陽がこれほど目立つのか考えてみましょう。",
      kata: ["color", "order"],
    },
    {
      title: "数時間で描いた",
      body: "ホテルの部屋の窓から見た、夜明けの港の眺めを数時間ですばやく描きました。自由な筆づかいは、見た人を驚かせました。筆のあとを追ってみましょう。",
      kata: ["mat", "light"],
    },
    {
      title: "靄の中の港",
      body: "クレーン、煙突、船のマストが、秋の夜明けの湯気と靄に包まれています。何がどこにあるのか、形をさがしてみましょう。",
      kata: ["comp", "light"],
    },
  ],
  stories: [
    {
      title: "「印象」と名付けた",
      body: "1874年、モネたちは自分たちで展覧会を開きました。目録の題名を聞かれたモネは、「ル・アーヴルの眺め」では通らないと考え、「印象」と付けました。",
    },
    {
      title: "からかいから生まれた名前",
      body: "記者のルイ・ルロワは、1874年4月25日の雑誌でこの題名を使って若い画家たちをからかう記事を書きました。数日後、批評家カスタニャリがよい意味で「印象派」とよび、それがモネたちのグループの名前になりました。",
    },
    {
      title: "ル・アーヴルの港",
      body: "描かれたのは、フランス北部の港町ル・アーヴルの外港です。1872年11月ごろ、モネは港に面したホテルに泊まり、部屋の窓からこの景色を見ました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "細かい描写より、その場の「印象」をつかむ描き方",
    },
    { key: "技術", score: 4, why: "数時間で、靄と光をすばやい筆で表す" },
    { key: "希少性", score: 5, why: "「印象派」の名の由来となった1点" },
    { key: "物語", score: 5, why: "からかいの記事から生まれた名前" },
    {
      key: "影響",
      score: 5,
      why: "印象派という美術の流れの象徴",
    },
  ],
  price: {
    anchor: {
      title: "積みわら",
      artist: "クロード・モネ",
      sale: "2019年5月、サザビーズ（ニューヨーク）",
      year: 2019,
      usd: 110_747_000,
      usdLabel: "約1億1,075万ドル",
      source: {
        label:
          "サザビーズ「Monet's Meules Sells For Astonishing $110.7 Million, A New Artist Record」（2019年）",
        url: "https://www.sothebys.com/en/articles/monets-meules-sells-for-astonishing-110-7-million-a-new-artist-record",
      },
      rule: "① 同じ作者の作品。モネの落札最高額（2019年時点）",
      scoreTotal: 17,
      scoreWhy: "革新性4・技術4・希少性3・物語3・影響3",
      views: 9_810,
      viewsNote: "連作「積みわら」の記事でくらべた",
    },
    views: 38_946,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "jatte",
      text: "同じころのフランスの川辺の絵。すばやい筆で光をとらえるモネと、計算した色の点で組み立てるスーラです。",
    },
    {
      id: "wave",
      text: "どちらも水と空の絵。浮世絵の波と、靄の港の水面を比べましょう。",
    },
  ],
  kata: ["color", "light", "mat", "comp", "order"],
  quiz: [
    {
      q: "「印象派」という名前のもとになった、モネの絵の題名は何ですか。",
      a: "印象・日の出",
      why: "1874年の展覧会で、モネが「印象」と題を付けた。",
    },
    {
      q: "この絵に描かれているのは、フランスのどこの港ですか。",
      a: "ル・アーヴル",
      why: "ホテルの部屋の窓から見た、夜明けの外港。",
    },
    {
      q: "この絵の中で、最後に描き加えられたものは何ですか。",
      a: "太陽とその映りこみ（と手前の小舟）",
      why: "仕上げの段階で加えられた。",
    },
  ],
  sources: [
    {
      label:
        "マルモッタン・モネ美術館「Impression, soleil levant」（作品ページ）",
      url: "https://marmottan.fr/en/notice/4014",
    },
    {
      label:
        "サザビーズ「Monet's Meules Sells For Astonishing $110.7 Million, A New Artist Record」（2019年）",
      url: "https://www.sothebys.com/en/articles/monets-meules-sells-for-astonishing-110-7-million-a-new-artist-record",
    },
  ],
  checkedAt: "2026-12-02",
};

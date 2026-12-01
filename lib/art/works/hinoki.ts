import type { ArtWork } from "../types";

// 檜図屏風（狩野永徳・東京国立博物館）。原本の情報・もとの襖・2013年の修理・構図はキヤノン綴プロジェクト（ColBase の解説を引用）、
// 永徳の生没年と48歳での急逝は和樂web（2023年）で確認（2026-12-01）。国宝に指定された年は今回の資料にないので書かない。
// 画像は Wikimedia Commons（パブリックドメイン、2026-12-01 に確認）。推定価格は docs/art-price.md の規則で計算（閲覧数は2026-12-01にPC側で取得）。

export const HINOKI: ArtWork = {
  id: "hinoki",
  group: "kokuho",
  title: "檜図屏風",
  reading: "ひのきずびょうぶ",
  artist: "狩野永徳",
  kokuho: true,
  hitokoto:
    "金の大地から、ねじれながら伸びる檜の巨木。この年に亡くなった永徳の、最晩年の作。",
  data: [
    ["時代", "安土桃山時代・1590年（天正18）"],
    ["形", "四曲一双の屏風（もとは襖4枚）"],
    ["材料", "紙本金地着色"],
    ["大きさ", "各 縦170.0×横230.4cm"],
    ["所蔵", "東京国立博物館"],
  ],
  image: {
    src: "/media/art/hinoki.jpg",
    width: 1200,
    height: 450,
    alt: "金の雲と大地のあいだに、ねじれた幹の檜の巨木と岩、青い水面",
    credit: {
      via: "Wikimedia Commons（東京国立博物館の画像による）",
      author: "狩野永徳",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Kano_Eitoku_-_Cypress_Trees.jpg",
    },
  },
  official: {
    label: "キヤノン 綴プロジェクト「檜図屏風」（原本の情報）",
    url: "https://global.canon/ja/tsuzuri/works/hinokizu/",
  },
  points: [
    {
      title: "ねじれる幹、広がる枝",
      body: "檜の幹は大きくねじれながら立ち上がり、太い枝が画面いっぱいに広がります。1本の木だけで、大きな画面を支配しています。",
      kata: ["comp", "style"],
    },
    {
      title: "描かれているのは、木と岩と水だけ",
      body: "金箔を貼った大地と雲のほかに描かれているのは、檜と岩、群青の水面だけ。少ないものを、思いきり大きく描いています。",
      kata: ["comp", "color"],
    },
    {
      title: "はがれた絵の具が語ること",
      body: "絵の具がはがれた部分から、もとはもっと多くの緑の葉が描かれていたことが分かります。いまの姿は、400年以上たった姿だということを考えながら見ましょう。",
      kata: ["mat", "words"],
    },
  ],
  stories: [
    {
      title: "八条宮の御殿の襖",
      body: "1590年に完成した八条宮（のちの桂宮家）の御殿を飾った、4枚の襖絵でした。のちに8扇の屏風に仕立て直されました。",
    },
    {
      title: "2013年、四曲一双に",
      body: "2013年の修理で、画面のつながりのずれを直すため、四曲一双の屏風に仕立て直されました。",
    },
    {
      title: "永徳、48歳の急逝",
      body: "狩野派の絵師・永徳は、この作品と同じ1590年に、48歳で急に亡くなりました。檜図屏風は、最晩年の作品とされています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "1本の巨木で大画面を支配する構成",
    },
    { key: "技術", score: 5, why: "金地に、ねじれる幹と枝の量感を描き出す" },
    {
      key: "希少性",
      score: 5,
      why: "永徳の最晩年の作とされる国宝",
    },
    {
      key: "物語",
      score: 4,
      why: "八条宮の襖から屏風へ、同じ年の永徳の死",
    },
    {
      key: "影響",
      score: 4,
      why: "桃山時代の障壁画の代表として紹介されつづけている",
    },
  ],
  price: {
    anchor: {
      title: "大日如来坐像",
      artist: "運慶（とされる）",
      sale: "2008年3月、クリスティーズ（ニューヨーク）",
      year: 2008,
      usd: 14_377_000,
      usdLabel: "約1,438万ドル（手数料こみ）",
      source: {
        label:
          "The Art Wolf「Dainichi Nyorai sold」（2008年3月20日。日本美術の落札記録と報じた）",
        url: "https://theartwolf.com/news/dainichi-nyorai-sold/",
      },
      rule: "③ 日本の前近代の美術の落札記録。永徳・桃山時代の屏風で、出典のある大きな落札記録が見つからなかったため（唐獅子図屏風と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がない（「檜図屏風」は転送ページ）ため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "karajishi",
      text: "同じ永徳の国宝。2頭の獅子と1本の檜、どちらも大きなものを画面いっぱいに描きます。",
    },
    {
      id: "kaede",
      text: "同じ時代の金地の巨木。永徳の檜と、等伯の楓を比べましょう。",
    },
  ],
  kata: ["comp", "style", "color", "mat", "compare"],
  quiz: [
    {
      q: "檜図屏風を描いた絵師はだれですか。",
      a: "狩野永徳",
      why: "1590年、48歳で亡くなる直前の最晩年の作とされる。",
    },
    {
      q: "檜図屏風は、もとは何として使われていましたか。",
      a: "八条宮の御殿の襖（4枚）",
      why: "のちに屏風に仕立て直された。",
    },
    {
      q: "檜図屏風に、金地のほかに描かれているものは何ですか。",
      a: "檜と岩と、群青の水面",
      why: "少ないものを大きく描いている。",
    },
  ],
  related: [{ label: "中学美術：構図", href: "/learn/lecture/j-art-kozu" }],
  sources: [
    {
      label: "キヤノン 綴プロジェクト「檜図屏風」（原本の情報）",
      url: "https://global.canon/ja/tsuzuri/works/hinokizu/",
    },
    {
      label: "和樂web「狩野永徳 檜図屏風」（2023年）",
      url: "https://intojapanwaraku.com/art/218822/",
    },
  ],
  checkedAt: "2026-12-01",
};

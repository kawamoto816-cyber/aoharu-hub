import type { ArtWork } from "../types";

// 秋冬山水図（雪舟）。基本データは文化遺産オンラインとキヤノン綴プロジェクトの原本情報で確認（2026-12-01）。
// 画像は2幅を並べたもの（左が冬景、右が秋景）。冬景の縦の線は、画像を見て分かることとして書く（意味づけは「〜と読める」）。

export const SHUTO: ArtWork = {
  id: "shuto",
  group: "kokuho",
  title: "秋冬山水図",
  reading: "しゅうとうさんすいず",
  artist: "雪舟等楊",
  kokuho: true,
  hitokoto:
    "冬の崖を、上から下へ1本の太い線が切りさく。小さな2幅に、墨だけで季節の空気をつめこんだ。",
  data: [
    ["時代", "室町時代・15世紀末〜16世紀初め"],
    ["形", "掛軸 2幅"],
    ["材料", "紙本墨画"],
    ["大きさ", "各 縦47.7×横30.2cm"],
    ["所蔵", "東京国立博物館"],
  ],
  image: {
    src: "/media/art/shuto.jpg",
    width: 1200,
    height: 740,
    alt: "2幅の水墨の山水画。左は切り立った崖と雪の山、右は川沿いの道と遠くの楼閣",
    note: "左が冬景、右が秋景",
    credit: {
      via: "Wikimedia Commons",
      author: "雪舟等楊",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Autumn_and_Winter_Landscape.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「秋冬山水図」",
    url: "https://online.bunka.go.jp/heritages/detail/533772",
  },
  points: [
    {
      title: "冬景の縦の線",
      body: "冬景では、画面の上のほうから崖のりんかくをなぞるように、太く濃い線が縦に走っています。風景の一部というより、画面を組み立てる骨組みのようにも見え、冬の張りつめた空気を感じさせます。",
      kata: ["comp", "order"],
    },
    {
      title: "秋は奥へ、冬は上へ",
      body: "秋景は、川沿いの道が奥へとのび、遠くに楼閣が見えます。冬景は、切り立った崖を真ん中に大きく置き、建物を小さく描いて、冬枯れのきびしさを表しています。2幅の目の動きのちがいを比べてみましょう。",
      kata: ["comp", "compare"],
    },
    {
      title: "墨だけで季節を描き分ける",
      body: "色を使わず、墨の濃い・うすい、線の強さだけで、秋のやわらかい空気と冬の冷たさを描き分けています。",
      kata: ["mat", "light"],
    },
  ],
  stories: [
    {
      title: "先輩に学び、中国に学ぶ",
      body: "雪舟は、如拙や周文といった日本の先輩画家の画風を学び、さらに明の時代の中国にわたって、さまざまな絵の描き方を学びました。そうして、組み立てのしっかりした、力強い筆づかいの画風をつくりあげました。",
    },
    {
      title: "お寺に伝わった",
      body: "この2幅は、もとは京都の曼殊院に伝わっていました。",
    },
    {
      title: "左上の署名",
      body: "冬景の左上には「雪舟筆」の文字と印があります。画面を見ながら探してみましょう。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "構図を力強く組み立てる、雪舟ならではの山水画",
    },
    { key: "技術", score: 5, why: "墨の濃淡と線の強さだけで季節を描き分ける" },
    { key: "希少性", score: 5, why: "雪舟の代表作で国宝" },
    { key: "物語", score: 3, why: "中国に学んだ画僧の歩み" },
    { key: "影響", score: 5, why: "のちの日本の山水画に大きな影響を与えた" },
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
      rule: "③ 日本の前近代の美術の落札記録。雪舟や室町時代の水墨画で、出典のある大きな落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    views: 6_646,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "shorin",
      text: "どちらも墨だけの山水。雪舟は線で画面を組み立て、等伯は余白の霧で見せます。",
    },
    {
      id: "soshun",
      text: "雪舟が学んだ中国の山水画。山の積み上げ方を比べてみましょう。",
    },
  ],
  kata: ["comp", "order", "mat", "compare"],
  quiz: [
    {
      q: "秋冬山水図の冬景で、画面を縦に走る特徴的なものは何ですか。",
      a: "崖のりんかくをなぞる太く濃い縦の線",
      why: "画面を組み立てる骨組みのように働いている。",
    },
    {
      q: "雪舟が絵を学ぶためにわたった国と時代はどこですか。",
      a: "明の時代の中国",
      why: "日本の如拙・周文にも学んだ。",
    },
    {
      q: "秋冬山水図は、何で描かれていますか。",
      a: "墨（紙本墨画）",
      why: "色を使わず、墨の濃淡と線で季節を描き分けている。",
    },
  ],
  related: [
    { label: "中学美術：水墨画", href: "/learn/lecture/j-art-suibokuga" },
  ],
  sources: [
    {
      label: "文化遺産オンライン「秋冬山水図」",
      url: "https://online.bunka.go.jp/heritages/detail/533772",
    },
    {
      label: "キヤノン 綴プロジェクト「秋冬山水図」（原本の情報）",
      url: "https://global.canon/ja/tsuzuri/works/shutosansuizu/",
    },
  ],
  checkedAt: "2026-12-01",
};

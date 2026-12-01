import type { ArtWork } from "../types";

// 片輪車螺鈿蒔絵手箱（東京国立博物館）。指定名称・大きさ・つくりと技法・片輪車文・指定の年は文化遺産オンライン、
// 12世紀・車輪を水にひたす平安の習慣・青金の説明・手箱（化粧道具入れ）は東京国立博物館の Google Arts & Culture の解説で確認（2026-12-01）。
// 大きさは資料で少しちがう（Google は 30.6×22.4×13.5cm）。文化遺産オンラインの値を使う。
// 画像は Wikimedia Commons（東京国立博物館、CC BY 4.0）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const KATAWA: ArtWork = {
  id: "katawa",
  group: "kokuho",
  title: "片輪車螺鈿蒔絵手箱",
  reading: "かたわぐるまらでんまきえてばこ",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "流れる水に、半分だけ見える牛車の車輪。平安時代の風景を、金と貝で小さな箱にとじこめた。",
  data: [
    ["時代", "平安時代・12世紀"],
    ["形", "手箱 1合（かぶせ蓋）"],
    ["材料", "漆塗り。研出蒔絵（金・青金）、螺鈿、銀の金具"],
    ["大きさ", "縦22.4×横33.3×高さ13.0cm"],
    ["所蔵", "東京国立博物館"],
    ["国宝の指定", "1952年"],
  ],
  image: {
    src: "/media/art/katawa.jpg",
    width: 1200,
    height: 828,
    alt: "波模様の箱の表面に、金と貝の車輪が半分ずつのぞいている手箱",
    credit: {
      via: "Wikimedia Commons",
      author: "東京国立博物館",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Tebako_(Cosmetic_box)_Design_of_wheels-in-stream.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「片輪車螺鈿蒔絵手箱」",
    url: "https://online.bunka.go.jp/db/heritages/detail/125747",
  },
  points: [
    {
      title: "水につかった車輪",
      body: "蓋にも身にも、流れる水と、半分だけのぞく牛車の車輪（片輪車）が描かれています。平安時代、牛車の車輪が乾いてひび割れないよう、水にひたしておいた様子を表すとされます。",
      kata: ["icon", "place"],
    },
    {
      title: "金・青金・貝",
      body: "車輪と波は、金と青金（金と銀をまぜたもの）の研出蒔絵で描き、車輪の半分には貝をはめこむ螺鈿を使っています。素材のちがいで、光り方が変わります。",
      kata: ["mat", "kogei"],
    },
    {
      title: "すみずみまで",
      body: "口のふちには錫、側面には車輪の形をすかした銀の金具。箱の内側にも、金銀の蒔絵で花や鳥が描かれています。外側と内側を見くらべてみましょう。",
      kata: ["kogei", "order"],
    },
  ],
  stories: [
    {
      title: "平安の人気の模様",
      body: "片輪車の模様は、平安時代の和歌を書く紙の下絵などにもよく使われた、人気の文様でした。景色を描いた模様に、飾りの美しさを加えています。",
    },
    {
      title: "身のまわりの道具を入れる箱",
      body: "手箱は、身のまわりの道具を入れておく箱です。東京国立博物館は、身だしなみの道具を入れる箱（toiletry case）として紹介しています。",
    },
    {
      title: "1952年に国宝",
      body: "1931年に重要文化財、1952年に国宝に指定されました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "風景を、くり返しの文様として箱いっぱいに広げた",
    },
    { key: "技術", score: 5, why: "研出蒔絵と螺鈿、銀金具を組み合わせる" },
    { key: "希少性", score: 5, why: "平安時代の蒔絵の手箱で、国宝" },
    { key: "物語", score: 3, why: "牛車の車輪を水にひたす、平安時代の習慣" },
    {
      key: "影響",
      score: 4,
      why: "平安の漆工の名品として紹介されつづけている",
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
      rule: "③ 日本の前近代の美術の落札記録。平安時代の蒔絵で、出典のある大きな落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "yatsuhashi",
      text: "どちらも蒔絵と螺鈿の箱。平安の片輪車と、江戸の光琳の八橋。時代のちがいを比べましょう。",
    },
    {
      id: "funabashi",
      text: "どちらも水辺の景色を箱に描いた国宝。平安の車輪と、光悦の舟と橋です。",
    },
  ],
  kata: ["kogei", "mat", "icon", "place", "order"],
  quiz: [
    {
      q: "片輪車螺鈿蒔絵手箱の車輪は、なぜ水の中に描かれているとされますか。",
      a: "牛車の車輪が乾いてひび割れないよう、水にひたしておいたから",
      why: "平安時代の習慣を表すとされる。",
    },
    {
      q: "金と銀をまぜた金属の粉を何といいますか。",
      a: "青金",
      why: "この手箱では、金と青金の研出蒔絵が使われている。",
    },
    {
      q: "貝をうすく切ってはめこむ技法を何といいますか。",
      a: "螺鈿",
      why: "車輪の半分に使われている。",
    },
  ],
  related: [{ label: "中学美術：工芸", href: "/learn/lecture/j-art-kogei" }],
  sources: [
    {
      label: "文化遺産オンライン「片輪車螺鈿蒔絵手箱」",
      url: "https://online.bunka.go.jp/db/heritages/detail/125747",
    },
    {
      label: "東京国立博物館「片輪車蒔絵螺鈿手箱」（Google Arts & Culture）",
      url: "https://artsandculture.google.com/asset/tebako-cosmetic-box-design-of-wheels-half-submerged-in-stream-in-maki-e-lacquer-and-mother-of-pearl-inlay/FgEUA1Xc2RRE7A",
    },
  ],
  checkedAt: "2026-12-01",
};

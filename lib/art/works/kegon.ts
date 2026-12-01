import type { ArtWork } from "../types";

// 華厳宗祖師絵伝（華厳縁起・高山寺）。鎌倉時代・7巻・義湘と元暁・善妙が龍になる話・色彩と細部は観光庁の多言語解説文（2019年）、
// 高山寺と明恵上人のゆかり・国宝であることは京都国立博物館だより183号（2014年）で確認（2026-12-01）。
// 注文主・大きさ・いまの保管場所・細かい年代は今回の資料にないので書かない。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則（作品だけの記事が見つからないので知名度1/3倍）。

export const KEGON: ArtWork = {
  id: "kegon",
  group: "kokuho",
  title: "華厳宗祖師絵伝（華厳縁起）",
  reading: "けごんしゅうそしえでん（けごんえんぎ）",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "恋した僧の船を守るため、娘は龍になって海を渡った。朝鮮半島の2人の僧の物語を描いた絵巻。",
  data: [
    ["時代", "鎌倉時代"],
    ["形", "絵巻 7巻"],
    ["所蔵", "高山寺（京都市右京区）"],
  ],
  image: {
    src: "/media/art/kegon.jpg",
    width: 1200,
    height: 430,
    alt: "波の上を、赤い炎のようなたてがみの龍が長い体をくねらせて進む",
    note: "善妙が龍になった場面",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不詳",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Dragon_in_Kegon-shū_Soshi_Eden.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「華厳宗祖師絵伝」",
    url: "https://www.mlit.go.jp/tagengo-db/R1-00417.html",
  },
  points: [
    {
      title: "龍になった善妙",
      body: "中国の娘・善妙は、新羅の僧・義湘に思いを告げます。義湘が海を渡って帰国するとき、善妙は龍に姿を変え、船を守りました。波の中をうねる龍の体の線を、目でたどってみましょう。",
      kata: ["order", "icon"],
    },
    {
      title: "あざやかな色と細かな描写",
      body: "鮮やかな色彩と、細かな描きこみが見どころです。龍のうろこやたてがみ、波の線の重なりを近くで見てみましょう。",
      kata: ["color", "mat"],
    },
    {
      title: "絵巻は時間の流れ",
      body: "絵巻は右から左へ広げながら見ます。物語の前と後ろの場面を思いうかべながら、1つの場面を読んでみましょう。",
      kata: ["byobu", "words"],
    },
  ],
  stories: [
    {
      title: "新羅の2人の僧",
      body: "華厳宗を朝鮮半島に伝えた新羅の僧、義湘と元暁の旅を描いた、7巻の絵巻です。",
    },
    {
      title: "明恵上人の寺",
      body: "所蔵する高山寺は、鎌倉時代の僧・明恵上人（1173〜1232）ゆかりの寺です。鳥獣人物戯画とともに、明恵のまわりで生まれた国宝の1つに数えられます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "異国の僧の物語を、劇的な場面の絵巻にした",
    },
    { key: "技術", score: 5, why: "鮮やかな色と細かな描写で、龍や波を描く" },
    { key: "希少性", score: 5, why: "高山寺に伝わる鎌倉時代の絵巻で、国宝" },
    { key: "物語", score: 5, why: "龍になって恋した僧を守る善妙の話" },
    { key: "影響", score: 3, why: "高山寺の名品として紹介される" },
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
      rule: "③ 同じ時代（鎌倉）の日本の美術の落札記録。絵巻で、出典のある大きな落札記録が見つからなかったため（ほかの絵巻と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・寺の所蔵品として、来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "chojugiga",
      text: "同じ高山寺の国宝の絵巻。墨だけの動物たちと、色あざやかな龍です。",
    },
    {
      id: "shigisan",
      text: "どちらも不思議なできごとを描いた絵巻。空を飛ぶ倉と、海を渡る龍です。",
    },
  ],
  kata: ["order", "icon", "color", "byobu", "words"],
  quiz: [
    {
      q: "華厳宗祖師絵伝で、龍に姿を変えて義湘の船を守ったのはだれですか。",
      a: "善妙",
      why: "中国の娘で、義湘に思いを告げた。",
    },
    {
      q: "華厳宗祖師絵伝に描かれた2人の僧は、どこの国の僧ですか。",
      a: "新羅（朝鮮半島）",
      why: "義湘と元暁。華厳宗を朝鮮半島に伝えた。",
    },
    {
      q: "華厳宗祖師絵伝を所蔵する高山寺には、ほかにどんな国宝の絵巻がありますか。",
      a: "鳥獣人物戯画",
      why: "どちらも明恵上人ゆかりの寺に伝わる。",
    },
  ],
  related: [{ label: "中学美術：絵巻物", href: "/learn/lecture/j-art-emaki" }],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「華厳宗祖師絵伝」（2019年）",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00417.html",
    },
    {
      label: "京都国立博物館だより183号（2014年）",
      url: "https://www.kyohaku.go.jp/jp/learn/assets/home/tayori/tayori183.pdf",
    },
  ],
  checkedAt: "2026-12-01",
};

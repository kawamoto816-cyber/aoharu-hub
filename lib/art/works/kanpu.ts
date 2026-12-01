import type { ArtWork } from "../types";

// 観楓図屏風（狩野秀頼・東京国立博物館）。16世紀後半（室町〜安土桃山）・紙本着色 六曲一隻・150.3×364.3cm・1953年国宝・
// 京都の高雄、清滝川が聖と俗の境、右上に神護寺、左上に愛宕・紅葉の下の酒宴、橋の上で笛を吹く人、禅僧と喝食、抹茶を売る商人、舞う男、赤子に乳を含ませる女性、雁と白鷺・
// 署名はなく「秀頼」の壺形の印・秀頼は生没年不明で元信の次男か孫とする説・遊楽風俗図屏風の先駆け・制作目的は不明は、
// artscape 影山幸一「アート・アーカイブ探求」（2015年）で確認。失われたもう1隻に春夏の景物があったと見られることは東博の Google Arts & Culture（2026-12-02）。
// 画像は Wikimedia Commons（パブリックドメイン、Google Art Project）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const KANPU: ArtWork = {
  id: "kanpu",
  group: "kokuho",
  title: "観楓図屏風",
  reading: "かんぷうずびょうぶ",
  artist: "狩野秀頼",
  kokuho: true,
  hitokoto:
    "京都・高雄の紅葉の下で、お酒、お茶、笛に踊り。戦国の世に描かれた、のどかな行楽の一日。",
  data: [
    ["時代", "室町〜安土桃山時代・16世紀後半"],
    ["形", "六曲一隻の屏風"],
    ["材料", "紙本着色"],
    ["大きさ", "150.3×364.3cm"],
    ["所蔵", "東京国立博物館"],
    ["国宝の指定", "1953年"],
  ],
  image: {
    src: "/media/art/kanpu.jpg",
    width: 1600,
    height: 658,
    alt: "赤い紅葉の木々と川にかかる橋。川辺で人々が酒宴を開き、右上の山に寺の建物、左上に雪の山",
    credit: {
      via: "Wikimedia Commons（Google Art Project）",
      author: "狩野秀頼",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Kano_Hideyori_-_Maple_Viewers_-_Google_Art_Project.jpg",
    },
  },
  official: {
    label: "東京国立博物館「観楓図屏風」（Google Arts & Culture）",
    url: "https://artsandculture.google.com/asset/maple-viewers-kano-hideyori/oQF0nQM_PVBZeQ?hl=ja",
  },
  points: [
    {
      title: "橋が分ける2つの世界",
      body: "画面の中央を流れる清滝川と、そこにかかる橋。川の向こうの寺社（聖）と、手前の人々の宴（俗）を、橋を中心に向かいあわせた構図とされます。",
      kata: ["comp", "place"],
    },
    {
      title: "人々をさがす",
      body: "紅葉の下で酒を飲む人、橋の上で笛を吹く人、抹茶を売る商人、舞う男、赤ちゃんに乳をあげる女性。一人ひとりが何をしているか、さがしてみましょう。",
      kata: ["order", "icon"],
    },
    {
      title: "山の上の寺と社",
      body: "右上には神護寺、左上には愛宕の社が描かれているとされます。実在の場所を描いた「名所」の絵です。",
      kata: ["place", "words"],
    },
  ],
  stories: [
    {
      title: "署名のかわりに印",
      body: "画面に名前は書かれていません。左はしに押された「秀頼」の印から、狩野秀頼の作と分かります。秀頼は生まれた年も亡くなった年も分からず、狩野元信の次男とも孫ともいわれます。",
    },
    {
      title: "もう1隻はどこへ",
      body: "いまは六曲の屏風が1隻だけです。失われたもう1隻には、春や夏の景色が描かれていたと見られています。",
    },
    {
      title: "遊びを描く屏風のはじまり",
      body: "人々が楽しむ様子を描いた「遊楽図」の屏風の、先がけと位置づけられています。江戸時代はじめに広がる風俗画の、はじまりの一つです。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "人々の行楽を主題にした屏風の先がけ",
    },
    { key: "技術", score: 4, why: "紅葉と人々を、細かく生き生きと描く" },
    { key: "希少性", score: 5, why: "秀頼の印のある、室町の名所風俗画の国宝" },
    { key: "物語", score: 4, why: "失われたもう1隻と、謎の多い絵師" },
    {
      key: "影響",
      score: 4,
      why: "近世の風俗画の出発点として紹介される",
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
      rule: "③ 日本の前近代の美術の落札記録。室町時代の屏風で、出典のある大きな落札記録が見つからなかったため",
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
      id: "rakuchu",
      text: "どちらも室町時代の京都と人々を描いた国宝の屏風。町全体を見わたす上杉本と、高雄の行楽の一場面です。",
    },
    {
      id: "jingoji",
      text: "観楓図の右上に描かれているとされる神護寺。その本尊、薬師如来の国宝です。",
    },
  ],
  kata: ["comp", "place", "order", "icon", "compare"],
  quiz: [
    {
      q: "観楓図屏風に描かれている、京都の紅葉の名所はどこですか。",
      a: "高雄",
      why: "清滝川が流れ、右上に神護寺が描かれているとされる。",
    },
    {
      q: "観楓図屏風の作者が狩野秀頼だと分かるのは、なぜですか。",
      a: "画面に「秀頼」の印が押されているから",
      why: "署名はない。",
    },
    {
      q: "人々が遊び楽しむ様子を描いた絵を何といいますか。",
      a: "遊楽図（風俗画）",
      why: "観楓図屏風は遊楽図の屏風の先がけとされる。",
    },
  ],
  sources: [
    {
      label: "artscape 影山幸一「狩野秀頼《観楓図屏風》」（2015年）",
      url: "https://artscape.jp/study/art-achive/10117630_1982.html",
    },
    {
      label: "東京国立博物館「観楓図屏風」（Google Arts & Culture）",
      url: "https://artsandculture.google.com/asset/maple-viewers-kano-hideyori/oQF0nQM_PVBZeQ?hl=ja",
    },
  ],
  checkedAt: "2026-12-02",
};

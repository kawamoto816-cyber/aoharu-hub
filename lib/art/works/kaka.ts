import type { ArtWork } from "../types";

// 花下遊楽図屏風（狩野長信・東京国立博物館）。江戸時代17世紀・紙本着色 六曲一双・各148.6×355.8cm・
// 右隻は満開の八重桜の下で女性たちが車座になり、ごちそう、三味線、手拍子・左隻は白い海棠の下、八角堂の縁側で踊りを見る人々、男装の女性の一団、縁の下で居眠りする駕籠かき・
// 踊りは出雲阿国の歌舞伎を写したとされる・関東大震災（1923年）で右隻の中央部分が失われた、は文化遺産オンライン（574653）で確認。
// 失われた部分は明治のガラス乾板（明治44年ごろ撮影）で確認できる・右隻中央の貴婦人は淀殿か浅井三姉妹とされる・2020年に高精細複製で復元の試み・原六郎旧蔵・長信1577〜1654で永徳の末弟は和樂web（2020年）、
// 長信は徳川幕府に初めて仕えた狩野派絵師・切手の図案は文化庁「ぶんかる」（2015年）で確認（2026-12-02）。
// 画像は Wikimedia Commons（パブリックドメイン。右隻は震災後の姿）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const KAKA: ArtWork = {
  id: "kaka",
  group: "kokuho",
  title: "花下遊楽図屏風",
  reading: "かかゆうらくずびょうぶ",
  artist: "狩野長信",
  kokuho: true,
  hitokoto:
    "桜の下の宴と、はやりの踊り。屏風のまん中がぽっかり空いているのは、関東大震災で失われたから。",
  data: [
    ["時代", "江戸時代・17世紀"],
    ["形", "六曲一双の屏風"],
    ["材料", "紙本着色"],
    ["大きさ", "各148.6×355.8cm"],
    ["所蔵", "東京国立博物館"],
  ],
  image: {
    src: "/media/art/kaka.jpg",
    width: 1600,
    height: 1428,
    alt: "上の屏風は、右に花の咲く大木と人々、中央の2面が何も描かれていない。下の屏風は、花の咲く建物の縁側と、広場で踊る人々",
    note: "上が右隻（中央は関東大震災で失われた部分）、下が左隻",
    credit: {
      via: "Wikimedia Commons",
      author: "狩野長信",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Aronia_Blossoms_Screen_1_post-damage.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「花下遊楽図屏風」",
    url: "https://online.bunka.go.jp/heritages/detail/574653",
  },
  points: [
    {
      title: "桜の下の宴",
      body: "右隻では、満開の八重桜の下で女性たちが輪になって座り、ごちそうを広げ、三味線や手拍子で楽しんでいます。",
      kata: ["place", "icon"],
    },
    {
      title: "はやりの踊り",
      body: "左隻では、白い海棠の花の下、八角堂の縁側から人々が踊りを見ています。男装した女性たちの踊りは、出雲阿国の歌舞伎を写したものとされます。",
      kata: ["order", "words"],
    },
    {
      title: "すみっこの人",
      body: "縁の下では、駕籠をかつぐ人が居眠りしています。宴の主役だけでなく、画面のすみの人も見つけてみましょう。",
      kata: ["order", "place"],
    },
  ],
  stories: [
    {
      title: "震災で失われた中央",
      body: "1923年の関東大震災で、右隻の中央の部分が失われました。失われた部分は、明治時代のガラス乾板（白黒写真）で見ることができます。2020年には、高精細の複製で失われた部分を復元する試みも行われました。",
    },
    {
      title: "中央にいた貴婦人",
      body: "失われた右隻の中央には貴婦人が描かれていて、淀殿か浅井三姉妹のだれかとされます。",
    },
    {
      title: "幕府に仕えた最初の狩野派",
      body: "作者の狩野長信（1577〜1654）は狩野永徳の末の弟で、徳川幕府に初めて仕えた狩野派の絵師です。この屏風は切手の図案にもなりました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "花見と流行の踊りを、大きな屏風に描いた",
    },
    { key: "技術", score: 4, why: "大勢の人の衣装や動きを細かく描き分ける" },
    { key: "希少性", score: 5, why: "江戸初めの風俗画の国宝" },
    {
      key: "物語",
      score: 5,
      why: "震災で失われた中央と、淀殿かもしれない貴婦人",
    },
    {
      key: "影響",
      score: 3,
      why: "切手の図案にもなった風俗画の名品",
    },
  ],
  price: {
    anchor: {
      title: "深川の雪",
      artist: "喜多川歌麿",
      sale: "2025年11月、サザビーズ（香港）。5,527.5万香港ドル",
      year: 2025,
      usd: 7_100_000,
      usdLabel: "約710万ドル（記事のドル換算）",
      source: {
        label:
          'The Value「Utamaro\'s monumental "Snow" sets US$7.1m record in US$88m Okada Museum auction」',
        url: "https://en.thevalue.com/articles/sothebys-hong-kong-masterpieces-of-asian-art-from-okada-museum-2025-japanese-art",
      },
      rule: "② 同じ時代（江戸時代）・同じ分野（人々の楽しみを描く日本の絵画）の落札記録。長信の作品で国宝と格が近い落札記録は見つからなかったため",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 0.8,
      why: "国宝・美術館の所蔵品として来歴ははっきりしているが、右隻の中央が震災で失われているため0.8",
    },
  },
  compare: [
    {
      id: "kanpu",
      text: "どちらも人々の行楽を描いた国宝の屏風。室町の紅葉狩りと、江戸はじめの花見です。",
    },
    {
      id: "hikone",
      text: "どちらも江戸はじめの風俗画の国宝。屋外の花見の宴と、金地の室内の人々です。",
    },
  ],
  kata: ["place", "icon", "order", "words", "compare"],
  quiz: [
    {
      q: "花下遊楽図屏風の右隻の中央が失われた原因は何ですか。",
      a: "1923年の関東大震災",
      why: "失われた部分は明治時代のガラス乾板で見ることができる。",
    },
    {
      q: "左隻の踊りは、だれの始めた歌舞伎を写したものとされますか。",
      a: "出雲阿国",
      why: "男装した女性たちが踊っている。",
    },
    {
      q: "作者の狩野長信は、だれの末の弟ですか。",
      a: "狩野永徳",
      why: "長信は徳川幕府に初めて仕えた狩野派の絵師。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「花下遊楽図屏風」",
      url: "https://online.bunka.go.jp/heritages/detail/574653",
    },
    {
      label: "和樂web「花下遊楽図屏風」（2020年）",
      url: "https://intojapanwaraku.com/rock/art-rock/83709/",
    },
    {
      label: "文化庁 広報誌「ぶんかる」（2015年）",
      url: "https://www.bunka.go.jp/prmagazine/rensai/bunkazai/bunkazai_011.html",
    },
  ],
  checkedAt: "2026-12-02",
};

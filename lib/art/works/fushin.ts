import type { ArtWork } from "../types";

// 風信帖（空海・東寺）。大きさ・材料・3通（もとは5通）・最澄あて・名前の由来・三筆・東寺への奉納・延暦寺に伝来は
// 和樂web「ニッポンの国宝100」（2018年）で確認（2026-12-01）。王羲之の影響や書いた年は今回の資料にないので書かない。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則。

export const FUSHIN: ArtWork = {
  id: "fushin",
  group: "kokuho",
  title: "風信帖",
  reading: "ふうしんじょう",
  artist: "空海",
  kokuho: true,
  hitokoto:
    "空海が最澄に送った手紙。書き出しの4文字「風信雲書」から名前がついた、日本の書の最高傑作のひとつ。",
  data: [
    ["時代", "平安時代・9世紀"],
    ["形", "手紙3通を1巻にまとめたもの"],
    ["材料", "紙本墨書"],
    ["大きさ", "縦28.8×横157.9cm"],
    ["所蔵", "東寺（教王護国寺、京都市）"],
  ],
  image: {
    src: "/media/art/fushin.jpg",
    width: 1200,
    height: 623,
    alt: "縦書きの墨の文字が、のびやかな筆づかいで続く手紙",
    note: "第一通",
    credit: {
      via: "Wikimedia Commons",
      author: "空海（撮影 Hachiro Onoue）",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:Huushincho_1.jpg",
    },
  },
  official: {
    label: "和樂web「ニッポンの国宝100 風信帖」（2018年）",
    url: "https://intojapanwaraku.com/rock/art-rock/1841/",
  },
  points: [
    {
      title: "「風信雲書」",
      body: "1通目の書き出しに「風信雲書」とあることから「風信帖」とよばれます。3通にはそれぞれ「風信帖」「忽披帖」「忽恵帖」という名前があります。",
      kata: ["sho", "words"],
    },
    {
      title: "自在な筆",
      body: "3通の中に、自在な筆づかいと、さまざまな書きぶりが見られます。筆の勢いや、字と字のつながりを目でたどってみましょう。",
      kata: ["sho", "order"],
    },
    {
      title: "手紙として読む",
      body: "作品として書いたものではなく、最澄にあてた手紙です。用件を伝えるための文字が、のちに書の手本として大切にされました。",
      kata: ["place", "sho"],
    },
  ],
  stories: [
    {
      title: "空海から最澄へ",
      body: "空海と最澄は、804年に同じ遣唐使の船団で唐に渡った僧です。風信帖は、空海が最澄に送った手紙で、空海が40歳前後のころのものとされます。",
    },
    {
      title: "5通のうち3通が残った",
      body: "もとは5通が伝わっていましたが、2通が失われ、いまは3通が1巻にまとめられています。はじめは最澄の延暦寺に伝わり、1355年に東寺の御影堂に納められました。",
    },
    {
      title: "三筆の空海",
      body: "空海は、嵯峨天皇・橘逸勢と並んで「三筆」とよばれます。風信帖は、空海の書の中でも最高傑作のひとつとされ、古くから空海の書の第一とされてきました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "自在な筆と多彩な書きぶり" },
    { key: "技術", score: 5, why: "勢いと品格をあわせもつ筆づかい" },
    { key: "希少性", score: 5, why: "空海の真筆の手紙で、国宝" },
    {
      key: "物語",
      score: 5,
      why: "空海と最澄の交流、5通から3通へ、延暦寺から東寺へ",
    },
    {
      key: "影響",
      score: 5,
      why: "三筆の書の代表として、手本にされつづけてきた",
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
      rule: "③ 日本の前近代の美術の落札記録。平安時代の書で、出典のある大きな落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    views: 16_233,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・寺の所蔵品として、状態と来歴がはっきりしている（もとの5通のうち2通は失われている）",
    },
  },
  compare: [
    {
      id: "chojugiga",
      text: "どちらも筆と墨だけの表現。文字の線と、動物を描く線の勢いを比べましょう。",
    },
    {
      id: "eka",
      text: "どちらも僧が書いた・描いた墨の作品。空海の書と、雪舟の絵です。",
    },
  ],
  kata: ["sho", "words", "order", "place", "compare"],
  quiz: [
    {
      q: "風信帖は、空海がだれにあてて書いた手紙ですか。",
      a: "最澄",
      why: "2人は804年に同じ遣唐使の船団で唐に渡った。",
    },
    {
      q: "「風信帖」という名前は、どこから来ていますか。",
      a: "1通目の書き出しの「風信雲書」",
      why: "3通にはそれぞれ名前がある。",
    },
    {
      q: "空海とともに「三筆」とよばれる2人はだれですか。",
      a: "嵯峨天皇と橘逸勢",
      why: "風信帖は空海の書の最高傑作のひとつとされる。",
    },
  ],
  sources: [
    {
      label: "和樂web「ニッポンの国宝100 風信帖」（2018年）",
      url: "https://intojapanwaraku.com/rock/art-rock/1841/",
    },
  ],
  checkedAt: "2026-12-01",
};

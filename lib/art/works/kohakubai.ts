import type { ArtWork } from "../types";

// 紅白梅図屏風（尾形光琳・MOA美術館）。事実はアイエム（2014年）、Business Insider Japan（2026年3月、MOA美術館学芸課課長の話）、
// 日本製鉄の季刊誌（2016年・科学調査）で確認（2026-12-01）。解釈の説は「〜という説がある」と書く。

export const KOHAKUBAI: ArtWork = {
  id: "kohakubai",
  group: "kokuho",
  title: "紅白梅図屏風",
  reading: "こうはくばいずびょうぶ",
  artist: "尾形光琳",
  kokuho: true,
  hitokoto:
    "左右に梅、まん中に黒い流れ。金と銀だけで、春の気配を模様に変えた。",
  data: [
    ["時代", "江戸時代・18世紀（光琳の晩年の作）"],
    ["形", "二曲一双の屏風（右に紅梅、左に白梅）"],
    ["材料", "金箔の地に着色。水流は銀箔を硫化させて黒くしたと考えられている"],
    ["大きさ", "各 156.0×172.2cm"],
    ["所蔵", "MOA美術館（静岡県熱海市）"],
  ],
  image: {
    src: "/media/art/kohakubai.jpg",
    width: 1200,
    height: 527,
    alt: "金地の二曲一双の屏風。右に紅梅、左に白梅、まん中を黒い流水が大きくうねる",
    credit: {
      via: "Wikimedia Commons（Google Arts & Culture）",
      author: "尾形光琳",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Ogata_Korin_-_RED_AND_WHITE_PLUM_BLOSSOMS_(National_Treasure)_-_Google_Art_Project.jpg",
    },
  },
  official: {
    label: "アイエム「光琳アート ─光琳と現代美術─」（MOA美術館・2014年）",
    url: "https://www.museum.or.jp/report/419",
  },
  points: [
    {
      title: "まん中の流水",
      body: "左右の梅のあいだを、黒い流水が大きくうねって画面をまっ二つに分けます。水紋は細い線で、模様のように形を整えて描かれています。",
      kata: ["comp", "sym"],
    },
    {
      title: "輪郭を描かない梅の花",
      body: "梅の花は、線で輪郭を描かずに色の形だけで表す「光琳梅」とよばれる描き方です。幹はたらし込みで、ざらりとした木肌の感じを出しています。",
      kata: ["mat", "style"],
    },
    {
      title: "金と銀の化学",
      body: "科学調査で、地は金箔、水流には銀箔が使われ、黒い部分から硫化銀が見つかりました。銀を硫黄でいぶして黒くした可能性が高いと考えられています。",
      kata: ["mat", "color"],
    },
  ],
  stories: [
    {
      title: "金箔か、金泥か",
      body: "2004〜2005年の最初の調査では、水流の銀がほとんど見つからず、金地も金箔ではないのでは、と論争になりました。約10年後、より新しい分析装置での調査で、金箔と銀箔だったことが分かりました。",
    },
    {
      title: "梅の季節だけ",
      body: "MOA美術館では、毎年梅の季節（1月の終わりから3月半ばごろ）に展示しています。館の外に出ることは、ほとんどありません。",
    },
    {
      title: "大名屋敷から美術館へ",
      body: "もとは津軽藩の江戸屋敷にあったとされ、1950年代に、MOA美術館を創立した岡田茂吉が手に入れました。",
    },
    {
      title: "いろいろな読み方",
      body: "宗達の風神雷神図屏風を下敷きにしたという説、紅梅を光琳自身、白梅を光琳を支えた人物とみる説、流水を女性とみる説などがあり、決着はついていません。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "まん中の流水を模様にし、自然を大胆なデザインに変えた",
    },
    {
      key: "技術",
      score: 5,
      why: "金箔・銀箔・たらし込みを組み合わせた材料の工夫",
    },
    {
      key: "希少性",
      score: 5,
      why: "光琳の国宝2件のうちの1つで、晩年の代表作",
    },
    { key: "物語", score: 4, why: "金箔・銀箔の論争と、いくつもの読み方" },
    {
      key: "影響",
      score: 5,
      why: "琳派を代表する1枚として、デザインに広く引用される",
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
      rule: "② 同じ時代（江戸時代）・同じ分野（日本の絵画）の落札記録。光琳の作品の落札は小さな墨画（2019年、約9万ドル）などで、国宝と同じ格の代表作の記録がないため",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    views: 9_178,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "kakitsubata",
      text: "光琳のもう1つの国宝。燕子花は「くり返し」、紅白梅は「まん中で分ける」構図です。",
    },
    {
      id: "fujin",
      text: "左右に主役を置き、まん中をあける。宗達の構図を光琳がどう受けついだかを見比べましょう。",
    },
  ],
  kata: ["comp", "mat", "color", "style", "compare"],
  quiz: [
    {
      q: "紅白梅図屏風の水流の黒い部分から見つかった物質は何ですか。",
      a: "硫化銀",
      why: "銀箔を硫黄でいぶして黒くした可能性が高いと考えられている。",
    },
    {
      q: "線で輪郭を描かず、色の形だけで表す光琳の梅の描き方を何とよびますか。",
      a: "光琳梅",
      why: "模様のように整った形が特徴。",
    },
    {
      q: "紅白梅図屏風を所蔵している美術館はどこですか。",
      a: "MOA美術館（静岡県熱海市）",
      why: "毎年梅の季節に展示している。",
    },
  ],
  related: [
    { label: "中学美術：模様と文様", href: "/learn/lecture/j-art-moyo" },
    { label: "中学美術：工芸と生活", href: "/learn/lecture/j-art-kogei" },
  ],
  sources: [
    {
      label: "アイエム「光琳アート ─光琳と現代美術─」（2014年）",
      url: "https://www.museum.or.jp/report/419",
    },
    {
      label:
        "Business Insider Japan「紅白梅図屏風」（2026年3月・MOA美術館学芸課課長の話）",
      url: "https://www.businessinsider.jp/article/kohakubaizu-once-in-a-lifetime-art/",
    },
    {
      label:
        "日本製鉄『季刊 新日鉄住金』Vol.13（2016年・紅白梅図屏風の科学調査）",
      url: "https://www.nipponsteel.com/company/publications/quarterly-nssmc/pdf/2016_13_24_25.pdf",
    },
    {
      label:
        "Apollo「The sophisticated Japanese paintings that have never gone out of style」（推定価格の基準選び）",
      url: "https://apollo-magazine.com/collectors-focus-japanese-rinpa-painting/",
    },
  ],
  checkedAt: "2026-12-01",
};

import type { ArtWork } from "../types";

// 白磁の月壺。基本データはメトロポリタン美術館の公式 API（objects/45432）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：月壺は競売で高値がつくとラベルにあるが、基準にする落札記録を出典つきで確かめていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const MOONJAR: ArtWork = {
  id: "moonjar",
  group: "sekai",
  title: "白磁の月壺",
  reading: "はくじのつきつぼ",
  artist: "朝鮮（朝鮮王朝）",
  hitokoto:
    "まるくて、少しゆがんだ白い壺。2つの半球をつないで作るので、同じ形は1つもない。",
  data: [
    ["制作", "18世紀後半（朝鮮王朝）"],
    ["形", "壺 1口"],
    ["材料", "白磁"],
    ["大きさ", "高さ38.7cm、胴の直径33cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/moonjar.jpg",
    width: 900,
    height: 1200,
    alt: "文様のない、まるい白い壺。胴の真ん中にうっすらと横の線、表面にうすい桃色のしみ。全体が少しだけ左右でちがう形をしている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "朝鮮王朝の陶工",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%EB%B0%B1%EC%9E%90_%EB%8B%AC%ED%95%AD%EC%95%84%EB%A6%AC_%EC%A1%B0%EC%84%A0-%E7%99%BD%E7%A3%81%E5%A3%BA_%E6%9C%9D%E9%AE%AE-Moon_Jar_MET_DP231897.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Moon jar」",
    url: "https://www.metmuseum.org/en/art/collection/search/45432",
  },
  points: [
    {
      title: "少しのゆがみ",
      body: "左右の形は、ぴったり同じではありません。焼くときに偶然できたゆがみや色あいが、月壺の魅力として愛されています。",
      kata: ["kogei", "order"],
    },
    {
      title: "胴のつなぎ目",
      body: "月壺は、2つの半球をつないで作ります。そのため、1つ1つ形がちがいます。",
      kata: ["kogei", "mat"],
    },
    {
      title: "なにもない白",
      body: "文様はありません。白い肌の色あいそのものを見る焼きものです。",
      kata: ["color", "kogei"],
    },
  ],
  stories: [
    {
      title: "もとは、ふだん使いの「大壺」",
      body: "朝鮮王朝の時代、この形の壺は実用品で、「大壺（テホ）」とよばれていました。1800年代には、あまり作られなくなります。",
    },
    {
      title: "20世紀についた名前",
      body: "20世紀に入って見直され、月を思わせる形から「月壺」とよばれるようになりました。",
    },
    {
      title: "聖火台のもとになった形",
      body: "月壺は今、国を代表する形になっています。2018年の平昌冬季オリンピックの聖火台は、月壺の形をもとにしています。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "2つの半球をつなぐ作り方" },
    { key: "技術", score: 4, why: "白い肌と、大きなまるい形" },
    { key: "希少性", score: 4, why: "18世紀後半の月壺" },
    { key: "物語", score: 4, why: "実用品が、国を代表する形になった" },
    { key: "影響", score: 5, why: "現代のデザインにも影響をあたえた" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "william",
      text: "焼きものどうし。あざやかな青のエジプトのカバと、白一色の朝鮮の壺を比べましょう。",
    },
    {
      id: "bluequran",
      text: "かざりを足す美しさと、引く美しさ。金の文字でうめたページと、文様のない壺を比べましょう。",
    },
  ],
  kata: ["order", "color", "mat", "kogei"],
  quiz: [
    {
      q: "月壺は、どうやって作りますか。",
      a: "2つの半球をつないで作る",
      why: "だから1つ1つ形がちがう。",
    },
    {
      q: "朝鮮王朝の時代、この壺は何とよばれていましたか。",
      a: "大壺（テホ）",
      why: "実用品だった。",
    },
    {
      q: "「月壺」という名前がついたのは、いつですか。",
      a: "20世紀",
      why: "見直されて、形から名前がついた。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Moon jar」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/45432",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/45432）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/45432",
    },
  ],
  checkedAt: "2026-12-02",
};

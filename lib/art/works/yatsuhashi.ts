import type { ArtWork } from "../types";

// 八橋蒔絵螺鈿硯箱（尾形光琳・東京国立博物館）。指定名称・構造・材料・指定の年は文化遺産オンライン、
// 大きさ・18世紀・伊勢物語との関係・留守文様は和樂web（2017年）で確認（2026-12-01）。
// 画像は Wikimedia Commons（ライセンスは credit に記載。2026-12-01 に確認）。推定価格は docs/art-price.md の規則で計算（閲覧数は2026-12-01にPC側で取得）。

export const YATSUHASHI: ArtWork = {
  id: "yatsuhashi",
  group: "kokuho",
  title: "八橋蒔絵螺鈿硯箱",
  reading: "やつはしまきえらでんすずりばこ",
  artist: "尾形光琳",
  kokuho: true,
  hitokoto:
    "人のいない橋と、咲きみだれる燕子花。光琳が自分の屏風の世界を、手にのる箱に移した。",
  data: [
    ["時代", "江戸時代・18世紀"],
    ["形", "硯箱 1合（二段重ね）"],
    ["材料", "木製漆塗。蒔絵・螺鈿、鉛・銀"],
    ["大きさ", "27.3×19.7×14.2cm"],
    ["所蔵", "東京国立博物館"],
    ["国宝の指定", "1967年"],
  ],
  image: {
    src: "/media/art/yatsuhashi.jpg",
    width: 1200,
    height: 1013,
    alt: "黒漆の箱に、金の燕子花と、鉛の黒い橋が斜めにかかる硯箱",
    credit: {
      via: "Wikimedia Commons",
      author: "東京国立博物館",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Writing_Box_Yatsuhashi_bridge_design.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「八橋蒔絵螺鈿硯箱」",
    url: "https://online.bunka.go.jp/heritages/detail/189086",
  },
  points: [
    {
      title: "4つの素材で描く",
      body: "黒漆の地に、橋の板は鉛、橋の杭は銀、花は螺鈿（貝）、茎と葉は金の平蒔絵。ちがう素材を組み合わせて、1つの景色をつくっています。",
      kata: ["mat", "kogei"],
    },
    {
      title: "人を描かずに物語を描く",
      body: "『伊勢物語』の八橋の場面ですが、人物は1人も描かれていません。橋と燕子花だけで物語を思い出させる「留守文様」という、工芸の伝統的な表し方です。",
      kata: ["icon", "sym"],
    },
    {
      title: "6つの面をまたぐ橋",
      body: "橋は箱の6つの面のうち4つの面にわたっています。箱を回しながら、橋をたどるように見てみましょう。内側には金蒔絵で、力強い「光琳波」が描かれています。",
      kata: ["order", "comp"],
    },
  ],
  stories: [
    {
      title: "上は硯、下は紙",
      body: "二段重ねの箱で、上の段に硯、下の段に料紙（書くための紙）を入れます。文字を書く道具を、ぜいたくに飾ったものです。",
    },
    {
      title: "屏風から箱へ",
      body: "光琳（1658〜1716）が得意とした燕子花の図の意匠を、蒔絵の硯箱にまとめ上げたものです。燕子花図屏風や八橋図屏風の世界が、手にのる箱になりました。",
    },
    {
      title: "1967年に国宝",
      body: "1949年に重要文化財、1967年に国宝に指定されました。いまは東京国立博物館が所蔵しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "鉛・銀・貝・金という異なる素材で大胆に構成した",
    },
    { key: "技術", score: 5, why: "厚い螺鈿と平蒔絵を組み合わせる精密さ" },
    {
      key: "希少性",
      score: 5,
      why: "光琳の工芸の代表作で、国宝",
    },
    {
      key: "物語",
      score: 4,
      why: "伊勢物語の八橋と、燕子花図屏風とのつながり",
    },
    {
      key: "影響",
      score: 4,
      why: "琳派の工芸の代表として紹介されつづけている",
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
      rule: "③ 同じ時代（江戸）の日本の美術の落札記録。光琳の蒔絵で、国宝と格が近い落札記録は見つからなかったため、江戸の美術の大きな落札記録として歌麿の深川の雪を使う",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "kakitsubata",
      text: "同じ光琳の燕子花。屏風では橋を描かず、硯箱では橋を描いています。",
    },
    {
      id: "kohakubai",
      text: "同じ光琳の国宝。硯箱の内側の「光琳波」と、紅白梅図屏風の川の流れを比べましょう。",
    },
  ],
  kata: ["mat", "kogei", "icon", "order", "compare"],
  quiz: [
    {
      q: "八橋蒔絵螺鈿硯箱で、燕子花の花は何でできていますか。",
      a: "螺鈿（貝）",
      why: "橋の板は鉛、杭は銀、葉と茎は金の平蒔絵。",
    },
    {
      q: "人物を描かずに、物や景色だけで物語を表す工芸の表し方を何といいますか。",
      a: "留守文様",
      why: "八橋と燕子花だけで『伊勢物語』の場面を表している。",
    },
    {
      q: "この硯箱は二段重ねです。下の段には何を入れますか。",
      a: "料紙（書くための紙）",
      why: "上の段には硯を入れる。",
    },
  ],
  related: [{ label: "中学美術：工芸", href: "/learn/lecture/j-art-kogei" }],
  sources: [
    {
      label: "文化遺産オンライン「八橋蒔絵螺鈿硯箱」",
      url: "https://online.bunka.go.jp/heritages/detail/189086",
    },
    {
      label: "和樂web「尾形光琳 八橋蒔絵螺鈿硯箱」（2017年）",
      url: "https://intojapanwaraku.com/rock/craft-rock/1221/",
    },
  ],
  checkedAt: "2026-12-01",
};

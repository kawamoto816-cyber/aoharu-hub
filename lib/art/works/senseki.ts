import type { ArtWork } from "../types";

// 鷹見泉石像（渡辺崋山・東京国立博物館）。年・材料・大きさ・モデル・技法・国宝指定・崋山の最期は
// artscape 影山幸一「アート・アーカイブ探求」（2013年、日比野秀男氏への取材）で確認（2026-12-01）。
// 制作年を1841年とする説は記事の筆者の推測なので書かない。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const SENSEKI: ArtWork = {
  id: "senseki",
  group: "kokuho",
  title: "鷹見泉石像",
  reading: "たかみせんせきぞう",
  artist: "渡辺崋山",
  kokuho: true,
  hitokoto:
    "西洋の陰影法で描いた顔と、日本の線で描いた着物。蘭学に通じた家老を写した肖像画。",
  data: [
    ["時代", "江戸時代・1837年（天保8）"],
    ["形", "掛軸 1幅"],
    ["材料", "絹本着色"],
    ["大きさ", "縦115.1×横57.2cm"],
    ["所蔵", "東京国立博物館"],
    ["国宝の指定", "1951年"],
  ],
  image: {
    src: "/media/art/senseki.jpg",
    width: 605,
    height: 1200,
    alt: "烏帽子をかぶり、刀をさした武士の肖像",
    credit: {
      via: "Wikimedia Commons",
      author: "渡辺崋山",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:A_portrait_of_Takami_Senseki_by_Watanabe_Kazan.jpg",
    },
  },
  official: {
    label: "artscape「渡辺崋山《鷹見泉石像》和洋調和にみる気魄」（2013年）",
    url: "https://artscape.jp/study/art-achive/10088519_1982.html",
  },
  points: [
    {
      title: "顔は西洋、着物は日本",
      body: "顔と刀には、西洋画の陰影法と彩色法を使って立体感を出しています。いっぽう着物は、南画の筆の線で描かれています。2つの描き方が1枚の中でまざり合っています。",
      kata: ["style", "light"],
    },
    {
      title: "目の前で写す「対看写照」",
      body: "崋山は、人を目の前にして写す「対看写照」を大切にしました。顔のしわや目もとから、53歳の泉石の人柄を読み取ってみましょう。",
      kata: ["order", "words"],
    },
    {
      title: "絵具は日本画のもの",
      body: "西洋の描き方を取り入れながら、絵具は日本画の顔料を使い、絹に描いています。",
      kata: ["mat", "compare"],
    },
  ],
  stories: [
    {
      title: "モデルは蘭学者の家老",
      body: "鷹見泉石は、古河藩（いまの茨城県古河市）の家老で、蘭学にも通じていました。崋山は1837年、45歳のときにこの肖像を描きました。",
    },
    {
      title: "蛮社の獄",
      body: "崋山は30代のはじめから、高野長英らと外国のことを学びました。1839年、高野長英らとともに「蛮社の獄」で捕らえられました。死罪はまぬがれましたが、田原（いまの愛知県）での謹慎を命じられました。",
    },
    {
      title: "49年の生涯",
      body: "1841年、崋山は謹慎先の田原で亡くなりました。49歳でした。鷹見泉石像は1951年に国宝になりました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "西洋の陰影法と日本の線描を、1枚の肖像で調和させた",
    },
    { key: "技術", score: 5, why: "顔の立体感と、着物の軽やかな線の描き分け" },
    { key: "希少性", score: 4, why: "江戸時代の肖像画で国宝" },
    {
      key: "物語",
      score: 5,
      why: "蘭学に通じた家老の肖像、蛮社の獄、49年の生涯",
    },
    {
      key: "影響",
      score: 4,
      why: "和洋をあわせた江戸の肖像画の代表として紹介される",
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
      rule: "② 同じ時代（江戸時代）・同じ分野（日本の絵画）の落札記録。崋山の作品で、国宝の代表作と格が近い落札記録は見つからなかったため",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がない（「渡辺崋山」「鷹見泉石」は人物の記事）ため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "monalisa",
      text: "どちらも、光と影で顔に立体感を出した肖像画。西洋の手法を、崋山はどう取り入れたでしょう。",
    },
    {
      id: "ganjin",
      text: "実在の人を写した日本の肖像。奈良時代の彫刻と、江戸時代の絵です。",
    },
  ],
  kata: ["style", "light", "order", "words", "compare"],
  quiz: [
    {
      q: "鷹見泉石像を描いた画家はだれですか。",
      a: "渡辺崋山",
      why: "1837年、45歳のときの作品。",
    },
    {
      q: "鷹見泉石像で、西洋画の陰影法が使われているのはどこですか。",
      a: "顔と刀",
      why: "着物は日本の南画の線で描かれている。",
    },
    {
      q: "1839年、崋山が高野長英らとともに捕らえられた事件を何といいますか。",
      a: "蛮社の獄",
      why: "崋山は田原での謹慎を命じられた。",
    },
  ],
  related: [
    { label: "中学美術：明暗と立体感", href: "/learn/lecture/j-art-meian" },
  ],
  sources: [
    {
      label:
        "artscape 影山幸一「渡辺崋山《鷹見泉石像》和洋調和にみる気魄」（2013年）1ページ",
      url: "https://artscape.jp/study/art-achive/10088519_1982.html",
    },
    {
      label: "同 2ページ（崋山の生涯）",
      url: "https://artscape.jp/study/art-achive/10088519_1983.html",
    },
    {
      label: "同 3ページ（作品の見方）",
      url: "https://artscape.jp/study/art-achive/10088519_1984.html",
    },
  ],
  checkedAt: "2026-12-01",
};

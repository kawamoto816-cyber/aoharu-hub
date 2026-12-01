import type { ArtWork } from "../types";

// 金印「漢委奴国王」（福岡市博物館）。大きさ・重さ・金の純度・蛇のつまみ・読み方・後漢書は福岡市博物館の Google Arts & Culture の解説、
// 発見・黒田家・亀井南冥・1954年の国宝指定・1978年に福岡市へは福岡市の「博多文化」（2010年）、純度と蛇の鱗の数はサライ.jp（2017年）でも確認（2026-12-01）。
// 見つけた人の名前は、資料に「だれが・どこで見つけたかは議論が残る」とあるので書かない。
// 画像は Wikimedia Commons（ライセンスは credit に記載。2026-12-01 に確認）。推定価格は docs/art-price.md の規則で計算（閲覧数は2026-12-01にPC側で取得）。

export const KININ: ArtWork = {
  id: "kinin",
  group: "kokuho",
  title: "金印「漢委奴国王」",
  reading: "きんいん（かんのわのなのこくおう）",
  artist: "中国・後漢でつくられたと考えられる",
  kokuho: true,
  hitokoto:
    "一辺わずか2.3cm。中国の皇帝が、日本列島の小さな国の王に贈ったと考えられる金のはんこ。",
  data: [
    ["時代", "1世紀（57年に贈られたと考えられる）"],
    ["形", "印 1顆（つまみは蛇の形）"],
    ["材料", "金（純度約95%）"],
    ["大きさ", "印の面 2.347cm四方、高さ2.236cm、重さ108.729g"],
    ["所蔵", "福岡市博物館"],
    ["国宝の指定", "1954年"],
  ],
  image: {
    src: "/media/art/kinin.jpg",
    width: 640,
    height: 350,
    alt: "蛇のつまみのついた小さな金の印と、その印面",
    credit: {
      via: "Wikimedia Commons",
      author: "不明（中国語版ウィキペディアの投稿者による画像）",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:King_of_Na_gold_seal.jpg",
    },
  },
  official: {
    label: "福岡市博物館「国宝 金印『漢委奴国王』」（Google Arts & Culture）",
    url: "https://artsandculture.google.com/asset/-gG-6FNFVDNmvQ",
  },
  points: [
    {
      title: "5文字の篆書",
      body: "印の面には「漢」「委」「奴」「国」「王」の5文字が、篆書という書体で彫られています。「漢の委（わ）の奴（な）の国王」と読むのが一般的ですが、読み方にはいまも議論があります。",
      kata: ["sho", "words"],
    },
    {
      title: "ふり返る蛇",
      body: "つまみは、とぐろを巻いた小さな蛇が、体をひねって頭を上げ、うしろをふり返る形（蛇鈕）です。体には、目をのぞいて125の丸い鱗が刻まれています。",
      kata: ["kogei", "icon"],
    },
    {
      title: "手のひらにのる国宝",
      body: "印の面は約2.3cm四方、重さは約109g。小ささと、金のずっしりした重さの差を想像してみましょう。",
      kata: ["mat", "compare"],
    },
  ],
  stories: [
    {
      title: "『後漢書』に書かれた贈り物",
      body: "中国の歴史書『後漢書』東夷伝には、57年、光武帝が倭の奴国の王の使いに印を与えたと書かれています。志賀島の金印は、その印だと考えられています。",
    },
    {
      title: "1784年、畑仕事の途中で",
      body: "1784年2月、福岡の志賀島で、農作業をしていた人が見つけました。金印は福岡藩主の黒田家に渡り、学者の亀井南冥がその正体を研究しました。だれが・どこで見つけたかには、いまも議論が残っています。",
    },
    {
      title: "福岡市の宝に",
      body: "1954年に国宝に指定され、1978年に福岡市に贈られました。いまは福岡市博物館で見ることができます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "中国の皇帝と日本列島の王のつながりを、物として示す",
    },
    {
      key: "技術",
      score: 4,
      why: "小さな面に5文字を彫り、蛇のつまみに鱗を刻む",
    },
    {
      key: "希少性",
      score: 5,
      why: "中国の歴史書の記事と結びつく、金でできた印",
    },
    {
      key: "物語",
      score: 5,
      why: "後漢書の57年の記事、1784年の発見、読み方の議論",
    },
    {
      key: "影響",
      score: 5,
      why: "古代の日本と中国の関係を示す資料として紹介されつづけている",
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
      rule: "③ 日本の前近代の美術の落札記録。中国（後漢）でつくられたが、日本の国宝として伝わった。同じ格の中国の印の落札記録は見つからなかったため、日本の美術の落札記録を使う",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote:
        "基準の作品の記事がないため、作者「運慶」の記事でくらべた（この作品は「漢委奴国王印」の記事）",
    },
    views: 100_525,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "kaen",
      text: "どちらも土の中から見つかった国宝。縄文の人々がつくった土器と、中国から贈られた金の印です。",
    },
    {
      id: "yohen",
      text: "どちらも中国でつくられ、日本で大切に伝えられた国宝。手のひらにのる大きさも同じくらいです。",
    },
  ],
  kata: ["sho", "kogei", "icon", "mat", "compare"],
  quiz: [
    {
      q: "金印に彫られている5文字は何ですか。",
      a: "漢委奴国王",
      why: "「漢の委（わ）の奴（な）の国王」と読むのが一般的。",
    },
    {
      q: "金印が見つかったのは、いまの福岡県のどこですか。",
      a: "志賀島",
      why: "1784年、農作業中に見つかった。",
    },
    {
      q: "57年に奴国の王の使いに印を与えたと『後漢書』に書かれている中国の皇帝はだれですか。",
      a: "光武帝",
      why: "志賀島の金印は、その印だと考えられている。",
    },
  ],
  sources: [
    {
      label: "福岡市博物館「国宝 金印『漢委奴国王』」（Google Arts & Culture）",
      url: "https://artsandculture.google.com/asset/-gG-6FNFVDNmvQ",
    },
    {
      label: "福岡市「Hakata Culture vol.33 金印」（2010年）",
      url: "https://www.city.fukuoka.lg.jp/english/hakataculture/bunka100201.html",
    },
    {
      label: "サライ.jp「国宝 金印」（2017年）",
      url: "https://serai.jp/hobby/267988",
    },
  ],
  checkedAt: "2026-12-01",
};

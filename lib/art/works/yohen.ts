import type { ArtWork } from "../types";

// 曜変天目（稲葉天目・静嘉堂文庫美術館）。伝来と岩﨑小彌太の言葉は静嘉堂の報道資料（2024年）、
// 大きさ・福建省建窯・世界に3碗・見た目はインターネットミュージアム（2013年）、年代は Precious.jp（2018年）でも確認（2026-12-01）。
// 国宝に指定された年、ほかの2碗の所蔵先は今回の資料にないので書かない。いまの展示予定も書かない。
// 画像は Wikimedia Commons（ライセンスは credit に記載。2026-12-01 に確認）。推定価格は docs/art-price.md の規則で計算（閲覧数は2026-12-01にPC側で取得）。

export const YOHEN: ArtWork = {
  id: "yohen",
  group: "kokuho",
  title: "曜変天目（稲葉天目）",
  reading: "ようへんてんもく（いなばてんもく）",
  artist: "作者不詳（中国・建窯）",
  kokuho: true,
  hitokoto:
    "漆黒の茶碗の内側に、星雲のような斑点と瑠璃色の光。世界に3碗しかない、焼き物の奇跡。",
  data: [
    ["時代", "中国・南宋時代（12〜13世紀）"],
    ["形", "茶碗 1口"],
    ["材料", "陶器（黒釉）。福建省の建窯で焼かれた"],
    ["大きさ", "高さ7.2cm、口径12.2cm"],
    ["所蔵", "静嘉堂文庫美術館（東京）"],
  ],
  image: {
    src: "/media/art/yohen.jpg",
    width: 1165,
    height: 1200,
    alt: "黒い茶碗の内側に、青く光る斑点が星のように散らばる",
    credit: {
      via: "Wikimedia Commons",
      author: "座右宝刊行会（写真）",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Yōhen_Tenmoku_(Seikadō_Bunko_Art_Museum).jpg",
    },
  },
  official: {
    label: "静嘉堂文庫美術館「眼福」展 報道資料（2024年）",
    url: "https://seikado.or.jp/pdf/20240621_release03.pdf",
  },
  points: [
    {
      title: "星雲のような斑点",
      body: "黒い碗の内側に、大小の斑点が浮かび、そのまわりが瑠璃色に輝いています。見る角度によって色が変わります。",
      kata: ["color", "light"],
    },
    {
      title: "ねらって作れない模様",
      body: "この模様は、焼くときの偶然から生まれた美しい模様と紹介されています。",
      kata: ["mat", "kogei"],
    },
    {
      title: "茶を飲むための碗",
      body: "もとは黒い釉薬をかけた、茶を飲むための茶碗です。小さな碗の内側をのぞきこむように見ると、光の変化がよく分かります。",
      kata: ["place", "order"],
    },
  ],
  stories: [
    {
      title: "将軍家から稲葉家へ",
      body: "徳川将軍家に伝わり、3代将軍家光から春日局を通じて、淀藩主の稲葉家に伝わったとされます。そこから「稲葉天目」とよばれます。",
    },
    {
      title: "「天下の名器、私に用いるべからず」",
      body: "1934年、岩﨑小彌太が手に入れました。小彌太はこう言って、生涯この茶碗に口をつけなかったと伝えられています。",
    },
    {
      title: "世界に3碗だけ",
      body: "曜変天目は世界に3碗しか残っておらず、すべて日本にあります。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "黒釉の上に、星のような光彩が現れた" },
    { key: "技術", score: 5, why: "建窯の焼成が生んだ、偶然の釉の変化" },
    { key: "希少性", score: 5, why: "世界に3碗しかない" },
    {
      key: "物語",
      score: 5,
      why: "将軍家・春日局・稲葉家・岩﨑小彌太へと伝わった",
    },
    {
      key: "影響",
      score: 4,
      why: "茶道具の名品として、日本で長く大切にされてきた",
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
      rule: "③ 日本の前近代の美術の落札記録。中国（南宋）でつくられたが、日本で茶道具として伝わった国宝。曜変天目が売り買いされた記録はないため、日本の美術の落札記録を使う",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote:
        "基準の作品の記事がないため、作者「運慶」の記事でくらべた。この作品は「曜変天目茶碗」の記事（3碗まとめての記事）でくらべた",
    },
    views: 125_358,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "yatsuhashi",
      text: "どちらも工芸の国宝。光琳がねらって組んだ素材と、窯の偶然が生んだ光です。",
    },
    {
      id: "kaen",
      text: "どちらも土を焼いた器。飾りで魅せる縄文の土器と、釉の光で魅せる茶碗です。",
    },
  ],
  kata: ["color", "light", "mat", "kogei", "compare"],
  quiz: [
    {
      q: "曜変天目は、どこの国でつくられましたか。",
      a: "中国（南宋時代・福建省の建窯）",
      why: "世界に3碗しかなく、すべて日本にある。",
    },
    {
      q: "「稲葉天目」という名前は、どこから来ていますか。",
      a: "淀藩主の稲葉家に伝わったこと",
      why: "将軍家から春日局を通じて伝わったとされる。",
    },
    {
      q: "「天下の名器、私に用いるべからず」と言って、この茶碗を使わなかったと伝わる人はだれですか。",
      a: "岩﨑小彌太",
      why: "1934年に手に入れ、のちに静嘉堂の所蔵となった。",
    },
  ],
  related: [
    { label: "中学美術：木工と陶芸", href: "/learn/lecture/j-art-mokko-togei" },
    { label: "中学美術：工芸", href: "/learn/lecture/j-art-kogei" },
  ],
  sources: [
    {
      label:
        "静嘉堂文庫美術館「眼福―大名家旧蔵、静嘉堂茶道具の粋」報道資料（2024年）",
      url: "https://seikado.or.jp/pdf/20240621_release03.pdf",
    },
    {
      label: "インターネットミュージアム「曜変天目」（2013年）",
      url: "https://www.museum.or.jp/report/257",
    },
    {
      label: "Precious.jp「国宝 曜変天目」（2018年）",
      url: "https://precious.jp/articles/-/5639",
    },
  ],
  checkedAt: "2026-12-01",
};

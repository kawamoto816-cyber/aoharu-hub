import type { ArtWork } from "../types";

// 瓢鮎図（如拙・退蔵院）。年・大きさ・材料・公案・足利義持の命・31人の賛・大岳周崇・もとは衝立・如拙と相国寺・周文と雪舟への流れは
// 和樂web（2019年・2018年「ニッポンの国宝100」）、公案の言い回しと31人の禅僧はサライ.jp（2016年）でも確認（2026-12-01）。
// 「鮎」はなまずのこと。賛の31人のうち1人は作者不明。いまの保管場所の詳しい情報は今回の資料にないので「退蔵院」とだけ書く。
// 画像は Wikimedia Commons（パブリックドメイン、絵の部分）。推定価格は docs/art-price.md の規則。

export const HYONEN: ArtWork = {
  id: "hyonen",
  group: "kokuho",
  title: "瓢鮎図",
  reading: "ひょうねんず",
  artist: "如拙",
  kokuho: true,
  hitokoto:
    "つるつるのひょうたんで、ぬるぬるのなまずを押さえられるか？ 将軍の出した禅のなぞなぞに、31人の僧が答えた。",
  data: [
    ["時代", "室町時代・1415年（応永22）以前"],
    ["形", "掛軸 1幅（もとは衝立）"],
    ["材料", "紙本墨画淡彩"],
    ["大きさ", "111.5×75.8cm"],
    ["所蔵", "退蔵院（京都）"],
  ],
  image: {
    src: "/media/art/hyonen.jpg",
    width: 1200,
    height: 857,
    alt: "川べりで、ひょうたんを持った男が、水の中のなまずを押さえようとしている。遠くに山",
    note: "絵の部分（上の賛は省略）",
    credit: {
      via: "Wikimedia Commons",
      author: "如拙",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Hyônen_zu_by_Josetsu.jpg",
    },
  },
  official: {
    label: "和樂web「ニッポンの国宝100 瓢鮎図」（2018年）",
    url: "https://intojapanwaraku.com/rock/art-rock/1853/",
  },
  points: [
    {
      title: "答えのないなぞなぞ",
      body: "「丸くすべすべしたひょうたんで、ぬるぬるしたなまずを押さえることができるか」。将軍・足利義持が考えたといわれる禅の問い（公案）を、絵にしたものです。あなたならどう答えますか。",
      kata: ["words", "sym"],
    },
    {
      title: "絵と、31人の答え",
      body: "絵の上には、大岳周崇をはじめとする31人の禅僧が、この問いへの答えを詩（賛）として書きつけています。絵と文字がひとつになった作品です。",
      kata: ["sho", "place"],
    },
    {
      title: "かすむ遠くの山",
      body: "手前の男となまず、遠くにかすむ山。中国の新しい画法を取り入れた水墨で、奥行きを出しています。",
      kata: ["style", "comp"],
    },
  ],
  stories: [
    {
      title: "「鮎」はなまず",
      body: "このころ「鮎」の字は、なまずのことを表していました。「ひょうたんなまず」という言葉も、この公案から来たとされます。",
    },
    {
      title: "衝立から掛軸へ",
      body: "はじめは衝立に仕立てられ、そばに置かれていたとされますが、のちに掛軸に仕立て直されました。",
    },
    {
      title: "雪舟へつながる水墨画",
      body: "如拙は、室町時代に相国寺を中心に活躍した画僧で、日本の水墨画のパイオニアとされます。如拙から周文へ、周文から雪舟へと、水墨画が受けつがれていきました。",
    },
  ],
  values: [
    { key: "革新性", score: 5, why: "禅の問いを絵にした、類例のない水墨画" },
    { key: "技術", score: 4, why: "中国の新しい画法で、かすむ遠景を描く" },
    { key: "希少性", score: 5, why: "如拙の代表作で、国宝" },
    { key: "物語", score: 5, why: "将軍の公案と、31人の禅僧の答え" },
    {
      key: "影響",
      score: 4,
      why: "周文・雪舟へと続く水墨画の出発点として紹介される",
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
      rule: "③ 同じ時代（室町）の日本の美術の落札記録。如拙の作品の落札記録は見つからなかったため（雪舟の作品と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    views: 8_769,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・寺の所蔵品として、来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "eka",
      text: "どちらも禅の場面を描いた国宝の水墨画。如拙から周文を経て、雪舟へ。",
    },
    {
      id: "chojugiga",
      text: "どちらも墨の線で生き物を描いた絵。なまずと、鳥獣戯画の動物たちを比べましょう。",
    },
  ],
  kata: ["words", "sym", "sho", "style", "compare"],
  quiz: [
    {
      q: "瓢鮎図で、男がひょうたんで押さえようとしている生き物は何ですか。",
      a: "なまず（当時は「鮎」の字で表した）",
      why: "つるつるのひょうたんで、ぬるぬるのなまずを押さえられるか、という禅の問い。",
    },
    {
      q: "瓢鮎図を描かせた室町幕府の将軍はだれですか。",
      a: "足利義持",
      why: "絵の上には31人の禅僧が答えの詩を書いている。",
    },
    {
      q: "禅で、修行のために出される問いを何といいますか。",
      a: "公案",
      why: "瓢鮎図は、公案を絵にした作品。",
    },
  ],
  related: [
    { label: "中学美術：水墨画", href: "/learn/lecture/j-art-suibokuga" },
  ],
  sources: [
    {
      label:
        "和樂web「超ミステリアス。不思議な国宝「瓢鮎図」って何だ？」（2019年）",
      url: "https://intojapanwaraku.com/rock/art-rock/1071/",
    },
    {
      label: "和樂web「ニッポンの国宝100 瓢鮎図」（2018年）",
      url: "https://intojapanwaraku.com/rock/art-rock/1853/",
    },
    {
      label: "サライ.jp「瓢鮎図」（2016年）",
      url: "https://serai.jp/hobby/109554",
    },
  ],
  checkedAt: "2026-12-01",
};

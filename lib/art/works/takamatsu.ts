import type { ArtWork } from "../types";

// 高松塚古墳壁画（奈良県明日香村）。発見・年代・描かれたもの・国宝指定・解体と修理・作業室公開・現地にもどす方針は、
// 文化庁の作業室公開のページと「保存管理の経緯」（2014年の検討会）、奈良文化財研究所の公開パンフレット（2022年）で確認（2026-12-01）。
// 四神のうち朱雀は今回の資料に名前がないので書かない。修理後の保管場所の詳しい説明もないので書かない。
// 画像は Wikimedia Commons（文化庁の写真、パブリックドメインとして公開。2026-12-01 に確認）。推定価格は閲覧数を確かめてから。

export const TAKAMATSU: ArtWork = {
  id: "takamatsu",
  group: "kokuho",
  title: "高松塚古墳壁画",
  reading: "たかまつづかこふんへきが",
  artist: "作者不明",
  kokuho: true,
  hitokoto:
    "1972年、小さな古墳の石室で見つかった、日本で初めての極彩色の壁画。色あざやかな女性たちは「飛鳥美人」とよばれる。",
  data: [
    ["時代", "飛鳥時代・7世紀末〜8世紀初め"],
    ["形", "古墳の石室の壁画"],
    ["材料", "石室の壁と天井に描かれた彩色画（極彩色）"],
    ["場所", "高松塚古墳（奈良県明日香村）。二段に築いた円墳"],
    ["国宝の指定", "1974年（古墳は1973年に特別史跡）"],
  ],
  image: {
    src: "/media/art/takamatsu.jpg",
    width: 1140,
    height: 1200,
    alt: "色とりどりの衣を着た女性たちが並ぶ壁画（西壁女子群像）",
    note: "西壁の女子群像",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明（写真：文化庁）",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:Takamat1.jpg",
    },
  },
  official: {
    label: "文化庁「国宝高松塚古墳壁画 作業室公開」",
    url: "https://www.bunka.go.jp/seisaku/bunkazai/takamatsu_kitora/sagyoshitsu_kokai/oubo/about.html",
  },
  points: [
    {
      title: "部屋じゅうに描かれた宇宙",
      body: "石室の天井には星の配置を表した星宿図、壁には太陽と月、方角を守る四神（青龍・白虎・玄武など）、そして男女の人物の群れが描かれています。小さな部屋の中に、天と地の世界がつくられています。",
      kata: ["icon", "comp"],
    },
    {
      title: "飛鳥美人",
      body: "西の壁の女子群像は「飛鳥美人」とよばれます。色とりどりの衣を着た女性たちが並ぶ姿を、服の色や向きのちがいに注目して見てみましょう。",
      kata: ["color", "order"],
    },
    {
      title: "見せるための絵ではない",
      body: "壁画は、亡くなった人をほうむる石室の中に描かれました。生きている人が見るためではなく、亡くなった人のための絵だったことを考えながら見ると、意味が変わってきます。",
      kata: ["place", "words"],
    },
  ],
  stories: [
    {
      title: "1972年3月21日の発見",
      body: "1972年3月21日、発掘調査で、大陸風の極彩色の壁画が見つかりました。日本で初めて見つかった極彩色の古墳壁画で、2年後の1974年に国宝になりました。",
    },
    {
      title: "カビとのたたかい",
      body: "石室の中にカビが広がり、土の中のままでは傷みを止めるのがとても難しくなりました。そこで2007年、石室を解体して壁画を取り出し、修理施設で直すことになりました。",
    },
    {
      title: "いつか古墳にもどすために",
      body: "修理は2020年3月までに終わりました。将来は、カビなどの影響を受けない環境を整えたうえで、もとの古墳にもどす方針です。修理施設の作業室は、申し込んだ人がガラス越しに見学できる公開を、毎年行っています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "日本で初めて見つかった極彩色の古墳壁画",
    },
    { key: "技術", score: 4, why: "石室の壁に、人物や四神を色あざやかに描く" },
    {
      key: "希少性",
      score: 5,
      why: "日本で初めて見つかった、飛鳥時代の極彩色の古墳壁画",
    },
    {
      key: "物語",
      score: 5,
      why: "世紀の発見、カビとの長いたたかい、古墳にもどす方針",
    },
    {
      key: "影響",
      score: 5,
      why: "西壁の女子群像が「飛鳥美人」の名で紹介されつづけている",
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
      rule: "③ 日本の前近代の美術の落札記録。古墳壁画は売り買いされたことがないため、日本の古い美術の落札記録として運慶とされる大日如来坐像を使う",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote:
        "基準の作品の記事がないため、作者「運慶」の記事でくらべた。この作品は壁画だけの記事がないため「高松塚古墳」の記事でくらべた",
    },
    views: 46_681,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "kaen",
      text: "どちらも、土の中から見つかった国宝。縄文の土器と、飛鳥の壁画です。",
    },
    {
      id: "genji",
      text: "どちらも女性たちを描いた古い絵。飛鳥時代の壁画と、平安時代の絵巻の衣を比べましょう。",
    },
  ],
  kata: ["icon", "color", "place", "comp", "compare"],
  quiz: [
    {
      q: "高松塚古墳の壁画が見つかったのは何年ですか。",
      a: "1972年",
      why: "日本で初めて見つかった極彩色の古墳壁画。1974年に国宝。",
    },
    {
      q: "高松塚古墳の西壁の女子群像は、何とよばれていますか。",
      a: "飛鳥美人",
      why: "色とりどりの衣を着た女性たちが描かれている。",
    },
    {
      q: "高松塚古墳の壁画は、なぜ石室ごと取り出して修理することになりましたか。",
      a: "石室の中でカビが広がり、土の中のままでは傷みを止められなかったから",
      why: "2007年に石室を解体し、修理施設で修理した。",
    },
  ],
  related: [
    {
      label: "中学美術：縄文・古墳の造形と仏像",
      href: "/learn/lecture/j-art-jomon-butsuzo",
    },
  ],
  sources: [
    {
      label: "文化庁「国宝高松塚古墳壁画 作業室公開」事業概要",
      url: "https://www.bunka.go.jp/seisaku/bunkazai/takamatsu_kitora/sagyoshitsu_kokai/oubo/about.html",
    },
    {
      label:
        "文化庁「高松塚古墳の保存管理の経緯と壁画修理後の当分の間の保存の在り方について」（2014年）",
      url: "https://www.bunka.go.jp/seisaku/bunkazai/takamatsu_kitora/hozonnoarikata.html",
    },
    {
      label: "奈良文化財研究所「国宝高松塚古墳壁画 第39回公開」（2022年）",
      url: "https://www.nabunken.go.jp/fukyu/docs/takamatsuzuka_2022_39.pdf",
    },
  ],
  checkedAt: "2026-12-01",
};

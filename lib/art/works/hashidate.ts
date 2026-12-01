import type { ArtWork } from "../types";

// 天橋立図（雪舟・京都国立博物館）。大きさ・21枚の紙・下絵の可能性・描かれた場所・実在しない視点・作者の根拠は文化遺産オンライン、
// 時代（16世紀）は文化庁広報誌「ぶんかる」（2024年、京都国立博物館研究員）、80歳を過ぎての旅・空から見たような視点・名所絵と山水画の性格は
// nippon.com（2025年、島尾新氏）で確認（2026-12-01）。材料は指定名称「紙本墨画淡彩天橋立図」による。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const HASHIDATE: ArtWork = {
  id: "hashidate",
  group: "kokuho",
  title: "天橋立図",
  reading: "あまのはしだてず",
  artist: "雪舟等楊（とみなされている）",
  kokuho: true,
  hitokoto:
    "80歳を過ぎた雪舟が旅して描いた日本三景。どこにも存在しない高さから、天橋立を見下ろす。",
  data: [
    ["時代", "室町時代・16世紀"],
    ["形", "掛軸 1幅"],
    ["材料", "紙本墨画淡彩"],
    ["大きさ", "縦89.5×横169.5cm"],
    ["所蔵", "京都国立博物館"],
  ],
  image: {
    src: "/media/art/hashidate.jpg",
    width: 1200,
    height: 634,
    alt: "海に細長くのびる松の砂州と、その向こうの町並みや山の寺を、高いところから見下ろした水墨画",
    credit: {
      via: "Wikimedia Commons",
      author: "雪舟等楊",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Sesshu_-_View_of_Ama-no-Hashidate.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「天橋立図」",
    url: "https://online.bunka.go.jp/heritages/detail/538131",
  },
  points: [
    {
      title: "存在しない視点",
      body: "かなり高い位置から天橋立とまわりを見下ろしていますが、このように見える場所は実際にはありません。雪舟は地上でのスケッチをもとに、空の上から見ているような風景を組み立てました。",
      kata: ["comp", "place"],
    },
    {
      title: "地図のように読む",
      body: "中央に天橋立の白い砂と青い松、智恩寺。その向こうに阿蘇海をはさんで府中の町並み、背後の山に成相寺。手前には宮津湾と栗田半島。画面に書きこまれた地名を手がかりに探してみましょう。",
      kata: ["order", "words"],
    },
    {
      title: "実景を少し変える",
      body: "成相寺の山をそびえ立つように描き、府中の町並みを横に引きのばしています。見たままではなく、山水画の構成法を使って景色を整えています。",
      kata: ["style", "comp"],
    },
  ],
  stories: [
    {
      title: "21枚の小さな紙",
      body: "大きさのちがう21枚の小さな紙を、不規則に貼り合わせた紙に描かれています。描き直したあともあり、完成した絵ではなく下絵だった可能性が高いとされます。",
    },
    {
      title: "最後の長い旅",
      body: "80歳を過ぎてからの天橋立への旅は、雪舟の最後の長い旅になりました。雪舟は1506年ごろ、数えで87歳ごろに亡くなったとされます。",
    },
    {
      title: "名所絵で、山水画",
      body: "天橋立は「日本三景」のひとつで、神仏の聖地でもありました。この絵は、名所を描く「名所絵」であり、中国の西湖を思わせる水墨山水画でもあります。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "実在しない高い視点から、実景を組み立て直した",
    },
    { key: "技術", score: 5, why: "多くの場所を1つの画面に整理して描く構成力" },
    { key: "希少性", score: 5, why: "雪舟晩年の実景図で、国宝" },
    { key: "物語", score: 4, why: "80歳を過ぎての旅、21枚の紙、下絵の可能性" },
    { key: "影響", score: 4, why: "雪舟の代表作として紹介されつづけている" },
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
      rule: "③ 同じ時代（室町）の日本の美術の落札記録。雪舟の作品で国宝の代表作と格が近い落札記録は見つからなかったため（秋冬山水図・慧可断臂図と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がない（「天橋立図」は転送ページ）ため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "shuto",
      text: "同じ雪舟の国宝。秋冬山水図の山と、実際に旅して描いた天橋立の山を比べましょう。",
    },
    {
      id: "ippen",
      text: "どちらも高いところから見下ろして、実際の場所を描きます。鎌倉の絵巻と室町の水墨画です。",
    },
  ],
  kata: ["comp", "place", "order", "style", "compare"],
  quiz: [
    {
      q: "天橋立図の視点には、どんな特徴がありますか。",
      a: "実際には存在しない、高い位置から見下ろしている",
      why: "地上でのスケッチをもとに、空から見たような風景を組み立てた。",
    },
    {
      q: "天橋立図は、何枚の小さな紙を貼り合わせた紙に描かれていますか。",
      a: "21枚",
      why: "描き直しのあともあり、下絵だった可能性が高い。",
    },
    {
      q: "天橋立は、何とよばれる3つの名所のひとつですか。",
      a: "日本三景",
      why: "雪舟は80歳を過ぎてから天橋立を旅した。",
    },
  ],
  related: [
    { label: "中学美術：水墨画", href: "/learn/lecture/j-art-suibokuga" },
  ],
  sources: [
    {
      label: "文化遺産オンライン「天橋立図」",
      url: "https://online.bunka.go.jp/heritages/detail/538131",
    },
    {
      label: "文化庁「ぶんかる」文化財のトビラ120（2024年）",
      url: "https://www.bunka.go.jp/prmagazine/rensai/bunkazai/bunkazai_120.html",
    },
    {
      label: "nippon.com 島尾新「雪舟」（2025年）",
      url: "https://www.nippon.com/ja/japan-topics/b11601/",
    },
  ],
  checkedAt: "2026-12-01",
};

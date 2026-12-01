import type { ArtWork } from "../types";

// トランプをする男たち（セザンヌ、メトロポリタン美術館の版）。基本データ・解説はメトロポリタン美術館の作品ページ（日本語版・英語版、435868）と音声ガイド、
// 同館のエッセイ「Cézanne's Card Players」（2022年）で確認（2026-12-02）。
// 1890〜92年・油彩・カンヴァス・65.4×81.9cm・1960年スティーヴン・C・クラーク遺贈（61.101.1）・1890〜96年にこの主題に取り組む・
// モデルはエクサンプロヴァンスの邸宅（父から継いだジャ・ド・ブッファン）で働く農夫、一人ずつ習作を描いた・完成した構図は5点、17世紀からの主題の描き方を広げた・
// この絵が最初と考えられる（X線・赤外線の調査で、いちばん小さいものが最初という結論。多くの説に反する）・次に人物を加えた倍の大きさの版（バーンズ財団）、そのあと2人だけの3点（オルセー・コートールド・個人蔵）・
// テーブルに3人、うしろに立つ4人目・右の男の手が描かれていない・X線で輪郭や椅子・テーブルを何度も描き直したことがわかった・2011年に同館で展覧会。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const CARDS: ArtWork = {
  id: "cards",
  group: "seiyo",
  title: "トランプをする男たち",
  artist: "ポール・セザンヌ",
  hitokoto:
    "だまってカードを見つめる農夫たち。セザンヌが何年もかけて描きつづけた連作の、最初の1枚とされる絵。",
  data: [
    ["制作", "1890〜92年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦65.4×横81.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/cards.jpg",
    width: 1400,
    height: 1115,
    alt: "帽子をかぶった3人の男が小さなテーブルでカードをし、うしろにパイプをくわえた男が立って見ている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ポール・セザンヌ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Card_Players_MET_DP231550.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「トランプをする男たち」",
    url: "https://www.metmuseum.org/ja/art/collection/search/435868",
  },
  points: [
    {
      title: "動かない人たち",
      body: "テーブルに3人、うしろに4人目が立って見ています。話している様子はなく、それぞれがカードを見つめています。静けさがどこから生まれるのか考えてみましょう。",
      kata: ["comp", "order"],
    },
    {
      title: "描かれていない手",
      body: "よく見ると、右の男の手は描かれていません。どこに手があるはずか、探してみましょう。",
      kata: ["comp", "light"],
    },
    {
      title: "何度も描き直した",
      body: "X線などで調べると、セザンヌが人物の輪郭や、いす・テーブルを何度も描き直していたことがわかりました。形を一つずつ確かめるように組み立てた絵です。",
      kata: ["mat", "style"],
    },
  ],
  stories: [
    {
      title: "モデルは農夫たち",
      body: "モデルは、セザンヌが父から受けついだエクサンプロヴァンスの屋敷で働く農夫たちでした。セザンヌは一人ずつポーズをとってもらい、たくさんの習作を描きました。",
    },
    {
      title: "5つの「トランプ」",
      body: "完成したトランプの絵は5点あります。人物の多い2点（この絵と、倍の大きさのバーンズ財団の絵）と、2人だけが向かい合う3点（オルセー美術館、コートールド美術館、個人蔵）です。",
    },
    {
      title: "最初の1枚",
      body: "メトロポリタン美術館の調査では、5点のうちもっとも小さいこの絵が最初に描かれたと結論づけました。多くの研究者の考えとはちがう結論です。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "17世紀からある主題を、静かな形の組み立てで描きかえた",
    },
    { key: "技術", score: 5, why: "何度も描き直して形と配置を決める" },
    { key: "希少性", score: 4, why: "5点の連作の最初とされる1点" },
    { key: "物語", score: 4, why: "農夫のモデルと、最初の1枚の発見" },
    {
      key: "影響",
      score: 5,
      why: "セザンヌの代表的な連作として知られる",
    },
  ],
  price: {
    anchor: {
      title: "サント＝ヴィクトワール山",
      artist: "ポール・セザンヌ",
      sale: "2022年11月、クリスティーズ（ニューヨーク）",
      year: 2022,
      usd: 137_800_000,
      usdLabel: "約1億3,780万ドル",
      source: {
        label:
          "HENI「The Radical Landscape That Set Paul Cezanne's Auction Record」",
        url: "https://heni.com/news/article/paul-cezanne-la-montagne-sainte-victoire-2022-11-09",
      },
      rule: "① 同じ作者の作品。セザンヌの落札最高額（2022年時点）",
      scoreTotal: 19,
      scoreWhy: "革新性4・技術4・希少性4・物語3・影響4",
      views: 69_324,
      viewsNote:
        "基準の作品の記事がないため、作者「ポール・セザンヌ」の記事でくらべた",
    },
    views: 5_168,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "stacks",
      text: "同じころ、同じ主題をくり返し描いたモネの連作。光を追ったモネと、形を組み立てたセザンヌです。",
    },
    {
      id: "aristotle",
      text: "同じメトロポリタン美術館の人物画。考えこむ哲学者と、カードに集中する農夫たちです。",
    },
  ],
  kata: ["comp", "order", "light", "mat", "style"],
  quiz: [
    {
      q: "この絵のモデルになったのは、どんな人たちですか。",
      a: "セザンヌの屋敷で働く農夫たち",
      why: "一人ずつポーズをとってもらい、習作を描いた。",
    },
    {
      q: "セザンヌが完成させたトランプの絵は、全部で何点ありますか。",
      a: "5点",
      why: "人物の多い2点と、2人だけの3点。",
    },
    {
      q: "この絵で、描かれていないものは何ですか。",
      a: "右の男の手",
      why: "よく見ないと気づきにくい。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「トランプをする男たち」（日本語の作品ページ）",
      url: "https://www.metmuseum.org/ja/art/collection/search/435868",
    },
    {
      label:
        "メトロポリタン美術館「The Card Players」（英語の作品ページと音声ガイド）",
      url: "https://www.metmuseum.org/en/art/collection/search/435868",
    },
    {
      label:
        "メトロポリタン美術館 エッセイ「Cézanne's Card Players」（2022年）",
      url: "https://www.metmuseum.org/fr/essays/cezannes-card-players",
    },
  ],
  checkedAt: "2026-12-02",
};

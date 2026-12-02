import type { ArtWork } from "../types";

// 空想の風景（フランチェスコ・グアルディ）。基本データはメトロポリタン美術館の公式 API（objects/436594）、内容は作品ページで確認（2026-12-02）。
// 1765年ごろ・油彩・カンヴァス・変形の画面155.6×189.2cm・1953年ジュリア・A・バーウィンド寄贈（53.225.3）・API のタグ：風景、舟・
// 作品ページ：想像の風景（カプリッチョ）で、ウーディネ近くのコッロレード・ディ・モンテ・アルバーノ城から来た、メトロポリタン美術館の3点の1つ・
// 描いている途中かその直後に、大きさと形を変えたらしい。おそらく漆喰の装飾の枠に合わせるため・岩の出っぱり、かたむいた木の幹、古代の遺跡を組み合わせ、漁師とその家族を配した絵のような空想。
// ページの説明文：グアルディ家はヴェネツィアで活動した画家の家・父は1716年に亡くなり、兄ジョヴァンニ・アントニオが工房を継いだ。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は sanmarcoguardi.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const CAPRICCIO: ArtWork = {
  id: "capriccio",
  group: "seiyo",
  title: "空想の風景",
  artist: "フランチェスコ・グアルディ",
  hitokoto:
    "岩、かたむいた木、古い遺跡、そして漁師の家族。どこにもない景色を組み合わせた、お城の壁をかざった想像の風景。",
  data: [
    ["制作", "1765年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦155.6×横189.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/capriccio.jpg",
    width: 1400,
    height: 1159,
    alt: "上が山形になった画面。青空と雲の下、水辺に帆舟、かたむいた細い木、右に崩れた石の遺跡。手前の岩場に小さな人々",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "フランチェスコ・グアルディ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Fantastic_Landscape_MET_DT4562.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Fantastic Landscape」",
    url: "https://www.metmuseum.org/en/art/collection/search/436594",
  },
  points: [
    {
      title: "組み合わせた景色",
      body: "岩の出っぱり、かたむいた木の幹、古代の遺跡。グアルディはこうしたものを組み合わせて、実在しない景色をつくりました。こうした想像の風景を「カプリッチョ」とよびます。",
      kata: ["comp", "place"],
    },
    {
      title: "漁師の家族",
      body: "水辺や岩場には、漁師とその家族の小さな姿。舟も浮かんでいます。景色の中の人々をさがしてみましょう。",
      kata: ["icon"],
    },
    {
      title: "変わった形の画面",
      body: "画面の上は山形になっています。グアルディは描きながら、またはその直後に大きさや形を変えたようです。おそらく壁の漆喰の飾り枠に合わせるためでした。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "お城から来た3点",
      body: "この絵は、イタリア北東部のウーディネ近くにあるコッロレード・ディ・モンテ・アルバーノ城から来た、メトロポリタン美術館にある3点の風景の1つです。",
    },
    {
      title: "画家の一家",
      body: "グアルディ家は、ヴェネツィアで活動した画家の一家でした。父が1716年に亡くなると、兄のジョヴァンニ・アントニオが工房を継ぎました。",
    },
    {
      title: "本当の景色と想像の景色",
      body: "メトロポリタン美術館には、グアルディが描いたヴェネツィアのサン・マルコ広場の絵もあります。本当の景色と想像の景色を比べてみましょう。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "実在しない景色を、組み合わせてつくった",
    },
    { key: "技術", score: 4, why: "空と水と遺跡を、ひとつの景色にまとめる" },
    { key: "希少性", score: 4, why: "同じお城から来た3点の1つ" },
    { key: "物語", score: 3, why: "壁の飾り枠に合わせた画面の形" },
    { key: "影響", score: 3, why: "18世紀ヴェネツィアのカプリッチョ" },
  ],
  price: {
    anchor: {
      title: "リアルト橋の眺め",
      artist: "フランチェスコ・グアルディ",
      sale: "2011年7月、サザビーズ（ロンドン）。2,669万7,250ポンド",
      year: 2011,
      usd: 42_800_000,
      usdLabel: "約4,280万ドル（記事のドル換算。手数料の有無は書かれていない）",
      source: {
        label:
          "ArtFixDaily「Guardi fetches record $43m at London auction」（2011年。グアルディの最高額と報道）",
        url: "https://artfixdaily.com/news_feed/2011/07/11/5927-guardi-fetches-record-43m-at-london-auction",
      },
      rule: "① 同じ作者の作品。グアルディの落札最高額（2011年時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響3",
      views: 1_345,
      viewsNote:
        "基準の作品の記事がないため、作者「フランチェスコ・グアルディ」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの日本語版 Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "sanmarcoguardi",
      text: "同じグアルディの、ヴェネツィアの本当の景色。実在の広場と、想像の風景を比べましょう。",
    },
    {
      id: "deerhunt",
      text: "かたむいた木々と、その中の小さな人々。ルーベンスの森の風景と比べましょう。",
    },
  ],
  kata: ["comp", "place", "icon", "style"],
  quiz: [
    {
      q: "実在しない景色を組み合わせて描いた想像の風景を、何とよびますか。",
      a: "カプリッチョ",
      why: "岩、木、遺跡を組み合わせている。",
    },
    {
      q: "この絵は、もとはどこをかざっていましたか。",
      a: "ウーディネ近くのコッロレード・ディ・モンテ・アルバーノ城",
      why: "メトロポリタン美術館に同じ城の3点がある。",
    },
    {
      q: "画面の大きさや形が変えられたのは、おそらく何に合わせるためですか。",
      a: "壁の漆喰の飾り枠",
      why: "画面の上が山形になっている。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Fantastic Landscape」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436594",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436594）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436594",
    },
  ],
  checkedAt: "2026-12-02",
};

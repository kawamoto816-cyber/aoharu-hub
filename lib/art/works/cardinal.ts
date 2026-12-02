import type { ArtWork } from "../types";

// 枢機卿フェルナンド・ニーニョ・デ・ゲバラ（エル・グレコ）。基本データはメトロポリタン美術館の公式 API（objects/436573）、内容は作品ページで確認（2026-12-02）。
// 1600年ごろ・油彩・カンヴァス・170.8×108cm・1929年H・O・ハヴマイヤー夫人遺贈（ハヴマイヤー・コレクション、29.100.5）・
// 作品ページ：エル・グレコだけでなく、スペインとスペインの異端審問を象徴する絵・トレドの貴族の家の出で、フェリペ2世のもとで出世し1596年に枢機卿・
// 1599年にスペインの異端審問所長官、1602年に辞任し、残りの生涯をセビーリャ大司教として過ごした・おそらく1600年春、国王フェリペ3世とマドリードの宮廷とともにトレドにいたときに描いた・
// ティツィアーノの心理をこめた肖像を知っていた・生き生きした筆づかい、しぼった色、正面からの視線で内面を強めた・床に落ちる衣の角ばった形と左手の緊張が、おさえた電気のような力を感じさせる。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は toledo.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const CARDINAL: ArtWork = {
  id: "cardinal",
  group: "seiyo",
  title: "枢機卿フェルナンド・ニーニョ・デ・ゲバラ",
  artist: "エル・グレコ",
  hitokoto:
    "赤い衣で椅子に座り、丸めがねごしにこちらを見る枢機卿。スペインの異端審問を象徴するといわれる、張りつめた肖像。",
  data: [
    ["制作", "1600年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦170.8×横108cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/cardinal.jpg",
    width: 767,
    height: 1200,
    alt: "赤い帽子と赤い衣の、白いひげの男性が椅子に座る。丸いめがねをかけ、正面を見る。白いレースの衣、床に白い紙",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "エル・グレコ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Cardinal_Fernando_Ni%C3%B1o_de_Guevara_(1541%E2%80%931609)_MET_DT854.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Cardinal Fernando Niño de Guevara (1541–1609)」",
    url: "https://www.metmuseum.org/en/art/collection/search/436573",
  },
  points: [
    {
      title: "正面からの視線",
      body: "丸いめがねごしに、枢機卿は正面からこちらを見ています。生き生きした筆づかい、しぼった色、正面からの視線で、エル・グレコは人物の内面を強く表しました。",
      kata: ["icon", "style"],
    },
    {
      title: "角ばった衣",
      body: "赤い衣は、角ばった形で床へと落ちています。美術館は、この衣の形と左手の緊張が「おさえられた電気」のような力を感じさせると説明しています。",
      kata: ["style", "comp"],
    },
    {
      title: "左手",
      body: "椅子のひじかけをつかむ左手を見てみましょう。落ち着いて座っているようで、どこか張りつめた空気が伝わってきます。",
      kata: ["icon"],
    },
  ],
  stories: [
    {
      title: "異端審問所の長官",
      body: "ニーニョ・デ・ゲバラはトレドの貴族の家に生まれ、1596年に枢機卿になりました。1599年にはスペインの異端審問所の長官となり、1602年に辞めたあとは、セビーリャの大司教として過ごしました。",
    },
    {
      title: "トレドで描かれた？",
      body: "エル・グレコは、おそらく1600年の春、枢機卿が国王フェリペ3世や宮廷の人々とトレドに来ていたときに、この肖像を描いたと考えられています。",
    },
    {
      title: "スペインの象徴",
      body: "この絵は、エル・グレコだけでなく、スペインとスペインの異端審問を象徴する絵ともいわれます。エル・グレコはティツィアーノの、心理をこめた肖像を知っていたと美術館は書いています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "筆づかいと視線で、人物の内面を強めた",
    },
    { key: "技術", score: 5, why: "赤い衣の光と、角ばった形" },
    { key: "希少性", score: 4, why: "高さ1.7mの、枢機卿の座像" },
    { key: "物語", score: 5, why: "異端審問所の長官と、スペインの象徴" },
    { key: "影響", score: 4, why: "スペインを象徴するといわれる肖像" },
  ],
  price: {
    anchor: {
      title: "祈る聖ドミニクス",
      artist: "エル・グレコ",
      sale: "2013年7月、サザビーズ（ロンドン）。915万ポンド",
      year: 2013,
      usd: 13_900_000,
      usdLabel: "約1,390万ドル（記事のドル換算。手数料の有無は書かれていない）",
      source: {
        label:
          "Paul Fraser Collectibles「El Greco's Saint Dominic sets auction record at $13.9m」（2013年。RNZ もエル・グレコの記録と報道）",
        url: "https://www.paulfrasercollectibles.com/blogs/art-photography/el-grecos-saint-dominic-sets-auction-record-at-13-9m",
      },
      rule: "① 同じ作者の作品。エル・グレコの落札最高額（2013年時点）",
      scoreTotal: 14,
      scoreWhy: "革新性3・技術4・希少性3・物語2・影響2",
      views: 31_434,
      viewsNote:
        "基準の作品の記事がないため、作者「エル・グレコ」の記事でくらべた",
    },
    views: 1_242,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "toledo",
      text: "同じエル・グレコ、同じころの絵。トレドの町の風景と、トレドで描かれたとみられる肖像です。",
    },
    {
      id: "adonis",
      text: "エル・グレコが知っていたティツィアーノ。2人の画家の筆づかいを比べましょう。",
    },
  ],
  kata: ["icon", "style", "comp"],
  quiz: [
    {
      q: "ニーニョ・デ・ゲバラは、1599年にどんな役職につきましたか。",
      a: "スペインの異端審問所の長官",
      why: "1602年に辞め、セビーリャの大司教になった。",
    },
    {
      q: "この肖像は、どこで描かれたと考えられていますか。",
      a: "トレド",
      why: "1600年春、国王フェリペ3世の宮廷とともに来ていた。",
    },
    {
      q: "エル・グレコが知っていた、心理をこめた肖像を描いた画家はだれですか。",
      a: "ティツィアーノ",
      why: "筆づかいと視線で内面を強めた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Cardinal Fernando Niño de Guevara (1541–1609)」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436573",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436573）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436573",
    },
  ],
  checkedAt: "2026-12-02",
};

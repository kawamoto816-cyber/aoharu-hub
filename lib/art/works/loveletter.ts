import type { ArtWork } from "../types";

// 恋文（フラゴナール）。基本データはメトロポリタン美術館の公式 API（objects/436322）、内容は作品ページで確認（2026-12-02）。
// 1770年代前半・油彩・カンヴァス・83.2×67cm・1949年ジュールズ・ベイシュ・コレクション（49.7.49）・
// 作品ページ：肖像とされることもあるが、個人の顔立ちを描こうとしていないので、おそらく肖像ではなく風俗画・花束を添えた手紙によって、画面の外へ続く物語をほのめかす・
// 恋文という主題は前の世紀にフェルメールやその同時代の画家に人気だった・太さの違う勢いある筆づかいで、画面中央に当たる日の光（帽子、白粉の顔、花、ドレス、毛の乱れた犬）をとらえた・
// 油彩スケッチが評価された時代に、完成作として描いた・早い時期の来歴はなく、19世紀半ばのパリの展覧会に個人の貸し出しで「恋文」の題で現れた。
// 音声ガイド2215は書き起こしなし。日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：ボナムス（ロンドン）2013年12月5日「アルクール公フランソワ＝アンリの肖像」1,710万6,500ポンド（Bonhams の発表を引く Enfilade がフラゴナールの世界記録と報道。ドル換算は Bloomberg の2,790万ドル）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const LOVELETTER: ArtWork = {
  id: "loveletter",
  group: "seiyo",
  title: "恋文",
  artist: "ジャン＝オノレ・フラゴナール",
  hitokoto:
    "花束を添えた手紙を手に、こちらを振り返る女性。手紙の物語は、画面の外へ続いていく。",
  data: [
    ["制作", "1770年代前半"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦83.2×横67cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/loveletter.jpg",
    width: 970,
    height: 1200,
    alt: "窓辺の机で、青いドレスの女性が花束と手紙を持って振り返る。椅子の上に白い小さな犬が寝そべる",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジャン＝オノレ・フラゴナール",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Love_Letter_MET_DP-1014-001.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The Love Letter」",
    url: "https://www.metmuseum.org/en/art/collection/search/436322",
  },
  points: [
    {
      title: "画面の外の物語",
      body: "女性が手にしているのは、花束を添えた手紙。だれから来たのか、何が書いてあるのか。物語は画面の外へ続いていきます。振り返った表情から想像してみましょう。",
      kata: ["words", "order"],
    },
    {
      title: "光をとらえる筆",
      body: "太さの違う勢いのある筆づかいで、画面の中央に当たる日の光をとらえています。帽子、白粉の顔、花、ドレス、毛の乱れた犬の順に、光を追ってみましょう。",
      kata: ["light", "mat"],
    },
    {
      title: "肖像ではなく",
      body: "だれかの肖像とされることもありますが、フラゴナールは個人の顔立ちを描こうとしていません。美術館は、ある場面を描いた風俗画だろうと説明しています。",
      kata: ["style", "words"],
    },
  ],
  stories: [
    {
      title: "前の世紀からの主題",
      body: "恋文という主題は、1世紀前のフェルメールやその同時代の画家たちに人気がありました。フラゴナールは、同じ主題を約100年後に描きました。",
    },
    {
      title: "スケッチの時代の完成作",
      body: "当時は、すばやく描いた油彩のスケッチも高く評価されていました。この絵は、そうした勢いのある筆づかいを生かした完成作です。",
    },
    {
      title: "どこから来た絵？",
      body: "この絵には早い時期の来歴がありません。19世紀半ばに、パリの展覧会に個人の貸し出しで「恋文」の題で現れました。1949年、ベイシュのコレクションとしてメトロポリタン美術館に入りました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "スケッチのような筆づかいを完成作に生かした",
    },
    { key: "技術", score: 4, why: "勢いある筆で、光と布の質感を描く" },
    { key: "希少性", score: 3, why: "フラゴナールの風俗画の1点" },
    { key: "物語", score: 4, why: "画面の外へ続く手紙の物語" },
    { key: "影響", score: 3, why: "フェルメールから続く恋文の主題" },
  ],
  price: {
    anchor: {
      title: "アルクール公フランソワ＝アンリの肖像",
      artist: "ジャン＝オノレ・フラゴナール",
      sale: "2013年12月、ボナムス（ロンドン）。1,710万6,500ポンド",
      year: 2013,
      usd: 27_900_000,
      usdLabel:
        "約2,790万ドル（Bloomberg のドル換算。手数料の有無は書かれていない）",
      source: {
        label:
          "Enfilade（2013年12月11日の記事。Bonhams の発表を引き、フラゴナールの世界記録と紹介）",
        url: "https://enfilade18thc.com/2013/12/11/at-auction-fragonard/",
      },
      rule: "① 同じ作者の作品。フラゴナールの落札最高額（2013年時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 16_761,
      viewsNote:
        "基準の作品の記事がないため、作者「ジャン・オノレ・フラゴナール」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの日本語版 Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "美術館で保存されている（早い時期の来歴は不明）",
    },
  },
  compare: [
    {
      id: "pitcher",
      text: "前の世紀のフェルメールの、窓辺の女性。静かな光と、勢いのある筆の光を比べましょう。",
    },
    {
      id: "madamex",
      text: "どちらも、こちらを意識させる女性の絵。振り返る女性と、横を向く女性です。",
    },
  ],
  kata: ["words", "order", "light", "mat", "style"],
  quiz: [
    {
      q: "女性が手紙といっしょに持っているものは何ですか。",
      a: "花束",
      why: "手紙の物語は画面の外へ続く。",
    },
    {
      q: "美術館は、この絵を肖像画ではなく何とみていますか。",
      a: "風俗画（ある場面を描いた絵）",
      why: "個人の顔立ちを描こうとしていないため。",
    },
    {
      q: "恋文という主題が前の世紀に人気だった、オランダの画家はだれですか。",
      a: "フェルメール（とその同時代の画家たち）",
      why: "17世紀のオランダ。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「The Love Letter」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436322",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436322）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436322",
    },
    {
      label:
        "Bloomberg「Fragonard Portrait Fetches Record $27.9 Million in London」（2013年）",
      url: "https://www.bloomberg.com/news/2013-12-06/fragonard-portrait-fetches-record-27-9-million-in-london.html",
    },
  ],
  checkedAt: "2026-12-02",
};

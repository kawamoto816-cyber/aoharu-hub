import type { ArtWork } from "../types";

// 鳥獣人物戯画（高山寺）。巻数・年代・所蔵は京都国立博物館の展覧会資料、国土交通省の多言語解説、文化遺産オンラインで確認（2026-12-01）。
// 作者は「鳥羽僧正とする説もあるが確証はない」（どの資料も同じ）。

export const CHOJUGIGA: ArtWork = {
  id: "chojugiga",
  group: "kokuho",
  title: "鳥獣人物戯画",
  reading: "ちょうじゅうじんぶつぎが",
  artist: "作者不詳（鳥羽僧正とする説もあるが確証はない）",
  kokuho: true,
  hitokoto: "兎と蛙が遊ぶ。線だけで、動きと笑いが今も伝わる絵巻。",
  data: [
    ["時代", "平安時代後期〜鎌倉時代（12〜13世紀）"],
    ["形", "絵巻 4巻（甲巻・乙巻・丙巻・丁巻）"],
    ["材料", "紙本墨画"],
    ["所蔵", "高山寺（京都）"],
  ],
  image: {
    src: "/media/art/chojugiga.jpg",
    width: 1200,
    height: 170,
    alt: "横長の絵巻の一場面。墨の線で、兎や蛙が人間のように遊ぶようすが描かれている",
    note: "甲巻の一部（写真版をスキャンしたもの）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不詳",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Chouju_1st_scroll-02.jpg",
    },
  },
  official: {
    label: "国土交通省 観光庁の多言語解説「鳥獣人物戯画」",
    url: "https://www.mlit.go.jp/tagengo-db/R1-00419.html",
  },
  points: [
    {
      title: "右から左へ、時間が流れる",
      body: "絵巻は右手で巻き、左手で広げながら見ます。場面が右から左へ続き、時間の流れが生まれます。",
      kata: ["byobu", "order"],
    },
    {
      title: "線だけで動きを描く",
      body: "色はつけず、墨の線だけ。走る、転ぶ、笑う動きが、線の速さと向きで伝わります。",
      kata: ["mat"],
    },
    {
      title: "動物が人のようにふるまう",
      body: "甲巻では兎・蛙・猿などが、人間のように水遊びや相撲、法要をします。人の世を動物に置きかえて描く見立てです。",
      kata: ["sym", "icon"],
    },
  ],
  stories: [
    {
      title: "4巻は別々の時期の作",
      body: "甲巻・乙巻は平安時代、丙巻・丁巻は鎌倉時代と考えられています。描かれたものも、甲巻は動物の遊び、乙巻は牛・鶏・竜などの動物図鑑のような絵、丁巻は人間の勝負ごとと、巻ごとにちがいます。",
    },
    {
      title: "いちばん有名な場面",
      body: "甲巻の、兎と蛙の相撲は、最もよく知られる場面のひとつです。投げ飛ばされた兎と、口から息を吐く蛙の勢いが、線だけで伝わります。",
    },
    {
      title: "なくなった場面のかけら",
      body: "甲巻は、もとは2巻分あったものが1巻にまとめられたと考えられています。抜け落ちた場面の断片（断簡）が、お寺の外に伝わっているものもあります。",
    },
    {
      title: "4年がかりの修理",
      body: "2009年から4年がかりで、4巻すべてを解体して修理しました。修理のあと、京都（2014年）と東京（2015年）で4巻がそろう展覧会が開かれました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "動物に人の世を演じさせる、物語の絵の新しい形",
    },
    {
      key: "技術",
      score: 5,
      why: "墨の線だけで、速さ・重さ・表情を描き分ける",
    },
    { key: "希少性", score: 5, why: "平安〜鎌倉の絵巻4巻がそろって伝わる国宝" },
    { key: "物語", score: 4, why: "作者の謎、なくなった場面、修理" },
    {
      key: "影響",
      score: 5,
      why: "「日本最古の漫画」として紹介されることが多く、今もキャラクターとして親しまれる",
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
      rule: "③ 同じ時代（平安末〜鎌倉）の日本の美術の落札記録。絵巻で、出典のある大きな落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    views: 90_178,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "wave",
      text: "どちらも線の勢いで動きを見せます。絵巻は時間の流れ、北斎は一瞬を切りとります。",
    },
  ],
  kata: ["byobu", "order", "mat", "sym"],
  quiz: [
    {
      q: "絵巻は、どちらの方向へ広げながら見ますか。",
      a: "右から左へ",
      why: "右手で巻き、左手で広げる。場面も右から左へ続く。",
    },
    {
      q: "鳥獣人物戯画は、全部で何巻ですか。",
      a: "4巻（甲・乙・丙・丁）",
      why: "巻ごとに描かれた時期や内容がちがう。",
    },
    {
      q: "鳥獣人物戯画の作者についての正しい説明はどれですか。「鳥羽僧正の作と確定している」「鳥羽僧正とする説もあるが確証はない」",
      a: "鳥羽僧正とする説もあるが確証はない",
      why: "どの資料も、確かな証拠はないとしている。",
    },
  ],
  related: [
    { label: "中学美術：絵巻と大和絵", href: "/learn/lecture/j-art-emaki" },
  ],
  sources: [
    {
      label: "国土交通省 観光庁 多言語解説文データベース「鳥獣人物戯画」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00419.html",
    },
    {
      label: "京都国立博物館「修理完成記念 国宝 鳥獣戯画と高山寺」（2014年）",
      url: "https://www.kyohaku.go.jp/old/jp/special/pdf/2014_kosan-ji.pdf",
    },
    {
      label: "文化遺産オンライン「鳥獣人物戯画断簡（甲巻）」",
      url: "https://online.bunka.go.jp/db/heritages/detail/177985",
    },
    {
      label: "アイエム「鳥獣戯画 ─ 京都 高山寺の至宝 ─」（2015年・修理）",
      url: "https://www.museum.or.jp/report/639",
    },
    {
      label: "Wikipedia「鳥獣人物戯画」（兎と蛙の相撲）",
      url: "https://ja.wikipedia.org/wiki/%E9%B3%A5%E7%8D%A3%E4%BA%BA%E7%89%A9%E6%88%AF%E7%94%BB",
    },
  ],
  checkedAt: "2026-12-01",
};

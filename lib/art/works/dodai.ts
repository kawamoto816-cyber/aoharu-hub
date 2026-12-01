import type { ArtWork } from "../types";

// 屏風土代（小野道風・皇居三の丸尚蔵館）。平安時代、延長6年（928）・国宝・醍醐天皇の勅命で内裏の屏風を新調したとき、大江朝綱がつくった漢詩を小野道風が書いた、その下書き・
// 推敲の跡があるが、かえって生き生きした筆使いが見られる・道風は三蹟の一人で、和様の書の創始者として後世の規範・井上馨が大正天皇に献上、
// は文化庁「ぶんかる」文化財のトビラ115（2023年、皇居三の丸尚蔵館 副館長 朝賀浩）で確認（2026-12-02）。
// 大きさ・行数は今回の資料にないので書かない。宮内庁のページは読めなかった。
// 画像は Wikimedia Commons（PD-Art。冒頭の部分）。推定価格は docs/art-price.md の規則。

export const DODAI: ArtWork = {
  id: "dodai",
  group: "kokuho",
  title: "屏風土代",
  reading: "びょうぶどだい",
  artist: "小野道風",
  kokuho: true,
  hitokoto:
    "天皇の屏風に書く漢詩の、下書き。書き直しの跡まで残る、三蹟・小野道風の生きた筆。",
  data: [
    ["時代", "平安時代（928年）"],
    ["形", "書（下書き）"],
    ["材料", "紙に墨"],
    ["所蔵", "皇居三の丸尚蔵館（東京都千代田区）"],
  ],
  image: {
    src: "/media/art/dodai.jpg",
    width: 1600,
    height: 704,
    alt: "茶色い紙に、大きめの墨の文字が縦に何行も書かれた書の一部。文字の横に小さな書きこみがある",
    note: "冒頭の部分",
    credit: {
      via: "Wikimedia Commons",
      author: "小野道風（書）",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Ono_no_Michikaze_-_Byōbu_dodai.jpg",
    },
  },
  official: {
    label: "文化庁「ぶんかる」文化財のトビラ115（皇居三の丸尚蔵館の国宝）",
    url: "https://www.bunka.go.jp/prmagazine/rensai/bunkazai/bunkazai_115.html",
  },
  points: [
    {
      title: "下書きなのに国宝",
      body: "これは本番の屏風ではなく、その前の下書き（土代）です。書き直した跡が残っていますが、そのぶん筆の動きが生き生きしています。",
      kata: ["sho", "words"],
    },
    {
      title: "書き直しの跡を探す",
      body: "文字の横に、小さな字が書き加えられているところがあります。どこを、なぜ直したのか、想像しながら見てみましょう。",
      kata: ["sho", "light"],
    },
    {
      title: "日本風の書のはじまり",
      body: "道風は、日本らしい「和様」の書の創始者とされ、後の時代の手本になりました。線の太さや丸みに注目しましょう。",
      kata: ["style", "compare"],
    },
  ],
  stories: [
    {
      title: "天皇の屏風のために",
      body: "928年、醍醐天皇の命令で、宮中の屏風を新しくすることになりました。大江朝綱がつくった漢詩を、道風が屏風に書くことになり、その下書きがこの作品です。",
    },
    {
      title: "三蹟の一人",
      body: "小野道風は、平安時代の書の名人「三蹟」の一人です。",
    },
    {
      title: "明治の政治家から天皇へ",
      body: "この書は、明治の政治家・井上馨が大正天皇に献上しました。いまは皇居三の丸尚蔵館が所蔵しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "日本風の書「和様」のはじまりとされる",
    },
    { key: "技術", score: 5, why: "下書きでも生き生きした筆使い" },
    { key: "希少性", score: 5, why: "書いた年がわかる道風の書で、国宝" },
    { key: "物語", score: 4, why: "天皇の屏風の下書きと、献上の歴史" },
    {
      key: "影響",
      score: 5,
      why: "和様の書の規範として後世に影響した",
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
      rule: "③ 日本の前近代の美術の落札記録。平安時代の書で、出典のある大きな落札記録が見つからなかったため（風信帖と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    views: 2_055,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・国の所蔵品として、来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "fushin",
      text: "三筆・空海の手紙。三筆の空海と、三蹟の道風の筆を見くらべましょう。",
    },
    {
      id: "senmen",
      text: "同じ平安時代の、文字の美しさを味わう国宝。下書きの書と、飾られた経の書を比べましょう。",
    },
  ],
  kata: ["sho", "words", "light", "style", "compare"],
  quiz: [
    {
      q: "下書きのことを、この作品の名前では何といいますか。",
      a: "土代",
      why: "屏風に書く漢詩の下書きなので「屏風土代」。",
    },
    {
      q: "小野道風がその一人に数えられる、平安時代の書の名人3人を何といいますか。",
      a: "三蹟",
      why: "平安時代の書の名人。",
    },
    {
      q: "屏風土代は、どの天皇の命令で新しくする屏風のための下書きですか。",
      a: "醍醐天皇",
      why: "928年、宮中の屏風を新調した。",
    },
  ],
  sources: [
    {
      label:
        "文化庁「ぶんかる」文化財のトビラ115「皇居三の丸尚蔵館 開館記念展『皇室のみやび』」（2023年）",
      url: "https://www.bunka.go.jp/prmagazine/rensai/bunkazai/bunkazai_115.html",
    },
  ],
  checkedAt: "2026-12-02",
};

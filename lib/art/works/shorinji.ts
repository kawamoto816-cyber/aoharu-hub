import type { ArtWork } from "../types";

// 聖林寺 十一面観音立像（奈良県桜井市）。8世紀・木心乾漆造・像高209cm（観光庁 多言語解説文データベース R1-00979）。
// 1868年の神仏分離令で聖林寺に移った（観光庁）。大神神社の神宮寺 大御輪寺の本尊で、大御輪寺は明治元年（1868）に廃寺・
// 和辻哲郎『古寺巡礼』（1919年初版）で奈良帝室博物館で見たとされ、その美しさを称えた・1915〜16年に修理・2022年の奈良国立博物館の特別展（文化庁「ぶんかる」2022年）。
// 頭部と体部が一材の木心に布を張り木屎漆で成形・像高209.1cm・フェノロサが1878年来日後に調査し、車輪つきの厨子を寄進・1899年に古社寺保存法で国宝・1951年の文化財保護法でも第1弾で国宝（nippon.com）。確認 2026-12-02。
// 和辻の言葉は短い引用のみ（著作権は保護期間満了）。
// 画像は Wikimedia Commons（1915年刊『Japanese Temples and their Treasures』の写真、PD-Japan-oldphoto）。推定価格は docs/art-price.md の規則。

export const SHORINJI: ArtWork = {
  id: "shorinji",
  group: "kokuho",
  title: "聖林寺 十一面観音立像",
  reading: "しょうりんじ じゅういちめんかんのんりゅうぞう",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "明治の神仏分離で、神社の寺から小さな寺へ。和辻哲郎が言葉をつくしてたたえた、天平の観音。",
  data: [
    ["時代", "奈良時代・8世紀"],
    ["形", "立像 1軀"],
    ["材料", "木心乾漆造"],
    ["大きさ", "像高209.1cm"],
    ["所蔵", "聖林寺（奈良県桜井市）"],
  ],
  image: {
    src: "/media/art/shorinji.jpg",
    width: 692,
    height: 1200,
    alt: "頭の上に小さな顔をいくつものせ、細い腕を下ろして立つ観音の白黒写真",
    note: "1915年の本に載った写真",
    credit: {
      via: "Wikimedia Commons",
      author:
        "作者不明（『Japanese Temples and their Treasures』審美書院、1915年）",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Shorinji_Temple_Eleven-Headed_Kwannon_(241).jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「聖林寺 十一面観音立像」",
    url: "https://www.mlit.go.jp/tagengo-db/R1-00979.html",
  },
  points: [
    {
      title: "木と布と漆",
      body: "木で大まかな形をつくり、布を張って、木の粉をまぜた漆（木屎漆）で細かな形を整える「木心乾漆造」。なめらかな体の線は、この技法から生まれます。",
      kata: ["mat", "kogei"],
    },
    {
      title: "2mをこえる立ち姿",
      body: "像高は約209cm。人より大きな観音が、すらりと立っています。正面だけでなく、横から見た姿も想像してみましょう。",
      kata: ["comp", "style"],
    },
    {
      title: "頭の上の顔",
      body: "十一面観音は、頭の上にいくつもの顔をのせた観音です。どんな表情の顔が並んでいるか、近くで見てみましょう。",
      kata: ["icon", "sym"],
    },
  ],
  stories: [
    {
      title: "神社の寺から",
      body: "もとは大神神社の神宮寺だった大御輪寺の本尊でした。1868年の神仏分離で大御輪寺が廃寺となり、観音は聖林寺に移されました。",
    },
    {
      title: "フェノロサと車輪つきの厨子",
      body: "明治時代に来日したフェノロサはこの像を調べ、いざというときに運び出せるよう、車輪のついた厨子を寄進したと伝わります。",
    },
    {
      title: "和辻哲郎の『古寺巡礼』",
      body: "1919年に出た和辻哲郎の『古寺巡礼』は、この観音を「神々しい威厳と、人間のものならぬ美しさ」と書いてたたえました。1899年に国宝となり、1951年の文化財保護法でも最初に国宝に指定された作品の一つです。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "木心乾漆で、なめらかで堂々とした体をつくった",
    },
    { key: "技術", score: 5, why: "木・布・漆を重ねる木心乾漆造" },
    { key: "希少性", score: 5, why: "天平の木心乾漆像の名品で、国宝" },
    { key: "物語", score: 5, why: "神仏分離、フェノロサ、和辻哲郎" },
    {
      key: "影響",
      score: 4,
      why: "『古寺巡礼』で広く知られるようになった",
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
      rule: "② 同じ分野（日本の仏像）の落札記録。奈良時代の仏像で、出典のある落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がない（「聖林寺」は寺の記事）ため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・寺の所蔵品として、来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "juichimen",
      text: "同じ十一面観音の国宝。奈良時代の立体の像と、平安時代の絵を比べましょう。",
    },
    {
      id: "ganjin",
      text: "どちらも奈良時代の乾漆の像の国宝。木心乾漆の観音と、脱活乾漆の鑑真像です。",
    },
  ],
  kata: ["mat", "kogei", "comp", "icon", "compare"],
  quiz: [
    {
      q: "木で形をつくり、布と漆で仕上げる仏像のつくり方を何といいますか。",
      a: "木心乾漆造",
      why: "聖林寺の十一面観音はこの技法でつくられている。",
    },
    {
      q: "この観音がもともと本尊だった、大神神社の神宮寺は何という寺ですか。",
      a: "大御輪寺",
      why: "1868年の神仏分離で廃寺となり、観音は聖林寺に移された。",
    },
    {
      q: "この観音をたたえた、和辻哲郎の本は何ですか。",
      a: "『古寺巡礼』",
      why: "1919年に初版が出た。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「聖林寺 十一面観音立像」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00979.html",
    },
    {
      label: "文化庁 広報誌「ぶんかる」（2022年）",
      url: "https://www.bunka.go.jp/prmagazine/rensai/bunkazai/bunkazai_094.html",
    },
    {
      label: "nippon.com「聖林寺 十一面観音立像」",
      url: "https://www.nippon.com/ja/japan-topics/b10909/",
    },
  ],
  checkedAt: "2026-12-02",
};

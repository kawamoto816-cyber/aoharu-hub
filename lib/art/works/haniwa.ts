import type { ArtWork } from "../types";

// 埴輪 挂甲の武人（東京国立博物館、群馬県太田市飯塚町出土）。古墳時代6世紀・土製・高130.4cm 重さ30.5kg・
// 装備（頬当てと錣のついた冑、小札を綴じた甲、籠手、臑当、腰に大刀、左手に弓、手首の鞆、背の靫と矢5本、背の蝶結びの紐）・冑の粘土粒は鉄板をとめる鋲の表現とされる・
// 太田市周辺で同系の武人埴輪が数体出土し専門の集団がいたと考えられることは、文化遺産オンライン（519526）で確認。
// 1974年国宝指定・2024年の特別展「はにわ」で挂甲の武人5体が初めて一堂に（1体はシアトル美術館蔵）・同じ工房の可能性・2017〜19年の修理で白・赤・灰の3色と判明・
// 2023年に彩色復元品・映画「大魔神」のモデルは、インターネットミュージアム（2024年）で確認（2026-12-02）。
// 画像は Wikimedia Commons（Daderot 撮影、CC0）。推定価格は docs/art-price.md の規則（火焔型土器と同じ扱い。作品だけの記事がないので知名度1/3倍）。

export const HANIWA: ArtWork = {
  id: "haniwa",
  group: "kokuho",
  title: "埴輪 挂甲の武人",
  reading: "はにわ けいこうのぶじん",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "よろいかぶとで身を固め、刀と弓を持つ古墳時代の武人。素焼きの土の像なのに、本当はカラフルだった。",
  data: [
    ["時代", "古墳時代・6世紀"],
    ["形", "人物埴輪 1体"],
    ["材料", "土製"],
    ["大きさ", "高さ130.4cm、重さ30.5kg"],
    ["出土", "群馬県太田市飯塚町"],
    ["所蔵", "東京国立博物館"],
    ["国宝の指定", "1974年"],
  ],
  image: {
    src: "/media/art/haniwa.jpg",
    width: 899,
    height: 1200,
    alt: "かぶとをかぶり、よろいを着て、腰の刀に手をかける素焼きの武人の埴輪",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot（写真）",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Warrior_in_Keiko_Armor,_National_Treasure,_Kofun_period,_6th_century,_haniwa_(terracotta_tomb_figurine)_from_Iizuka-machi,_Ota-shi,_Gunma_-_Tokyo_National_Museum_-_DSC06425.JPG",
    },
  },
  official: {
    label: "文化遺産オンライン「埴輪 挂甲の武人」",
    url: "https://online.bunka.go.jp/heritages/detail/519526",
  },
  points: [
    {
      title: "全身の武装",
      body: "頬当てと首を守る錣のついた冑、小さな板を綴じあわせた甲、腕の籠手、すねの臑当。古墳時代の武人の装備が、全身にくわしく表されています。",
      kata: ["icon", "order"],
    },
    {
      title: "粘土のつぶは鋲",
      body: "冑の表面の粘土のつぶは、鉄の板をとめる鋲を表しているとされます。小さな部品まで、本物のつくりを写しています。",
      kata: ["mat", "kogei"],
    },
    {
      title: "背中も見る",
      body: "腰に大刀、左手に弓。背中には矢を入れる靫があり、鏃を上にした矢が5本。背中の蝶結びの紐まで表されています。前と後ろの両方を見てみましょう。",
      kata: ["order", "place"],
    },
  ],
  stories: [
    {
      title: "本当はカラフル",
      body: "2017〜2019年の解体修理で、全体に白・赤・灰の3色が塗られていたことが分かりました。2023年には、実物大の彩色の復元品がつくられました。",
    },
    {
      title: "5人の兄弟",
      body: "太田市のまわりでは、よく似た武人の埴輪が何体も見つかっています。2024年の特別展「はにわ」では、挂甲の武人5体がはじめて一堂に集まりました。そのうち1体はアメリカのシアトル美術館の所蔵です。同じ工房でつくられた可能性も指摘されています。",
    },
    {
      title: "大魔神のモデル",
      body: "映画「大魔神」のモデルになったことでも知られています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "武人の装備を、粘土で全身くわしく写した",
    },
    { key: "技術", score: 5, why: "鋲や紐まで表す、専門の集団の技" },
    { key: "希少性", score: 5, why: "埴輪の代表として国宝に指定" },
    { key: "物語", score: 4, why: "5体の兄弟と、本当は色つきだった姿" },
    {
      key: "影響",
      score: 4,
      why: "映画のモデルになるなど、広く知られている",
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
      rule: "③ 日本の前近代の美術の落札記録。国宝の埴輪と同じ格の落札記録は見つからなかったため（火焔型土器と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がない（「挂甲の武人」は転送ページ）ため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "kaen",
      text: "どちらも土でつくられた考古の国宝。縄文時代の炎のような土器と、古墳時代の武人です。",
    },
    {
      id: "niou",
      text: "どちらも武装した姿の像。古墳時代の土の武人と、鎌倉時代の木の金剛力士です。",
    },
  ],
  kata: ["icon", "order", "mat", "place", "compare"],
  quiz: [
    {
      q: "古墳の上や周りに並べられた、素焼きの焼き物を何といいますか。",
      a: "埴輪",
      why: "挂甲の武人は人物の埴輪。",
    },
    {
      q: "挂甲の武人の埴輪は、どこの県から出土しましたか。",
      a: "群馬県（太田市飯塚町）",
      why: "太田市のまわりでは、よく似た武人の埴輪が何体も出ている。",
    },
    {
      q: "修理で分かった、もともと塗られていた色は何色ですか。",
      a: "白・赤・灰の3色",
      why: "2017〜2019年の解体修理で分かった。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「埴輪 挂甲の武人」",
      url: "https://online.bunka.go.jp/heritages/detail/519526",
    },
    {
      label: "インターネットミュージアム 特別展「はにわ」レポート（2024年）",
      url: "https://www.museum.or.jp/report/118614",
    },
  ],
  checkedAt: "2026-12-02",
};

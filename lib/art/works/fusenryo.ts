import type { ArtWork } from "../types";

// 浮線綾螺鈿蒔絵手箱（サントリー美術館）。鎌倉時代・13世紀・作者不詳・黒漆地に金粉を蒔いた地・螺鈿の浮線綾文が斜めに並ぶこと・
// 大きな丸の中に小さな丸4つを組む文様が綾織物の文様から来たこと・蓋裏の20種以上の植物の蒔絵・錫の縁・両側の金具（松竹鶴亀の毛彫）と紐・
// 蓋と側面のふくらみは、サントリー美術館の Google Arts & Culture の解説で確認（2026-12-01）。
// 同ページの大きさの表記（cm）は数値がおかしいので書かない。国宝の指定年・来歴は今回の資料にないので書かない。
// 画像は Wikimedia Commons（SLIMHANNYA 撮影、CC BY-SA 4.0）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const FUSENRYO: ArtWork = {
  id: "fusenryo",
  group: "kokuho",
  title: "浮線綾螺鈿蒔絵手箱",
  reading: "ふせんりょうらでんまきえてばこ",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "金の地に、貝で作った丸い文様がずらりと並ぶ。絹織物の模様を、漆と貝で写しとった鎌倉時代の手箱。",
  data: [
    ["時代", "鎌倉時代・13世紀"],
    ["形", "手箱 1合"],
    ["材料", "黒漆地に金粉を蒔く。螺鈿、蒔絵、錫の縁、金具"],
    ["所蔵", "サントリー美術館"],
  ],
  image: {
    src: "/media/art/fusenryo.jpg",
    width: 1200,
    height: 798,
    alt: "金色に輝く四角い箱の蓋と側面に、貝で作った丸い文様が規則正しく並ぶ手箱",
    credit: {
      via: "Wikimedia Commons",
      author: "SLIMHANNYA（写真）",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:浮線綾螺鈿蒔絵手箱.jpg",
    },
  },
  official: {
    label: "サントリー美術館「浮線綾螺鈿蒔絵手箱」（Google Arts & Culture）",
    url: "https://artsandculture.google.com/asset/national-treasure-box-with-fusenryo-design-in-mother-of-pearl-inlay-and-maki-e/egE5OXQhEdVweA",
  },
  points: [
    {
      title: "織物の文様を漆に",
      body: "丸い文様は「浮線綾」とよばれます。大きな丸の中に小さな丸を4つ組みこんだ形で、もとは綾織物（絹織物）の文様です。布の模様を、漆と貝で表しています。",
      kata: ["icon", "kogei"],
    },
    {
      title: "斜めにそろう丸",
      body: "螺鈿の丸い文様は、斜めの列にそろって並んでいます。どの向きに並んでいるか、指でたどってみましょう。",
      kata: ["comp", "order"],
    },
    {
      title: "金と貝の光",
      body: "黒漆の地に金粉を蒔いた表面と、貝をはめこんだ螺鈿。見る角度で、金と貝の光り方が変わります。",
      kata: ["mat", "light"],
    },
  ],
  stories: [
    {
      title: "蓋の裏の植物",
      body: "蓋の内側には、20種類以上の植物が蒔絵で描かれています。外の整った文様と、内側の自然の植物。見くらべると印象がちがいます。",
    },
    {
      title: "松・竹・鶴・亀の金具",
      body: "箱の両側には、松・竹・鶴・亀を細い線で彫った金具がつき、紐を通せるようになっています。口のふちには錫が使われています。",
    },
    {
      title: "ふっくらした形",
      body: "蓋の上や側面は、わずかにふくらんでいます。まっすぐな箱ではない、やわらかな形にも注目です。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "織物の文様を、螺鈿で箱いっぱいに並べた",
    },
    {
      key: "技術",
      score: 5,
      why: "螺鈿と蒔絵、錫の縁、彫金の金具を組み合わせる",
    },
    { key: "希少性", score: 5, why: "鎌倉時代の漆工の手箱で、国宝" },
    { key: "物語", score: 3, why: "蓋裏の植物と、松竹鶴亀の金具" },
    {
      key: "影響",
      score: 4,
      why: "鎌倉時代の漆工の名品として紹介されつづけている",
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
      rule: "③ 同じ時代（鎌倉）の日本の美術の落札記録。鎌倉時代の蒔絵で、出典のある大きな落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "katawa",
      text: "どちらも螺鈿と蒔絵の手箱。平安の水と車輪の景色と、鎌倉の織物の文様です。",
    },
    {
      id: "yatsuhashi",
      text: "どちらも貝の光を生かした箱の国宝。鎌倉の整った文様と、江戸の光琳の大胆な八橋。",
    },
  ],
  kata: ["kogei", "icon", "comp", "mat", "compare"],
  quiz: [
    {
      q: "浮線綾螺鈿蒔絵手箱の丸い文様は、もとは何の文様ですか。",
      a: "綾織物（絹織物）",
      why: "大きな丸の中に小さな丸を4つ組む「浮線綾」という文様。",
    },
    {
      q: "この手箱の蓋の内側には、何が描かれていますか。",
      a: "20種類以上の植物",
      why: "蒔絵で描かれている。",
    },
    {
      q: "浮線綾螺鈿蒔絵手箱を所蔵する美術館はどこですか。",
      a: "サントリー美術館",
      why: "鎌倉時代・13世紀の作品。",
    },
  ],
  related: [{ label: "中学美術：工芸", href: "/learn/lecture/j-art-kogei" }],
  sources: [
    {
      label: "サントリー美術館「浮線綾螺鈿蒔絵手箱」（Google Arts & Culture）",
      url: "https://artsandculture.google.com/asset/national-treasure-box-with-fusenryo-design-in-mother-of-pearl-inlay-and-maki-e/egE5OXQhEdVweA",
    },
  ],
  checkedAt: "2026-12-01",
};

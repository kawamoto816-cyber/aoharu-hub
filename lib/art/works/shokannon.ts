import type { ArtWork } from "../types";

// 薬師寺 聖観音菩薩立像（東院堂の本尊）。白鳳〜天平・銅造・像高188.9cm・国宝（指定名「銅造聖観音菩薩立像〈東院堂安置〉」、東院堂も国宝）・
// 聖観音は観音の基本形で一面二臂、33の姿に変わる（十一面・千手など）・右手を下げ左手を上げ、両手とも掌を正面に向け、両脚をやや開いて直立・
// 薄い衣から脚が透けて見える表現は古代インド彫刻の影響とも・宝髻の側面に唐草文、左右対称に見えて細部が違う・正面に化仏が付いていた痕跡らしきもの・
// 制作年代は論争、金堂の薬師三尊像（7世紀末）と同じころとする説が有力、東院堂創建の8世紀とする説も・
// 薬師寺は天武天皇が皇后の病気平癒を願って発願、7世紀末に藤原京に完成、710年の平城遷都で移る・東院堂は元明天皇の菩提を弔うため・瞳のまわりのほのかな赤、唇の紅、口元のひげ、
// は nippon.com「仏像にまみえる」（六田知弘・村松哲文）で確認（2026-12-02）。
// 画像は Wikimedia Commons（1910年刊『Japanese Temples and Their Treasures』第2巻（審美書院）の写真、PD-Japan-oldphoto）。推定価格は docs/art-price.md の規則。

export const SHOKANNON: ArtWork = {
  id: "shokannon",
  group: "kokuho",
  title: "薬師寺 聖観音菩薩立像",
  reading: "やくしじ しょうかんのんぼさつりゅうぞう",
  artist: "作者不詳",
  kokuho: true,
  hitokoto:
    "まっすぐ正面に立つ、高さ189cmの銅の観音。薄い衣の下に、脚が透けて見える。",
  data: [
    ["時代", "飛鳥時代後期（白鳳）〜奈良時代（天平）、諸説あり"],
    ["形", "立像 1軀"],
    ["材料", "銅造"],
    ["大きさ", "像高188.9cm"],
    ["所蔵", "薬師寺（奈良市、東院堂）"],
  ],
  image: {
    src: "/media/art/shokannon.jpg",
    width: 660,
    height: 1200,
    alt: "右手を下げ、左手を上げて、まっすぐ正面を向いて立つ観音の白黒写真",
    note: "1910年の本に載った写真",
    credit: {
      via: "Wikimedia Commons",
      author: "審美書院（『Japanese Temples and Their Treasures』1910年）",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:『Japanese_Temples_and_Their_Treasures』《聖観音菩薩立像》8世紀、奈良時代、薬師寺（東院堂所在）、奈良.jpg",
    },
  },
  official: {
    label: "nippon.com「仏像にまみえる 薬師寺 聖観音菩薩立像」",
    url: "https://www.nippon.com/ja/articles/-/54429",
  },
  points: [
    {
      title: "透けて見える脚",
      body: "体にはりつくような薄い衣から、脚の形が透けて見えます。古代インドの彫刻の影響とも言われる表し方です。",
      kata: ["style", "mat"],
    },
    {
      title: "まっすぐな立ち姿",
      body: "両脚を少し開いて台の上にまっすぐ立ち、右手を下げ、左手を上げて、どちらも手のひらを正面に向けています。ほかの観音のポーズと比べてみましょう。",
      kata: ["icon", "compare"],
    },
    {
      title: "左右ちがう唐草",
      body: "髪を高く結い上げた部分（宝髻）の横には、唐草の文様。左右対称に見えますが、よく見ると細かいところがちがいます。",
      kata: ["kogei", "light"],
    },
  ],
  stories: [
    {
      title: "観音の基本の姿",
      body: "聖観音は、顔が1つ、腕が2本の、観音の基本の姿です。観音は人を救うために33の姿に変わるとされ、十一面観音や千手観音もその一つです。",
    },
    {
      title: "いつ作られた？",
      body: "金堂の薬師三尊像（7世紀末）と様式が近いことから同じころとする説が有力ですが、東院堂が建てられた8世紀とする説もあり、決着はついていません。",
    },
    {
      title: "小さな色の名残",
      body: "瞳のまわりにほのかな赤、唇に紅、口元にはひげが描かれています。銅の像に残る、小さな色を探してみましょう。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "薄い衣と体の線を、銅で表した",
    },
    { key: "技術", score: 5, why: "2m近い観音を銅で鋳造する" },
    { key: "希少性", score: 5, why: "古代の大きな銅の観音で、国宝" },
    { key: "物語", score: 4, why: "インドの影響と、制作年代の論争" },
    {
      key: "影響",
      score: 3,
      why: "古代の金銅仏の名品として紹介される",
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
      rule: "② 同じ分野（日本の仏像）の落札記録。古代の銅造の仏像で、出典のある落札記録が見つからなかったため",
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
      why: "国宝・寺の所蔵品として、来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "yakushi",
      text: "同じ薬師寺の、金堂の銅の国宝。様式が近く、同じころの作とする説が有力です。",
    },
    {
      id: "senju",
      text: "腕2本の基本の観音と、953本の腕の千手観音。同じ観音の、ちがう姿を比べましょう。",
    },
  ],
  kata: ["style", "mat", "icon", "compare", "kogei"],
  quiz: [
    {
      q: "顔が1つ、腕が2本の、観音の基本の姿を何といいますか。",
      a: "聖観音",
      why: "観音は33の姿に変わるとされる。",
    },
    {
      q: "薬師寺の聖観音がまつられている堂はどこですか。",
      a: "東院堂",
      why: "東院堂も国宝。",
    },
    {
      q: "薄い衣から脚が透けて見える表し方は、どこの彫刻の影響とも言われますか。",
      a: "古代インド",
      why: "体の線が衣ごしに見える。",
    },
  ],
  sources: [
    {
      label: "nippon.com「仏像にまみえる 薬師寺 聖観音菩薩立像」（六田知弘）",
      url: "https://www.nippon.com/ja/articles/-/54429",
    },
  ],
  checkedAt: "2026-12-02",
};

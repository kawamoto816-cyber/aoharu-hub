import type { ArtWork } from "../types";

// 一遍聖絵（法眼円伊・清浄光寺〔遊行寺〕／巻七は東京国立博物館）。年・絵師・詞書・材料・12巻・巻七の内容と大きさ・裏彩色・伝来は
// 東京国立博物館の Google Arts & Culture の解説、全12巻・各地の情景・「ほかにない名品」は美術手帖（2018年）、
// 絹に描かれた点・俯瞰の視点・暮らしの描写・富士山はサライ.jp（2019年）で確認（2026-12-01）。
// 踊り念仏や富士山がどの巻にあるかは資料にないので巻を書かない。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則。

export const IPPEN: ArtWork = {
  id: "ippen",
  group: "kokuho",
  title: "一遍聖絵",
  reading: "いっぺんひじりえ",
  artist: "法眼円伊（絵）・聖戒（詞書）",
  kokuho: true,
  hitokoto:
    "各地を旅した僧・一遍の生涯を、絹に描いた12巻。鎌倉時代の町や人々の暮らしが、空から見下ろすように広がる。",
  data: [
    ["時代", "鎌倉時代・1299年（正安元）"],
    ["形", "絵巻 12巻"],
    ["材料", "絹本著色"],
    ["大きさ", "巻七：縦37.8×長さ895.4cm"],
    ["所蔵", "清浄光寺（遊行寺、神奈川県藤沢市）。巻七は東京国立博物館"],
  ],
  image: {
    src: "/media/art/ippen.jpg",
    width: 781,
    height: 635,
    alt: "川べりの市に小屋が並び、人々が品物を売り買いしている場面",
    note: "巻四「福岡の市」の場面",
    credit: {
      via: "Wikimedia Commons",
      author: "円伊",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Ippen_shonin_eden_IV_-_Hukuoka.jpg",
    },
  },
  official: {
    label: "東京国立博物館「一遍聖絵 巻第七」（Google Arts & Culture）",
    url: "https://artsandculture.google.com/asset/bgFlF-_QcQaPOw",
  },
  points: [
    {
      title: "空から見下ろす",
      body: "ほとんどの場面が、高いところから見下ろす視点（俯瞰）で描かれています。山や川、寺や町が広く見わたせ、名所を描いた絵のような性格もあります。",
      kata: ["comp", "byobu"],
    },
    {
      title: "身分のちがう人々",
      body: "身分の高い人から僧、ふつうの人々まで、当時の暮らしがよく分かります。市でものを売り買いする人、寺に集まる人。1人ずつ何をしているか探してみましょう。",
      kata: ["order", "words"],
    },
    {
      title: "絹に描いた絵巻",
      body: "絵巻の多くは紙に描かれますが、一遍聖絵は絹に描かれています。修理のときには、絹の裏から色を塗る「裏彩色」も見つかりました。",
      kata: ["mat", "byobu"],
    },
  ],
  stories: [
    {
      title: "一遍の死から10年後",
      body: "時宗の祖・一遍の生涯と旅を描いた絵巻です。一遍の弟子・聖戒が文章（詞書）を書き、絵は法眼円伊が描きました。一遍が亡くなって10年後の1299年に完成しました。",
    },
    {
      title: "なぞの絵師・円伊",
      body: "絵を描いた円伊は、奥書に名前が記されていますが、どのような人物だったのかは何も分かっていません。",
    },
    {
      title: "京都の道場で",
      body: "東京国立博物館の巻七には、1284年、大津の関寺や京都の四条道場・市屋道場で、一遍が念仏を広め、札を配った様子が描かれています。巻七の一部は、江戸時代に京都の歓喜光寺にあったときに切り離されました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "旅の記録と日本各地の風景を、俯瞰で描き合わせた",
    },
    { key: "技術", score: 5, why: "絹に細かく写実的に描き、裏彩色も使う" },
    { key: "希少性", score: 5, why: "全12巻が伝わる、絹に描かれた絵巻" },
    { key: "物語", score: 4, why: "一遍の旅、なぞの絵師、切り離された巻" },
    {
      key: "影響",
      score: 4,
      why: "鎌倉時代の暮らしを知る資料としても紹介される",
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
      rule: "③ 同じ時代（鎌倉）の日本の美術の落札記録。絵巻で、出典のある大きな落札記録が見つからなかったため（ほかの絵巻と同じ扱い）",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    views: 8_637,
    lang: "ja",
    condition: {
      value: 1,
      why: "2003〜04年に巻七が修理され、来歴もはっきりしている",
    },
  },
  compare: [
    {
      id: "rakuchu",
      text: "どちらも上から見下ろして町を描きます。鎌倉の絵巻と、戦国の屏風を比べましょう。",
    },
    {
      id: "heiji",
      text: "同じ鎌倉時代の絵巻。戦乱の緊張と、旅の風景です。",
    },
  ],
  kata: ["comp", "byobu", "order", "mat", "compare"],
  quiz: [
    {
      q: "一遍聖絵の絵を描いた絵師はだれですか。",
      a: "法眼円伊",
      why: "どのような人物だったのかは分かっていない。",
    },
    {
      q: "一遍聖絵は、ふつうの絵巻とちがって何に描かれていますか。",
      a: "絹",
      why: "修理のときに、裏から色を塗る裏彩色も見つかった。",
    },
    {
      q: "高いところから見下ろすように描く視点を何といいますか。",
      a: "俯瞰（ふかん）",
      why: "一遍聖絵のほとんどの場面がこの視点で描かれている。",
    },
  ],
  related: [{ label: "中学美術：絵巻物", href: "/learn/lecture/j-art-emaki" }],
  sources: [
    {
      label: "東京国立博物館「一遍聖絵 巻第七」（Google Arts & Culture）",
      url: "https://artsandculture.google.com/asset/bgFlF-_QcQaPOw",
    },
    {
      label: "美術手帖「国宝《一遍聖絵》全12巻を展示」（2018年）",
      url: "https://bijutsutecho.com/magazine/news/exhibition/18706",
    },
    {
      label: "サライ.jp「国宝 一遍聖絵と時宗の名宝」（2019年）",
      url: "https://serai.jp/event/365546",
    },
  ],
  checkedAt: "2026-12-01",
};

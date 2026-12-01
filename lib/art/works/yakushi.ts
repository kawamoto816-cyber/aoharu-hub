import type { ArtWork } from "../types";

// 薬師三尊像（薬師寺金堂）。三尊の名と役割・697年の奉納・20トンの青銅・鍍金と宝石・像高（中尊）は観光庁の多言語解説文「薬師寺 薬師三尊像」、
// 藤原京からの移転・金堂の火災と1976年の再建は同じデータベースの「金堂」で確認（2026-12-01）。
// 脇侍の姿勢や台座の浮彫は今回の資料にないので書かない。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const YAKUSHI: ArtWork = {
  id: "yakushi",
  group: "kokuho",
  title: "薬師三尊像（薬師寺金堂）",
  reading: "やくしさんぞんぞう",
  artist: "作者不明",
  kokuho: true,
  hitokoto:
    "病を治す仏と、太陽と月の菩薩。合わせて20トンの青銅でつくられ、もとは金と宝石で輝いていた。",
  data: [
    ["時代", "7世紀末（697年に奉納）"],
    ["形", "三尊像（中尊の薬師如来坐像と、日光・月光菩薩立像）"],
    ["材料", "銅造（もとは鍍金）。3体で約20トンの青銅"],
    ["大きさ", "薬師如来の高さ 2.55m"],
    ["所蔵", "薬師寺（奈良市西ノ京町。金堂に安置）"],
  ],
  image: {
    src: "/media/art/yakushi.jpg",
    width: 1200,
    height: 575,
    alt: "中央に座る薬師如来と、左右に立つ日光菩薩・月光菩薩（白黒写真3枚を並べたもの）",
    note: "古い図録の写真3枚を1枚に並べたもの",
    credit: {
      via: "Wikimedia Commons",
      author: "不明（『Japanese Temples and Their Treasures』より）",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:『Japanese_Temples_and_Their_Treasures』《薬師如来および両脇侍（薬師三尊像）》8世紀、奈良時代、薬師寺（金堂所在）、奈良.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「薬師寺 薬師三尊像」",
    url: "https://www.mlit.go.jp/tagengo-db/R1-00259.html",
  },
  points: [
    {
      title: "病を治す仏と、2人の補佐",
      body: "中央に座るのは、病を治す仏・薬師如来。両わきには、薬師如来を助ける日光菩薩と月光菩薩が立ちます。3体の組み合わせとそれぞれの役割を見てみましょう。",
      kata: ["butsuzo", "icon"],
    },
    {
      title: "もとは金色だった",
      body: "3体あわせて約20トンの青銅でつくられ、もとは表面に金がかけられ（鍍金）、首飾りなどには色とりどりの宝石が使われていました。火事などで、その華やかな飾りは失われました。いまの姿と、もとの姿を想像して比べてみましょう。",
      kata: ["mat", "color"],
    },
    {
      title: "大きさを感じる",
      body: "中央の薬師如来は高さ2.55m。金堂の中で、見上げる大きさです。",
      kata: ["place", "comp"],
    },
  ],
  stories: [
    {
      title: "天皇の遺志をついで",
      body: "薬師寺は天武天皇が建てはじめた寺です。天皇の遺志を受けついだ后の持統天皇が、697年に薬師三尊像を奉納しました。",
    },
    {
      title: "都とともに引っ越した寺",
      body: "薬師寺は、はじめ藤原京（いまの奈良県橿原市）にありました。都が平城京に移ると、寺も今の西ノ京に移りました。",
    },
    {
      title: "金堂の再建",
      body: "金堂は戦国時代の大火事をふくめ、何度も災いにあいました。1968年に再建のための寄付活動が本格的に始まり、1976年に金堂がもとの姿に復元されました。それまで三尊は仮のお堂にまつられていました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "大きな銅の三尊像で、天皇の願いを形にした",
    },
    { key: "技術", score: 5, why: "約20トンの青銅で、大きな三尊を鋳造した" },
    { key: "希少性", score: 5, why: "7世紀末に奉納された、大きな銅造の三尊像" },
    {
      key: "物語",
      score: 4,
      why: "天武・持統天皇、都の移転、金堂の再建",
    },
    {
      key: "影響",
      score: 4,
      why: "奈良の仏像の代表として紹介されつづけている",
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
      rule: "③ 日本の前近代の美術の落札記録。古代の銅造の仏像の落札記録は見つからなかったため、仏像の落札記録として運慶とされる大日如来坐像を使う",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この像だけの Wikipedia の記事がない（「薬師寺」は寺の記事）ため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・寺の所蔵品として、来歴がはっきりしている（もとの鍍金や宝石の飾りは失われている）",
    },
  },
  compare: [
    {
      id: "shaka",
      text: "どちらも銅の三尊像。飛鳥時代の約86cmの釈迦三尊と、高さ2.55mの薬師如来です。",
    },
    {
      id: "daibutsu",
      text: "どちらも、もとは金色に輝いていた銅の仏。天皇の願いでつくられました。",
    },
  ],
  kata: ["butsuzo", "icon", "mat", "place", "compare"],
  quiz: [
    {
      q: "薬師如来の両わきに立つ2体の菩薩は何ですか。",
      a: "日光菩薩と月光菩薩",
      why: "薬師如来を補佐する役割をもつ。",
    },
    {
      q: "薬師三尊像を697年に奉納した天皇はだれですか。",
      a: "持統天皇",
      why: "夫の天武天皇の遺志を受けついだ。",
    },
    {
      q: "薬師寺は、はじめどの都にありましたか。",
      a: "藤原京",
      why: "都が平城京に移ると、寺も今の西ノ京に移った。",
    },
  ],
  related: [
    {
      label: "中学美術：縄文・古墳の造形と仏像",
      href: "/learn/lecture/j-art-jomon-butsuzo",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「薬師寺 薬師三尊像」（2019年）",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00259.html",
    },
    {
      label: "観光庁 多言語解説文データベース「薬師寺 金堂」",
      url: "https://www.mlit.go.jp/tagengo-db/common/001553287.pdf",
    },
  ],
  checkedAt: "2026-12-01",
};

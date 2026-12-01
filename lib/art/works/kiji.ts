import type { ArtWork } from "../types";

// 色絵雉香炉（野々村仁清・石川県立美術館）。17世紀後半・大きさ・雉の形の香炉で胴の下で2つに分かれ、上に煙出しの穴が4つ・
// 緑・青・赤・黒と金の色絵・羽をたたみ尾を水平に伸ばす姿・蓋と身の内側の「仁清」印・仁清の経歴（生没年不詳、1647年ごろ仁和寺の門前に窯、御室焼、京焼の大成者）・
// 色絵藤花文茶壺とならぶ最高傑作・前田家の旧蔵・重要文化財「色絵雌雉香炉」と並べて展示・対で作られたかは不明は、
// 和樂web「ニッポンの国宝100 FILE 75,76」（2018年）で確認（2026-12-01）。国宝の指定年は今回の資料にないので書かない。
// 画像は Wikimedia Commons（掬茶 撮影、CC BY-SA 4.0）。右が国宝（尾が水平で色絵の雄）、左は重要文化財の雌。
// 推定価格は docs/art-price.md の規則（江戸の工芸なので歌麿「深川の雪」を基準。作品だけの記事あり）。

export const KIJI: ArtWork = {
  id: "kiji",
  group: "kokuho",
  title: "色絵雉香炉",
  reading: "いろえきじこうろ",
  artist: "野々村仁清",
  kokuho: true,
  hitokoto:
    "羽をたたみ、尾をまっすぐのばした雉。そのまま香炉になっている。京焼を大成した仁清の、遊び心と技の結晶。",
  data: [
    ["時代", "江戸時代・17世紀後半"],
    ["形", "香炉 1合（胴の下で上下に分かれる）"],
    ["材料", "陶器。色絵（緑・青・赤・黒、金）"],
    ["大きさ", "幅48.3×奥行12.5×高さ18.1cm"],
    ["所蔵", "石川県立美術館"],
  ],
  image: {
    src: "/media/art/kiji.jpg",
    width: 1200,
    height: 800,
    alt: "雉の形をした2つの香炉。右は緑や青の色絵で尾を水平にのばし、左は灰色で尾を高く上げている",
    note: "右が国宝の色絵雉香炉。左は重要文化財の色絵雌雉香炉",
    credit: {
      via: "Wikimedia Commons",
      author: "掬茶（写真）",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Incense_burners_in_the_shape_of_pheasant_decorated_with_overglaze_enamels(male_and_female).jpg",
    },
  },
  official: {
    label:
      "和樂web「辟邪絵・色絵雉香炉〜ニッポンの国宝100 FILE 75,76〜」（2018年）",
    url: "https://intojapanwaraku.com/rock/art-rock/2040/",
  },
  points: [
    {
      title: "鳥の形の香炉",
      body: "雉の体がそのまま香炉です。胴の下で上下2つに分かれ、上の部分には煙を出す穴が4つあいています。香をたくと、雉の体から煙が立ちのぼります。",
      kata: ["kogei", "icon"],
    },
    {
      title: "色絵の羽",
      body: "焼いた器に色の絵具で絵付けをし、もう一度焼く「色絵」の技法。緑・青・赤・黒と金で、羽の一枚一枚を描き分けています。",
      kata: ["color", "mat"],
    },
    {
      title: "尾の線",
      body: "羽をたたみ、尾をまっすぐ水平にのばした姿。横から見たときの、頭から尾までの線の流れを目でたどりましょう。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "仁和寺の門前の窯",
      body: "野々村仁清は、17世紀後半の京都で活躍した陶工です。生まれた年も亡くなった年も分かっていません。1647年ごろ、仁和寺の門前に窯を開き、その焼き物は「御室焼」とよばれました。",
    },
    {
      title: "「仁清」のはんこ",
      body: "蓋と身の内側に「仁清」の印が押されています。加賀藩主の前田家に伝わった品です。",
    },
    {
      title: "雄と雌",
      body: "石川県立美術館では、重要文化財の「色絵雌雉香炉」と並べて展示されています。ただし、2つが対として作られたのかどうかは分かっていません。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "鳥の姿そのものを香炉にした",
    },
    { key: "技術", score: 5, why: "轆轤の技と、華やかな色絵" },
    {
      key: "希少性",
      score: 5,
      why: "江戸時代の和物の焼き物で、数少ない国宝",
    },
    { key: "物語", score: 3, why: "加賀の前田家に伝わり、雌の香炉と並ぶ" },
    {
      key: "影響",
      score: 4,
      why: "京焼を大成した仁清の最高傑作の1つ",
    },
  ],
  price: {
    anchor: {
      title: "深川の雪",
      artist: "喜多川歌麿",
      sale: "2025年11月、サザビーズ（香港）。5,527.5万香港ドル",
      year: 2025,
      usd: 7_100_000,
      usdLabel: "約710万ドル（記事のドル換算）",
      source: {
        label:
          'The Value「Utamaro\'s monumental "Snow" sets US$7.1m record in US$88m Okada Museum auction」',
        url: "https://en.thevalue.com/articles/sothebys-hong-kong-masterpieces-of-asian-art-from-okada-museum-2025-japanese-art",
      },
      rule: "③ 同じ時代（江戸時代）の日本の美術の落札記録。仁清の作品で、国宝と格が近い落札記録は見つからなかったため",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    views: 2_249,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "unohana",
      text: "どちらも国宝の和物の焼き物。白くゆがんだ桃山の志野と、色あざやかで整った江戸の仁清。",
    },
    {
      id: "yatsuhashi",
      text: "どちらも江戸時代の工芸の国宝。仁清の色絵と、光琳の蒔絵・螺鈿。京都で花開いた技を比べましょう。",
    },
  ],
  kata: ["kogei", "icon", "color", "comp", "compare"],
  quiz: [
    {
      q: "色絵雉香炉をつくった陶工はだれですか。",
      a: "野々村仁清",
      why: "京焼の大成者とされる。",
    },
    {
      q: "仁清が仁和寺の門前に開いた窯の焼き物は、何とよばれましたか。",
      a: "御室焼",
      why: "1647年ごろに窯が開かれた。",
    },
    {
      q: "焼いた器に色の絵具で絵付けをし、もう一度焼く技法を何といいますか。",
      a: "色絵",
      why: "緑・青・赤・黒と金で羽を描いている。",
    },
  ],
  related: [{ label: "中学美術：工芸", href: "/learn/lecture/j-art-kogei" }],
  sources: [
    {
      label:
        "和樂web「辟邪絵・色絵雉香炉〜ニッポンの国宝100 FILE 75,76〜」（2018年）",
      url: "https://intojapanwaraku.com/rock/art-rock/2040/",
    },
  ],
  checkedAt: "2026-12-01",
};

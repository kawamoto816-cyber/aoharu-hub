import type { ArtWork } from "../types";

// 羊飼いの礼拝（アンドレア・マンテーニャ）。基本データはメトロポリタン美術館の公式 API（objects/436966）、内容は作品ページで確認（2026-12-02）。
// 1450年すぎ・テンペラ・カンヴァス（板から移した）・40×55.6cm（描かれた面37.8×53.3cm）・1932年購入（32.130.2）・
// 作品ページ：長年の労働でぼろぼろの服の羊飼いたちが、生まれたばかりのキリストを見に来る・誕生は天使が知らせた（右上）・
// 目をみはるほど細かい風景の中で聖家族が休む・聖母と幼子を、自然の世界と神の世界をつなぐ入り口として描く・聖母の青と金の衣が、幼子のまわりを舞う天使（ケルビム）の雲へとつながる・
// フェラーラ公ボルソ・デステの注文かもしれない・フェラーラでのネーデルラント絵画の流行にこたえた様式とみられる・
// 1586年フェラーラ公妃マルゲリータ・ゴンザーガの礼拝堂に記録、1598年ピエトロ・アルドブランディーニがローマへ、1603年の目録に。音声ガイド5100（文字起こしなし）。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2020年1月30日ごろ、サザビーズ（ニューヨーク）素描「アレクサンドリアの凱旋」1,170万ドル、マンテーニャの素描の世界最高額（artdaily）。絵画の最高額は確かめられなかった。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const SHEPHERDS: ArtWork = {
  id: "shepherds",
  group: "seiyo",
  title: "羊飼いの礼拝",
  artist: "アンドレア・マンテーニャ",
  hitokoto:
    "ぼろぼろの服の羊飼いと、祈る聖母。横55cmほどの画面に、遠くの道や岩山まで細かく描きこんだルネサンスの絵。",
  data: [
    ["制作", "1450年すぎ"],
    ["材料", "テンペラ・カンヴァス（板から移した）"],
    ["大きさ", "縦40×横55.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/shepherds.jpg",
    width: 1400,
    height: 1030,
    alt: "青い衣の聖母が手を合わせ、足もとに幼子。左に黄色い衣で目を閉じて座る男性、右に祈る羊飼いたち。奥に岩山と、細い道の続く丘",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アンドレア・マンテーニャ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Adoration_of_the_Shepherds_MET_DP213831.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The Adoration of the Shepherds」",
    url: "https://www.metmuseum.org/en/art/collection/search/436966",
  },
  points: [
    {
      title: "ぼろぼろの服",
      body: "右の羊飼いたちの服は、長年の労働ですり切れています。生まれたばかりのキリストを見に、やって来ました。誕生を知らせた天使は、右上の遠くに描かれています。",
      kata: ["icon", "place"],
    },
    {
      title: "雲につながる衣",
      body: "聖母の青と金の衣は、幼子のまわりを舞う小さな天使たちの雲へとつながっています。美術館は、聖母と幼子を「自然の世界と神の世界をつなぐ入り口」として描いたと説明しています。",
      kata: ["sym", "comp"],
    },
    {
      title: "目をみはる風景",
      body: "奥には岩山、曲がりくねった道、遠くの丘。小さな画面なのに、目をみはるほど細かく風景が描かれています。",
      kata: ["place", "style"],
    },
  ],
  stories: [
    {
      title: "フェラーラ公の注文？",
      body: "この絵は、フェラーラ公ボルソ・デステが注文したのかもしれないと考えられています。当時のフェラーラでは、ネーデルラント（今のオランダ・ベルギー）の絵が流行していて、その影響が見られるといいます。",
    },
    {
      title: "公妃の礼拝堂からローマへ",
      body: "1586年にはフェラーラ公妃マルゲリータ・ゴンザーガの礼拝堂にあったと記録されています。1598年にピエトロ・アルドブランディーニがローマへ運びました。",
    },
    {
      title: "板からカンヴァスへ",
      body: "この絵は、もとは板に描かれていましたが、のちにカンヴァスに移されました。絵の具はテンペラです。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "ネーデルラント風の細かい風景を取り入れた",
    },
    { key: "技術", score: 5, why: "小さな画面に風景と人物を細かく描く" },
    { key: "希少性", score: 5, why: "1450年代の小さな板絵（今はカンヴァス）" },
    { key: "物語", score: 4, why: "フェラーラの宮廷から、ローマへ渡った来歴" },
    { key: "影響", score: 4, why: "フェラーラの宮廷にかかわる作品" },
  ],
  price: {
    anchor: {
      title: "アレクサンドリアの凱旋（素描）",
      artist: "アンドレア・マンテーニャ",
      sale: "2020年1月、サザビーズ（ニューヨーク）",
      year: 2020,
      usd: 11_700_000,
      usdLabel: "約1,170万ドル（記事の金額）",
      source: {
        label:
          "artdaily「Sotheby's Masters Week kicks off with record-setting sales for Tiepolo, Mantegna & more」",
        url: "https://artdaily.com/news/120529/Sotheby-s-Masters-Week-kicks-off-with-record-setting-sales-for-Tiepolo--Mantegna---more",
      },
      rule: "① 同じ作者の作品。マンテーニャの素描の落札最高額（記事の時点）。絵画の最高額は確かめられなかった",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性4・物語2・影響2（ペンとインクの素描）",
      views: 5_511,
      viewsNote:
        "基準の作品の記事がないため、作者「アンドレア・マンテーニャ」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの日本語版 Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "jerome",
      text: "同じ15世紀イタリアの、テンペラで描いた信仰の絵。ボッティチェリの小さな室内と、マンテーニャの広い風景です。",
    },
    {
      id: "oldman",
      text: "ネーデルラント（今のベルギー）で活躍したメムリンク。北の細かな描き方と比べましょう。",
    },
  ],
  kata: ["icon", "place", "sym", "comp", "style"],
  quiz: [
    {
      q: "羊飼いたちの服が、すり切れているのはなぜですか。",
      a: "長年の労働のため",
      why: "生まれたばかりのキリストを見に来た。",
    },
    {
      q: "この絵を注文したかもしれないのは、だれですか。",
      a: "フェラーラ公ボルソ・デステ",
      why: "フェラーラではネーデルラントの絵が流行していた。",
    },
    {
      q: "この絵はもともと何に描かれていましたか。",
      a: "板（のちにカンヴァスに移された）",
      why: "テンペラで描かれている。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「The Adoration of the Shepherds」（作品ページ・音声ガイド 5100）",
      url: "https://www.metmuseum.org/en/art/collection/search/436966",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436966）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436966",
    },
  ],
  checkedAt: "2026-12-02",
};

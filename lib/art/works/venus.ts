import type { ArtWork } from "../types";

// ヴィーナスの誕生。基本データはウフィツィ美術館の作品ページで確認（2026-12-01）。
// 注文主は「メディチ家とされてきたが、確定していない」。

export const VENUS: ArtWork = {
  id: "venus",
  group: "seiyo",
  title: "ヴィーナスの誕生",
  artist: "サンドロ・ボッティチェリ",
  hitokoto:
    "キリスト教の絵が中心の時代に、ギリシア神話の女神を等身大で描いた。",
  data: [
    ["制作", "1485年ごろ"],
    ["材料", "テンペラ・カンヴァス"],
    ["大きさ", "縦172.5×横278.5cm"],
    ["所蔵", "ウフィツィ美術館（フィレンツェ）"],
  ],
  image: {
    src: "/media/art/venus.jpg",
    width: 1200,
    height: 754,
    alt: "貝の上に立つ女神。左から風の神が息を吹きかけ、右から女性が衣を広げて迎える",
    credit: {
      via: "Wikimedia Commons",
      author: "サンドロ・ボッティチェリ",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg",
    },
  },
  official: {
    label: "ウフィツィ美術館「Birth of Venus」",
    url: "https://www.uffizi.it/en/artworks/birth-of-venus",
  },
  points: [
    {
      title: "人物で見分ける（図像学）",
      body: "左で風を吹くのは西風の神ゼフュロス、右で衣を広げて迎えるのは季節の女神ホーラの一人とされます。しぐさや持ち物で、だれかが分かります。",
      kata: ["icon"],
    },
    {
      title: "片足に重心",
      body: "ヴィーナスは片足に体重をかけ、体がゆるやかなS字になっています（コントラポスト）。古代彫刻から学んだ立ち方です。",
      kata: ["style", "comp"],
    },
    {
      title: "線の美しさ",
      body: "髪の毛やなびく衣は、立体感より流れる線で描かれています。ボッティチェリらしい、装飾のような優美さです。",
      kata: ["style", "mat"],
    },
  ],
  stories: [
    {
      title: "海の泡から生まれた女神",
      body: "ギリシア神話では、愛と美の女神ヴィーナス（アフロディテ）は海の泡から生まれたとされます。絵は、生まれた女神が貝に乗って岸に着く場面です。",
    },
    {
      title: "注文主はだれか",
      body: "長いあいだフィレンツェのメディチ家の注文とされてきましたが、近年は疑問も出されていて、はっきりしていません。",
    },
    {
      title: "板ではなく布に",
      body: "この作品は、2枚の布を縫い合わせたカンヴァスに、テンペラで描かれています。",
    },
  ],
  values: [
    { key: "革新性", score: 5, why: "神話の裸の女神を、大画面の主役にした" },
    { key: "技術", score: 4, why: "流れる線で、髪・衣・風の動きを描く" },
    {
      key: "希少性",
      score: 5,
      why: "ボッティチェリの代表作。同じ規模の神話画は限られる",
    },
    { key: "物語", score: 4, why: "神話の場面と、注文主のなぞ" },
    {
      key: "影響",
      score: 5,
      why: "ルネサンスを代表する図像として、広く引用されてきた",
    },
  ],
  price: {
    anchor: {
      title: "メダルを持つ若い男の肖像",
      artist: "サンドロ・ボッティチェリ",
      sale: "2021年1月、サザビーズ（ニューヨーク）",
      year: 2021,
      usd: 92_200_000,
      usdLabel: "約9,220万ドル",
      source: {
        label:
          "Euronews「Botticelli masterpiece sells for record-breaking $92.2 million at auction」",
        url: "https://www.euronews.com/2021/01/28/botticelli-masterpiece-sells-for-record-breaking-92-2-million-at-auction",
      },
      rule: "① 同じ作者の作品。ボッティチェリの絵画の落札最高額",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性4・物語3・影響2",
      views: 919,
    },
    views: 470_730,
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "monalisa",
      text: "同じルネサンスでも、ボッティチェリは線、レオナルドはぼかしで人物を描きます。",
    },
  ],
  kata: ["icon", "style", "comp", "compare"],
  quiz: [
    {
      q: "片足に体重をかけ、体がゆるやかなS字になる立ち方を何といいますか。",
      a: "コントラポスト",
      why: "古代ギリシア・ローマの彫刻から学んだ立ち方。",
    },
    {
      q: "絵の左で風を吹いている神はだれとされていますか。",
      a: "西風の神ゼフュロス",
      why: "しぐさや持ち物で人物を見分けるのが図像学。",
    },
    {
      q: "ヴィーナスの誕生を所蔵している美術館はどこですか。",
      a: "ウフィツィ美術館（フィレンツェ）",
      why: "ルネサンスの中心地フィレンツェにある。",
    },
  ],
  related: [
    { label: "中学美術：ルネサンス", href: "/learn/lecture/j-art-renaissance" },
  ],
  sources: [
    {
      label: "Gallerie degli Uffizi「Birth of Venus」",
      url: "https://www.uffizi.it/en/artworks/birth-of-venus",
    },
    {
      label:
        "Wikipedia「The Birth of Venus」（人物・コントラポスト・注文主・カンヴァス）",
      url: "https://en.wikipedia.org/wiki/The_Birth_of_Venus",
    },
  ],
  checkedAt: "2026-12-01",
};

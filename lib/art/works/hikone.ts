import type { ArtWork } from "../types";

// 彦根屏風（紙本金地著色風俗図・彦根城博物館）。事実は彦根市教育委員会の特別公開の報道資料（2024年・2026年）と
// artscape（2016年、彦根城博物館学芸員への取材）で確認（2026-12-01）。作者は「不明（狩野派の絵師と考えられる）」と書く。

export const HIKONE: ArtWork = {
  id: "hikone",
  group: "kokuho",
  title: "彦根屏風",
  reading: "ひこねびょうぶ",
  artist: "作者不明（狩野派の絵師と考えられている）",
  kokuho: true,
  hitokoto:
    "金の画面に、遊里で過ごす15人と1匹。どこか物うい表情が、江戸のはじめの空気を伝える。",
  data: [
    ["時代", "江戸時代初期・寛永年間（1624〜44年）ごろ"],
    ["形", "六曲一隻の屏風"],
    ["材料", "紙本金地著色"],
    ["大きさ", "縦94.0×横271.0cm"],
    ["所蔵", "彦根城博物館（滋賀県・彦根市の所有）"],
    ["国宝の指定", "1955年（指定名称「紙本金地著色風俗図」）"],
  ],
  image: {
    src: "/media/art/hikone.jpg",
    width: 1200,
    height: 416,
    alt: "金地の六曲屏風に、三味線を弾く人、双六を打つ人、手紙を読む女性、犬などが描かれている",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:Hikone_Screen.jpg",
    },
  },
  official: {
    label: "彦根市教育委員会「国宝 彦根屏風 特別公開」（2026年の報道資料）",
    url: "https://www.city.hikone.lg.jp/material/files/group/66/tokubetukoukaihikonebyoubu.pdf",
  },
  points: [
    {
      title: "琴棋書画の見立て",
      body: "中国で文人のたしなみとされた「琴・棋・書・画」を、遊里の遊びに置きかえて描いています。三味線が琴、双六が棋（碁）、恋文が書、画中の屏風絵が画。見立てを1つずつ探してみましょう。",
      kata: ["sym", "icon"],
    },
    {
      title: "物うい表情",
      body: "人物たちの表情には、どこか倦怠感があると指摘されています。にぎやかな遊びの場面なのに、少しさめた空気が流れています。",
      kata: ["words", "order"],
    },
    {
      title: "画中画は室町の水墨",
      body: "人物の後ろに立てられた屏風には、室町時代の様式の水墨山水が描かれています。金の画面の中に、もう1つ別の時代の絵があるのです。",
      kata: ["style", "compare"],
    },
  ],
  stories: [
    {
      title: "名前は井伊家から",
      body: "彦根藩主の井伊家に伝わったことから「彦根屏風」とよばれます。井伊家12代の井伊直亮が、江戸時代後期に、出入りの楽器商から買い入れました。",
    },
    {
      title: "震災をのがれ、市民の寄附で彦根へ",
      body: "明治以降は東京の井伊家本邸の土蔵にあり、1923年の関東大震災でも焼けずに残りました。1997年、市民などからの寄附金をもとに、彦根市が取得しました。",
    },
    {
      title: "6枚の額から屏風にもどった",
      body: "1967年に1面ずつの額装にされていましたが、2006〜07年の修理で、本来の屏風の形にもどされました。",
    },
    {
      title: "見られるのは春だけ",
      body: "原則として、毎年ゴールデンウィークを含む4〜5月の期間に、彦根城博物館で公開されます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "古典の画題を遊里の遊びに見立てた、近世風俗画の新しさ",
    },
    { key: "技術", score: 5, why: "衣装の文様や表情まで描き分ける細やかさ" },
    { key: "希少性", score: 5, why: "近世初期風俗画の代表で国宝" },
    { key: "物語", score: 4, why: "井伊家、震災、市民の寄附での里帰り" },
    {
      key: "影響",
      score: 4,
      why: "江戸時代初めの風俗画の名品として紹介されつづけている",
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
      rule: "② 同じ時代（江戸時代）・同じ分野（人々の暮らしを描く風俗画）の落札記録。作者が分からないため①は使えない",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    views: 3_148,
    lang: "ja",
    condition: {
      value: 1,
      why: "2006〜07年に修理され、来歴もはっきりしている",
    },
  },
  compare: [
    {
      id: "rakuchu",
      text: "どちらも人の暮らしを描く風俗画。町全体を見わたす洛中洛外図と、室内の数人に寄った彦根屏風。",
    },
    {
      id: "kakitsubata",
      text: "同じ金地の六曲屏風。花の模様と、人物の表情を比べましょう。",
    },
  ],
  kata: ["sym", "icon", "words", "style", "compare"],
  quiz: [
    {
      q: "彦根屏風で、三味線・双六・恋文・画中の屏風絵は、何に見立てられていますか。",
      a: "琴棋書画",
      why: "中国の文人のたしなみを、遊里の遊びに置きかえた。",
    },
    {
      q: "「彦根屏風」という名前の由来は何ですか。",
      a: "彦根藩主の井伊家に伝わったこと",
      why: "1997年に彦根市が取得し、彦根城博物館で公開している。",
    },
    {
      q: "彦根屏風が毎年公開されるのは、主にいつの時期ですか。",
      a: "4〜5月（ゴールデンウィークを含む期間）",
      why: "原則として年に一度、期間を限って公開される。",
    },
  ],
  related: [{ label: "中学美術：浮世絵", href: "/learn/lecture/j-art-ukiyoe" }],
  sources: [
    {
      label: "彦根市教育委員会「国宝 彦根屏風 特別公開」（2026年）",
      url: "https://www.city.hikone.lg.jp/material/files/group/66/tokubetukoukaihikonebyoubu.pdf",
    },
    {
      label: "彦根市教育委員会「国宝 彦根屏風 特別公開」（2024年）",
      url: "https://www.city.hikone.lg.jp/material/files/group/66/houdou_hikonebyoubu2.pdf",
    },
    {
      label:
        "artscape 影山幸一「アート・アーカイブ探求」（2016年・彦根城博物館学芸員への取材）",
      url: "https://artscape.jp/study/art-achive/10129503_1982.html",
    },
  ],
  checkedAt: "2026-12-01",
};

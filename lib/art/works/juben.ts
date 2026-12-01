import type { ArtWork } from "../types";

// 十便十宜図（池大雅・与謝蕪村・川端康成記念会）。分担・大きさ・材料・1771年の年記・李漁の詩・注文主の説・川端康成の所有は
// 和樂web「ニッポンの国宝100」（2018年）、1771年に蕪村が十宜図を描いたことは artscape（2016年）で確認（2026-12-01）。
// 帖の数、川端が手に入れた年、国宝に指定された年は今回の資料にないので書かない。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則。

export const JUBEN: ArtWork = {
  id: "juben",
  group: "kokuho",
  title: "十便十宜図",
  reading: "じゅうべんじゅうぎず",
  artist: "池大雅（十便図）・与謝蕪村（十宜図）",
  kokuho: true,
  hitokoto:
    "「十便」を大雅が、「十宜」を蕪村が描いた。文人画の2人の名手による、手のひらほどの20図。",
  data: [
    ["時代", "江戸時代・1771年（明和8）"],
    ["形", "画帖（十便図10図・十宜図10図）"],
    ["材料", "紙本墨画淡彩"],
    ["大きさ", "各 17.9×17.9cm"],
    ["所蔵", "川端康成記念会（神奈川）"],
  ],
  image: {
    src: "/media/art/juben.jpg",
    width: 1038,
    height: 1053,
    alt: "山あいの家の前の川で、人が釣りをしている淡い色の絵",
    note: "池大雅「十便図」のうち「釣便図」",
    credit: {
      via: "Wikimedia Commons",
      author: "池大雅",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Chobenzu_by_Ike_Taiga.jpg",
    },
  },
  official: {
    label: "和樂web「ニッポンの国宝100 十便図・十宜図」（2018年）",
    url: "https://intojapanwaraku.com/rock/art-rock/2097/",
  },
  points: [
    {
      title: "同じ紙、2人の筆",
      body: "2人は同じ材質・同じ大きさの紙に描いています。同じ条件で、大雅と蕪村の筆づかいや色の使い方がどうちがうか、並べて比べられます。",
      kata: ["compare", "style"],
    },
    {
      title: "墨と、うすい黄・赤・藍",
      body: "水墨を中心に、黄色や赤、藍のうすい色をのせています。小さな画面の中で、少ない色が季節や時間を伝えます。",
      kata: ["color", "mat"],
    },
    {
      title: "詩を絵にする",
      body: "中国・清の文人、李漁（李笠翁）の「伊園十便十二宜詩」がテーマです。「十便」と「十二宜」の詩を、1図ずつ絵にしています。",
      kata: ["words", "icon"],
    },
  ],
  stories: [
    {
      title: "大雅が先、蕪村があと",
      body: "大雅の「十便図」が先にでき、蕪村の「十宜図」があとに描かれたと考えられています。年記があるのは蕪村の「宜風図」1点だけで、1771年と記されています。",
    },
    {
      title: "12のうち10",
      body: "李漁の「十二宜」の詩は10篇しか残っていなかったため、蕪村の絵も「十宜図」の10図になっています。注文したのは尾張・鳴海の下郷学海という説が有力です。",
    },
    {
      title: "作家・川端康成の宝物",
      body: "太平洋戦争のあと、作家の川端康成のものになりました。いまは川端の仕事をたたえる川端康成記念会が所蔵しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "中国の詩を、日本の文人画の2人が分担して絵にした",
    },
    {
      key: "技術",
      score: 5,
      why: "小さな画面に、墨とうすい色で暮らしの情景を描く",
    },
    { key: "希少性", score: 5, why: "大雅と蕪村の合作で、国宝" },
    { key: "物語", score: 5, why: "2人の名手の競作と、川端康成の所蔵" },
    { key: "影響", score: 4, why: "文人画の最高峰の1つとして紹介される" },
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
      rule: "② 同じ時代（江戸時代）・同じ分野（日本の絵画）の落札記録。大雅・蕪村の作品で、国宝と格が近い落札記録は見つからなかったため",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    views: 972,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "soshun",
      text: "どちらも山の景色を描いた文人の絵。北宋の大きな山水と、手のひらほどの江戸の山水です。",
    },
    {
      id: "senseki",
      text: "同じ江戸時代の絵。文人画の淡い色と、崋山の西洋の陰影を比べましょう。",
    },
  ],
  kata: ["compare", "style", "color", "words", "icon"],
  quiz: [
    {
      q: "十便十宜図で、「十便図」を描いたのはだれですか。",
      a: "池大雅",
      why: "「十宜図」は与謝蕪村が描いた。",
    },
    {
      q: "十便十宜図のテーマになった詩を書いたのは、どこの国の人ですか。",
      a: "中国（清）の李漁",
      why: "「伊園十便十二宜詩」を絵にした。",
    },
    {
      q: "十便十宜図をかつて所有した作家はだれですか。",
      a: "川端康成",
      why: "いまは川端康成記念会が所蔵している。",
    },
  ],
  sources: [
    {
      label: "和樂web「ニッポンの国宝100 十便図・十宜図」（2018年）",
      url: "https://intojapanwaraku.com/rock/art-rock/2097/",
    },
    {
      label: "artscape 影山幸一「アート・アーカイブ探求」与謝蕪村（2016年）",
      url: "https://artscape.jp/study/art-achive/10126054_1982.html",
    },
  ],
  checkedAt: "2026-12-01",
};

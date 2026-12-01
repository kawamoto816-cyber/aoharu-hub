import type { ArtWork } from "../types";

// 色絵藤花文茶壺（野々村仁清・MOA美術館）。江戸時代・高28.8 口径10.1 底径10.5cm・1口・1917年重要文化財、1951年6月9日国宝・
// 形（ふっくらした胴、わずかに外に巻く口、肩の4つの耳、平底）・細かい貫入のある白濁釉・赤・緑・紫・銀・金で藤花・葉は針描きで葉脈・
// 仁清の色絵茶壺の代表作・温雅な形と藤花文様と轆轤の技・丸亀藩京極家（多くの仁清茶壺を所有）に伝来は、文化遺産データベース（177932）で確認。
// 仁清の出身（丹波国桑田郡野々村）、本名清右衛門、瀬戸で轆轤の修業、仁和寺門前の御室窯、号の由来（仁和寺の「仁」と清右衛門の「清」）、
// 金森宗和とのかかわり、茶壺の中でも最高の傑作として名高い、底裏の「仁清」の小判形の大印は、MOA美術館が Wikimedia Commons に載せた解説で確認（2026-12-02）。
// 画像は Wikimedia Commons（MOA美術館、CC BY-SA 4.0）。推定価格は docs/art-price.md の規則（色絵雉香炉と同じ扱い。作品だけの記事がないので知名度1/3倍）。

export const FUJIHANA: ArtWork = {
  id: "fujihana",
  group: "kokuho",
  title: "色絵藤花文茶壺",
  reading: "いろえふじはなもんちゃつぼ",
  artist: "野々村仁清",
  kokuho: true,
  hitokoto:
    "白い肌に、垂れさがる藤の花。仁清の茶壺のなかで最高の傑作として名高い、京の雅の壺。",
  data: [
    ["時代", "江戸時代"],
    ["形", "茶壺 1口"],
    ["材料", "陶器。色絵（赤・緑・紫・銀・金）"],
    ["大きさ", "高さ28.8cm、口径10.1cm、底径10.5cm"],
    ["所蔵", "MOA美術館（静岡県熱海市）"],
    ["国宝の指定", "1951年"],
  ],
  image: {
    src: "/media/art/fujihana.jpg",
    width: 1200,
    height: 1200,
    alt: "白くふっくらした壺の肩から、紫や赤の藤の花房と緑の葉が垂れさがる。下の方は土の色",
    credit: {
      via: "Wikimedia Commons",
      author: "MOA美術館",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E8%89%B2%E7%B5%B5%E8%97%A4%E8%8A%B1%E6%96%87%E8%8C%B6%E5%A3%BA.jpg",
    },
  },
  official: {
    label: "文化遺産データベース「色絵藤花文茶壺〈仁清作〉」",
    url: "https://online.bunka.go.jp/db/heritages/detail/177932",
  },
  points: [
    {
      title: "垂れさがる藤",
      body: "壺の肩から、咲きほこる藤の花房が垂れさがります。花房とつるは赤・紫・金・銀、葉は緑。温かみのある白い釉の上に、巧みな構図で描かれています。",
      kata: ["icon", "comp"],
    },
    {
      title: "葉の一枚一枚",
      body: "緑の葉には、針で引っかいて葉脈が描かれています。近くで見ないと分からない細かな仕事です。",
      kata: ["mat", "kogei"],
    },
    {
      title: "うすく挽いた形",
      body: "全体が均等にうすく挽きあげられた、ととのった形。下の方の釉をかけない土の部分（土見）が、壺全体のバランスを支えています。",
      kata: ["kogei", "style"],
    },
  ],
  stories: [
    {
      title: "「仁清」という名前",
      body: "仁清は丹波の野々村の出身で、本名は清右衛門。瀬戸で轆轤の修業をし、京都の仁和寺の門前に御室窯を開きました。「仁清」の号は、仁和寺の「仁」と清右衛門の「清」を合わせたものです。",
    },
    {
      title: "底の大きな印",
      body: "壺の底の裏に、「仁清」の小判形の大きな印が押されています。",
    },
    {
      title: "京極家の茶壺",
      body: "多くの仁清の茶壺を持っていた丸亀藩の京極家に伝わりました。1917年に重要文化財、1951年に国宝に指定されています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "茶壺を、絵画のような色絵で飾った",
    },
    { key: "技術", score: 5, why: "うすく均等に挽く轆轤と、華やかな色絵" },
    { key: "希少性", score: 5, why: "仁清の茶壺の最高傑作とされる国宝" },
    { key: "物語", score: 3, why: "仁清の名の由来と、京極家の伝来" },
    {
      key: "影響",
      score: 4,
      why: "京風文化を象徴する作品として紹介される",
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
      rule: "③ 同じ時代（江戸時代）の日本の美術の落札記録。仁清の作品で、国宝と格が近い落札記録は見つからなかったため（色絵雉香炉と同じ扱い）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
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
      id: "kiji",
      text: "どちらも仁清の国宝。鳥の形の香炉と、藤を描いた茶壺。仁清の色絵の2つの代表作です。",
    },
    {
      id: "unohana",
      text: "どちらも国宝の和物の焼き物。桃山の白くゆがんだ志野と、江戸の京の色絵です。",
    },
  ],
  kata: ["icon", "comp", "mat", "kogei", "compare"],
  quiz: [
    {
      q: "「仁清」という号は、何と何を合わせたものですか。",
      a: "仁和寺の「仁」と、本名の清右衛門の「清」",
      why: "仁清は仁和寺の門前に御室窯を開いた。",
    },
    {
      q: "色絵藤花文茶壺を所蔵する美術館はどこですか。",
      a: "MOA美術館（静岡県熱海市）",
      why: "もとは丸亀藩の京極家に伝わった。",
    },
    {
      q: "この茶壺の葉の葉脈は、どうやって表されていますか。",
      a: "針で引っかいて描いている",
      why: "針描きという。",
    },
  ],
  related: [{ label: "中学美術：工芸", href: "/learn/lecture/j-art-kogei" }],
  sources: [
    {
      label: "文化遺産データベース「色絵藤花文茶壺〈仁清作〉」",
      url: "https://online.bunka.go.jp/db/heritages/detail/177932",
    },
    {
      label: "MOA美術館による作品解説（Wikimedia Commons の画像ページ）",
      url: "https://commons.wikimedia.org/wiki/File:%E8%89%B2%E7%B5%B5%E8%97%A4%E8%8A%B1%E6%96%87%E8%8C%B6%E5%A3%BA.jpg",
    },
  ],
  checkedAt: "2026-12-02",
};

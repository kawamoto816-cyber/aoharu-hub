import type { ArtWork } from "../types";

// ルーベンス、妻エレーヌ・フールマンと息子フランス（ルーベンス）。基本データはメトロポリタン美術館の公式 API（objects/437532）、内容は作品ページと音声ガイド（816、子ども向け）で確認（2026-12-02）。
// 1635年ごろ・油彩・板・203.8×158.1cm・1981年チャールズ・ライツマン夫妻寄贈（1981.238）・
// 作品ページ：おそらく1630年代半ば、何回かに分けて描いた・画家自身が若い2番目の妻エレーヌを、アントウェルペンの自宅の裏の庭を思わせる庭で案内する・生まれた町に建てた邸宅の庭を理想化・
// 胸の革ひもは貴族として剣を帯びる権利をほのめかす・息子の胸のリボンは父の跡継ぎであることをおどけて示す・夫婦の年の差は40歳近く・ふっくらした若い手と日焼けした手の対比・ナチスがパリのエドゥアール・ド・ロスチャイルドから奪い、1946年に返還。
// 音声ガイド816：50代でやもめだったルーベンスが、10代のエレーヌと結婚。
// 日本語版 Wikipedia「ルーベンス、妻エレーヌ・フールマンと息子フランス」はこの絵の記事（2025/11〜2026/10 の閲覧 231）。
// 基準：サザビーズ（ロンドン）2002年7月10日「幼児虐殺」。HENI はルーベンスの記録として 6,969万ドル、Irish Times は手数料込み 49,506,650ポンド。CPI 2002 は US Inflation Calculator の表の年平均 179.9。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const RUBENSFAMILY: ArtWork = {
  id: "rubensfamily",
  group: "seiyo",
  title: "ルーベンス、妻エレーヌ・フールマンと息子フランス",
  artist: "ピーテル・パウル・ルーベンス",
  hitokoto:
    "自宅の庭を、若い妻と幼い息子と歩く画家。家族の肖像に、身分と跡継ぎのしるしがこめられている。",
  data: [
    ["制作", "1635年ごろ"],
    ["材料", "油彩・板"],
    ["大きさ", "縦203.8×横158.1cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/rubensfamily.jpg",
    width: 940,
    height: 1200,
    alt: "庭で、黒い帽子の男性が黒いドレスの若い女性の手をとり、その前を青いリボンの幼い子が歩く。後ろに石像と花、右に噴水とオウム",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ピーテル・パウル・ルーベンス",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Rubens,_His_Wife_Helena_Fourment_(1614–1673),_and_Their_Son_Frans_(1633–1678)_MET_DT30.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Rubens, Helena Fourment (1614–1673), and Their Son Frans (1633–1678)」",
    url: "https://www.metmuseum.org/en/art/collection/search/437532",
  },
  points: [
    {
      title: "2つの手",
      body: "夫婦が手を重ねるところを見てみましょう。ふっくらとつやのある若い妻の手と、日に焼けた画家の手。2人の年の差と、2人のつながりの両方が表されています。",
      kata: ["order", "mat"],
    },
    {
      title: "胸のひもとリボン",
      body: "ルーベンスの胸の革ひもは、貴族として剣を帯びる権利があることをほのめかしています。息子の胸のリボンは、父の跡継ぎであることをおどけて示しています。",
      kata: ["sym", "icon"],
    },
    {
      title: "理想の庭",
      body: "背景は、ルーベンスが故郷アントウェルペンに建てた邸宅の庭を、理想の姿にしたもの。石像や花、噴水に囲まれた、家族の晴れやかな場面です。",
      kata: ["place", "comp"],
    },
  ],
  stories: [
    {
      title: "40歳近い年の差",
      body: "ルーベンスは50代で妻を亡くしたあと、10代のエレーヌ・フールマンと再婚しました。夫婦の年の差は40歳近くありました。",
    },
    {
      title: "何回かに分けて描いた",
      body: "この絵はおそらく1630年代半ば、何回かに分けて描き進められました。縦2メートルをこえる、板に描いた大きな家族の肖像です。",
    },
    {
      title: "奪われ、返された絵",
      body: "この絵はナチスによって、パリのエドゥアール・ド・ロスチャイルド男爵のもとから奪われ、1946年に返還されました。1981年にライツマン夫妻がメトロポリタン美術館に寄贈しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "家族の肖像を、庭を歩く場面として描いた",
    },
    { key: "技術", score: 5, why: "肌や布の質感を描き分ける" },
    { key: "希少性", score: 4, why: "画家自身が登場する大きな家族の肖像" },
    { key: "物語", score: 5, why: "年の差の結婚、跡継ぎ、ナチスからの返還" },
    {
      key: "影響",
      score: 4,
      why: "メトロポリタン美術館の代表作に選ばれている",
    },
  ],
  price: {
    anchor: {
      title: "幼児虐殺",
      artist: "ピーテル・パウル・ルーベンス",
      sale: "2002年7月、サザビーズ（ロンドン）",
      year: 2002,
      usd: 69_690_000,
      usdLabel:
        "約6,969万ドル（HENI の記事の金額。Irish Times は手数料込み 49,506,650ポンドと報道）",
      source: {
        label:
          "HENI（2002年7月10日の落札を、ルーベンスの落札記録として紹介する記事）",
        url: "https://heni.com/news/article/sir-peter-paul-rubens-massacre-of-the-innocents-2002-07-10",
      },
      rule: "① 同じ作者の作品。ルーベンスの落札最高額（HENI の記事による）",
      scoreTotal: 19,
      scoreWhy: "革新性4・技術5・希少性4・物語3・影響3",
      views: 52_595,
      viewsNote:
        "基準の作品の記事の中身を確かめていないため、作者「ピーテル・パウル・ルーベンス」の記事でくらべた",
    },
    views: 231,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "charpentier",
      text: "どちらも母と子の家族の肖像。17世紀の画家の家族と、19世紀パリの出版人の家族です。",
    },
    {
      id: "pareja",
      text: "同じ17世紀の、メトロポリタン美術館の肖像。スペインのベラスケスと、フランドルのルーベンスです。",
    },
  ],
  kata: ["order", "mat", "sym", "icon", "place"],
  quiz: [
    {
      q: "ルーベンスの胸の革ひもは、何をほのめかしていますか。",
      a: "貴族として剣を帯びる権利",
      why: "息子のリボンは跡継ぎのしるし。",
    },
    {
      q: "ルーベンスと妻エレーヌの年の差は、およそ何歳ですか。",
      a: "40歳近く",
      why: "50代のルーベンスが10代のエレーヌと再婚した。",
    },
    {
      q: "この絵の背景の庭は、どこの庭を理想化したものですか。",
      a: "アントウェルペンのルーベンスの自宅の庭",
      why: "故郷に建てた邸宅。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Rubens, Helena Fourment, and Their Son Frans」（作品ページ・音声ガイド 816）",
      url: "https://www.metmuseum.org/en/art/collection/search/437532",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437532）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437532",
    },
    {
      label:
        "Irish Times「Rubens painting fetches record £49m」（2002年7月10日）",
      url: "https://www.irishtimes.com/news/rubens-painting-fetches-record-49m-1.429383",
    },
  ],
  checkedAt: "2026-12-02",
};

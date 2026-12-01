import type { ArtWork } from "../types";

// ホメロスの胸像を見つめるアリストテレス（レンブラント）。基本データはメトロポリタン美術館の公式 API（objects/437394）、内容は同館の作品ページと音声ガイド（2026-12-02 確認）。
// 1653年・油彩・カンヴァス・143.5×136.5cm・1961年に購入（61.198）・名声の意味を思索した作品・アリストテレスがホメロスの胸像に手を置く・
// アレクサンドロス大王の肖像の金のメダリオン・シチリアの貴族アントニオ・ルッフォのために描き、1654年夏にメッシーナへ送られた・
// 暗い色調と厚塗りの様式はアムステルダムで流行遅れになりつつあった・音声ガイド：古代の哲学者のシリーズの一部、レンブラントは破産を経験していた。
// 画像は Wikimedia Commons（Google Art Project、PD-Art）。推定価格は docs/art-price.md の規則。

export const ARISTOTLE: ArtWork = {
  id: "aristotle",
  group: "seiyo",
  title: "ホメロスの胸像を見つめるアリストテレス",
  artist: "レンブラント・ファン・レイン",
  hitokoto:
    "胸に大王のメダル、手は詩人の胸像の上。名声とは何か、と問いかける哲学者。",
  data: [
    ["制作", "1653年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦143.5×横136.5cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/aristotle.jpg",
    width: 1146,
    height: 1200,
    alt: "暗い部屋で、黒い帽子に白い袖の男性が、左の白い胸像の頭に手を置いて見つめている。胸に長い金の鎖",
    credit: {
      via: "Wikimedia Commons（Google Art Project）",
      author: "レンブラント・ファン・レイン",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Rembrandt_-_Aristotle_with_a_Bust_of_Homer_-_Google_Art_Project.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Aristotle with a Bust of Homer」",
    url: "https://www.metmuseum.org/art/collection/search/437394",
  },
  points: [
    {
      title: "2人の名声",
      body: "古代ギリシャの哲学者アリストテレスが、叙事詩『イリアス』『オデュッセイア』で永遠の名を残した詩人ホメロスの胸像に、そっと手を置いています。",
      kata: ["icon", "words"],
    },
    {
      title: "胸のメダル",
      body: "金の鎖の先には、アリストテレスの教え子だったアレクサンドロス大王の肖像のメダル。この世での成功と、時代をこえて残る仕事をくらべているのかもしれない、と読まれています。",
      kata: ["sym", "icon"],
    },
    {
      title: "暗さと厚い絵の具",
      body: "暗い背景から、白い袖と顔、胸像だけが光に浮かびます。絵の具を厚く盛る描き方にも注目しましょう。この様式は、当時のアムステルダムでは流行遅れになりつつありました。",
      kata: ["light", "mat"],
    },
  ],
  stories: [
    {
      title: "シチリアの貴族のために",
      body: "この絵は、シチリアの貴族アントニオ・ルッフォのために描かれ、1654年の夏、アムステルダムからメッシーナの屋敷へ送られました。古代の哲学者を描くシリーズの一つとして注文されたものです。",
    },
    {
      title: "画家自身の気持ち？",
      body: "このころのレンブラントは、以前ほど成功しておらず、破産も経験しました。年をとり、もの思いにふける人物に、画家自身の気持ちが重ねられているとも考えられています。",
    },
    {
      title: "名声についての絵",
      body: "メトロポリタン美術館は、この絵を、レンブラントが「名声とは何か」を考えた作品で、館でもっとも有名な作品の一つと紹介しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "肖像の形で、名声という考えを描いた",
    },
    { key: "技術", score: 5, why: "暗がりの光と、厚く盛った絵の具" },
    { key: "希少性", score: 5, why: "美術館を代表する、レンブラントの名作" },
    { key: "物語", score: 4, why: "哲学者・詩人・大王の3人の名声" },
    {
      key: "影響",
      score: 4,
      why: "美術館を代表する名画として知られる",
    },
  ],
  price: {
    anchor: {
      title: "腰に手を当てた男の肖像",
      artist: "レンブラント・ファン・レイン",
      sale: "2009年12月、クリスティーズ（ロンドン）",
      year: 2009,
      usd: 32_000_000,
      usdLabel: "約3,200万ドル（2,020万ポンド）",
      source: {
        label:
          "Taipei Times（2009年12月10日、AFP。クリスティーズによるとレンブラントの落札最高額）",
        url: "https://www.taipeitimes.com/News/world/archives/2009/12/10/2003460553",
      },
      rule: "① 同じ作者の作品。レンブラントの絵画の落札最高額（2009年時点）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術4・希少性4・物語3・影響3",
      views: 93_532,
      viewsNote:
        "基準の作品の記事がないため、作者「レンブラント・ファン・レイン」の記事でくらべた",
    },
    views: 594,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "pearl",
      text: "同じ17世紀オランダの画家フェルメール。暗い背景から人物が浮かぶ2枚の光を比べましょう。",
    },
    {
      id: "monalisa",
      text: "どちらも人物の内面を描いた名画。ほほえむ女性と、考えこむ哲学者です。",
    },
  ],
  kata: ["icon", "sym", "words", "light", "mat"],
  quiz: [
    {
      q: "アリストテレスが手を置いている胸像は、だれの像ですか。",
      a: "ホメロス",
      why: "『イリアス』『オデュッセイア』の作者とされる詩人。",
    },
    {
      q: "アリストテレスの胸のメダルに描かれているのはだれですか。",
      a: "アレクサンドロス大王",
      why: "アリストテレスの教え子。",
    },
    {
      q: "この絵を注文したのは、どこの貴族ですか。",
      a: "シチリア（イタリア）",
      why: "アントニオ・ルッフォのために描かれ、メッシーナへ送られた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Aristotle with a Bust of Homer」（作品ページ）",
      url: "https://www.metmuseum.org/art/collection/search/437394",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437394）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437394",
    },
    {
      label: "メトロポリタン美術館「The Choice」（音声ガイドつき紹介）",
      url: "https://www.metmuseum.org/en/perspectives/rembrandt-art-explained",
    },
  ],
  checkedAt: "2026-12-02",
};

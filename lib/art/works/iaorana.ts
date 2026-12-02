import type { ArtWork } from "../types";

// イア・オラナ・マリア（ゴーギャン）。基本データはメトロポリタン美術館の公式 API（objects/438821）、内容は作品ページと音声ガイド（924、子ども向け）で確認（2026-12-02）。
// 1891年・油彩・カンヴァス・113.7×87.6cm・1951年サム・A・ルイソーン遺贈（51.112.2）・
// 作品ページ：タヒチで描いた最初の大作をキリスト教の主題にした（のちポリネシアの信仰に想を得た連作へ）・1892年3月の手紙で、黄色い翼の天使が、ともにタヒチ人のマリアとイエスを2人のタヒチの女性に示す、と説明し「かなり満足している」と書いた・
// 構図の多くは、持っていたジャワのボロブドゥール寺院の浮き彫りの写真にもとづく。
// 音声ガイド924：題はタヒチ語で「アヴェ・マリア（めでたしマリア）」、天使ガブリエルがマリアにかけた最初の言葉で新約聖書にある・聖なる人物をタヒチの人として描き直した・右にマリアと幼子イエス、黄色い輪は光輪・足元に果物の贈り物・手を合わせる2人の女性・左端に一部だけ見える黄色い翼の天使。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：クリスティーズ（ニューヨーク）2022年11月9日、ポール・アレン・コレクション「マテルニテ II」1億570万ドル（HENI がゴーギャンの落札記録と紹介。私的な売買ではもっと高い例がある）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const IAORANA: ArtWork = {
  id: "iaorana",
  group: "seiyo",
  title: "イア・オラナ・マリア",
  artist: "ポール・ゴーギャン",
  hitokoto:
    "南の島の果物と花の中に、聖母子。タヒチに移ったゴーギャンが最初に描いた大作は、キリスト教の場面だった。",
  data: [
    ["制作", "1891年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦113.7×横87.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/iaorana.jpg",
    width: 944,
    height: 1200,
    alt: "南の島の庭で、赤い布をまとった女性が幼子を肩にのせて立つ。2人とも頭に光の輪。奥に手を合わせる2人の女性、左に黄色い翼の天使、手前に果物",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ポール・ゴーギャン",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ia_Orana_Maria_(Hail_Mary)_MET_DT1025.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Ia Orana Maria (Hail Mary)」",
    url: "https://www.metmuseum.org/en/art/collection/search/438821",
  },
  points: [
    {
      title: "タヒチの聖母子",
      body: "右で幼子を肩にのせているのが、聖母マリアと幼子イエス。頭の黄色い輪は聖なる人のしるし（光輪）です。ゴーギャンは聖なる人物を、タヒチの人として描き直しました。",
      kata: ["icon", "sym"],
    },
    {
      title: "どこに天使がいる？",
      body: "左のほうに、黄色い翼の天使が一部だけ見えています。手を合わせる2人の女性に、天使がマリアとイエスを示しているのだとゴーギャンは手紙に書いています。",
      kata: ["order", "icon"],
    },
    {
      title: "絵の中の題名",
      body: "左下に書かれた「IA ORANA MARIA」はタヒチ語で「めでたし、マリア」。天使ガブリエルがマリアにかけた最初の言葉で、新約聖書に出てきます。",
      kata: ["words", "icon"],
    },
  ],
  stories: [
    {
      title: "タヒチで最初の大作",
      body: "ゴーギャンはタヒチに移り、最初の大きな絵にキリスト教の主題を選びました。このあと、ポリネシアの信仰に想を得た絵を次々に描いていきます。",
    },
    {
      title: "ジャワの浮き彫りから",
      body: "構図の多くは、ゴーギャンが持っていたジャワのボロブドゥール寺院の浮き彫りの写真をもとにしています。",
    },
    {
      title: "「かなり満足している」",
      body: "1892年3月、ゴーギャンは手紙でこの絵を説明し、「かなり満足している」と書きました。絵は1951年、ルイソーンの遺贈でメトロポリタン美術館に入りました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "キリスト教の場面を、タヒチの人々と風景で描き直した",
    },
    { key: "技術", score: 4, why: "強い色の面と装飾的な構図" },
    { key: "希少性", score: 4, why: "タヒチで描いた最初の大作" },
    { key: "物語", score: 4, why: "タヒチ語の題名と、ジャワの浮き彫り" },
    {
      key: "影響",
      score: 4,
      why: "メトロポリタン美術館の代表作に選ばれている",
    },
  ],
  price: {
    anchor: {
      title: "マテルニテ II",
      artist: "ポール・ゴーギャン",
      sale: "2022年11月、クリスティーズ（ニューヨーク）。ポール・アレン・コレクション",
      year: 2022,
      usd: 105_700_000,
      usdLabel: "約1億570万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label:
          "HENI「The Painting That Set Paul Gauguin's Auction Record But Not His Artist's Record」",
        url: "https://heni.com/news/article/paul-gauguin-maternite-ii-2022-11-09",
      },
      rule: "① 同じ作者の作品。ゴーギャンの落札最高額（オークションでの記録。私的な売買はふくまない）",
      scoreTotal: 17,
      scoreWhy: "革新性4・技術4・希少性3・物語3・影響3",
      views: 87_552,
      viewsNote:
        "基準の作品の記事がないため、作者「ポール・ゴーギャン」の記事でくらべた",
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
      text: "どちらも聖なる場面の絵。15世紀フィレンツェの室内と、19世紀のタヒチの庭です。",
    },
    {
      id: "strawhat",
      text: "同じころに描かれたゴッホの自画像。色の使い方を比べましょう。",
    },
  ],
  kata: ["icon", "sym", "order", "words"],
  quiz: [
    {
      q: "題名の「イア・オラナ・マリア」は何語ですか。",
      a: "タヒチ語",
      why: "「めでたし、マリア」という意味。",
    },
    {
      q: "マリアと幼子イエスの頭の黄色い輪は、何を表していますか。",
      a: "光輪（聖なる人のしるし）",
      why: "2人をタヒチの人として描き直している。",
    },
    {
      q: "この絵の構図のもとになった写真は、どこの浮き彫りですか。",
      a: "ジャワのボロブドゥール寺院",
      why: "ゴーギャンが写真を持っていた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Ia Orana Maria (Hail Mary)」（作品ページ・音声ガイド 924）",
      url: "https://www.metmuseum.org/en/art/collection/search/438821",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/438821）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/438821",
    },
  ],
  checkedAt: "2026-12-02",
};

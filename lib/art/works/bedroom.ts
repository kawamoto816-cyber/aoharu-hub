import type { ArtWork } from "../types";

// 寝室（ファン・ゴッホ、シカゴ美術館の版）。基本データ・解説・来歴はシカゴ美術館の公式 API（artworks/28560）と作品ページで確認（2026-12-02）。
// 1889年（9月、サン＝レミで制作）・油彩・カンヴァス・73.6×92.3cm・1926年にバートレットが寄贈（1926.417）・アルルの「黄色い家」の自分の寝室・
// 同じ構図は3点、最初の版は1888年10月（家に移って約1か月後）・テオへの手紙で壁・床・椅子・ベッド・枕・掛け布・机・窓などの色を一つずつ説明・
// 鮮やかな色、厚く途切れた筆、急に奥へ引っこむ線は緊張を感じさせうるが、本人は安らぐ絵と考えていた・シカゴの版は第2版、同じころ母と妹へ小さな第3版・
// 来歴：1889年12月にテオへ送る、テオの死後ヨハンナ、のちパリ・ウィーン・画商ローゼンバーグを経て1926年にバートレットが買い美術館へ。
// 画像は Wikimedia Commons（シカゴ美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則（基準は starry.ts と同じ）。

export const BEDROOM: ArtWork = {
  id: "bedroom",
  group: "seiyo",
  title: "寝室",
  artist: "フィンセント・ファン・ゴッホ",
  hitokoto:
    "青い壁、黄色いベッド、赤い掛け布。ゴッホが「安らぎ」を描こうとした、アルルの自分の部屋。",
  data: [
    ["制作", "1889年9月（3点のうちの2点目）"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦73.6×横92.3cm"],
    ["所蔵", "シカゴ美術館"],
  ],
  image: {
    src: "/media/art/bedroom.jpg",
    width: 1400,
    height: 1099,
    alt: "青い壁の小さな部屋。右に黄色い木のベッドと赤い掛け布、左に机と2脚のいす、奥に緑の窓",
    credit: {
      via: "Wikimedia Commons（シカゴ美術館 オープンアクセス）",
      author: "フィンセント・ファン・ゴッホ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_The_Bedroom_-_1926.417_-_Art_Institute_of_Chicago.jpg",
    },
  },
  official: {
    label: "シカゴ美術館「The Bedroom」",
    url: "https://www.artic.edu/artworks/28560/the-bedroom",
  },
  points: [
    {
      title: "色を一つずつ決めた",
      body: "ゴッホは弟テオへの手紙で、壁、床、いすとベッド、枕とシーツ、掛け布、机、窓の色を一つずつ説明しています。色の組み合わせを、自分の言葉で書き出してみましょう。",
      kata: ["color", "words"],
    },
    {
      title: "落ち着くはずの部屋",
      body: "強い色、厚く途切れる筆、急に奥へ引っこむ床の線。見る人によっては落ち着かない感じがするかもしれません。でもゴッホ自身は、安らぐ絵として描いたのでした。",
      kata: ["comp", "light"],
    },
    {
      title: "3つの寝室",
      body: "同じ構図の絵は3点あります。最初は1888年10月にアルルで描かれ、シカゴの絵はその約1年後の2点目。同じころ、母と妹へ贈る小さな3点目も描きました。",
      kata: ["compare", "order"],
    },
  ],
  stories: [
    {
      title: "黄色い家",
      body: "描かれたのは、南フランス・アルルの「黄色い家」にあったゴッホ自身の寝室です。最初の版は、この家に移って約1か月後に考えられました。",
    },
    {
      title: "弟テオのもとへ",
      body: "この絵は1889年12月、パリの弟テオに送られました。テオの死後はその妻ヨハンナが受けつぎ、パリ、ウィーンの持ち主や画商を経て、1926年にシカゴのバートレットが買い、美術館に寄贈しました。",
    },
    {
      title: "療養所で描き直す",
      body: "2点目のこの絵は、ゴッホがサン＝レミの療養所にいた1889年9月に描かれました。アルルの部屋を、離れた場所でもう一度描いたことになります。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "色そのもので部屋の気分を表そうとした",
    },
    { key: "技術", score: 4, why: "厚い筆と強い色の組み合わせ" },
    { key: "希少性", score: 4, why: "同じ構図3点のうちの1点" },
    { key: "物語", score: 5, why: "黄色い家と、テオへの手紙" },
    {
      key: "影響",
      score: 4,
      why: "ゴッホの代表作として広く知られる",
    },
  ],
  price: {
    anchor: {
      title: "糸杉のある果樹園",
      artist: "フィンセント・ファン・ゴッホ",
      sale: "2022年11月、クリスティーズ（ニューヨーク）",
      year: 2022,
      usd: 117_200_000,
      usdLabel: "約1億1,720万ドル",
      source: {
        label:
          "The Art Newspaper「A Van Gogh record: landscape of orchard with cypresses soars to $117m at Paul Allen auction」",
        url: "https://www.theartnewspaper.com/2022/11/11/a-van-gogh-record-landscape-of-orchard-with-cypresses-soars-to-117m-at-paul-allen-auction",
      },
      rule: "① 同じ作者の作品。ファン・ゴッホの絵画の落札最高額（2022年時点。星月夜と同じ基準）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 6_300,
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "cypresses",
      text: "同じ1889年、サン＝レミの療養所で描いた絵。外の風景と、思い出の部屋を比べましょう。",
    },
    {
      id: "starry",
      text: "同じゴッホの、色と筆で気持ちを表した絵。安らぎの部屋と、うずまく夜空です。",
    },
  ],
  kata: ["color", "words", "comp", "light", "compare"],
  quiz: [
    {
      q: "この寝室は、南フランスのどの町の、何という家にありましたか。",
      a: "アルルの「黄色い家」",
      why: "ゴッホ自身の寝室。",
    },
    {
      q: "同じ構図の「寝室」の絵は、全部で何点ありますか。",
      a: "3点",
      why: "シカゴの絵は2点目。",
    },
    {
      q: "ゴッホは、この絵をどんな気持ちの絵として描きましたか。",
      a: "安らぐ、落ち着いた絵",
      why: "強い色や線は、見る人には緊張を感じさせることもある。",
    },
  ],
  sources: [
    {
      label: "シカゴ美術館「The Bedroom」（作品ページ）",
      url: "https://www.artic.edu/artworks/28560/the-bedroom",
    },
    {
      label: "シカゴ美術館 公式 API（artworks/28560、来歴）",
      url: "https://api.artic.edu/api/v1/artworks/28560",
    },
  ],
  checkedAt: "2026-12-02",
};

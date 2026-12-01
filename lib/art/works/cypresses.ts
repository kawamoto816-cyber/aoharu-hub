import type { ArtWork } from "../types";

// 糸杉のある麦畑（ファン・ゴッホ）。基本データ・解説はメトロポリタン美術館の作品ページ（英語版・日本語版、436535）と同ページの音声ガイドで確認（2026-12-02）。
// 1889年・油彩・カンヴァス・73.2×93.4cm・1993年購入（アネンバーグ財団の寄付、1993.132）・サン＝レミの療養所にいた1年、糸杉とオリーブの点在するプロヴァンスを描いた・
// 6月末までに糸杉が主題になり、現地で厚塗りで描いた・7月2日のテオへの手紙：糸杉と少しの小麦、ケシ、青空、多色の格子縞のよう、モンティセリのように厚く塗った・夏の絵の「最良」の一つ・
// 同じ構図は3点：葦ペンの素描（ゴッホ美術館）、9月（秋）に描いた油彩2点（ロンドン・ナショナル・ギャラリーの同じ大きさのもの、母と妹への小さな版は個人蔵）・
// 音声ガイド：糸杉の形をエジプトのオベリスクにたとえ、日の当たる風景の中の黒い一点と書いた、空をスコットランドの格子縞の布にたとえた。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則（基準は starry.ts と同じ）。

export const CYPRESSES: ArtWork = {
  id: "cypresses",
  group: "seiyo",
  title: "糸杉のある麦畑",
  artist: "フィンセント・ファン・ゴッホ",
  hitokoto:
    "うずまく雲、黄金の麦、空へのびる黒い糸杉。ゴッホが「夏の絵の最良の一つ」と書いた風景。",
  data: [
    ["制作", "1889年（サン＝レミ）"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦73.2×横93.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/cypresses.jpg",
    width: 1400,
    height: 1108,
    alt: "うずまく白い雲と青い空の下、黄色い麦畑が広がり、右に黒っぽい緑の糸杉が高くそびえる",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "フィンセント・ファン・ゴッホ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Wheat_Field_with_Cypresses_MET_DT1567.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「糸杉のある麦畑」",
    url: "https://www.metmuseum.org/ja/art/collection/search/436535",
  },
  points: [
    {
      title: "盛り上がる絵の具",
      body: "絵の具をとても厚く置いています。ゴッホは手紙に、モンティセリのように厚く塗ったと書きました。風にゆれる木や麦、午後の暑さが筆のあとから伝わってきます。",
      kata: ["mat", "light"],
    },
    {
      title: "黒い一点、糸杉",
      body: "ゴッホは糸杉の形をエジプトのオベリスク（石の記念塔）にたとえ、日の当たる風景の中の「黒い一点」と書いています。画面の右にそびえる糸杉に注目しましょう。",
      kata: ["comp", "sym"],
    },
    {
      title: "格子縞の空",
      body: "ゴッホはこの絵を、糸杉と少しの小麦、ケシ、青い空でできていて、多色の格子縞（スコットランドのタータン）のようだと弟テオに書きました。どの色がどこに使われているか探してみましょう。",
      kata: ["color", "words"],
    },
  ],
  stories: [
    {
      title: "療養所での1年",
      body: "南フランス・サン＝レミの療養所で過ごした1年のあいだに、ゴッホは糸杉やオリーブの木が点在するプロヴァンスの田園を描きつづけました。この絵はその一つで、外でその場で描かれました。",
    },
    {
      title: "同じ構図が3点",
      body: "ゴッホは気に入ったこの構図を、葦ペンの素描（ゴッホ美術館）と、その年の9月の油彩2点にくり返しました。1点はロンドンのナショナル・ギャラリーにある同じ大きさのもの、もう1点は母と妹への小さな版です。",
    },
    {
      title: "夏の絵の「最良」",
      body: "1889年7月2日の弟テオへの手紙で、ゴッホはこの絵を、自分の夏の風景画の中で最良の一つだと書いています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "うねる筆と厚い絵の具で、風景に動きを与えた",
    },
    {
      key: "技術",
      score: 5,
      why: "その場で描きながら、厚い絵の具で形を組み立てる",
    },
    {
      key: "希少性",
      score: 4,
      why: "同じ構図3点のうち、最初に現地で描いた1点",
    },
    { key: "物語", score: 4, why: "療養所の日々と、テオへの手紙" },
    {
      key: "影響",
      score: 4,
      why: "ゴッホの糸杉の絵の代表として知られる",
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
      id: "starry",
      text: "同じ1889年、同じサン＝レミで描かれた糸杉の絵。昼の麦畑と、夜空の村を比べましょう。",
    },
    {
      id: "impression",
      text: "どちらも外の光と空気を描いた絵。モネの靄と、ゴッホのうずまく雲です。",
    },
  ],
  kata: ["mat", "light", "comp", "sym", "color"],
  quiz: [
    {
      q: "ゴッホが、糸杉の形を何にたとえましたか。",
      a: "エジプトのオベリスク",
      why: "日の当たる風景の中の「黒い一点」とも書いた。",
    },
    {
      q: "ゴッホがこの絵を描いたとき、どこにいましたか。",
      a: "南フランス・サン＝レミの療養所",
      why: "そこでの1年に、糸杉やオリーブの絵を描いた。",
    },
    {
      q: "ゴッホがこの絵について手紙を書いた相手はだれですか。",
      a: "弟のテオ",
      why: "1889年7月2日の手紙で、夏の絵の最良の一つと書いた。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「糸杉のある麦畑」（日本語の作品ページ）",
      url: "https://www.metmuseum.org/ja/art/collection/search/436535",
    },
    {
      label:
        "メトロポリタン美術館「Wheat Field with Cypresses」（英語の作品ページと音声ガイド）",
      url: "https://www.metmuseum.org/en/art/collection/search/436535",
    },
  ],
  checkedAt: "2026-12-02",
};

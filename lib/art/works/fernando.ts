import type { ArtWork } from "../types";

// フェルナンド・サーカスの女曲馬師（トゥールーズ＝ロートレック）。基本データ・解説・来歴はシカゴ美術館の公式 API（artworks/16146）で確認（2026-12-02）。作品ページは読めなかった。
// 1887〜88年・油彩・カンヴァス・100.3×161.3cm・左下に「HT Lautrec」・ジョセフ・ウィンターボサム・コレクション（1925.523）・
// 解説：サーカスで、女曲馬師が馬の上に立ち、道化が持つ紙の輪をくぐろうとする緊張の瞬間・有名な団長ムッシュー・ロワイヤルの鞭で馬が速度を上げる・
// 紗とスパンコールのチュチュの曲馬師は、元サーカス芸人でモデル・画家のシュザンヌ・ヴァラドン（3年近く交際）をもとにしたかもしれない・曲馬師は団長にうなるようで、団長はにらみ返す・ルノワールのワルテンベルク姉妹の絵と同じモンマルトルのサーカス・
// 来歴：1888年ジョゼフ・オレールが自分のカフェ・コンセール「ムーラン・ルージュ」のために買い、1914年まで所有（1888年から常設展示）・1925年に美術館が購入。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3（moulinrouge.ts と同じ基準）。
// 画像は Wikimedia Commons（シカゴ美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const FERNANDO: ArtWork = {
  id: "fernando",
  group: "seiyo",
  title: "フェルナンド・サーカスの女曲馬師",
  artist: "アンリ・ド・トゥールーズ＝ロートレック",
  hitokoto:
    "輪をくぐる直前の、張りつめた一瞬。団長と曲馬師のにらみ合いを見てみよう。",
  data: [
    ["制作", "1887〜88年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦100.3×横161.3cm"],
    ["所蔵", "シカゴ美術館"],
  ],
  image: {
    src: "/media/art/fernando.jpg",
    width: 1400,
    height: 882,
    alt: "円形のサーカスの舞台。手前で鞭を持った団長が振り返り、右でチュチュの女性が灰色の馬に乗る。左端に道化の後ろ姿、奥に観客",
    credit: {
      via: "Wikimedia Commons（シカゴ美術館 オープンアクセス）",
      author: "アンリ・ド・トゥールーズ＝ロートレック",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Henri_de_Toulouse-Lautrec_-_Equestrienne_(At_the_Cirque_Fernando)_-_1925.523_-_Art_Institute_of_Chicago.jpg",
    },
  },
  official: {
    label: "シカゴ美術館「Equestrienne (At the Cirque Fernando)」",
    url: "https://www.artic.edu/artworks/16146",
  },
  points: [
    {
      title: "輪をくぐる直前",
      body: "女曲馬師が馬の上に立ち、道化の持つ紙の輪をくぐろうとする、その直前の張りつめた瞬間です。左端には、画面からはみ出すように道化の姿が描かれています。",
      kata: ["order", "comp"],
    },
    {
      title: "団長と曲馬師のにらみ合い",
      body: "鞭で馬の速度を上げているのは、有名な団長ムッシュー・ロワイヤル。曲馬師は団長にうなるような顔を向け、団長はにらみ返しています。2人の表情を見くらべましょう。",
      kata: ["words", "order"],
    },
    {
      title: "大きく傾いた舞台",
      body: "円形の舞台の縁が、画面を斜めに横切っています。団長は手前に大きく、馬は奥へ走り、観客は上のほうに小さく。思い切った配置で、サーカスの動きを伝えています。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "モデルはヴァラドン？",
      body: "紗とスパンコールのチュチュの曲馬師は、元サーカス芸人でモデル、のちに画家となったシュザンヌ・ヴァラドンがもとかもしれません。ロートレックは彼女と3年近く交際していました。",
    },
    {
      title: "ムーラン・ルージュに飾られた",
      body: "1888年、ジョゼフ・オレールがこの絵を買い、自分の店ムーラン・ルージュに飾りました。1914年まで店の持ち物でした。",
    },
    {
      title: "シカゴへ",
      body: "1925年、ジョセフ・ウィンターボサムの基金でシカゴ美術館が購入しました。同じサーカスは、ルノワールの絵にも描かれています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "傾いた舞台と、画面からはみ出す人物の大胆な配置",
    },
    { key: "技術", score: 4, why: "張りつめた瞬間の動きと表情をとらえる" },
    {
      key: "希少性",
      score: 4,
      why: "ロートレックのサーカスを描いた大きな油彩",
    },
    { key: "物語", score: 4, why: "ムーラン・ルージュに飾られた来歴" },
    { key: "影響", score: 4, why: "ムーラン・ルージュに長く飾られた" },
  ],
  price: {
    anchor: {
      title: "洗濯女",
      artist: "アンリ・ド・トゥールーズ＝ロートレック",
      sale: "2005年11月、クリスティーズ（ニューヨーク）",
      year: 2005,
      usd: 22_416_000,
      usdLabel: "約2,242万ドル",
      source: {
        label:
          "The Jerusalem Post「Auctions: Lautrec's laundrymaid tops $22m」（ロートレックの世界記録と報じた）",
        url: "https://www.jpost.com/Arts-and-Culture/Arts/Auctions-Lautrecs-laundrymaid-tops-22m",
      },
      rule: "① 同じ作者の作品。ロートレックの落札最高額（2005年時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響3",
      views: 52_331,
      viewsNote:
        "基準の作品の記事がないため、作者「アンリ・ド・トゥールーズ＝ロートレック」の記事でくらべた",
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
      id: "moulinrouge",
      text: "同じロートレック・同じシカゴ美術館。この絵が飾られた店ムーラン・ルージュを描いた絵です。",
    },
    {
      id: "parade",
      text: "同じころのパリのサーカスの見世物。点で描いたスーラと比べましょう。",
    },
  ],
  kata: ["order", "comp", "words", "style"],
  quiz: [
    {
      q: "鞭を持っている団長の名前は何ですか。",
      a: "ムッシュー・ロワイヤル",
      why: "有名な団長で、曲馬師とにらみ合っている。",
    },
    {
      q: "この絵を最初に買って、自分の店に飾ったのはだれですか。",
      a: "ジョゼフ・オレール（ムーラン・ルージュ）",
      why: "1888年から1914年まで所有した。",
    },
    {
      q: "曲馬師がこのあとくぐろうとしているものは何ですか。",
      a: "道化が持つ紙の輪",
      why: "その直前の瞬間が描かれている。",
    },
  ],
  sources: [
    {
      label: "シカゴ美術館 公式 API（artworks/16146、解説・来歴）",
      url: "https://api.artic.edu/api/v1/artworks/16146",
    },
    {
      label:
        "シカゴ美術館「Equestrienne (At the Cirque Fernando)」（作品ページ）",
      url: "https://www.artic.edu/artworks/16146",
    },
  ],
  checkedAt: "2026-12-02",
};

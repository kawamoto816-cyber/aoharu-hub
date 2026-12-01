import type { ArtWork } from "../types";

// グランド・ジャット島の日曜日の午後（スーラ）。基本データ・来歴・展示はシカゴ美術館の公式 API（artworks/27992、データは CC0）と作品ページで確認（2026-12-02）。
// 1884〜86年、縁取りは1888〜89年に追加・油彩・カンヴァス・207.5×308.1cm・Helen Birch Bartlett Memorial Collection（1926.224）・右下に署名・
// 解説欄（CC BY 4.0）の内容は言い換えて使った：セーヌ川沿いにあらゆる年齢・階層の人、近づくと補色の点と線に分かれる、多くの習作、2年後に戻って輪郭を強め人物を加えた（綱につながれたサル、遠くの新聞を持つ男）、
// 近代の暮らしの絵を古代ギリシャのフリーズのように、映画「フェリスはある朝突然に」・来歴：1900年に800フラン、1924年に約2万ドルでバートレット夫妻へ、1926年に寄贈・1886年にパリで展示。
// 画像は Wikimedia Commons（Google Arts & Culture、PD-Art）。推定価格は docs/art-price.md の規則。

export const JATTE: ArtWork = {
  id: "jatte",
  group: "seiyo",
  title: "グランド・ジャット島の日曜日の午後",
  artist: "ジョルジュ・スーラ",
  hitokoto:
    "近づくと、すべてが色の点になる。日曜日の川辺を、何万もの点で組み立てた大きな絵。",
  data: [
    ["制作", "1884〜1886年（縁取りは1888〜89年に追加）"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦207.5×横308.1cm"],
    ["所蔵", "シカゴ美術館"],
  ],
  image: {
    src: "/media/art/jatte.jpg",
    width: 1400,
    height: 932,
    alt: "日差しの中、川辺の芝生でくつろいだり歩いたりするたくさんの人々。右手前に日傘の女性と紳士、足元にサル",
    credit: {
      via: "Wikimedia Commons（Google Arts & Culture）",
      author: "ジョルジュ・スーラ",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Georges_Seurat_-_A_Sunday_on_La_Grande_Jatte_--_1884_-_Google_Art_Project.jpg",
    },
  },
  official: {
    label: "シカゴ美術館「A Sunday on La Grande Jatte — 1884」",
    url: "https://www.artic.edu/artworks/27992/a-sunday-on-la-grande-jatte-1884",
  },
  points: [
    {
      title: "近づくと点になる",
      body: "離れて見ると人や木の形。近づくと、すべてが補色どうしの小さな点や線に分かれます。この「点描」がスーラの描き方です。離れたり近づいたりして見てみましょう。",
      kata: ["color", "mat"],
    },
    {
      title: "止まった人々",
      body: "セーヌ川沿いに、あらゆる年齢・立場の人が集まっています。スーラは、いまの暮らしの絵を、古代ギリシャの神殿の浮き彫り（フリーズ）のように並べたいと考えました。",
      kata: ["comp", "style"],
    },
    {
      title: "あとから加えたもの",
      body: "描き始めて2年後、スーラは絵に戻って人物の輪郭を強め、新しい人物を加えました。綱につながれたサルのように目立つものも、遠くで新聞を持つ男のように気づきにくいものもあります。探してみましょう。",
      kata: ["order", "icon"],
    },
  ],
  stories: [
    {
      title: "映画の名場面",
      body: "アメリカ映画「フェリスはある朝突然に」では、登場人物のキャメロンが美術館でこの絵をじっと見つめる場面があります。",
    },
    {
      title: "800フランから",
      body: "スーラの死後、家族が持っていたこの絵は、1900年に800フランで買われました。1924年にシカゴのバートレット夫妻が約2万ドルで手に入れ、1926年に美術館に寄贈しました。",
    },
    {
      title: "絵の中の絵",
      body: "スーラは、この絵の前でモデルがポーズをとる「ポーズする女たち」も描いています。その小さい版は2022年、スーラの作品として最高の約1億4,920万ドルで落札されました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "色の点を並べて描く点描を、大きな絵で示した",
    },
    { key: "技術", score: 5, why: "幅3mの画面を、計算した色の点で埋める" },
    { key: "希少性", score: 4, why: "31歳で亡くなったスーラの代表作" },
    { key: "物語", score: 4, why: "2年後の描き足しと、映画の名場面" },
    {
      key: "影響",
      score: 5,
      why: "点描の代表作として広く知られる",
    },
  ],
  price: {
    anchor: {
      title: "ポーズする女たち（小さい版）",
      artist: "ジョルジュ・スーラ",
      sale: "2022年11月、クリスティーズ（ニューヨーク）",
      year: 2022,
      usd: 149_200_000,
      usdLabel: "約1億4,920万ドル（手数料こみ）",
      source: {
        label:
          "The Art Newspaper（2022年11月10日、Paul Allen コレクションの売却）・HENI「The Small Painting That Set Seurat's Auction Record」",
        url: "https://theartnewspaper.com/2022/11/10/paul-allen-evening-sale-christies-record-1-5-billion",
      },
      rule: "① 同じ作者の作品。スーラの落札最高額（2022年時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 32_485,
      viewsNote:
        "基準の作品の記事がないため、作者「ジョルジュ・スーラ」の記事でくらべた",
    },
    views: 39_667,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "starry",
      text: "同じころのフランスで、筆あとそのものを見せたゴッホ。点で描くスーラと、うずまく線で描くゴッホです。",
    },
    {
      id: "monalisa",
      text: "どちらも美術館の顔となった名画。1人の肖像と、たくさんの人の群像を比べましょう。",
    },
  ],
  kata: ["color", "mat", "comp", "order", "compare"],
  quiz: [
    {
      q: "色の小さな点を並べて描く、スーラの描き方を何といいますか。",
      a: "点描",
      why: "近づくと、補色どうしの点や線に分かれる。",
    },
    {
      q: "この絵を所蔵している美術館はどこですか。",
      a: "シカゴ美術館",
      why: "1926年に寄贈された。",
    },
    {
      q: "スーラが描き始めて2年後に加えたもので、右下の女性の足元にいる動物は何ですか。",
      a: "サル",
      why: "綱につながれている。",
    },
  ],
  sources: [
    {
      label: "シカゴ美術館「A Sunday on La Grande Jatte — 1884」（作品ページ）",
      url: "https://www.artic.edu/artworks/27992/a-sunday-on-la-grande-jatte-1884",
    },
    {
      label: "シカゴ美術館 公式 API（artworks/27992、来歴・展示歴）",
      url: "https://api.artic.edu/api/v1/artworks/27992",
    },
    {
      label:
        "HENI「The Small Painting That Set Seurat's Auction Record」（2022年）",
      url: "https://heni.com/news/article/georges-seurat-les-poseuses-ensemble-petite-version-2022-11-09",
    },
  ],
  checkedAt: "2026-12-02",
};

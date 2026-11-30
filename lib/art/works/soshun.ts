import type { ArtWork } from "../types";

// 早春図（郭熙）。基本データは國立故宮博物院のページで確認（2026-12-01）。
// 「三遠」は郭熙の画論『林泉高致』の考え方（台湾の大学の論文で確認）。この絵に三つがそろうかは、見方の例として書く。

export const SOSHUN: ArtWork = {
  id: "soshun",
  group: "sekai",
  title: "早春図",
  reading: "そうしゅんず",
  artist: "郭熙（北宋）",
  hitokoto:
    "見上げる・のぞきこむ・見わたす。いくつもの視点を一枚に重ねた山水画。",
  data: [
    ["制作", "1072年（北宋）"],
    ["形", "掛軸"],
    ["材料", "絹本墨画淡彩（絹に墨と淡い色）"],
    ["大きさ", "縦158.3×横108.1cm"],
    ["所蔵", "國立故宮博物院（台北）"],
  ],
  image: {
    src: "/media/art/soshun.jpg",
    width: 825,
    height: 1200,
    alt: "縦長の画面に、うねりながら積み上がる山々と、霧、松、小さな建物や人が墨で描かれている",
    credit: {
      via: "Wikimedia Commons",
      author: "郭熙",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Guo_Xi_-_Early_Spring_(large).jpg",
    },
  },
  official: {
    label: "國立故宮博物院「Early Spring」",
    url: "https://theme.npm.edu.tw/exh104/npmforfun/en/Selection/Selection3.html",
  },
  points: [
    {
      title: "三つの遠さ（三遠）",
      body: "郭熙は画論『林泉高致』で、山を下から見上げる「高遠」、手前から奥をのぞく「深遠」、近くから遠くを見わたす「平遠」を説きました。この絵の中で、三つの見え方を探してみましょう。",
      kata: ["comp", "order"],
    },
    {
      title: "S字に積みあがる山",
      body: "山は下から上へ、S字にうねりながら積みあがります。目が下から上へ、ゆっくり登っていきます。",
      kata: ["comp", "order"],
    },
    {
      title: "小さな人を探す",
      body: "山の中に、旅人や舟、建物が小さく描かれています。人の小ささが、自然の大きさを感じさせます。",
      kata: ["order", "sym"],
    },
  ],
  stories: [
    {
      title: "宮廷の画家",
      body: "郭熙（1023〜1085年ごろ）は北宋の宮廷で活躍した画家です。この絵の表現は、郭熙の絵についての考えをまとめた『林泉高致』の内容と重なると紹介されています。",
    },
    {
      title: "あとから書きこまれた詩",
      body: "画面の右上の詩は、清の乾隆帝が1759年に書き加えたものです。中国の名画には、のちの持ち主が詩や印を加えていくことがよくあります。",
    },
    {
      title: "日本の水墨画へ",
      body: "中国の山水画は、室町時代の日本の水墨画に大きな影響を与えました。墨の濃淡で奥行きを出す考え方は、松林図屏風にも通じます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "いくつもの視点を一枚にまとめる山水画の型",
    },
    {
      key: "技術",
      score: 5,
      why: "墨の濃淡と筆づかいで、岩・霧・木を描き分ける",
    },
    { key: "希少性", score: 5, why: "制作年が分かる北宋の山水画として貴重" },
    { key: "物語", score: 3, why: "乾隆帝の詩など、持ち主の歴史が画面に残る" },
    { key: "影響", score: 5, why: "東アジアの山水画の手本として受けつがれた" },
  ],
  price: {
    anchor: {
      title: "木石図",
      artist: "蘇軾（北宋）",
      sale: "2018年11月、クリスティーズ（香港）。4億6,360万香港ドル",
      year: 2018,
      usd: 59_200_000,
      usdLabel: "約5,920万ドル（報道のドル換算）",
      source: {
        label:
          "PR Newswire「Rare piece of artwork by Su Shi auctioned for US$59.2M」",
        url: "https://prnewswire.com/news-releases/rare-piece-of-artwork-by-su-shi-auctioned-for-us59-2m-300770903.html",
      },
      rule: "② 同じ時代（北宋）・同じ分野（中国の絵画）の落札記録。郭熙の作品の落札記録は見つからなかった",
      scoreTotal: 20,
      scoreWhy: "革新性4・技術3・希少性5・物語4・影響4",
      views: 70_629,
      viewsNote:
        "「木石図」の記事がないため、作者どうし（この作品は郭熙 6,393、基準は蘇軾）の記事でくらべた",
    },
    views: 6_393,
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "shorin",
      text: "墨で奥行きを出す二つの名作。郭熙は山の重なり、等伯は霧の余白。",
    },
  ],
  kata: ["comp", "order", "sym", "compare"],
  quiz: [
    {
      q: "郭熙が説いた、山の見え方の三つの「遠さ」をまとめて何といいますか。",
      a: "三遠（高遠・深遠・平遠）",
      why: "画論『林泉高致』で説かれた。",
    },
    {
      q: "早春図は、どの時代の中国で描かれましたか。",
      a: "北宋（1072年）",
      why: "宮廷画家だった郭熙の作品。",
    },
    {
      q: "早春図の右上の詩は、だれがいつ書き加えたものですか。",
      a: "清の乾隆帝が1759年に",
      why: "のちの持ち主が詩や印を加えることがよくある。",
    },
  ],
  related: [
    { label: "中学美術：水墨画", href: "/learn/lecture/j-art-suibokuga" },
    { label: "中学美術：遠近法", href: "/learn/lecture/j-art-enkinho" },
  ],
  sources: [
    {
      label: "National Palace Museum「Early Spring」（Guo Xi, Song dynasty）",
      url: "https://theme.npm.edu.tw/exh104/npmforfun/en/Selection/Selection3.html",
    },
    {
      label:
        "楊敦堯「從郭熙《林泉高致》觀看北宋山水畫的『真景』閱讀」（國立臺灣藝術大學『書畫藝術學刊』第25輯・三遠）",
      url: "https://cart.ntua.edu.tw/uploads/root/%E6%88%90%E6%9E%9C%E7%99%BC%E8%A1%A8/%E5%87%BA%E7%89%88%E5%88%8A%E7%89%A9/%E6%9B%B8%E7%95%AB%E8%97%9D%E8%A1%93%E5%AD%B8%E5%88%8A/%E7%AC%AC%E4%BA%8C%E5%8D%81%E4%BA%94%E8%BC%AF/",
    },
    {
      label: "Wikipedia「Early Spring (painting)」（1072年・乾隆帝の詩）",
      url: "https://en.wikipedia.org/wiki/Early_Spring_(painting)",
    },
  ],
  checkedAt: "2026-12-01",
};

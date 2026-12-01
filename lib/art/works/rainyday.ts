import type { ArtWork } from "../types";

// パリの通り、雨（カイユボット）。基本データ・解説・来歴・展示歴はシカゴ美術館の公式 API（artworks/20684）と作品ページで確認（2026-12-02）。
// 1877年・油彩・カンヴァス・212.2×276.2cm・1964年取得（1964.336）・左下に署名と1877・カイユボットの最大で最も野心的な作品・
// 自宅から少し歩いた、サン＝ラザール駅のすぐ近くの交差点・少年時代にこの近くで育ち、オスマンのパリ改造で道が変わった・印象派と同じ近代都市の主題を写実的に・
// 大胆な切り取りは写真の影響の可能性、手前の2人がこちらへ歩いてくる、背景の人物も一人ひとり配置・雨は雨粒ではなく折りたたみ傘と濡れた石畳の映り込みで表す・
// 1877年4月の第3回印象派展に出品（展覧会は主にカイユボットが企画）・スーラの「グランド・ジャット」の先駆けとされる。
// 画像は Wikimedia Commons（Google Art Project、PD-Art）。推定価格は docs/art-price.md の規則。

export const RAINYDAY: ArtWork = {
  id: "rainyday",
  group: "seiyo",
  title: "パリの通り、雨",
  artist: "ギュスターヴ・カイユボット",
  hitokoto:
    "雨の石畳に、傘の行きかう交差点。生まれ変わったばかりのパリを、写真のように切り取った大きな絵。",
  data: [
    ["制作", "1877年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦212.2×横276.2cm"],
    ["所蔵", "シカゴ美術館"],
  ],
  image: {
    src: "/media/art/rainyday.jpg",
    width: 1400,
    height: 1060,
    alt: "雨のパリの交差点。濡れた石畳を傘をさした人々が歩き、右手前に傘をさした男女が並ぶ。中央に緑の街灯",
    credit: {
      via: "Wikimedia Commons（Google Art Project）",
      author: "ギュスターヴ・カイユボット",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Gustave_Caillebotte_-_Paris_Street;_Rainy_Day_-_Google_Art_Project.jpg",
    },
  },
  official: {
    label: "シカゴ美術館「Paris Street; Rainy Day」",
    url: "https://www.artic.edu/artworks/20684/paris-street-rainy-day",
  },
  points: [
    {
      title: "雨粒は描いていない",
      body: "雨の日の絵なのに、雨粒は描かれていません。当時広まった折りたたみの傘と、濡れた石畳の映りこみだけで、雨を感じさせています。",
      kata: ["light", "mat"],
    },
    {
      title: "写真のような切り取り",
      body: "右手前の男女は、何かに気をとられながら、こちらへ歩いてくるように見えます。画面の端で人物が切れる大胆な切り取り方は、写真の影響かもしれないと考えられています。",
      kata: ["comp", "style"],
    },
    {
      title: "配置された人々",
      body: "奥を歩く人々も、一人ひとり慎重に置かれています。手前から奥へ、人の動きを順に追ってみましょう。",
      kata: ["order", "comp"],
    },
  ],
  stories: [
    {
      title: "生まれ変わった街",
      body: "描かれたのは、サン＝ラザール駅のすぐ近くの交差点。カイユボットが少年時代を過ごしたころは細い曲がった道でしたが、オスマンのパリ大改造で道が敷き直され、建物が取り壊されました。",
    },
    {
      title: "印象派展の主役",
      body: "1877年の第3回印象派展に出品され、展覧会の中心となる作品でした。この展覧会は、主にカイユボット自身が企画したものです。",
    },
    {
      title: "シカゴへ",
      body: "カイユボットの死後は家族が持ち、1954年に売られたのち、1964年にシカゴ美術館が手に入れました。カイユボットの印象派への貢献が広く知られるより前のことです。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "近代の都市を、写真のような切り取りで描いた",
    },
    {
      key: "技術",
      score: 5,
      why: "2mをこえる画面に、街と人を正確に組み立てる",
    },
    { key: "希少性", score: 4, why: "カイユボットの最大の作品" },
    { key: "物語", score: 4, why: "パリ大改造と、自ら企画した印象派展" },
    {
      key: "影響",
      score: 4,
      why: "スーラの大作の先駆けとされる",
    },
  ],
  price: {
    anchor: {
      title: "窓辺の若い男",
      artist: "ギュスターヴ・カイユボット",
      sale: "2021年11月、クリスティーズ（ニューヨーク）",
      year: 2021,
      usd: 53_000_000,
      usdLabel: "約5,300万ドル（手数料こみ）",
      source: {
        label:
          "The Art Newspaper（2021年11月17日。ゲッティ美術館が購入、カイユボットの落札最高額）",
        url: "https://www.theartnewspaper.com/2021/11/17/getty-acquires-caillebotte-christies-53m",
      },
      rule: "① 同じ作者の作品。カイユボットの落札最高額（2021年時点）",
      scoreTotal: 19,
      scoreWhy: "革新性4・技術4・希少性4・物語4・影響3",
      views: 16_493,
      viewsNote:
        "基準の作品の記事がないため、作者「ギュスターヴ・カイユボット」の記事でくらべた",
    },
    views: 3_193,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "jatte",
      text: "同じシカゴ美術館の大作。カイユボットの絵は、スーラの「グランド・ジャット」の先駆けとされます。",
    },
    {
      id: "impression",
      text: "どちらも印象派展に出た絵。靄をすばやく描いたモネと、街を細かく組み立てたカイユボットです。",
    },
  ],
  kata: ["light", "mat", "comp", "style", "order"],
  quiz: [
    {
      q: "この絵で、雨はどうやって表されていますか。",
      a: "傘と、濡れた石畳の映りこみで",
      why: "雨粒そのものは描かれていない。",
    },
    {
      q: "この絵が出品された、1877年の展覧会は何ですか。",
      a: "第3回印象派展",
      why: "主にカイユボット自身が企画した。",
    },
    {
      q: "描かれた交差点の近くにある、パリの駅はどこですか。",
      a: "サン＝ラザール駅",
      why: "カイユボットが少年時代を過ごした地区の近く。",
    },
  ],
  sources: [
    {
      label: "シカゴ美術館「Paris Street; Rainy Day」（作品ページ）",
      url: "https://www.artic.edu/artworks/20684/paris-street-rainy-day",
    },
    {
      label: "シカゴ美術館 公式 API（artworks/20684）",
      url: "https://api.artic.edu/api/v1/artworks/20684",
    },
    {
      label:
        "HENI「The Portrait That Set Gustave Caillebotte's Auction Record」（2021年）",
      url: "https://heni.com/news/article/gustave-caillebotte-jeune-homme-a-sa-fenetre-2021-11-11",
    },
  ],
  checkedAt: "2026-12-02",
};

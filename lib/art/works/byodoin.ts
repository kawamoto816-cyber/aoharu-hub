import type { ArtWork } from "../types";

// 阿弥陀如来坐像（平等院鳳凰堂・定朝）。作者・年・像高・寄木造・定朝様・雲中供養菩薩・天蓋は平等院の公式サイト（彫刻・歴史のページ）、
// ヒノキと漆箔の仕上げは観光庁の多言語解説文で確認（2026-12-01）。
// 内部拝観のしかたは今回の資料で確かめられなかったので書かない。
// 画像は Wikimedia Commons（1910年刊『Japanese Temples and Their Treasures』の写真、PD-old-100）。12/2 に追加。

export const BYODOIN: ArtWork = {
  id: "byodoin",
  group: "kokuho",
  title: "阿弥陀如来坐像（平等院鳳凰堂）",
  reading: "あみだにょらいざぞう",
  artist: "定朝",
  kokuho: true,
  hitokoto:
    "「仏像のお手本」とたたえられた金色の阿弥陀。定朝の作と確かに分かる、ただ1つの像。",
  data: [
    ["時代", "平安時代後期・1053年（天喜元）"],
    ["形", "坐像 1軀"],
    ["材料", "木造（ヒノキの寄木造）、漆箔"],
    ["大きさ", "像高277.2cm（丈六）"],
    ["所蔵", "平等院（京都府宇治市。鳳凰堂に安置）"],
  ],
  image: {
    src: "/media/art/byodoin.jpg",
    width: 984,
    height: 1200,
    alt: "雲のような模様の大きな光背を背に、手を組んで座る阿弥陀如来の白黒写真",
    note: "1910年の本に載った写真",
    credit: {
      via: "Wikimedia Commons",
      author:
        "作者不明（『Japanese Temples and Their Treasures』審美書院、1910年）",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:%E3%80%8EJapanese_Temples_and_Their_Treasures%E3%80%8F%E5%AE%9A%E6%9C%9D%E3%80%8A%E9%98%BF%E5%BC%A5%E9%99%80%E5%A6%82%E6%9D%A5%E5%9D%90%E5%83%8F%E3%80%8B1053%E5%B9%B4%E3%80%81%E5%B9%B3%E5%AE%89%E6%99%82%E4%BB%A3%E3%80%81%E5%B9%B3%E7%AD%89%E9%99%A2%EF%BC%88%E9%B3%B3%E5%87%B0%E5%A0%82%E6%89%80%E5%9C%A8%EF%BC%89%E3%80%81%E4%BA%AC%E9%83%BD.jpg",
    },
  },
  official: {
    label: "平等院「彫刻（阿弥陀如来坐像）」",
    url: "https://www.byodoin.or.jp/learn/sculpture/",
  },
  points: [
    {
      title: "寄木造の完成形",
      body: "いくつものヒノキの部材を組み合わせて1体をつくる寄木造。継ぎ目に漆を塗って金箔を貼り、金色に仕上げています。日本で生まれたこの技法の、完成した姿とされます。",
      kata: ["mat", "butsuzo"],
    },
    {
      title: "「仏の本様」",
      body: "定朝のつくり方は「定朝様」とよばれ、「仏の本様」、つまり仏像のお手本としてたたえられました。その後の仏像づくりの基準になりました。",
      kata: ["style", "butsuzo"],
    },
    {
      title: "まわりを舞う52の菩薩",
      body: "阿弥陀のまわりの壁の上の方には、「雲中供養菩薩」が52体かけられています（5体は僧の姿）。頭上には、中央に大きな鏡をはめた天蓋（国宝）。",
      kata: ["place", "comp"],
    },
  ],
  stories: [
    {
      title: "末法の年に開かれた寺",
      body: "1052年、関白・藤原頼通は、父の道長から受けついだ別荘を寺に改め、平等院を開きました。この年は、仏の教えがおとろえる「末法」の最初の年にあたるとされていました。",
    },
    {
      title: "1年後に、阿弥陀堂と阿弥陀",
      body: "翌1053年、阿弥陀堂（いまの鳳凰堂）が建ち、この阿弥陀如来坐像が納められました。まわりの雲中供養菩薩も、同じ年に定朝の工房でつくられたものです。",
    },
    {
      title: "定朝の、ただ1つの確かな作品",
      body: "定朝は日本の仏師を代表する人物ですが、定朝の作と確かに分かる像で残っているのは、この阿弥陀如来坐像だけです。2003〜2007年に、像と天蓋の大きな修理が行われました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "寄木造を完成させ、仏像のお手本となる姿を生んだ",
    },
    { key: "技術", score: 5, why: "部材を組み、丈六の大きさを金色に仕上げる" },
    {
      key: "希少性",
      score: 5,
      why: "定朝の確かな作品として、ただ1つ残る",
    },
    {
      key: "物語",
      score: 4,
      why: "末法の不安と藤原頼通、鳳凰堂とともに伝わる",
    },
    {
      key: "影響",
      score: 5,
      why: "「仏の本様」として、その後の仏像の基準になった",
    },
  ],
  price: {
    anchor: {
      title: "大日如来坐像",
      artist: "運慶（とされる）",
      sale: "2008年3月、クリスティーズ（ニューヨーク）",
      year: 2008,
      usd: 14_377_000,
      usdLabel: "約1,438万ドル（手数料こみ）",
      source: {
        label:
          "The Art Wolf「Dainichi Nyorai sold」（2008年3月20日。日本美術の落札記録と報じた）",
        url: "https://theartwolf.com/news/dainichi-nyorai-sold/",
      },
      rule: "③ 同じ時代（平安〜鎌倉）の日本の美術の落札記録。定朝の作品の落札記録はなく（確かな作はこの像だけ）、仏像の落札記録として運慶とされる大日如来坐像を使う",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この像だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "niou",
      text: "どちらも寄木造の大きな像。平安の阿弥陀と、鎌倉の仁王です。表情のちがいを比べましょう。",
    },
    {
      id: "ashura",
      text: "奈良時代の乾漆の阿修羅と、平安時代の寄木の阿弥陀。技法と表情を比べましょう。",
    },
  ],
  kata: ["butsuzo", "mat", "style", "place", "compare"],
  quiz: [
    {
      q: "平等院鳳凰堂の阿弥陀如来坐像をつくった仏師はだれですか。",
      a: "定朝",
      why: "定朝の作と確かに分かる、ただ1つ残る像。",
    },
    {
      q: "いくつもの木の部材を組み合わせて1体の像をつくる技法を何といいますか。",
      a: "寄木造",
      why: "この像は、日本で生まれた寄木造の完成した姿とされる。",
    },
    {
      q: "平等院を開いたのはだれですか。",
      a: "藤原頼通",
      why: "1052年、父・道長から受けついだ別荘を寺に改めた。",
    },
  ],
  related: [
    {
      label: "中学美術：縄文・古墳の造形と仏像",
      href: "/learn/lecture/j-art-jomon-butsuzo",
    },
  ],
  sources: [
    {
      label: "平等院「彫刻」",
      url: "https://www.byodoin.or.jp/learn/sculpture/",
    },
    {
      label: "平等院「古今平等院（歴史）」",
      url: "https://www.byodoin.or.jp/learn/history/",
    },
    {
      label: "観光庁 多言語解説文データベース「阿弥陀如来坐像」",
      url: "https://www.mlit.go.jp/tagengo-db/common/001553420.pdf",
    },
  ],
  checkedAt: "2026-12-01",
};

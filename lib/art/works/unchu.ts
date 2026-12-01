import type { ArtWork } from "../types";

// 平等院 雲中供養菩薩像（鳳凰堂・鳳翔館）。ヒノキの52体・阿弥陀堂の内壁で阿弥陀如来のまわりに浮かぶように飾る・菩薩は阿弥陀の来迎に同行する・
// 28体が笛やシンバルなどの楽器を奏で、ほかに天蓋を持つもの、蓮台に座るもの、踊るもの、合掌するもの・すべて雲と薄布が後ろになびく・
// 定朝の率いる工房が彫刻・彩色・漆・金箔・後から加えたブロンズの光背・26体の原像は博物館、阿弥陀堂にはレプリカと残りの原像・
// 南26号の彩色復元レプリカ（割矧造）・南21号 竹のハーモニカ（笙）、北24号 太鼓、北12号 銅鑼、北2号と北16号 琵琶・楽器の多くは奈良時代に大陸から伝来・藤原頼通の注文、
// は観光庁 多言語解説文DB（平等院、R1-00388・R1-00394・R1-00395）で確認（2026-12-02）。1053年・5体は僧の姿は byodoin.ts と同じく平等院の公式サイトによる。
// 画像は Wikimedia Commons（Daderot 撮影、2018年 東京国立博物館の展示、CC0）。推定価格は docs/art-price.md の規則。

export const UNCHU: ArtWork = {
  id: "unchu",
  group: "kokuho",
  title: "平等院 雲中供養菩薩像",
  reading: "びょうどういん うんちゅうくようぼさつぞう",
  artist: "定朝の工房",
  kokuho: true,
  hitokoto:
    "雲に乗って、笛を吹き、太鼓を打ち、踊る。阿弥陀のまわりを舞う、52体の菩薩たち。",
  data: [
    ["時代", "平安時代後期（1053年）"],
    ["形", "52体（壁にかける浮き彫り風の像）"],
    ["材料", "木造（ヒノキ）、もとは彩色・漆・金箔"],
    ["所蔵", "平等院（京都府宇治市、鳳凰堂と博物館）"],
  ],
  image: {
    src: "/media/art/unchu.jpg",
    width: 874,
    height: 1200,
    alt: "うずまく雲の上に座り、片手に丸い玉を持つ、僧の姿の木の像",
    note: "僧の姿の1体（2018年、東京国立博物館での展示）",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Attendant_Bodhisattva_on_a_Cloud,_from_Byodoin,_Kyoto,_Japan,_Heian_period,_dated_1053_AD,_wood,_polychromy_-_Tokyo_National_Museum_-_Ueno_Park,_Tokyo,_Japan_-_DSC08660.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「雲中供養菩薩像」（平等院）",
    url: "https://www.mlit.go.jp/tagengo-db/R1-00388.html",
  },
  points: [
    {
      title: "空の音楽隊",
      body: "52体のうち28体が楽器を演奏しています。竹の笙を吹く南21号、太鼓を打つ北24号、銅鑼を鳴らす北12号、琵琶を弾く北2号と北16号。どの楽器か当ててみましょう。",
      kata: ["icon", "words"],
    },
    {
      title: "なびく雲",
      body: "どの像も、細い雲や薄い布を後ろになびかせています。止まっている木の像なのに、空を飛んでいるように見えるのはなぜか、考えてみましょう。",
      kata: ["style", "light"],
    },
    {
      title: "ひとりひとり違う",
      body: "楽器のほかに、天蓋をかかげるもの、蓮の台に座るもの、踊るもの、手を合わせるものがいます。僧の姿をした像もあります。お気に入りの1体を探しましょう。",
      kata: ["compare", "order"],
    },
  ],
  stories: [
    {
      title: "迎えに来る菩薩たち",
      body: "浄土の教えでは、人が亡くなるとき、阿弥陀如来が菩薩たちを連れて西の極楽浄土から迎えに来るとされます。雲中供養菩薩は、その菩薩たちの姿です。",
    },
    {
      title: "千年前の色",
      body: "いまは木の色ですが、もとは色が塗られ、漆と金箔で仕上げられていました。平等院は南26号を当時の色で再現したレプリカをつくり、博物館で見せています。",
    },
    {
      title: "大陸から来た楽器",
      body: "琵琶のように、菩薩たちが持つ楽器の多くは、奈良時代に仏教とともに大陸から伝わったものです。藤原頼通が像をつくらせたころには、日本の音楽にすっかりとけこんでいました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "菩薩の群れを、壁に浮かぶ雲の上の像にした",
    },
    { key: "技術", score: 5, why: "52体の動きと雲を、ヒノキで彫り分ける" },
    { key: "希少性", score: 5, why: "定朝の工房の作とされる群像で、国宝" },
    { key: "物語", score: 4, why: "楽器を奏でる来迎の菩薩と、復元された色" },
    {
      key: "影響",
      score: 3,
      why: "平等院の顔として広く知られる",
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
      rule: "② 同じ分野（日本の木彫の仏像）の落札記録。平安時代の仏像で、出典のある落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・寺の所蔵品として、来歴がはっきりしている",
    },
    quantity: {
      value: 52,
      why: "基準は1体の仏像。雲中供養菩薩は52体の組なので52倍",
    },
  },
  compare: [
    {
      id: "byodoin",
      text: "菩薩たちがまわりを舞う、鳳凰堂の本尊。同じ定朝の工房の作で、同じ年に納められました。",
    },
    {
      id: "hayaraigo",
      text: "阿弥陀と菩薩たちが迎えに来る場面を、絵で描いた国宝。彫刻と絵を比べましょう。",
    },
  ],
  kata: ["icon", "words", "style", "compare", "order"],
  quiz: [
    {
      q: "平等院の雲中供養菩薩は全部で何体ですか。",
      a: "52体",
      why: "そのうち28体が楽器を演奏している。",
    },
    {
      q: "雲中供養菩薩をつくった工房を率いた仏師はだれですか。",
      a: "定朝",
      why: "本尊の阿弥陀如来坐像も定朝の作。",
    },
    {
      q: "雲中供養菩薩をつくらせた貴族はだれですか。",
      a: "藤原頼通",
      why: "平安時代後期に、鳳凰堂と中の像をつくらせた。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「雲中供養菩薩像」（平等院）",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00388.html",
    },
    {
      label:
        "観光庁 多言語解説文データベース「雲中供養菩薩が手にもつ楽器についての説明」（平等院）",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00394.html",
    },
    {
      label: "観光庁 多言語解説文データベース「雲中供養菩薩 南26号」（平等院）",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00395.html",
    },
  ],
  checkedAt: "2026-12-02",
};

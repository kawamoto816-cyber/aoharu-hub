import type { ArtWork } from "../types";

// 天燈鬼・龍燈鬼立像（興福寺）。1215年・龍燈鬼は運慶の息子 康弁の作、天燈鬼は康弁の作か定かでないが同時代の慶派の作・
// もとは西金堂の須弥壇に安置・ふつうは四天王に踏まれる邪鬼が、仏教に帰依した者として仏のために燈籠を持つ・天燈鬼は左肩の燈籠を左手で支える・
// 玉眼、水晶の牙、銅板を切り抜いた眉、龍の背びれは動物の皮は、観光庁 多言語解説文データベース（R1-00237）。
// 檜の寄木造で内部は空洞・龍燈鬼は頭上に燈籠、首に巻いた龍が右肩から顔を出し、右手で龍の尾をつかむ・龍燈鬼 像高77.8cm・
// 1717年の火災後の記録に、像内に「運慶の三男・康弁が1215年に制作」とする書き付けがあった・天燈鬼は朱、龍燈鬼は緑の彩色・おどけた表情は nippon.com（2024年）で確認（2026-12-02）。
// 画像は Wikimedia Commons（1933年刊、奈良帝室博物館の写真。PD-Japan-oldphoto）。推定価格は docs/art-price.md の規則。

export const TENTO: ArtWork = {
  id: "tento",
  group: "kokuho",
  title: "天燈鬼・龍燈鬼立像",
  reading: "てんとうき・りゅうとうきりゅうぞう",
  artist: "康弁（龍燈鬼）ほか",
  kokuho: true,
  hitokoto:
    "いつもは仏に踏まれている小鬼が、主役になった。燈籠をかつぐ鬼と、頭にのせる鬼。運慶の息子による、ユーモラスな2体。",
  data: [
    ["時代", "鎌倉時代・1215年"],
    ["形", "立像 2軀"],
    ["材料", "木造（檜の寄木造）、彩色、玉眼"],
    ["大きさ", "龍燈鬼 像高77.8cm"],
    ["所蔵", "興福寺（奈良）"],
  ],
  image: {
    src: "/media/art/tento.jpg",
    width: 1400,
    height: 1043,
    alt: "左は、左肩に燈籠をかついで身をよじる鬼。右は、頭の上に燈籠をのせ、体に龍を巻きつけて立つ鬼。どちらも白黒写真",
    note: "左が天燈鬼、右が龍燈鬼（1933年の本に載った写真を左右に並べた）",
    credit: {
      via: "Wikimedia Commons",
      author: "奈良帝室博物館（1933年刊）",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:Tentoki_Kofukuji.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「木造天燈鬼・龍燈鬼立像」",
    url: "https://www.mlit.go.jp/tagengo-db/R1-00237.html",
  },
  points: [
    {
      title: "踏まれる鬼から、主役へ",
      body: "邪鬼は、ふつうは四天王などに踏みつけられる存在です。ここでは仏教に帰依した者として、仏のために燈籠を持つ主役になっています。",
      kata: ["icon", "words"],
    },
    {
      title: "かつぐ鬼と、のせる鬼",
      body: "天燈鬼は左肩の燈籠を左手で支え、龍燈鬼は頭の上に燈籠をのせています。龍燈鬼は首に龍を巻き、右手で龍の尾をつかんでいます。2体のポーズを見くらべましょう。",
      kata: ["compare", "order"],
    },
    {
      title: "本物の素材で",
      body: "目には水晶をはめこむ玉眼、牙も水晶、眉は銅板を切り抜いたもの、龍の背びれには動物の皮。さまざまな素材で、生きているような迫力を出しています。",
      kata: ["mat", "kogei"],
    },
  ],
  stories: [
    {
      title: "像の中のメモ",
      body: "1717年の火事のあとの記録に、像の中に「運慶の三男・康弁が1215年に造った」という書き付けがあったと残されています。",
    },
    {
      title: "赤い鬼と緑の鬼",
      body: "天燈鬼は朱、龍燈鬼は緑に塗られています。おどけた表情も見どころです。",
    },
    {
      title: "もとの場所",
      body: "2体はもともと、興福寺の西金堂の須弥壇に安置されていました。天燈鬼は康弁の作かどうか定かではありませんが、同じ時代の慶派の作と考えられています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "脇役の邪鬼を、独立した主役の像にした",
    },
    { key: "技術", score: 5, why: "寄木造と玉眼、水晶や銅や皮の素材づかい" },
    { key: "希少性", score: 5, why: "運慶の息子の作が分かる慶派の国宝" },
    { key: "物語", score: 4, why: "像の中の書き付けと、ユーモラスな姿" },
    {
      key: "影響",
      score: 4,
      why: "鎌倉彫刻の名品として広く親しまれている",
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
      rule: "② 同じ時代・同じ分野（鎌倉時代の慶派の木彫）の落札記録。作者の康弁は運慶の息子",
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
      value: 2,
      why: "基準は1体の像。天燈鬼と龍燈鬼の2体なので2倍",
    },
  },
  compare: [
    {
      id: "niou",
      text: "運慶たち慶派の国宝。8m をこえる金剛力士と、80cm ほどの小さな鬼。大きさのちがう迫力を比べましょう。",
    },
    {
      id: "ashura",
      text: "同じ興福寺の国宝。奈良時代の静かな阿修羅と、鎌倉時代の動きのある鬼です。",
    },
  ],
  kata: ["icon", "words", "compare", "mat", "kogei"],
  quiz: [
    {
      q: "龍燈鬼を造ったとされる仏師はだれですか。",
      a: "康弁（運慶の息子）",
      why: "1215年に造ったと、像の中の書き付けにあったと記録されている。",
    },
    {
      q: "ふつうは四天王に踏まれている小鬼を何といいますか。",
      a: "邪鬼",
      why: "天燈鬼・龍燈鬼は、邪鬼が主役になった像。",
    },
    {
      q: "水晶を目にはめこむ技法を何といいますか。",
      a: "玉眼",
      why: "天燈鬼・龍燈鬼の目は玉眼。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「木造天燈鬼・龍燈鬼立像」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00237.html",
    },
    {
      label: "nippon.com「龍燈鬼立像」（2024年）",
      url: "https://www.nippon.com/ja/japan-topics/b10919/",
    },
    {
      label: "Wikimedia Commons「Ryutoki Kofukuji.jpg」（龍燈鬼の画像）",
      url: "https://commons.wikimedia.org/wiki/File:Ryutoki_Kofukuji.jpg",
    },
  ],
  checkedAt: "2026-12-02",
};

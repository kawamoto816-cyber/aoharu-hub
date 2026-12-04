import type { KyotoSpot } from "../types";

// 寂光院（京都市左京区大原草生町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は国土交通省（観光庁）の多言語解説文データベース（旧本尊と新本尊／千年姫小松／諸行無常の鐘）、ニッポン旅マガジンで確かめた（2026-12-04）。
// 公式サイトの URL は確かめられなかったので、official は観光庁の多言語解説文。
// 建礼門院が亡くなった年と年齢は、資料どうしで合わない（36歳／58歳、1214年）ので書かない。
// 出家したあとの名前も資料でちがう（建礼門院／直如覚）ので書かない。2000年の火事の原因も書き方が分かれるので書かない。
// 後白河は資料で「上皇」とも「法皇」とも書かれる。『平家物語』の段の名前「大原御幸」と旅マガジンにあわせて「法皇」と書く。
// 天台宗の尼寺、大原西陵、御庵室跡、汀の池、もとの本堂を建て直した人（淀殿の命で片桐且元）は、旅マガジンだけに書かれている。
// 雪見灯籠・四方正面の池・茶室・しば漬け・紅葉は、読めた資料にないので書かない。拝観料・時間は書かない。

export const JAKKOIN: KyotoSpot = {
  id: "jakkoin",
  kind: "tera",
  name: "寂光院",
  reading: "じゃっこういん",
  hitokoto:
    "大原の里の奥にある尼寺。壇ノ浦でほろびた平家の生きのこり、建礼門院が、わが子と一門のためにいのりつづけた場所。",
  data: [
    ["はじまり", "594年、聖徳太子が父の用明天皇をとむらうために建てたと伝わる"],
    ["宗派", "天台宗の尼寺"],
    ["本尊", "地蔵菩薩"],
    [
      "建礼門院",
      "平清盛の娘で、高倉天皇のきさき、安徳天皇の母。1185年にここへ入った",
    ],
    ["本堂", "2000年の火事で焼け、2005年（平成17年）に建て直された"],
    ["場所", "京都市左京区大原草生町"],
  ],
  image: {
    src: "/media/kyoto/jakkoin.jpg",
    width: 1280,
    height: 960,
    alt: "緑の木立の中に立つ、反りのある屋根の小さな本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Suikotei",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Jakkoin_Hondo_2019.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「寂光院 旧本尊と新本尊」",
    url: "https://www.mlit.go.jp/tagengo-db/R1-01645.html",
  },
  tour: [
    {
      src: "/media/kyoto/jakkoin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石段の上に立つ、黄色い土べいのついた小さな門。門のむこうにお堂が見える",
      caption: "石段の上の門",
      credit: {
        via: "Wikimedia Commons",
        author: "Suikotei",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:Jakkoin_(Ohara).jpg",
      },
    },
    {
      src: "/media/kyoto/jakkoin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "こけのひろがる木立の中に立つ、1本の石の柱",
      caption: "建礼門院の御庵室跡",
      credit: {
        via: "Wikimedia Commons",
        author: "Suikotei",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Jakkoin_Kenreimonin_Goanshitsu_Ato.jpg",
      },
    },
    {
      src: "/media/kyoto/jakkoin-t3.jpg",
      width: 1280,
      height: 576,
      alt: "石のさくと鉄のとびら。おくに石の灯ろうが見える",
      caption: "建礼門院の墓・大原西陵の入口",
      credit: {
        via: "Wikimedia Commons",
        author: "C2revenge",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E9%AB%98%E5%80%89%E5%A4%A9%E7%9A%87%E7%9A%87%E5%90%8E%E5%BE%B3%E5%AD%90%E5%A4%A7%E5%8E%9F%E8%A5%BF%E9%99%B5%EF%BC%88%E5%AF%82%E5%85%89%E9%99%A2%EF%BC%89.jpg",
      },
    },
  ],
  points: [
    {
      title: "建て直された本堂",
      body: "いまの本堂は、2000年の火事の5年後に建て直されたものです。中には新しい本尊の地蔵菩薩と、建礼門院、そのそばに仕えた阿波内侍の木の像がまつられています。焼ける前の本堂は、淀殿の命で片桐且元が建て直したものでした。",
      kata: ["tatemono"],
    },
    {
      title: "焼けても残った旧本尊",
      body: "もとの本尊の地蔵菩薩は、火事でひどく焼けましたが、いまも重要文化財のまま、近くの収蔵庫で守られています。像の中には、高さ10cmほどの小さな地蔵が3000体あまりおさめられていました。旧本尊が見られるのは、春と秋の短い間だけです。",
      kata: ["butsuzo"],
    },
    {
      title: "千年姫小松",
      body: "庭の池のほとりには、『平家物語』に出てくる「姫小松」がありました。樹齢は1000年ほどと伝えられていましたが、2000年の火事でひどくいたみました。いまは、残された幹にしめなわがまかれ、すぐそばに、その子とされるわかい松が育っています。",
      kata: ["niwa"],
    },
    {
      title: "建礼門院がくらした跡",
      body: "本堂の北がわには、建礼門院がくらした庵のあと「御庵室跡」があります。寺のすぐとなりには、建礼門院の墓「大原西陵」があり、宮内庁が管理しています。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "海にしずんだ子のために",
      body: "1185年、壇ノ浦の戦いで平家はほろび、建礼門院の子である安徳天皇は、6歳で海にしずみました。助けられた建礼門院は、その年のうちに29歳で寂光院に入り、わが子と平家の人びとのためにいのりながら、のこりの日々をすごしました。",
    },
    {
      title: "大原御幸",
      body: "1186年、後白河法皇が、大原の建礼門院をたずねました。『平家物語』の終わり近くにある「大原御幸」の場面です。はなやかな都のくらしから、山里のしずかな庵へ。この場面は、すべてはうつりかわるという「諸行無常」をあらわすものとして読まれてきました。",
    },
    {
      title: "諸行無常の鐘",
      body: "寂光院の鐘は「諸行無常の鐘」とよばれ、観光庁の解説文でも紹介されています。『平家物語』のはじまりの一節「祇園精舎の鐘の声、諸行無常の響きあり」を思い出させる名前です。",
    },
    {
      title: "聖徳太子と父",
      body: "寂光院は、聖徳太子が、亡くなった父の用明天皇のために建てたと伝わります。594年のことといわれ、建礼門院が入るより600年ほど前から、ここにいのりの場がありました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "594年に建てられたと伝わる" },
    {
      key: "文化財",
      score: 3,
      why: "旧本尊の地蔵菩薩は重要文化財。本堂は2005年の再建",
    },
    {
      key: "歴史の舞台",
      score: 5,
      why: "建礼門院がくらした寺。『平家物語』「大原御幸」の舞台",
    },
    { key: "技", score: 3, why: "像の中に3000体あまりの小さな地蔵" },
    {
      key: "影響",
      score: 4,
      why: "『平家物語』をしめくくる場面として知られる",
    },
  ],
  compare: [
    {
      id: "sanzenin",
      text: "三千院も寂光院も大原の寺。2つの寺を、広さやふんいきで比べましょう。",
    },
    {
      id: "gioji",
      text: "祇王寺も寂光院も、『平家物語』に出てくる女性がくらした尼寺。それぞれ、だれが、なぜここへ来たのかを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "池のほとりで、しめなわがまかれた松の幹を見つけよう。この松の名前は？",
      choices: ["千年姫小松", "臥龍の松", "遊龍の松", "陸舟の松"],
      answer: 0,
      reveal: "『平家物語』に出てくる姫小松。2000年の火事でいたみました。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本堂の北がわで、建礼門院がくらした場所のあとをさがそう。そこは何とよばれている？",
      choices: ["御庵室跡", "御所跡", "学問所跡", "茶室跡"],
      answer: 0,
      reveal: "建礼門院がくらした庵のあとです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本堂にまつられている本尊は、何の像？",
      choices: ["地蔵菩薩", "阿弥陀如来", "薬師如来", "千手観音"],
      answer: 0,
      reveal: "地蔵菩薩。いまの像は、火事のあとにつくられた新しい本尊です。",
    },
  ],
  quiz: [
    {
      q: "寂光院でくらした建礼門院は、だれの母ですか。",
      a: "安徳天皇",
      why: "壇ノ浦の戦いで、6歳で海にしずんだ。",
    },
    {
      q: "『平家物語』で、後白河法皇が大原の建礼門院をたずねる場面を何といいますか。",
      a: "大原御幸",
      why: "1186年のこと。「諸行無常」をあらわす場面として読まれてきた。",
    },
    {
      q: "寂光院の本堂が火事で焼けたのは何年ですか。",
      a: "2000年",
      why: "本堂は2005年に建て直された。旧本尊は収蔵庫で守られている。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「寂光院 旧本尊と新本尊」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01645.html",
    },
    {
      label: "観光庁 多言語解説文「大原と文学 千年姫小松」",
      url: "https://www.mlit.go.jp/tagengo-db/common/001554711.pdf",
    },
    {
      label: "観光庁 多言語解説文「大原と文学 諸行無常の鐘（寂光院）」",
      url: "https://www.mlit.go.jp/tagengo-db/common/001554710.pdf",
    },
    {
      label: "ニッポン旅マガジン「寂光院」",
      url: "https://tabi-mag.jp/ky0506/",
    },
  ],
  checkedAt: "2026-12-04",
};

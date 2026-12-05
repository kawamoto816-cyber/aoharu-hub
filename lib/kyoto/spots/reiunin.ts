import type { KyotoSpot } from "../types";

// 霊雲院（東福寺の塔頭。京都市東山区本町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「霊雲院」、るるぶ&more.「霊雲院」、じゃらん「霊雲院」（編集の説明だけ。クチコミは使わない）で確かめた（2026-12-05）。
// 重森三玲は、京都観光Navi・るるぶは「復元」、じゃらんは「作庭」と書いているので、出典名をつけて書く。年は資料にないので書かない。
// 遺愛石のいわれは、京都観光Navi とるるぶで書き方がちがうので、出典名をつけて両方を書く。
// 座標が確かめられないので geo.ts には入れない。料金・時間は書かない。

export const REIUNIN: KyotoSpot = {
  id: "reiunin",
  kind: "tera",
  name: "霊雲院",
  reading: "れいうんいん",
  hitokoto:
    "東福寺の塔頭（境内の小さな寺）。1390年に始まった。熊本藩の細川家から贈られた石「遺愛石」をまん中に置いた「九山八海の庭」と、雲を表した「臥雲の庭」の、2つの枯山水の庭がある。",
  data: [
    ["始まり", "1390年（明徳元年）、岐陽方秀が開く"],
    ["庭", "九山八海の庭と臥雲の庭（重森三玲が手がけた枯山水）"],
    ["拝観", "るるぶ&more.によると、12歳以下は拝観できない"],
    ["場所", "京都市東山区本町"],
  ],
  image: {
    src: "/media/kyoto/reiunin.jpg",
    width: 1280,
    height: 853,
    alt: "白砂の波もようの中に置かれた石の台と、まわりの苔と木々",
    credit: {
      via: "Wikimedia Commons",
      author: "ttshr1970",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Reiun-in,_Kuzan-Hakkai-no-niwa_(Garden)_-1_(February_2016)_-_panoramio.jpg",
    },
  },
  official: {
    label: "京都観光Navi「霊雲院」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=486",
  },
  tour: [
    {
      src: "/media/kyoto/reiunin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "木々と立てた石にかこまれた九山八海の庭",
      caption: "九山八海の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Ｈｉｒｏ２００６",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E9%9C%8A%E9%9B%B2%E9%99%A2.JPG",
      },
    },
    {
      src: "/media/kyoto/reiunin-t2.jpg",
      width: 926,
      height: 1280,
      alt: "うずまきもようの砂を、ふちどりがくねって分ける",
      caption: "臥雲の庭の砂",
      credit: {
        via: "Wikimedia Commons",
        author: "PlusMinus",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:ReiunIn_GaunNoNiwa.jpg",
      },
    },
  ],
  points: [
    {
      title: "九山八海の庭",
      body: "じゃらんの説明によると、まん中の遺愛石を須弥山（世界の中心にあるという山）に見立て、そのまわりの白砂で8つの海を、苔で9つの山を表しています。京都観光Naviによると、須弥山や、水を使わずに滝を表す石組は、江戸時代の初めの手法です。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/reiunin-p0.jpg",
        width: 1280,
        height: 960,
        alt: "白砂の中の、石をのせた四角い台",
        caption: "遺愛石",
        credit: {
          via: "Wikimedia Commons",
          author: "Ｈｉｒｏ２００６",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E9%9C%8A%E9%9B%B2%E9%99%A22.JPG",
        },
      },
    },
    {
      title: "雲を表した臥雲の庭",
      body: "じゃらんの説明によると、臥雲の庭は、寺の名前の「霊雲」をテーマにした庭で、雲と水の美しさを、色のちがう砂（鞍馬砂と白砂）で表しています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/reiunin-p1.jpg",
        width: 1280,
        height: 853,
        alt: "うずまきもようの茶色い砂と白い砂",
        caption: "臥雲の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "ttshr1970",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Reiun-in,_Gaun-no-niwa_(Garden)_-1_(February_2016)_-_panoramio.jpg",
        },
      },
    },
    {
      title: "2階建ての茶室「観月亭」",
      body: "京都観光Naviによると、桃山様式といわれる2階建ての茶室「観月亭」から、庭をながめることができます。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "細川家から贈られた遺愛石",
      body: "京都観光Naviによると、江戸時代の寛永年間（1624〜1644年）、住職の湘雪をうやまっていた熊本藩主の細川忠利・光尚の父子から、「遺愛石」と名づけた石の台と石の舟が贈られました。るるぶ&more.は、寺の土地（五百石）を受けとるのをことわったかわりに、この石をもらったと伝えています。",
    },
    {
      title: "重森三玲と庭",
      body: "京都観光Naviによると、霊雲院の枯山水の庭は、戦後、庭園研究家の重森三玲によって復元されました。じゃらんは「重森三玲が作庭した庭」と書いています。資料によって「復元」と「作庭」の書き方がちがいます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1390年に始まる" },
    { key: "文化財", score: 3, why: "細川家ゆかりの遺愛石" },
    { key: "歴史の舞台", score: 4, why: "熊本藩の細川家とのつながり" },
    { key: "技", score: 5, why: "九山八海と雲を表した2つの枯山水" },
    { key: "影響", score: 3, why: "重森三玲が手がけた庭として知られる" },
  ],
  compare: [
    {
      id: "tofukuji",
      text: "霊雲院は東福寺の塔頭です。東福寺の本坊の庭も重森三玲の作です。2つの庭を比べましょう。",
    },
    {
      id: "fundain",
      text: "芬陀院も東福寺の塔頭で、雪舟の作と伝わる鶴亀の庭があります。2つの庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "九山八海の庭のまん中に置かれている石の名前は？",
      choices: ["遺愛石", "鶴石", "亀石", "要石"],
      answer: 0,
      reveal: "遺愛石。細川家から贈られた石です。",
    },
    {
      id: "m2",
      kind: "count",
      task: "九山八海の庭で、白砂は いくつの海を表している？",
      choices: ["8つ", "9つ", "5つ", "3つ"],
      answer: 0,
      reveal: "8つ。苔は9つの山を表しています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "臥雲の庭で、色のちがう砂は何を表している？",
      choices: ["雲と水", "山と川", "星と月", "花と鳥"],
      answer: 0,
      reveal: "雲と水。寺の名前の「霊雲」をテーマにした庭です。",
    },
  ],
  quiz: [
    {
      q: "遺愛石を霊雲院に贈ったのは、どこの藩の大名家ですか。",
      a: "熊本藩の細川家",
      why: "細川忠利・光尚の父子（京都観光Navi）。",
    },
    {
      q: "九山八海の庭で、まん中の遺愛石は何に見立てられていますか。",
      a: "須弥山",
      why: "世界の中心にあるという山（じゃらんの説明）。",
    },
    {
      q: "霊雲院の庭を戦後に手がけた庭園研究家はだれですか。",
      a: "重森三玲",
      why: "京都観光Navi・るるぶ&more.は「復元」、じゃらんは「作庭」と書いている。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「霊雲院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=486",
    },
    {
      label: "るるぶ&more.「霊雲院」",
      url: "https://rurubu.jp/andmore/spot/80026715",
    },
    {
      label: "じゃらん「霊雲院」（編集の説明）",
      url: "https://www.jalan.net/kankou/spt_guide000000186053/",
    },
  ],
  checkedAt: "2026-12-05",
};

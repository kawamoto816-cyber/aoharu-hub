import type { KyotoSpot } from "../types";

// 車折神社（京都市右京区嵯峨朝日町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実はニッポン旅マガジン、るるぶ&more.、ことりっぷ、nippon.com（2019年の記事）で確かめた（2026-12-04）。
// 公式サイトの URL は確かめられなかったので、official は nippon.com の記事。清原頼業の生没年、三船祭、文化財の指定は資料にないので書かない。
// 1189年は旅マガジンだけなので「とされる」。折れたのは「軸」（ことりっぷ）とも「引き棒」（nippon.com）とも書かれるので「牛車がこわれて動かなくなった」と書く。
// 芸能神社・清少納言社のできた時期は「何年前」としか書かれていないので年は書かない。玉垣の数はことりっぷだけなので「とされる」。

export const KURUMAZAKI: KyotoSpot = {
  id: "kurumazaki",
  kind: "jinja",
  name: "車折神社",
  reading: "くるまざきじんじゃ",
  hitokoto:
    "平安時代の末の学者・清原頼業をまつる神社。境内の芸能神社には、芸名を書いた朱色の玉垣がずらりとならぶ。",
  data: [
    ["まつる神", "清原頼業（平安時代末期の儒学者）"],
    [
      "はじまり",
      "1189年（文治5年）、頼業の没後に廟が設けられたのが始まりとされる",
    ],
    ["名前の由来", "後嵯峨天皇の牛車が、社の前で動かなくなったと伝わる"],
    ["芸能神社", "境内の社。まつる神は天宇受売命（あめのうずめのみこと）"],
    ["桜", "約15種類40本。「桜の宮」とも親しまれた"],
    ["場所", "京都市右京区嵯峨朝日町"],
  ],
  image: {
    src: "/media/kyoto/kurumazaki.jpg",
    width: 1280,
    height: 1179,
    alt: "石の鳥居の奥に、朱色の柵にかこまれた中門。そのむこうに本殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Atelier Verde",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kurumazaki_Shrine140517NI4.JPG",
    },
  },
  official: {
    label: "車折神社の紹介（nippon.com）",
    url: "https://www.nippon.com/ja/guide-to-japan/gu003013/",
  },
  points: [
    {
      title: "朱色の玉垣がならぶ芸能神社",
      body: "境内の芸能神社は、神話で天岩戸の前で舞ったとされる天宇受売命をまつります。まわりには、芸名・ペンネーム・劇団名などを書いた朱色の玉垣がならび、4000枚以上が奉納されているとされます。玉垣は、プロでもアマチュアでも奉納できます。",
      kata: ["kurashi", "tatemono"],
    },
    {
      title: "願いをこめる祈念神石",
      body: "社務所で「祈念神石」をさずかり、本殿の前で願いごとを念じます。願いがかなったら、別の石にお礼の言葉を書いて、神社に納めるならわしです。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/kurumazaki-p1.jpg",
        width: 1280,
        height: 839,
        alt: "太いつなが下がる社殿の正面。奥に金色のかざりが見える",
        caption: "本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Atelier Verde",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kurumazaki_Shrine140517NI5.JPG",
        },
      },
    },
    {
      title: "砂を三角に盛った清めの社",
      body: "境内には、砂を三角形に高く盛り上げたような形の「清めの社」があります。悪い運気を清めると紹介されています。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "牛車が動かなくなった",
      body: "鎌倉時代、後嵯峨天皇が嵐山へ出かけたとき、この社の前で牛車がこわれて動かなくなったと伝わります。このことから「車折」の名がついたといわれ、後嵯峨天皇の時代に「車折大明神」の神号がおくられました。",
    },
    {
      title: "桜の宮",
      body: "頼業の死後、廟が設けられた土地に、頼業が愛したという桜が植えられ、それがいまの社地になったといいます。はじめから「桜の宮」と親しまれ、いまも約15種類40本の桜があります。3月下旬には、画家の冨田渓仙が奉納した「渓仙桜」が見ごろになります。",
    },
    {
      title: "約束をたがえない神",
      body: "頼業は、学識と政治の力で知られた学者でした。車折神社は学問の向上や「約束をたがえないこと」にご利益があるとされ、境内には、頼業の一族である清少納言をまつる清少納言社もあります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1189年に廟が設けられたのが始まりとされる" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 3, why: "後嵯峨天皇の牛車の言い伝え" },
    { key: "技", score: 3, why: "朱色の玉垣がならぶ景色" },
    { key: "影響", score: 4, why: "芸能・芸術の祈願所として知られる" },
  ],
  compare: [
    {
      id: "kitanotenmangu",
      text: "北野天満宮も車折神社も、じっさいにいた学者を神としてまつります。菅原道真と清原頼業、まつられ方を比べましょう。",
    },
    {
      id: "nonomiya",
      text: "野宮神社も車折神社も嵯峨の神社。それぞれ、どんな願いごとで知られているかを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "芸能神社のまわりの朱色の玉垣を見よう。何が書かれている？",
      choices: ["芸名や劇団の名前", "お経", "和歌", "年号"],
      answer: 0,
      reveal:
        "芸名・ペンネーム・劇団名など。4000枚以上が奉納されているとされます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "「清めの社」を見つけよう。どんな形？",
      choices: [
        "砂を三角に高く盛った形",
        "大きな丸い石",
        "水のわく井戸",
        "朱色の橋",
      ],
      answer: 0,
      reveal: "砂を三角形に高く盛り上げたような形です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "社務所でさずかり、本殿の前で願いを念じる石を何という？",
      choices: ["祈念神石", "へそ石", "またげ石", "要石"],
      answer: 0,
      reveal:
        "祈念神石。願いがかなったら、別の石にお礼の言葉を書いて納めます。",
    },
  ],
  quiz: [
    {
      q: "車折神社にまつられている、平安時代の末の学者はだれですか。",
      a: "清原頼業",
      why: "学識と政治の力で知られた儒学者。",
    },
    {
      q: "「車折」の名前は、だれの牛車が動かなくなったことから来たと伝わりますか。",
      a: "後嵯峨天皇",
      why: "嵐山へ出かけたとき、社の前で牛車がこわれたと伝わる。",
    },
    {
      q: "芸能神社にまつられている神はだれですか。",
      a: "天宇受売命（あめのうずめのみこと）",
      why: "神話で、天岩戸の前で舞ったとされる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「車折神社」",
      url: "https://tabi-mag.jp/ky0619/",
    },
    {
      label: "るるぶ&more.「車折神社」",
      url: "https://rurubu.jp/andmore/spot/80027244",
    },
    {
      label: "ことりっぷ「車折神社」の記事",
      url: "https://co-trip.jp/article/634036/",
    },
    {
      label: "nippon.com「車折神社」（2019年）",
      url: "https://www.nippon.com/ja/guide-to-japan/gu003013/",
    },
  ],
  checkedAt: "2026-12-04",
};

import type { KyotoSpot } from "../types";

// 三十三間堂（蓮華王院）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文データベース（概要と歴史・建築・年間行事・仏像。2019年）と、JR東海「そうだ 京都、行こう。」（本堂の長さ・公式サイトの URL）で確認（2026-12-03）。
// 1164年の創建は、観光庁の解説「後白河上皇が建てさせ、平清盛が資金を出した」に合わせる（「清盛が建立」と書く資料もある）。
// 仏像の写真は使わない（建物の写真だけ。I8）。

export const SANJUSANGENDO: KyotoSpot = {
  id: "sanjusangendo",
  kind: "tera",
  name: "三十三間堂",
  reading: "さんじゅうさんげんどう",
  formal: "蓮華王院（れんげおういん）",
  hitokoto:
    "南北約125メートルの細長いお堂に、1000体の千手観音がならぶ。後白河上皇が建てさせた寺。",
  data: [
    ["正式な名前", "蓮華王院本堂"],
    ["はじまり", "1164年。後白河上皇が建てさせ、平清盛が資金を出した"],
    ["いまの本堂", "1266年に再建。国宝"],
    ["大きさ", "南北約125メートル、東西約22メートル"],
    ["仏像", "千手観音の坐像（中尊）と、1000体の千手観音の立像"],
    ["場所", "京都市東山区"],
  ],
  image: {
    src: "/media/kyoto/sanjusangendo.jpg",
    width: 1280,
    height: 853,
    alt: "三十三間堂の本堂。横に長くのびる瓦屋根の建物",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Sanjusangendo_temple01s1408.jpg",
    },
  },
  official: {
    label: "三十三間堂 公式サイト（拝観の案内はこちら）",
    url: "https://www.sanjusangendo.jp/",
  },
  points: [
    {
      title: "「三十三間」は柱の間の数",
      body: "「三十三間堂」は、お堂の内側で柱と柱の間が33あることから来た呼び名です。外から長い側を数えると、太い柱の間は35あります。中と外で数がちがう理由を、実際に数えて確かめてみましょう。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/sanjusangendo-p0.jpg",
        width: 1280,
        height: 853,
        alt: "砂利の広場のむこうに、横に長くのびる三十三間堂の本堂",
        caption: "横に長い本堂。外から柱の間を数えてみよう",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Sanjusangendo_temple01s1408.jpg",
        },
      },
    },
    {
      title: "1000体と中尊",
      body: "堂の中央に千手観音の坐像（中尊）がすわり、その左右に1000体の千手観音の立像がならびます。さらに、インドの神々の像30体もならびます。本堂と、ほとんどの像が国宝です。",
      kata: ["butsuzo", "sakuhin"],
    },
    {
      title: "地震に強いつくり",
      body: "重い瓦屋根を、梁や垂木を格子のように組んだつくりで支え、重さを全体に分けています。木の組み合わせがしなやかに動くので、800年近く、多くの地震にたえてきたとされます。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "上皇の御所の一部だった",
      body: "三十三間堂は、後白河上皇の御所「法住寺殿」の中に建てられました。敷地は鴨川と東山のあいだに広がり、約14ヘクタールあったといいます。",
    },
    {
      title: "火事から運び出された像",
      body: "1249年の火事で、法住寺殿の建物は焼けてしまいました。このとき運び出された観音像の一部は、いまも堂にあります。失われた像は新しく彫り直され、本堂は1266年に建て直されました。",
    },
    {
      title: "秀吉の門と、慶安の瓦",
      body: "16世紀の終わりに豊臣秀吉が修理の費用を出し、南大門と土塀も秀吉の命で造られました。1650年（慶安3年）の修理の年が刻まれた瓦も残っています。",
      image: {
        src: "/media/kyoto/sanjusangendo-s2.jpg",
        width: 1280,
        height: 960,
        alt: "道に面して立つ、瓦屋根の大きな門",
        caption: "南大門",
        credit: {
          via: "Wikimedia Commons",
          author: "KeraKera55",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E4%B8%89%E5%8D%81%E4%B8%89%E9%96%93%E5%A0%82_%E5%8D%97%E5%A4%A7%E9%96%80.jpg",
        },
      },
    },
    {
      title: "新成人の弓",
      body: "1月の行事の日には、本堂の長い縁側で弓の大会（通し矢）が開かれ、その年に20歳になる人たちが腕をきそいます。同じ日に、観音にいのった水を柳の枝でそそぐ行事も行われます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1164年創建。いまの本堂は1266年" },
    { key: "文化財", score: 5, why: "本堂と、ほとんどの仏像が国宝" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "後白河上皇と平清盛。秀吉の修理",
    },
    {
      key: "技",
      score: 5,
      why: "約125メートルの長い堂を地震にたえるつくりで支える",
    },
    {
      key: "影響",
      score: 3,
      why: "1000体の観音がならぶ姿は、ほかに例が少ない",
    },
  ],
  compare: [
    {
      id: "byodoin",
      text: "平等院は阿弥陀如来1体を池の前に、三十三間堂は千手観音を1000体ならべます。平安時代の後半、権力者が仏にいのった形の2つのちがいです。",
    },
    {
      id: "toji",
      text: "東寺の講堂も、たくさんの仏像をならべて見せるお堂です。並べ方のちがい（立体曼荼羅と1000体の列）を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "本堂を外から見て、長い側の太い柱の間を数えよう。いくつ？",
      choices: ["31", "33", "35", "37"],
      answer: 2,
      reveal:
        "35。お堂の内側で数えると33で、これが「三十三間堂」の名前のもとです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "南大門を見つけよう。この門を造らせたのはだれ？",
      choices: ["後白河上皇", "源頼朝", "豊臣秀吉", "徳川家康"],
      answer: 2,
      reveal:
        "豊臣秀吉。16世紀の終わりに修理の費用を出し、南大門と土塀も秀吉の命で造られました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。いまの本堂が建て直されたのは何年？",
      choices: ["1164年", "1266年", "1650年", "1701年"],
      answer: 1,
      reveal: "1266年。1249年の火事のあとに建て直されました。",
    },
  ],
  quiz: [
    {
      q: "お堂の内側で、柱と柱の間はいくつありますか。",
      a: "33",
      why: "これが「三十三間堂」の名前のもと。外から長い側を数えると35。",
    },
    {
      q: "いまの本堂は何年に建てられましたか。",
      a: "1266年",
      why: "1249年の火事のあと、建て直された。",
    },
    {
      q: "大棟（屋根のいちばん上）にある、悪いものを追いはらうための瓦を何といいますか。",
      a: "鬼瓦",
      why: "外に出て、屋根を見上げて探してみよう。",
    },
  ],
  related: [
    {
      label: "作品ページ：千手観音坐像（三十三間堂の中尊・湛慶）",
      href: "/learn/art/works/sanjusan",
    },
    {
      label: "作品ページ：三十三間堂 風神・雷神像",
      href: "/learn/art/works/fujinzo",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「三十三間堂の概要と歴史」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01697.html",
    },
    {
      label: "観光庁 多言語解説文データベース「三十三間堂 建築」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01698.html",
    },
    {
      label: "観光庁 多言語解説文データベース「三十三間堂 年間行事」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01701.html",
    },
    {
      label: "JR東海「そうだ 京都、行こう。」三十三間堂［蓮華王院］",
      url: "https://souda-kyoto.jp/guide/spot/sanjusangendo.html",
    },
  ],
  checkedAt: "2026-12-03",
};

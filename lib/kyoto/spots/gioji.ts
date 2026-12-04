import type { KyotoSpot } from "../types";

// 祇王寺（京都市右京区嵯峨鳥居本）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「祇王寺」（2020年、奥嵯峨観光協議会）で確認（2026-12-03）。
// 寺の公式サイトは確かめられなかったので、official は観光庁の解説にする。宗派は資料に記載がないので書かない。

export const GIOJI: KyotoSpot = {
  id: "gioji",
  kind: "tera",
  name: "祇王寺",
  reading: "ぎおうじ",
  hitokoto:
    "『平家物語』の白拍子・祇王が、平清盛のもとを去って尼になったゆかりの寺。20種類以上の苔におおわれた庭で知られる。",
  data: [
    ["かつて", "尼寺"],
    ["ゆかり", "『平家物語』の祇王・祇女・母の刀自・仏御前"],
    ["再建", "1895年、近くの大覚寺の支えで建て直された"],
    ["本尊", "大日如来"],
    ["庭", "苔とモミジの庭。苔は20種類以上"],
    ["場所", "京都市右京区嵯峨鳥居本"],
  ],
  image: {
    src: "/media/kyoto/gioji.jpg",
    width: 1280,
    height: 960,
    alt: "祇王寺の苔の庭と、奥の建物",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Giō-ji_-_Kyoto_-_DSC06285.JPG",
    },
  },
  official: {
    label: "祇王寺の紹介（観光庁 多言語解説文）",
    url: "https://www.mlit.go.jp/tagengo-db/en/R2-01525.html",
  },
  tour: [
    {
      src: "/media/kyoto/gioji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "木の根もとをおおう、こんもりとした苔",
      caption: "木の根もとの苔",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Gi%C3%B4-ji_Buddhist_Temple_-_Garden.jpg",
      },
    },
    {
      src: "/media/kyoto/gioji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "木々のあいだの小道のおくに立つ、かやぶき屋根の小さな門",
      caption: "かやぶきの門",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Gi%C5%8D-ji_-_Kyoto_-_DSC06267.JPG",
      },
    },
    {
      src: "/media/kyoto/gioji-t3.jpg",
      width: 1280,
      height: 960,
      alt: "木もれ日のさす苔の庭と、おくの建物の屋根",
      caption: "木もれ日の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Gi%C5%8D-ji_-_Kyoto_-_DSC06265.JPG",
      },
    },
  ],
  points: [
    {
      title: "『平家物語』の祇王",
      body: "祇王は平清盛に愛された白拍子（舞をまう女性）でした。清盛の心が若い白拍子・仏御前にうつると、祇王は都をはなれ、母の刀自と妹の祇女とともに尼になりました。のちに仏御前もあとを追って尼になったとされます。",
      kata: ["kurashi"],
    },
    {
      title: "5人の像",
      body: "本堂には本尊の大日如来をはさんで、祇王・祇女・刀自・仏御前・清盛の像がならびます。祇王と祇女の像は、鎌倉時代の作と考えられています。",
      kata: ["butsuzo", "sakuhin"],
    },
    {
      title: "苔の庭",
      body: "境内のほとんどが苔におおわれ、20種類以上の苔があります。椿や小川、竹林、石灯籠のあいだを小道が通り、秋はモミジが色づきます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/gioji-p2.jpg",
        width: 1280,
        height: 853,
        alt: "細い木々の下に、明るい緑の苔が一面に広がる",
        caption: "苔の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "ttshr1970",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Gio-ji,_Moss_Garden_-1_(October_2011)_-_panoramio.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "往生院の中の小さな尼寺",
      body: "祇王たちは、奥嵯峨の往生院という大きな寺の境内の草庵に住みました。その小さな尼寺が、祇王をしのんで「祇王寺」とよばれるようになったとされます。",
    },
    {
      title: "1895年の再建",
      body: "明治時代のはじめに仏教の寺が衰えたあと、1895年に近くの大覚寺の支えで建て直されました。茅葺きの建物は、元京都府知事が寄付したものです。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "平安時代の終わりの物語にゆかり" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 4, why: "『平家物語』の祇王と清盛" },
    { key: "技", score: 3, why: "20種類以上の苔の庭" },
    { key: "影響", score: 3, why: "古典の物語を今に伝える寺" },
  ],
  compare: [
    {
      id: "daikakuji",
      text: "祇王寺は1895年、大覚寺の支えで建て直されました。同じ嵯峨の大きな寺と小さな寺を比べましょう。",
    },
    {
      id: "saihoji",
      text: "西芳寺も祇王寺も苔の庭で知られます。苔の庭の広さと雰囲気を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "本堂で、本尊の大日如来のほかにならぶ像を数えよう。何人？",
      choices: ["2人", "3人", "5人", "8人"],
      answer: 2,
      reveal: "5人。祇王・祇女・刀自・仏御前・平清盛の像です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。庭の苔は何種類以上？",
      choices: ["5種類以上", "10種類以上", "20種類以上", "100種類以上"],
      answer: 2,
      reveal: "20種類以上。境内のほとんどが苔におおわれています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "祇王は、だれに愛された白拍子だった？",
      choices: ["源頼朝", "平清盛", "源義経", "後白河法皇"],
      answer: 1,
      reveal:
        "平清盛。清盛の心が仏御前にうつると、祇王は都をはなれて尼になりました。",
    },
  ],
  quiz: [
    {
      q: "祇王は、だれに愛された白拍子でしたか。",
      a: "平清盛",
      why: "『平家物語』に、くわしく書かれている。",
    },
    {
      q: "祇王寺の庭には、何種類以上の苔がありますか。",
      a: "20種類以上",
      why: "境内のほとんどが苔におおわれている。",
    },
    {
      q: "1895年に祇王寺の再建を支えた、近くの大きな寺はどこですか。",
      a: "大覚寺",
      why: "祇王寺の仏像などを保管していたとされる。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「祇王寺」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R2-01525.html",
    },
  ],
  checkedAt: "2026-12-03",
};

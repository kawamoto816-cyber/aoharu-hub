import type { KyotoSpot } from "../types";

// 北野天満宮。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「北野天満宮」、京都市の景観資料（北野天満宮周辺）、文化庁広報誌「ぶんかる」（2026年）、GOOD LUCK TRIP（監修：北野天満宮）で確認（2026-12-03）。
// 「八棟造として日本最古」は1つの資料だけなので書かない。

export const KITANOTENMANGU: KyotoSpot = {
  id: "kitanotenmangu",
  kind: "jinja",
  name: "北野天満宮",
  reading: "きたのてんまんぐう",
  hitokoto:
    "菅原道真をまつる、全国約1万2000社の天満宮・天神社の総本社。梅と牛と、秀吉の大茶湯の舞台。",
  data: [
    ["まつる神", "菅原道真（菅公）"],
    ["はじまり", "947年（天暦元年）、北野の地にまつられたのがはじまり"],
    ["全国の天神さん", "約1万2000社。北野天満宮はその総本社"],
    ["社殿", "1607年に豊臣秀頼が建てた。本殿・石の間・拝殿などが国宝"],
    ["梅", "約50品種・約1500本"],
    ["場所", "京都市上京区"],
  ],
  image: {
    src: "/media/kyoto/kitanotenmangu.jpg",
    width: 1280,
    height: 852,
    alt: "北野天満宮の社殿",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kitano-tenmangu_Kyoto_Japan41s3s4592.jpg",
    },
  },
  official: {
    label: "北野天満宮 公式サイト（参拝の案内はこちら）",
    url: "https://kitanotenmangu.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/kitanotenmangu-t1.jpg",
      width: 1280,
      height: 853,
      alt: "かざりの多い屋根をもつ門。中央に額がかかる",
      caption: "中門（三光門）",
      credit: {
        via: "Wikimedia Commons",
        author: "掬茶",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Chokugaku-Gomon_Gate_of_Kitano_Tenman-g%C5%AB_(outer)_202609.jpg",
      },
    },
    {
      src: "/media/kyoto/kitanotenmangu-t2.jpg",
      width: 1280,
      height: 853,
      alt: "内がわから見た三光門",
      caption: "三光門を内がわから",
      credit: {
        via: "Wikimedia Commons",
        author: "掬茶",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Chokugaku-Gomon_Gate_of_Kitano_Tenman-g%C5%AB_(inner)_202609.jpg",
      },
    },
    {
      src: "/media/kyoto/kitanotenmangu-t3.jpg",
      width: 1280,
      height: 853,
      alt: "石の灯籠がならぶ道にそって、白やうすピンクの梅が咲く",
      caption: "梅が咲く境内",
      credit: {
        via: "Wikimedia Commons",
        author: "先従隗始",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kitano_Tanman-g%C5%AB_20240309_08.jpg",
      },
    },
  ],
  points: [
    {
      title: "1つの屋根でつながる社殿",
      body: "いまの社殿は1607年に豊臣秀頼が建てたもので、国宝です。本殿と拝殿を「石の間」がつなぎ、全体が1つの屋根でつながっています。楼門と拝殿のあいだに立つ中門（三光門）は重要文化財です。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/kitanotenmangu-p0.jpg",
        width: 1280,
        height: 852,
        alt: "横から見た社殿。屋根がいくつも重なってつながっている",
        caption: "社殿を横から。屋根がつながっている",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kitano-tenmangu_Kyoto_Japan38s3s4592.jpg",
        },
      },
    },
    {
      title: "牛は天神の使い",
      body: "境内や参道には、牛の像がたくさんあります。牛は天神の使いとされ、道真が丑年生まれだったことが由来といわれます。いくつあるか、数えながら歩いてみましょう。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/kitanotenmangu-p1.jpg",
        width: 1280,
        height: 960,
        alt: "台の上にねそべる黒い牛の像。赤い前かけをつけている",
        caption: "境内の牛の像",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kitano_Tenmangu_-_Cattle.jpg",
        },
      },
    },
    {
      title: "境内に残る秀吉の土塁",
      body: "社地の西側には、豊臣秀吉が1591年に京の町のまわりに築いた土塁「御土居」が残っています。国の史跡で、北野天満宮の境内ではよい形で残っています。秋には、社殿の横の約400本の楓が色づきます。",
      kata: ["ricchi", "niwa"],
      image: {
        src: "/media/kyoto/kitanotenmangu-p2.jpg",
        width: 1280,
        height: 853,
        alt: "木々にかこまれた、土の盛り上がりと石の灯籠",
        caption: "境内に残る御土居のあたり",
        credit: {
          via: "Wikimedia Commons",
          author: "掬茶",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Odoi_in_Kitano_Tenman-g%C5%AB.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "人を神としてまつる",
      body: "道真は901年に大宰府へ左遷され、2年後に亡くなりました。その後、都で災いが重なると道真のたたりと考えられ、947年に北野の地にまつられました。観光庁の解説は、実在の人物を神としてまつった日本で最初の神社と説明しています。",
    },
    {
      title: "梅をこよなく愛した",
      body: "道真は子どものころから梅を和歌に詠み、梅をこよなく愛したと伝えられます。境内には約50品種・約1500本の梅があり、2月から3月にかけて梅花祭が行われます。",
      image: {
        src: "/media/kyoto/kitanotenmangu-s1.jpg",
        width: 1280,
        height: 960,
        alt: "こいピンクの梅の花のむこうに、社殿の屋根が見える",
        caption: "梅の花と社殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Tmv",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kitano_Tenman-g%C5%AB_Shrine_and_Plum_Blossom.jpg",
        },
      },
    },
    {
      title: "北野大茶湯と、芸能のはじまり",
      body: "1587年、豊臣秀吉は北野で大きな茶会「北野大茶湯」を開きました。出雲阿国の踊りも北野で行われ、のちに歌舞伎へ発展したとされます。北野は、伝統芸能・文化の発祥の地ともいわれます。",
    },
    {
      title: "毎月25日の天神さん",
      body: "道真の誕生日（6月25日）と亡くなった日（2月25日）にちなんで、毎月25日に縁日が開かれます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "947年にまつられた" },
    { key: "文化財", score: 5, why: "社殿が国宝。御土居が史跡" },
    {
      key: "歴史の舞台",
      score: 5,
      why: "道真の信仰、秀吉の大茶湯、出雲阿国",
    },
    { key: "技", score: 4, why: "石の間で本殿と拝殿をつなぐ桃山の社殿" },
    { key: "影響", score: 5, why: "全国約1万2000社の天満宮・天神社の総本社" },
  ],
  compare: [
    {
      id: "yasaka",
      text: "八坂神社は疫病をしずめる神、北野天満宮は人をまつった神。どちらも災いをしずめる祈りから始まりました。はじまりの話を比べましょう。",
    },
    {
      id: "fushimiinari",
      text: "伏見稲荷大社はキツネ、北野天満宮は牛。神の使いとされる動物の像を、2つの神社で探してみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内で牛の像を見つけよう。牛は何の使いとされている？",
      choices: ["天神", "稲荷", "八幡", "春日"],
      answer: 0,
      reveal: "天神。道真が丑年生まれだったことが由来といわれます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "楼門と拝殿のあいだの門を見つけよう。中門のもう1つの名前は？",
      choices: ["三光門", "矢の根門", "応天門", "勅使門"],
      answer: 0,
      reveal: "三光門。重要文化財です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。いまの社殿を1607年に建てたのはだれ？",
      choices: ["豊臣秀吉", "豊臣秀頼", "徳川家康", "菅原道真"],
      answer: 1,
      reveal:
        "豊臣秀頼。社殿は国宝で、本殿と拝殿を「石の間」がつないでいます。",
    },
  ],
  quiz: [
    {
      q: "北野天満宮の境内に多い、神の使いとされる動物の像は何ですか。",
      a: "牛",
      why: "道真が丑年生まれだったことが由来といわれる。",
    },
    {
      q: "本殿と拝殿をつなぐ部分を何といいますか。",
      a: "石の間",
      why: "本殿・石の間・拝殿が1つの屋根でつながる。国宝。",
    },
    {
      q: "1587年に、北野で大きな茶会を開いたのはだれですか。",
      a: "豊臣秀吉",
      why: "「北野大茶湯」。社殿を建てたのは豊臣秀頼（1607年）。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「北野天満宮」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R2-01423.html",
    },
    {
      label: "京都市 景観資料「北野天満宮」周辺（PDF）",
      url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000339/339942/18_kitanotenmangu.pdf",
    },
    {
      label: "文化庁 広報誌「ぶんかる」北野天満宮",
      url: "https://www.bunka.go.jp/prmagazine/rensai/bunkazai/bunkazai_144.html",
    },
    {
      label: "GOOD LUCK TRIP「北野天満宮」（監修：北野天満宮）",
      url: "https://www.gltjp.com/ja/directory/item/12295/",
    },
  ],
  checkedAt: "2026-12-03",
};

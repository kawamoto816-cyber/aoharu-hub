import type { KyotoSpot } from "../types";

// 上御霊神社（正式には御霊神社。京都市上京区上御霊竪町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、観光庁の多言語解説文データベース「御霊神社」（日本語・英語）、ニッポン旅マガジン、上京区役所の資料（2024年）、
//   奈良文化財研究所の全国遺跡報告総覧にある「リーフレット京都」（2014年）で確かめた（2026-12-04）。
// まつる神の名前（早良親王など）は、読めた資料に書かれていないので書かない。観光庁の書き方にそって「無実の罪で亡くなった人たちの霊をしずめる」とする。
// 863年の神泉苑の御霊会、からいもち、本殿の由来は、読めた資料にないので書かない。
// 南門（伏見城から）の写真はどれが南門か確かめられないので、写真は楼門・鳥居・社殿・石碑にする。
// 公式サイトの URL は確かめられなかったので、official は観光庁の多言語解説文。拝観料・時間は書かない。

export const KAMIGORYO: KyotoSpot = {
  id: "kamigoryo",
  kind: "jinja",
  name: "上御霊神社",
  reading: "かみごりょうじんじゃ",
  hitokoto:
    "11年つづいた応仁の乱が、はじまった場所。もとは、無実の罪で亡くなった人たちの霊をしずめ、都を守るための神社だった。",
  data: [
    ["正式な名前", "御霊神社"],
    [
      "始まり",
      "観光庁の解説によると、平安京ができた794年ごろ、桓武天皇が都と国を守るために建てさせた",
    ],
    ["応仁の乱", "1467年1月18日、この境内の戦い（御霊合戦）からはじまった"],
    ["お祭り", "5月18日の御霊祭がいちばん大きなお祭り"],
    ["場所", "京都市上京区。地下鉄烏丸線「鞍馬口」駅が近い"],
  ],
  image: {
    src: "/media/kyoto/kamigoryo.jpg",
    width: 1280,
    height: 960,
    alt: "2階建ての黒っぽい木の門。前に石の狛犬と灯ろう",
    credit: {
      via: "Wikimedia Commons",
      author: "Naokijp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kamigoryo_Shrine_in_Kyoto_Two-storied_gate_01.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「御霊神社」",
    url: "https://www.mlit.go.jp/tagengo-db/en/R2-01420.html",
  },
  tour: [
    {
      src: "/media/kyoto/kamigoryo-t1.jpg",
      width: 1280,
      height: 960,
      alt: "通りに面して立つ石の鳥居と、奥の木立",
      caption: "通りに面した鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "hiroaki",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Torii_of_Kamigory%C5%8D_Shrine_-_Dec_4,_2016.jpg",
      },
    },
    {
      src: "/media/kyoto/kamigoryo-t2.jpg",
      width: 1280,
      height: 851,
      alt: "むらさき色の幕がかかり、ちょうちんがならぶ社殿",
      caption: "社殿（祭りの前で、むらさきの幕がかかっている）",
      credit: {
        via: "Wikimedia Commons",
        author: "Atelier Verde",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kamigoryo_Shrine140516NI2.JPG",
      },
    },
  ],
  points: [
    {
      title: "「応仁の乱勃発地」の石碑",
      body: "鳥居のそばに、「応仁の乱勃発地」ときざんだ石碑が立っています。1467年から1477年まで、11年つづいた戦乱は、ここから始まりました。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/kamigoryo-p0.jpg",
        width: 1280,
        height: 960,
        alt: "石の台のそばに立つ、細長い石の碑。「応仁の乱勃発地」ときざまれている",
        caption: "応仁の乱勃発地の石碑",
        credit: {
          via: "Wikimedia Commons",
          author: "ue",
          license: "CC BY-SA 2.1 jp",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/2.1/jp/",
          source:
            "https://commons.wikimedia.org/wiki/File:%C5%8Cnin_War_monument,_Kamigory%C5%8D-jinja.jpg",
        },
      },
    },
    {
      title: "伏見城から来た南門",
      body: "観光庁の解説によると、南門は、16世紀の終わりに建てなおされたときのもので、もとは豊臣秀吉の伏見城の門でした。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "霊をしずめる神社",
      body: "観光庁の解説によると、この神社は、争いにやぶれて無実の罪で亡くなった人たちの霊をしずめるための神社です。その中には、権力あらそいのすえに流され、神社ができる10年ほど前に亡くなった、桓武天皇の弟もふくまれます。",
    },
    {
      title: "応仁の乱のはじまり",
      body: "1467年（応仁元年）1月18日、将軍足利義政の命で畠山家の主の座を追われた畠山政長が、この神社に兵を集めました。そこへ畠山義就の軍がせめかかります。政長は拝殿に火をつけて、細川勝元の屋敷へにげました。この「御霊合戦」から応仁の乱が始まり、1477年までつづきました。",
    },
    {
      title: "御所へ向かう神輿",
      body: "5月18日の御霊祭では、ふだんは拝殿におさめられている神輿が、神社と京都御所のあいだをねり歩きます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安京ができたころまでさかのぼる" },
    { key: "文化財", score: 3, why: "伏見城から来たと伝わる南門" },
    { key: "歴史の舞台", score: 5, why: "応仁の乱がはじまった場所" },
    { key: "技", score: 3, why: "桃山時代の南門" },
    { key: "影響", score: 4, why: "霊をしずめる「御霊信仰」の神社" },
  ],
  compare: [
    {
      id: "kitanotenmangu",
      text: "北野天満宮も上御霊神社も、亡くなった人の霊をしずめるためにまつられた神社です。だれがまつられているかを比べましょう。",
    },
    {
      id: "gokonomiya",
      text: "御香宮神社の表門も、上御霊神社の南門も、伏見城から来たと伝わります。2つの門を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "鳥居のそばの石碑を見つけよう。何と書いてある？",
      choices: [
        "応仁の乱勃発地",
        "平安京発祥の地",
        "坂本龍馬遭難之地",
        "本能寺跡",
      ],
      answer: 0,
      reveal: "1467年、応仁の乱はこの神社の境内での戦いから始まりました。",
    },
    {
      id: "m2",
      kind: "read",
      task: "説明の札を読もう。南門は、もとはどこにあった門？",
      choices: ["伏見城", "大坂城", "二条城", "安土城"],
      answer: 0,
      reveal: "豊臣秀吉の伏見城の門だったと伝えられます。",
    },
    {
      id: "m3",
      kind: "find",
      task: "南門を見つけよう。この門は、何時代のおわりに建てられたもの？",
      choices: [
        "16世紀のおわり（安土桃山時代）",
        "奈良時代",
        "明治時代",
        "昭和時代",
      ],
      answer: 0,
      reveal:
        "16世紀のおわりの建てなおしのときのもので、伏見城の門だったと伝えられます。",
    },
  ],
  quiz: [
    {
      q: "上御霊神社の境内での戦いから始まった、11年つづいた戦乱は何ですか。",
      a: "応仁の乱",
      why: "1467年1月18日の御霊合戦から。",
    },
    {
      q: "御霊合戦で、この神社に兵を集めたのはだれですか。",
      a: "畠山政長",
      why: "畠山義就の軍がせめかかった。",
    },
    {
      q: "上御霊神社の南門は、もとはどこの門だったと伝えられますか。",
      a: "伏見城",
      why: "豊臣秀吉の城。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「御霊神社」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R2-01420.html",
    },
    {
      label: "ニッポン旅マガジン「応仁の乱勃発地」",
      url: "https://tabi-mag.jp/ky0538/",
    },
    {
      label: "上京区役所の資料（2024年）",
      url: "https://www.city.kyoto.lg.jp/kamigyo/cmsfiles/contents/0000332/332950/hodo_higashijin.pdf",
    },
    {
      label: "リーフレット京都（全国遺跡報告総覧）",
      url: "https://sitereports.nabunken.go.jp/files/attach/48/48398/129519_1_%E3%83%AA%E3%83%BC%E3%83%95%E3%83%AC%E3%83%83%E3%83%88%E4%BA%AC%E9%83%BD.pdf",
    },
  ],
  checkedAt: "2026-12-04",
};

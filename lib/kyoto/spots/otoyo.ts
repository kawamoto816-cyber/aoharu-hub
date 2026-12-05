import type { KyotoSpot } from "../types";

// 大豊神社（京都市左京区鹿ケ谷宮ノ前町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、大豊神社 公式サイト（トップ・神社について・境内をご案内）と、京都観光Navi で確かめた（2026-12-05）。
// 狛ねずみの神話は、公式の言い方「素戔嗚尊からの試練を、ねずみの助けで乗りこえた」で書く（火の話は資料にないので書かない）。
// 狛巳は、公式では本殿前（大国社ではない）。椿の樹齢は公式の中で300年・400年とゆれるので書かない。料金・時間は書かない。

export const OTOYO: KyotoSpot = {
  id: "otoyo",
  kind: "jinja",
  name: "大豊神社",
  reading: "おおとよじんじゃ",
  hitokoto:
    "哲学の道の近くにある「狛ねずみの社」。こま犬のかわりに、ねずみ・さる・とび・きつね・へびが、それぞれの社を守っている。887年、宇多天皇の病気がなおるようにいのって始まったと伝わる。",
  data: [
    ["まつる神", "少彦名命・菅原道真・応神天皇"],
    ["始まり", "887年（仁和3年）、宇多天皇の病気平癒をいのって"],
    ["名所", "樹齢約250年の枝垂紅梅、100本をこえる椿"],
    ["場所", "京都市左京区鹿ケ谷宮ノ前町"],
  ],
  image: {
    src: "/media/kyoto/otoyo.jpg",
    width: 1280,
    height: 960,
    alt: "小さな社と、左右の台の上のねずみの像",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Otoyo-jinja_Daikokusha.jpg",
    },
  },
  official: {
    label: "大豊神社 公式サイト",
    url: "https://ootoyojinja.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/otoyo-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石の鳥居の先の、小さな社",
      caption: "境内の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Otoyo-jinja.jpg",
      },
    },
    {
      src: "/media/kyoto/otoyo-t2.jpg",
      width: 1280,
      height: 960,
      alt: "木々にかこまれた、屋根だけの拝殿",
      caption: "拝殿",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Otoyo-jinja_haiden.jpg",
      },
    },
  ],
  points: [
    {
      title: "狛ねずみ",
      body: "境内の大国社の前には、こま犬ではなく「狛ねずみ」がいます。まつられている大国主命が、素戔嗚尊からあたえられた試練を、ねずみの助けで乗りこえたという『古事記』の神話にちなんでいます。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/otoyo-p0.jpg",
        width: 1280,
        height: 960,
        alt: "石でできた、丸いねずみの像",
        caption: "狛ねずみ",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Otoyo-jinja_Komanezumi2.jpg",
        },
      },
    },
    {
      title: "さる・とび・きつね・へび",
      body: "日吉社には比叡山を守る「狛さる」、愛宕社には山を空から守る「狛とび」、稲荷社には稲荷神の使いの「狛きつね」がいます。本殿の前には、健康長寿や金運のしるしの「狛巳（へび）」がいます。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/otoyo-p1.jpg",
        width: 1280,
        height: 960,
        alt: "木にかこまれた、小さな2つの社",
        caption: "愛宕社・日吉社",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Otoyo-jinja_Atago%2Bhiyoshi.jpg",
        },
      },
    },
    {
      title: "梅と椿の名所",
      body: "公式サイトによると、境内には「洛中一」ともいわれる樹齢約250年の枝垂紅梅があり、椿の木も100本をこえます。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "天皇の病気をなおすために",
      body: "887年、宇多天皇の病気がなおるようにと、天皇の命を受けた藤原淑子が、医薬の神・少彦名命を、京都御所の真東にあたる椿ヶ峰にまつったのが始まりです。1017年ごろ、いまの場所にうつりました。",
    },
    {
      title: "南禅寺から法然院までの神さま",
      body: "大豊神社は、北は法然院・霊鑑寺から、南は永観堂・南禅寺までの土地の神（産土神）です。5月4日の氏神祭では、この地域を神輿がめぐります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "887年に始まったと伝わる" },
    {
      key: "文化財",
      score: 2,
      why: "国や府の指定文化財は資料で確かめられなかった",
    },
    { key: "歴史の舞台", score: 3, why: "宇多天皇の病気平癒をいのった勅願社" },
    { key: "技", score: 3, why: "動物のこま（狛ねずみなど）" },
    {
      key: "影響",
      score: 4,
      why: "「狛ねずみの社」として全国から人がおとずれる",
    },
  ],
  compare: [
    {
      id: "nyakuoji",
      text: "熊野若王子神社も、哲学の道ぞいの神社です。大豊神社の狛ねずみと、若王子の梛の木のお守りなど、2つの神社の名物を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "大国社の前にいる、こま犬のかわりの動物をさがそう。何？",
      choices: ["ねずみ", "うさぎ", "いのしし", "しか"],
      answer: 0,
      reveal: "ねずみ。大国主命を助けた神話にちなみます。",
    },
    {
      id: "m2",
      kind: "count",
      task: "境内で、こま犬のかわりの動物を何種類見つけられるかな？",
      choices: ["5種類", "2種類", "3種類", "1種類"],
      answer: 0,
      reveal: "5種類。ねずみ・さる・とび・きつね・へびです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本殿にまつられている、医薬の神はだれ？",
      choices: ["少彦名命", "大国主命", "素戔嗚尊", "天照大神"],
      answer: 0,
      reveal: "少彦名命。宇多天皇の病気平癒をいのってまつられました。",
    },
  ],
  quiz: [
    {
      q: "大豊神社の狛ねずみは、どんな神話にちなんでいますか。",
      a: "大国主命が、素戔嗚尊からの試練を、ねずみの助けで乗りこえた話",
      why: "『古事記』の神話。",
    },
    {
      q: "大豊神社は、だれの病気がなおるようにいのって始まりましたか。",
      a: "宇多天皇",
      why: "887年、藤原淑子が天皇の命を受けた。",
    },
    {
      q: "狛さる・狛とびは、それぞれどの山を守る動物ですか。",
      a: "狛さるは比叡山、狛とびは愛宕山",
      why: "日吉社と愛宕社の前にいる。",
    },
  ],
  sources: [
    {
      label: "大豊神社 公式サイト",
      url: "https://ootoyojinja.jp/",
    },
    {
      label: "大豊神社 公式サイト「神社について」",
      url: "https://ootoyojinja.jp/about/",
    },
    {
      label: "大豊神社 公式サイト「境内をご案内」",
      url: "https://ootoyojinja.jp/precincts/",
    },
    {
      label: "京都観光Navi「大豊神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?tourism_id=551",
    },
  ],
  checkedAt: "2026-12-05",
};

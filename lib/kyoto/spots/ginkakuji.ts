import type { KyotoSpot } from "../types";

// 銀閣寺（慈照寺）。事実は相国寺の公式サイト（銀閣寺について・境内案内）と、文化庁の世界遺産推薦書・京都市の包括的保存管理計画で確認（2026-12-03）。
// 「銀箔をはる予定だった」などの話は公式ページにないので書かない。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const GINKAKUJI: KyotoSpot = {
  id: "ginkakuji",
  kind: "tera",
  name: "銀閣寺",
  reading: "ぎんかくじ",
  formal: "東山慈照寺（じしょうじ）",
  hitokoto:
    "将軍・足利義政が東山に造った山荘が、その死後に禅寺になった。書院造や茶の湯など、いまの和室のもとになる「東山文化」の舞台。",
  data: [
    ["正式な名前", "東山慈照寺（臨済宗相国寺派。相国寺の山外塔頭）"],
    ["はじまり", "文明14年（1482年）、足利義政が東山殿の造営をはじめる"],
    ["寺になった", "義政が1490年に亡くなったあと、遺言により禅寺に"],
    ["文化財", "観音殿（銀閣）と東求堂が国宝。庭が特別名勝"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市左京区"],
  ],
  image: {
    src: "/media/kyoto/ginkakuji.jpg",
    width: 1280,
    height: 879,
    alt: "松の木と池のある庭の奥に、2階建ての観音殿（銀閣）が木々のあいだに見える",
    credit: {
      via: "Wikimedia Commons",
      author: "Marie-Sophie Mejan",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ginkaku-ji_(Silver_pavilion).jpg",
    },
  },
  official: {
    label: "銀閣寺（慈照寺）公式サイト（相国寺。拝観の案内はこちら）",
    url: "https://www.shokoku-ji.jp/ginkakuji/",
  },
  tour: [
    {
      src: "/media/kyoto/ginkakuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "両がわに高い生け垣がつづく参道",
      caption: "参道の生け垣",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Hedge_of_Jishoji_(Ginkakuji)_Temple.JPG",
      },
    },
    {
      src: "/media/kyoto/ginkakuji-t2.jpg",
      width: 1280,
      height: 721,
      alt: "白い砂を段に盛った庭",
      caption: "銀沙灘",
      credit: {
        via: "Wikimedia Commons",
        author: "Renate Hano",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ginkaku-Ji,_Zen-Garten.jpg",
      },
    },
    {
      src: "/media/kyoto/ginkakuji-t3.jpg",
      width: 1280,
      height: 855,
      alt: "木々の向こうに見える観音殿の屋根",
      caption: "木々ごしの観音殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Jakub Hałun",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Silver_Pavilion,_Ginkaku-ji,_Kyoto,_20240820_1047_4990.jpg",
      },
    },
    {
      src: "/media/kyoto/ginkakuji-t4.jpg",
      width: 1280,
      height: 832,
      alt: "高いところから見下ろした境内。観音殿と建物の屋根、その先に京都の町",
      caption: "展望所から見た境内と町",
      credit: {
        via: "Wikimedia Commons",
        author: "Kakidai",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:View_of_Ginkakuji_from_above.JPG",
      },
    },
  ],
  points: [
    {
      title: "2つだけ残った建物",
      body: "義政の東山殿の建物でいまに残るのは、観音殿（銀閣）と東求堂の2つだけです。どちらも国宝。1550年の火事で、ほかの建物は焼けてしまいました。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/ginkakuji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "白い砂を広げた庭の向こうに、低い屋根の建物がならぶ",
        caption: "東求堂と銀沙灘",
        credit: {
          via: "Wikimedia Commons",
          author: "そらみみ",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Togudo_and_Ginshadan_of_Jishoji_(Ginkakuji)_Temple.JPG",
        },
      },
    },
    {
      title: "金閣・瑠璃殿につづく楼閣",
      body: "観音殿は、1階が心空殿、2階が潮音閣。寺は、鹿苑寺の舎利殿（金閣）、西芳寺の瑠璃殿につづく楼閣で、室町時代の楼閣の庭園建築として残るただ1つのもの、と説明しています。",
      kata: ["tatemono", "ricchi"],
      image: {
        src: "/media/kyoto/ginkakuji-p1.jpg",
        width: 1280,
        height: 1094,
        alt: "池のほとりに立つ2階建ての観音殿。屋根の上に鳳凰",
        caption: "観音殿（銀閣）",
        credit: {
          via: "Wikimedia Commons",
          author: "Laitr Keiows",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ginkaku-ji_after_being_restored_in_2008.jpg",
        },
      },
    },
    {
      title: "白い砂の山",
      body: "方丈の前には、白い砂を段に盛った銀沙灘と、円すいの形に盛った向月台があります。寺は、これらは室町時代より後にできたものと考えられ、「月の光を映す」などの説明は俗説だとしています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/ginkakuji-p2.jpg",
        width: 1280,
        height: 825,
        alt: "すじ模様をつけた白い砂の庭と、円すいの形に盛った砂の山",
        caption: "銀沙灘と向月台",
        credit: {
          via: "Wikimedia Commons",
          author: "Zairon",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kyoto_Ginkaku-ji_Garten_05.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "「銀閣寺」は江戸時代のよび名",
      body: "正式な名前は慈照寺で、義政の院号「慈照院」からとられました。「銀閣寺」というよび名は、江戸時代に金閣寺と対比してよばれるようになったものとされます。",
    },
    {
      title: "東山文化",
      body: "義政のまわりでは、書院造の部屋のつくり、書院の飾り方、村田珠光の茶の湯などが育ちました。寺はこれを東山文化として紹介しています。",
    },
    {
      title: "二条城へ運ばれた石",
      body: "寺によると、庭にあった「九山八海石」は、織田信長のころに二条城へ運び出されました。名石は、時の権力者のあいだを動いていきました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1482年に東山殿の造営がはじまる" },
    { key: "文化財", score: 5, why: "観音殿と東求堂が国宝、庭が特別名勝" },
    { key: "歴史の舞台", score: 5, why: "室町幕府8代将軍・足利義政の東山殿" },
    { key: "技", score: 4, why: "書院造のはじまりにつながる建物" },
    { key: "影響", score: 5, why: "書院や茶の湯など、のちの和の暮らしのもと" },
  ],
  compare: [
    {
      id: "kinkakuji",
      text: "足利義満が建てた金閣と比べましょう。金箔の楼閣と、木の色の楼閣。どちらも将軍の別荘が禅寺になりました。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "方丈の前で、円すいの形に盛られた白い砂の山をさがそう。名前は？",
      choices: ["銀沙灘", "向月台", "立砂", "鏡湖池"],
      answer: 1,
      reveal: "向月台です。となりの段になった砂は銀沙灘。",
    },
    {
      id: "m2",
      kind: "count",
      task: "観音殿（銀閣）を外から見よう。何階建て？",
      choices: ["1階建て", "2階建て", "3階建て", "5階建て"],
      answer: 1,
      reveal: "2階建て。1階が心空殿、2階が潮音閣です。",
    },
    {
      id: "m3",
      kind: "find",
      task: "義政の時代から残る建物は、観音殿のほかにもう1つ。さがして名前を確かめよう。",
      choices: ["東求堂", "方丈", "舎利殿", "庫裏"],
      answer: 0,
      reveal: "東求堂です。観音殿とともに国宝。",
    },
  ],
  quiz: [
    {
      q: "銀閣の1階と2階には、それぞれ名前があります。何と何ですか。",
      a: "1階が心空殿、2階が潮音閣",
      why: "観音殿（銀閣）は2階建ての楼閣。",
    },
    {
      q: "方丈の前にある、円すいの形をした白い砂の山の名前は何ですか。",
      a: "向月台",
      why: "段に盛った白砂は銀沙灘。寺は、どちらも室町時代より後にできたと考えている。",
    },
    {
      q: "義政の時代から残っている建物は2つあります。銀閣と、もう1つは何ですか。",
      a: "東求堂",
      why: "もとは持仏堂（阿弥陀堂）として使われた。国宝。",
    },
  ],
  sources: [
    {
      label: "相国寺 公式サイト「銀閣寺について」",
      url: "https://www.shokoku-ji.jp/ginkakuji/about/",
    },
    {
      label: "相国寺 公式サイト「銀閣寺 境内案内」",
      url: "https://www.shokoku-ji.jp/ginkakuji/guide/",
    },
    {
      label: "文化庁「古都京都の文化財」世界遺産 推薦書（資産の所在地）",
      url: "https://online.bunka.go.jp/suisensyo/kyoto/MAINTEXT/1-j.html",
    },
    {
      label:
        "京都市ほか「世界遺産『古都京都の文化財』包括的保存管理計画」（令和5年3月）表5",
      url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000005/5538/CMP01.pdf",
    },
  ],
  checkedAt: "2026-12-03",
};

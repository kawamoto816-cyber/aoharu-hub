import type { KyotoSpot } from "../types";

// 金閣寺（鹿苑寺）。事実は相国寺の公式サイト（金閣寺について・境内案内）と、文化庁の世界遺産推薦書・京都市の包括的保存管理計画で確認（2026-12-03）。
// 公式ページで確かめられなかったこと（1950年の焼失と1955年の再建など）は書かない。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const KINKAKUJI: KyotoSpot = {
  id: "kinkakuji",
  kind: "tera",
  name: "金閣寺",
  reading: "きんかくじ",
  formal: "鹿苑寺（ろくおんじ）",
  hitokoto:
    "将軍・足利義満の別荘が、その死後に禅寺になった。池の上に、階ごとに建て方のちがう金色の舎利殿が建つ。",
  data: [
    ["正式な名前", "鹿苑寺（臨済宗相国寺派。相国寺の山外塔頭）"],
    ["はじまり", "応永4年（1397年）、足利義満が北山殿の造営をはじめる"],
    ["寺になった", "義満の死後、遺言により禅寺に。夢窓国師を開山にむかえる"],
    ["文化財", "庭園（鹿苑寺庭園）が特別史跡・特別名勝"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市北区"],
  ],
  image: {
    src: "/media/kyoto/kinkakuji.jpg",
    width: 1280,
    height: 960,
    alt: "池の向こうに、2階と3階が金色にかがやく3階建ての舎利殿。水面に建物と松の木が映っている",
    credit: {
      via: "Wikimedia Commons",
      author: "Keith Pomakis",
      license: "CC BY-SA 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kinkakuji_2004-09-21.jpg",
    },
  },
  official: {
    label: "金閣寺（鹿苑寺）公式サイト（相国寺。拝観の案内はこちら）",
    url: "https://www.shokoku-ji.jp/kinkakuji/",
  },
  tour: [
    {
      src: "/media/kyoto/kinkakuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石だたみの先に立つ瓦屋根の門",
      caption: "総門",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Somon_Gate_of_Rokuonji_Temple.jpg",
      },
    },
    {
      src: "/media/kyoto/kinkakuji-t2.jpg",
      width: 1280,
      height: 865,
      alt: "池の向こうに立つ金閣。水面に金閣が映っている",
      caption: "鏡湖池ごしの金閣",
      credit: {
        via: "Wikimedia Commons",
        author: "Arian Zwegers from Brussels, Belgium",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto,_Kinkaku-ji,_Golden_Temple_(6172337393).jpg",
      },
    },
    {
      src: "/media/kyoto/kinkakuji-t3.jpg",
      width: 1280,
      height: 916,
      alt: "金閣を横から見たところ。池に松の生えた島がうかぶ",
      caption: "金閣の横から見た鏡湖池",
      credit: {
        via: "Wikimedia Commons",
        author: "Zairon",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Rokuon-ji_Kyoko-chi-Teich_2.jpg",
      },
    },
    {
      src: "/media/kyoto/kinkakuji-t4.jpg",
      width: 1280,
      height: 893,
      alt: "松の生えた島がうかぶ池",
      caption: "鏡湖池の島",
      credit: {
        via: "Wikimedia Commons",
        author: "Zairon",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Rokuon-ji_Kyoko-chi-Teich_1.jpg",
      },
    },
    {
      src: "/media/kyoto/kinkakuji-t5.jpg",
      width: 1280,
      height: 960,
      alt: "茅葺き屋根の茶室を正面から見たところ",
      caption: "夕佳亭",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sekkatei_in_Rokuonji_Temple.JPG",
      },
    },
  ],
  points: [
    {
      title: "3つの階で建て方がちがう",
      body: "舎利殿（金閣）は、1階が寝殿造（法水院）、2階が武家造（潮音洞）、3階が中国風の禅宗仏殿造（究竟頂）。1つの建物に、公家・武家・禅寺の3つの建て方が重なっています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/kinkakuji-p0.jpg",
        width: 1280,
        height: 853,
        alt: "松の木の向こうに立つ金閣。1階は白い壁と木の柱、2階と3階は金色",
        caption: "1階・2階・3階で、つくりがちがう",
        credit: {
          via: "Wikimedia Commons",
          author: "Ray in Manila",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kinkakuji_(Golden_Pavilion),_Kyoto,_Japan_-_34036736784.jpg",
        },
      },
    },
    {
      title: "金は2階と3階だけ",
      body: "金箔がはられているのは2階と3階で、漆の上に純金の箔をおしています。屋根は檜の樹皮でふいた柿葺で、てっぺんに鳳凰がとまっています。",
      kata: ["tatemono", "sakuhin"],
      image: {
        src: "/media/kyoto/kinkakuji-p1.jpg",
        width: 1280,
        height: 853,
        alt: "金閣の屋根のてっぺんに立つ、金色の鳳凰",
        caption: "屋根の上の鳳凰",
        credit: {
          via: "Wikimedia Commons",
          author: "lumoplank",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kinkaku-ji,_Ginkaku-ji_and_Daitoku-ji_-_KyotoTemples401.jpg",
        },
      },
    },
    {
      title: "池を中心にした庭",
      body: "境内の中心は鏡湖池（約6,600平方メートル）で、池の中に葦原島や畠山石があります。庭は特別史跡・特別名勝に指定されています。龍門滝の下には、滝を登る鯉を表した鯉魚石が置かれています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/kinkakuji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "木々の間を落ちる細い滝と、その下に立つ石",
        caption: "龍門滝と鯉魚石",
        credit: {
          via: "Wikimedia Commons",
          author: "そらみみ",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ryumonnotaki_Waterfall_and_Carp_Stone_in_Rokuonji_Temple.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "貴族の山荘から将軍の別荘へ",
      body: "もとは鎌倉時代の貴族・西園寺公経の山荘（北山第）でした。足利義満がこれをゆずり受け、応永4年（1397年）に北山殿を造りはじめます。寺の名前「鹿苑寺」は、義満の法号「鹿苑院殿」からとられました。",
    },
    {
      title: "夕日の茶室",
      body: "江戸時代に庭を整えた鳳林承章が、茶人の金森宗和に建てさせた茶室が「夕佳亭」です。夕日に映える金閣がとくに美しいことから、この名がついたとされます。",
      image: {
        src: "/media/kyoto/kinkakuji-s1.jpg",
        width: 1280,
        height: 960,
        alt: "苔むした茅葺き屋根の小さな茶室",
        caption: "茶室「夕佳亭」",
        credit: {
          via: "Wikimedia Commons",
          author: "そらみみ",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Sekkatei_Teahouse_in_Rokuonji_Temple.jpg",
        },
      },
    },
    {
      title: "昭和の金箔のはり替え",
      body: "昭和62年（1987年）の秋、漆のぬり替えと金箔のはり替え、天井画や義満像の修復が行われました。いまの輝きは、このときのものです。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1397年に北山殿の造営がはじまる" },
    { key: "文化財", score: 4, why: "庭園が特別史跡・特別名勝" },
    { key: "歴史の舞台", score: 5, why: "室町幕府3代将軍・足利義満の北山殿" },
    { key: "技", score: 5, why: "3つの建て方を重ねた舎利殿と、漆の上の金箔" },
    {
      key: "影響",
      score: 4,
      why: "銀閣（慈照寺の観音殿）は、金閣につづく楼閣とされる",
    },
  ],
  compare: [
    {
      id: "ginkakuji",
      text: "足利義政が建てた銀閣と比べましょう。どちらも将軍の別荘が、死後に禅寺になりました。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "金閣の屋根のいちばん上を見よう。とまっている鳥は？",
      choices: ["鶴", "鳳凰", "鷹", "にわとり"],
      answer: 1,
      reveal: "鳳凰です。屋根は檜の樹皮でふいた柿葺。",
    },
    {
      id: "m2",
      kind: "find",
      task: "金閣を近くで見よう。金箔がはられているのは何階？",
      choices: ["1階だけ", "1階と2階", "2階と3階", "ぜんぶの階"],
      answer: 2,
      reveal: "2階と3階だけ。1階は白い壁と木のままです。",
    },
    {
      id: "m3",
      kind: "find",
      task: "龍門滝をさがそう。滝の下に置かれた石は、何を表している？",
      choices: ["亀", "鯉", "舟", "龍のたまご"],
      answer: 1,
      reveal: "滝を登ろうとする鯉を表す「鯉魚石」です。",
    },
  ],
  quiz: [
    {
      q: "金閣の1階・2階・3階で、建て方はどうちがいますか。窓や柱を見くらべてみましょう。",
      a: "1階は寝殿造、2階は武家造、3階は禅宗仏殿造",
      why: "公家・武家・禅寺の3つの様式が重なっている。",
    },
    {
      q: "金閣の屋根のいちばん上に、何がとまっていますか。",
      a: "鳳凰",
      why: "屋根は柿葺で、頂上に鳳凰がある。",
    },
    {
      q: "龍門滝の下にある石は、何を表していますか。",
      a: "滝を登ろうとする鯉（鯉魚石）",
      why: "鯉が滝を登ると龍になるという「登竜門」の言い伝えにちなむ。",
    },
  ],
  sources: [
    {
      label: "相国寺 公式サイト「金閣寺について」",
      url: "https://www.shokoku-ji.jp/kinkakuji/about/",
    },
    {
      label: "相国寺 公式サイト「金閣寺 境内案内」",
      url: "https://www.shokoku-ji.jp/kinkakuji/guide/",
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

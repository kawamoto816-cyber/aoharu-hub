import type { KyotoSpot } from "../types";

// 南禅寺。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は文化庁 国指定文化財等データベース（南禅寺方丈）、京都市の景観資料「南禅寺周辺エリア」（水路閣・三門と勅使門が重要文化財・方丈庭園が名勝）、
// るるぶ&more.（1291年・三門の再建年と高さ・藤堂高虎・小堀遠州）で確認（2026-12-03）。公式サイトは nanzenji.or.jp（ページの表示で確認）。
// 方丈の由来は「御所のどの建物か不明」とする文化庁の解説に合わせる（「秀吉が建てた建物」と書く資料もある）。

export const NANZENJI: KyotoSpot = {
  id: "nanzenji",
  kind: "tera",
  name: "南禅寺",
  reading: "なんぜんじ",
  hitokoto:
    "上皇の離宮が禅の寺になった。高さ22メートルの三門と、境内を通るレンガの水路閣が見どころ。",
  data: [
    ["宗派", "臨済宗南禅寺派の大本山"],
    ["はじまり", "亀山上皇（のち法皇）の離宮を禅寺に改めた（1291年とされる）"],
    ["方丈", "国宝。1610年に御所の建物を移したもの"],
    ["三門", "1628年に藤堂高虎が再建。高さ22メートル。重要文化財"],
    ["水路閣", "1888年完成。琵琶湖疏水の水を通すレンガ造りの水路橋"],
    ["場所", "京都市左京区"],
  ],
  image: {
    src: "/media/kyoto/nanzenji.jpg",
    width: 1280,
    height: 720,
    alt: "南禅寺の三門。参道の木立の奥に、2階建ての大きな門が建つ",
    credit: {
      via: "Wikimedia Commons",
      author: "Marc Costa Carcereny",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Nanzen-ji_-_Sanmon_gate_(Jan._2018).jpg",
    },
  },
  official: {
    label: "南禅寺 公式サイト（拝観の案内はこちら）",
    url: "https://nanzenji.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/nanzenji-t1.jpg",
      width: 1280,
      height: 906,
      alt: "青空の下、ななめ前から見た三門。まわりに赤いもみじ",
      caption: "ななめから見た三門",
      credit: {
        via: "Wikimedia Commons",
        author: "lumoplank",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Nanzen-ji,_Kyoto_-_Nanzenji7340.jpg",
      },
    },
    {
      src: "/media/kyoto/nanzenji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "レンガのアーチがおくまでつづく水路閣",
      caption: "水路閣のアーチを近くから",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:251213_Nanzen-ji_Suirokaku_Kyoto_Japan03s3.jpg",
      },
    },
    {
      src: "/media/kyoto/nanzenji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "木々と落ち葉のあいだを、まっすぐのびる水路",
      caption: "水路閣のあたりの水路",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:251213_Nanzen-ji_Suirokaku_Kyoto_Japan05s3.jpg",
      },
    },
  ],
  points: [
    {
      title: "御所から来た方丈",
      body: "方丈（国宝）は、1610年に御所の建物を移して建てたものです。もとが御所のどの建物だったかはわかっていませんが、欄間の彫刻や天井には、天皇の住まいの建物の形と合うところが多いとされます。",
      kata: ["tatemono"],
    },
    {
      title: "三門は戦いの供養",
      body: "三門は、藤堂高虎が大坂夏の陣で亡くなった人々をとむらうために、1628年に建て直しました。高さは22メートルあります。",
      kata: ["tatemono", "sakuhin"],
      image: {
        src: "/media/kyoto/nanzenji-p1.jpg",
        width: 1280,
        height: 720,
        alt: "木々のむこうに立つ、2階建ての大きな三門",
        caption: "南禅寺の三門",
        credit: {
          via: "Wikimedia Commons",
          author: "Marc Costa Carcereny",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Nanzen-ji_-_Sanmon_gate_(Jan._2018).jpg",
        },
      },
    },
    {
      title: "寺の中を水が通る",
      body: "水路閣は、明治時代に琵琶湖の水を京都へ引いた琵琶湖疏水の一部で、1888年に完成しました。設計は田辺朔郎です。お寺の境内を、半円のアーチがならぶレンガの水路橋が横切ります。",
      kata: ["ricchi", "tatemono"],
      image: {
        src: "/media/kyoto/nanzenji-p2.jpg",
        width: 1280,
        height: 853,
        alt: "アーチがならぶレンガづくりの水路橋。こけがついている",
        caption: "水路閣。レンガのアーチがならぶ",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:251213_Nanzen-ji_Suirokaku_Kyoto_Japan04s3.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "応仁の乱で焼けて",
      body: "1467年の応仁の乱の火事で、寺の建物はほとんど焼けました。1606年に豊臣秀頼が仏殿を建て直し、金地院崇伝が寺の再興に力をつくしました。いまの建物は桃山時代より後のものです。",
    },
    {
      title: "明治の寺と町",
      body: "明治時代、寺の土地の多くは国に引き取られ、25あった塔頭は17が統合されました。のちに元の寺の土地には、疏水の水を庭に引いた別邸が建てられていきました。",
    },
    {
      title: "日本で初めての水力発電所の近く",
      body: "南禅寺のそばの蹴上には、琵琶湖疏水の水で発電する発電所が明治24年（1891年）に動き出しました。京都市は、日本で最初の水力発電所と説明しています。",
      image: {
        src: "/media/kyoto/nanzenji-s2.jpg",
        width: 1280,
        height: 960,
        alt: "赤いレンガのかべと、アーチ形の窓がある建物",
        caption: "蹴上発電所のレンガの建物",
        credit: {
          via: "Wikimedia Commons",
          author: "Daderot",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Keage_Power_Station_-_IMG_5703.JPG",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "鎌倉時代に、上皇の離宮が寺になった" },
    { key: "文化財", score: 4, why: "方丈が国宝。三門・勅使門は重要文化財" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "応仁の乱で焼け、桃山・江戸に再興。明治の疏水",
    },
    { key: "技", score: 4, why: "御所の建物を移した方丈と、レンガの水路閣" },
    { key: "影響", score: 4, why: "臨済宗南禅寺派の大本山" },
  ],
  compare: [
    {
      id: "ninnaji",
      text: "仁和寺の金堂も、御所の紫宸殿を移したものです。御所の建物がお寺でどう使われているかを比べましょう。",
    },
    {
      id: "tenryuji",
      text: "天龍寺も臨済宗の大本山で、天皇のために建てられた禅寺です。南禅寺は上皇の離宮から、天龍寺は天皇の供養から。はじまりのちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "三門を見上げて、高さを予想しよう。およそ何メートル？",
      choices: ["約12メートル", "約22メートル", "約32メートル", "約42メートル"],
      answer: 1,
      reveal: "22メートル。藤堂高虎が1628年に建て直しました。",
    },
    {
      id: "m2",
      kind: "find",
      task: "水路閣を見つけて、アーチにさわれる所まで近づこう。何でできている？",
      choices: ["木", "石だけ", "レンガ", "鉄"],
      answer: 2,
      reveal: "レンガ。琵琶湖疏水の一部で、半円のアーチがならびます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "水路閣が完成したのは何年？",
      choices: ["1628年", "1788年", "1888年", "1934年"],
      answer: 2,
      reveal: "1888年。設計は田辺朔郎です。",
    },
  ],
  quiz: [
    {
      q: "三門の高さはおよそ何メートルですか。",
      a: "22メートル",
      why: "1628年に藤堂高虎が建て直した。",
    },
    {
      q: "水路閣のアーチは、何でできていますか。",
      a: "レンガ",
      why: "明治時代の琵琶湖疏水の水路橋。1888年に完成した。",
    },
    {
      q: "方丈は、もともとどこにあった建物ですか。",
      a: "御所",
      why: "1610年に移して建てた。どの建物だったかはわかっていない。",
    },
  ],
  sources: [
    {
      label: "文化庁 国指定文化財等データベース「南禅寺方丈」",
      url: "https://kunishitei.bunka.go.jp/bsys/maindetails/102/1639",
    },
    {
      label: "京都市 景観資料「南禅寺周辺エリア」（PDF）",
      url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000339/339942/22_nanzenzi.pdf",
    },
    {
      label: "るるぶ&more.「南禅寺」",
      url: "https://rurubu.jp/andmore/spot/80026203/",
    },
  ],
  checkedAt: "2026-12-03",
};

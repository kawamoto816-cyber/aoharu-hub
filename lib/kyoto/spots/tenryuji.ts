import type { KyotoSpot } from "../types";

// 天龍寺。事実は天龍寺の公式サイト（天龍寺について・境内案内）で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const TENRYUJI: KyotoSpot = {
  id: "tenryuji",
  kind: "tera",
  name: "天龍寺",
  reading: "てんりゅうじ",
  hitokoto:
    "後醍醐天皇の冥福を祈るために足利尊氏が建てた禅寺。夢窓疎石が作った庭は、日本で最初の史跡・特別名勝。",
  data: [
    ["はじまり", "暦応2年（1339年）。開基は足利尊氏、開山は夢窓疎石"],
    ["目的", "後醍醐天皇の菩提をとむらう"],
    ["宗派", "臨済宗天龍寺派の大本山"],
    ["文化財", "曹源池庭園が、わが国で最初の史跡・特別名勝"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市右京区（嵯峨嵐山）"],
  ],
  image: {
    src: "/media/kyoto/tenryuji.jpg",
    width: 1280,
    height: 836,
    alt: "岩をならべた池の向こうに、木々におおわれた山が広がる曹源池庭園",
    credit: {
      via: "Wikimedia Commons",
      author: "Don Ramey Logan",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Sogenchi_Garden_Tenryu-ji_temple_Kyoto_Japan_Don_Ramey_Logan.jpg",
    },
  },
  official: {
    label: "天龍寺 公式サイト（参拝の案内はこちら）",
    url: "https://www.tenryuji.com/",
  },
  tour: [
    {
      src: "/media/kyoto/tenryuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "白い壁と大きな屋根の法堂",
      caption: "法堂",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Tenryuji_hatto.jpg",
      },
    },
    {
      src: "/media/kyoto/tenryuji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "苔と松のある庭と、反った屋根の建物",
      caption: "法堂の前の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "lienyuan lee",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%A4%A9%E9%BE%8D%E5%AF%BA%E6%B3%95%E5%A0%82%E5%89%8D%E5%BA%AD_Front_Garden_of_the_Hodo_of_Tenryu-ji_Temple_-_panoramio.jpg",
      },
    },
    {
      src: "/media/kyoto/tenryuji-t3.jpg",
      width: 1280,
      height: 960,
      alt: "池にうかぶ、木と石のある小さな島",
      caption: "曹源池の島",
      credit: {
        via: "Wikimedia Commons",
        author: "Maechan0360",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%A4%A9%E7%AB%9C%E5%AF%BA_02.JPG",
      },
    },
  ],
  points: [
    {
      title: "嵐山を取りこむ庭",
      body: "曹源池庭園は、夢窓国師が約700年前に作った庭です。大堰川の向こうの嵐山や亀山を、庭の背景として取りこんでいます（借景）。わが国で最初に史跡・特別名勝に指定されました。",
      kata: ["niwa", "ricchi"],
      image: {
        src: "/media/kyoto/tenryuji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "建物の縁側から見た池の庭。池の向こうに木々と山が見える",
        caption: "大方丈から見た曹源池",
        credit: {
          via: "Wikimedia Commons",
          author: "Maechan0360",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%A4%A9%E7%AB%9C%E5%AF%BA_01.JPG",
        },
      },
    },
    {
      title: "天井の龍",
      body: "法堂の天井の雲龍図は、日本画家の加山又造が1997年（平成9年）にえがいたものです。それまでは、1899年に鈴木松年がえがいた天井画がありました。",
      kata: ["sakuhin"],
    },
    {
      title: "明治の伽藍",
      body: "いまの法堂・大方丈・庫裏は明治32年（1899年）にできたもので、伽藍は1935年ごろに今の形になりました。何度も焼けたあとに建て直された寺です。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/tenryuji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "横に長い大きな屋根の大方丈",
        caption: "大方丈",
        credit: {
          via: "Wikimedia Commons",
          author: "Shigeru-a24",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Tenryuji_(Kyoto)_Main_Hall.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "貿易船で建てた寺",
      body: "寺を建てる費用のために、足利直義と夢窓疎石は、元寇のあと途絶えていた元との貿易を再開し、その利益をあてることを考えました。この船は「天龍寺船」とよばれます。",
    },
    {
      title: "京都五山の第一位",
      body: "康永4年（1345年）に落慶し、京都五山の第一位とされました（南禅寺はその上に別格として置かれました）。",
    },
    {
      title: "8度の大火",
      body: "延文3年から元治元年（1864年）まで、寺は8度の大きな火事にあいました。いまの建物の多くが明治以降のものなのは、このためです。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1339年に開かれた" },
    { key: "文化財", score: 5, why: "曹源池庭園が日本最初の史跡・特別名勝" },
    { key: "歴史の舞台", score: 5, why: "足利尊氏が後醍醐天皇のために建てた" },
    { key: "技", score: 5, why: "嵐山を取りこむ夢窓疎石の庭" },
    { key: "影響", score: 4, why: "京都五山の第一位" },
  ],
  compare: [
    {
      id: "saihoji",
      text: "同じ夢窓疎石が整えた西芳寺（苔寺）の庭と比べましょう。山を借りる庭と、苔におおわれた庭です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "曹源池庭園の向こうに見える山をさがそう。庭の背景になっている山は？",
      choices: ["嵐山", "比叡山", "愛宕山", "東山"],
      answer: 0,
      reveal: "嵐山（と亀山）。山を庭の背景に取りこむ「借景」です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内で寺の歴史を読もう。寺を建てる費用のために、元へ送られた貿易船を何とよぶ？",
      choices: ["天龍寺船", "遣唐使船", "朱印船", "北前船"],
      answer: 0,
      reveal:
        "天龍寺船です。足利直義と夢窓疎石が、貿易の利益を寺の費用にあてることを考えました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。いまの法堂・大方丈・庫裏ができたのは、いつの時代？",
      choices: ["室町時代", "江戸時代", "明治時代", "昭和時代"],
      answer: 2,
      reveal: "明治32年（1899年）。寺は8度の大火にあい、建て直されました。",
    },
  ],
  quiz: [
    {
      q: "曹源池庭園の向こうに見える山の名前は何ですか。",
      a: "嵐山（と亀山）",
      why: "庭の外の山を背景に取りこむ借景。",
    },
    {
      q: "法堂の天井にえがかれているものは何ですか。",
      a: "龍（雲龍図）",
      why: "加山又造が1997年にえがいた。",
    },
    {
      q: "寺を建てる費用のために送られた船を、何とよびますか。",
      a: "天龍寺船",
      why: "元との貿易の利益を建設にあてた。",
    },
  ],
  sources: [
    {
      label: "天龍寺 公式サイト「天龍寺について」",
      url: "https://www.tenryuji.com/about/",
    },
    {
      label: "天龍寺 公式サイト「境内・山内案内」",
      url: "https://www.tenryuji.com/precincts/",
    },
  ],
  checkedAt: "2026-12-03",
};

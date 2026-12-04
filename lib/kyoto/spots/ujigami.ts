import type { KyotoSpot } from "../types";

// 宇治上神社。神社の公式サイトが見つからないので、事実は文化庁の国指定文化財等データベース（本殿・拝殿）と京都府の資料で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const UJIGAMI: KyotoSpot = {
  id: "ujigami",
  kind: "jinja",
  name: "宇治上神社",
  reading: "うじがみじんじゃ",
  hitokoto:
    "宇治川をはさんで平等院の向かいに建つ神社。本殿は、いま残る神社の建物でもっとも古いとされる。",
  data: [
    ["はじまり", "不明（文化庁のデータベースによる）"],
    ["祭神", "応神天皇・菟道稚郎子・仁徳天皇と伝えられる"],
    ["本殿", "平安時代後期。国宝（1952年）"],
    ["拝殿", "鎌倉時代前期。国宝（1952年）"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都府宇治市（宇治川の東岸、平等院の対岸）"],
  ],
  image: {
    src: "/media/kyoto/ujigami.jpg",
    width: 1280,
    height: 960,
    alt: "横に長い拝殿と、その前に盛られた2つの円すい形の砂。両わきに灯籠",
    credit: {
      via: "Wikimedia Commons",
      author: "Jim Gateley",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ujigami_Shrine,_Uji_City,_Japan_-_panoramio.jpg",
    },
  },
  official: {
    label: "文化庁 国指定文化財等データベース「宇治上神社本殿」",
    url: "https://kunishitei.bunka.go.jp/bsys/maindetails/102/1946",
  },
  tour: [
    {
      src: "/media/kyoto/ujigami-t1.jpg",
      width: 1280,
      height: 851,
      alt: "朱色の鳥居と、神社の名を刻んだ石柱",
      caption: "鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ujigami-jinja,_torii.jpg",
      },
    },
    {
      src: "/media/kyoto/ujigami-t2.jpg",
      width: 1280,
      height: 960,
      alt: "格子の戸がならぶ本殿の正面",
      caption: "本殿の覆屋",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%AE%87%E6%B2%BB%E4%B8%8A%E7%A5%9E%E7%A4%BE_%E6%9C%AC%E6%AE%BF%E8%A6%86%E5%B1%8B.JPG",
      },
    },
    {
      src: "/media/kyoto/ujigami-t3.jpg",
      width: 1280,
      height: 960,
      alt: "木々の間から見た本殿の屋根",
      caption: "ななめから見た本殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Jim G",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:DSC21849,_Ujigami_Shrine,_Uji_City,_Japan.jpg",
      },
    },
  ],
  points: [
    {
      title: "建物の中に3つの社",
      body: "本殿は、1つの大きな建物（覆屋）の中に、小さな社（内殿）が3つならぶ形です。覆屋と内殿は壁や屋根を共有していて、はじめから1つのものとして作られたと考えられています。まん中の社は、左右より小さく作られています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/ujigami-p0.jpg",
        width: 1280,
        height: 840,
        alt: "石段の上に立つ、横に長い屋根の本殿",
        caption: "本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ujigami-jinja,_honden.jpg",
        },
      },
    },
    {
      title: "いちばん古い流造",
      body: "本殿は11世紀の終わりから12世紀のはじめごろの建物で、文化庁は、流造としても神社の建物としても、いま残るもっとも古い例と説明しています。",
      kata: ["tatemono"],
    },
    {
      title: "住まいのような拝殿",
      body: "本殿の一段下に建つ拝殿は鎌倉時代前期の建物で、横に長く、住まいのような形をしています。宇治の離宮の建物を移したという言い伝えもありますが、文化庁は比較的新しい説としています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/ujigami-p2.jpg",
        width: 1280,
        height: 848,
        alt: "横に長い屋根の拝殿と、その前の砂の山",
        caption: "拝殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ujigami-jinja,_haiden.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "平等院の向かい",
      body: "神社は宇治川をはさんで平等院の向かいにあります。文化庁は、1053年に平等院の鳳凰堂ができて宇治に貴族が多く訪れるようになったころ、神社もととのえられたのだろうと説明しています。",
    },
    {
      title: "3つの社の中で古いのは",
      body: "3つの内殿のうち、左の社の蟇股（屋根の下の飾りの部材）がいちばん古いとされます。同じ建物の中でも、少しずつ時代がちがう部分があります。",
    },
    {
      title: "拝殿の中の手がかり",
      body: "拝殿の中の蟇股は14世紀のはじめごろのものと見られ、そのころに建て直しか大きな改修があったと考えられています。部材1つから、建物の歴史が読めます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "いま残るもっとも古い神社建築とされる" },
    { key: "文化財", score: 5, why: "本殿と拝殿の2棟が国宝" },
    { key: "歴史の舞台", score: 3, why: "平等院とともに栄えた宇治の神社" },
    { key: "技", score: 4, why: "覆屋の中に3つの内殿をおさめるつくり" },
    { key: "影響", score: 4, why: "流造の最古の例" },
  ],
  compare: [
    {
      id: "byodoin",
      text: "宇治川をはさんで向かいあう平等院と比べましょう。同じころに栄えた寺と神社です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "本殿の格子の中をのぞこう。小さな社はいくつならんでいる？",
      choices: ["1つ", "2つ", "3つ", "5つ"],
      answer: 2,
      reveal: "3つ。大きな建物（覆屋）の中にならんでいます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "3つの社を見くらべよう。大きさがちがうのは、どれ？",
      choices: ["左の社", "まん中の社", "右の社", "どれも同じ"],
      answer: 1,
      reveal: "まん中の社が、左右より小さく作られています。",
    },
    {
      id: "m3",
      kind: "find",
      task: "宇治川の向こう岸にある、有名な寺は？ 神社へ行く道で確かめよう。",
      choices: ["平等院", "萬福寺", "三室戸寺", "醍醐寺"],
      answer: 0,
      reveal: "平等院です。川をはさんで向かいあっています。",
    },
  ],
  quiz: [
    {
      q: "本殿の中には、小さな社がいくつならんでいますか。",
      a: "3つ",
      why: "1つの覆屋の中に、3つの内殿がならぶ。",
    },
    {
      q: "3つの社のうち、大きさがちがうのはどれですか。",
      a: "まん中の社（左右より小さい）",
      why: "文化庁の説明による。",
    },
    {
      q: "宇治川の向こう岸にある、有名な寺はどこですか。",
      a: "平等院",
      why: "神社は平等院の対岸にある。",
    },
  ],
  sources: [
    {
      label: "文化庁 国指定文化財等データベース「宇治上神社本殿」",
      url: "https://kunishitei.bunka.go.jp/bsys/maindetails/102/1946",
    },
    {
      label: "文化遺産オンライン「宇治上神社拝殿」",
      url: "https://online.bunka.go.jp/db/heritages/detail/186096",
    },
    {
      label: "京都府 山城広域振興局の資料（宇治上神社）",
      url: "https://www.pref.kyoto.jp/kyotoyamashiro/pdf/p4_5.pdf",
    },
  ],
  checkedAt: "2026-12-03",
};

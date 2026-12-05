import type { KyotoSpot } from "../types";

// 芬陀院（雪舟寺。東福寺の塔頭。京都市東山区本町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「芬陀院（雪舟寺）」（寺院の案内と駒札）、るるぶ&more.「芬陀院(雪舟寺)」、じゃらん「芬陀院」（編集の説明だけ）で確かめた（2026-12-05）。
// 雪舟の作は「伝わる」と書く。昭和の修理をした人の名前は読んだ資料にないので書かない。
// 亀島の石の伝説は、中身が資料にないので書かない。るるぶの再興の年は元号と年がかみあわないので書かない。料金・時間は書かない。

export const FUNDAIN: KyotoSpot = {
  id: "fundain",
  kind: "tera",
  name: "芬陀院",
  reading: "ふんだいん",
  hitokoto:
    "東福寺の塔頭（境内の小さな寺）。水墨画で有名な雪舟がつくったと伝わる「鶴亀の庭」があり、「雪舟寺」ともよばれる。鎌倉時代の終わりに、関白の一条内経が建てた。",
  data: [
    ["始まり", "元亨年間（1321〜1324年ごろ）、関白・一条内経が建てる"],
    ["別の名前", "雪舟寺"],
    ["庭", "雪舟の作と伝わる鶴亀の庭（禅院式の枯山水）"],
    ["場所", "京都市東山区本町"],
  ],
  image: {
    src: "/media/kyoto/fundain.jpg",
    width: 1280,
    height: 960,
    alt: "苔の庭に、石を組んだ島がうかぶ",
    credit: {
      via: "Wikimedia Commons",
      author: "Ｈｉｒｏ２００６",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E8%8A%AC%E9%99%80%E9%99%A22.JPG",
    },
  },
  official: {
    label: "京都観光Navi「芬陀院（雪舟寺）」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=452",
  },
  tour: [
    {
      src: "/media/kyoto/fundain-t1.jpg",
      width: 1280,
      height: 1031,
      alt: "瓦屋根の門と、奥へ続く石だたみ",
      caption: "門",
      credit: {
        via: "Wikimedia Commons",
        author: "Ｈｉｒｏ２００６",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E8%8A%AC%E9%99%80%E9%99%A2.JPG",
      },
    },
    {
      src: "/media/kyoto/fundain-t2.jpg",
      width: 1280,
      height: 960,
      alt: "丸い窓から見た庭の木々",
      caption: "丸い窓",
      credit: {
        via: "Wikimedia Commons",
        author: "Maechan0360",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E8%8A%AC%E9%99%80%E9%99%A2_01.JPG",
      },
    },
  ],
  points: [
    {
      title: "雪舟の鶴亀の庭",
      body: "京都観光Naviによると、芬陀院には雪舟がつくったと伝わる「鶴亀の庭」があり、そのため「雪舟寺」として知られています。一面の苔と、流れるような白砂の枯山水の庭です。駒札によると、室町時代の1460年代、関白・一条兼良の好みにより雪舟がつくったと伝わります。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/fundain-p0.jpg",
        width: 1050,
        height: 908,
        alt: "うす暗い部屋の奥に開いた戸から見える、緑の庭",
        caption: "部屋から見た庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Jun Kaneko",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Jun_Kaneko,_kyoto,_garden,_zen.jpg",
        },
      },
    },
    {
      title: "昭和に直された庭",
      body: "京都観光Naviの駒札によると、一部があれていた庭を、昭和12年（1937年）に元のすがたに直しました。",
      kata: ["niwa"],
    },
    {
      title: "茶室「図南亭」",
      body: "京都観光Naviによると、「茶関白」とよばれた一条恵観ゆかりの茶室「図南亭」があり、一条恵観が大切にした勾玉の形の手水鉢が残っています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/fundain-p2.jpg",
        width: 1215,
        height: 1135,
        alt: "丸い窓の向こうに見える、木々と庭",
        caption: "図南亭からのながめ",
        credit: {
          via: "Wikimedia Commons",
          author: "PlusMinus",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source: "https://commons.wikimedia.org/wiki/File:FundainZunantei.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "雪舟が泊まった寺",
      body: "京都観光Naviの駒札によると、水墨画で有名な雪舟（雪舟等楊）は、東福寺にお参りするときは、いつも芬陀院に泊まり、庭をつくりました。それで「雪舟寺」ともよばれます。",
    },
    {
      title: "父をとむらうために",
      body: "るるぶ&more.によると、芬陀院は、関白の一条内経が父をとむらうために建てた寺です。駒札によると、東福寺を開いた聖一国師の弟子の流れをくむ定山祖禅を開山（最初の住職）にむかえました。",
    },
    {
      title: "火事と御殿の移築",
      body: "京都観光Naviの駒札によると、建物は1691年と宝暦年間（1751〜1763年）の2度、火事にあいました。そのあと、桃園天皇の中宮・恭礼門院の御殿の1棟をもらって移しました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "鎌倉時代の終わりに始まる" },
    { key: "文化財", score: 3, why: "雪舟の作と伝わる庭" },
    { key: "歴史の舞台", score: 4, why: "関白・一条家と雪舟のゆかり" },
    { key: "技", score: 4, why: "苔と白砂の鶴亀の庭" },
    { key: "影響", score: 4, why: "「雪舟寺」として知られる" },
  ],
  compare: [
    {
      id: "reiunin",
      text: "霊雲院も東福寺の塔頭で、枯山水の庭があります。2つの庭を比べましょう。",
    },
    {
      id: "tofukuji",
      text: "芬陀院は東福寺の塔頭です。本山と比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "芬陀院の別の名前は？",
      choices: ["雪舟寺", "苔寺", "竹寺", "鈴虫寺"],
      answer: 0,
      reveal: "雪舟寺。雪舟がつくったと伝わる庭があるからです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "雪舟の作と伝わる庭は、何と何の庭？",
      choices: ["鶴と亀", "竜と虎", "松と竹", "月と星"],
      answer: 0,
      reveal: "鶴と亀。「鶴亀の庭」です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「茶関白」とよばれた人ゆかりの茶室の名前は？",
      choices: ["図南亭", "観月亭", "待庵", "如庵"],
      answer: 0,
      reveal: "図南亭。一条恵観ゆかりの茶室です。",
    },
  ],
  quiz: [
    {
      q: "芬陀院を建てた関白はだれですか。",
      a: "一条内経",
      why: "元亨年間（1320年代）に建てた。",
    },
    {
      q: "鶴亀の庭をつくったと伝わる画家はだれですか。",
      a: "雪舟（雪舟等楊）",
      why: "水墨画で有名な室町時代の画家。",
    },
    {
      q: "あれていた庭が直されたのは昭和何年ですか。",
      a: "昭和12年（1937年）",
      why: "京都観光Naviの駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「芬陀院（雪舟寺）」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=452",
    },
    {
      label: "京都観光Navi「芬陀院（雪舟寺）」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=247",
    },
    {
      label: "るるぶ&more.「芬陀院(雪舟寺)」",
      url: "https://rurubu.jp/andmore/spot/80026705",
    },
    {
      label: "じゃらん「芬陀院」（編集の説明）",
      url: "https://www.jalan.net/kankou/spt_guide000000186052/",
    },
  ],
  checkedAt: "2026-12-05",
};

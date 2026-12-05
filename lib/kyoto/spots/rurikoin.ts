import type { KyotoSpot } from "../types";

// 瑠璃光院（京都市左京区上高野東山。八瀬）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、瑠璃光院 公式サイト、ANA「瑠璃光院」、サライ.jp（2018年）で確かめた（2026-12-05）。
// 公式は「無量寿山光明寺 京都本院 瑠璃光院」。宗派・創建の年は読んだ資料にないので書かない。長岡京市の光明寺（komyoji）とは別の寺なのでリンクしない。
// ふだんは公開しておらず、特別拝観の期間だけ入れる（公式。季節は公式が「春・夏・秋」、ANA・サライは「春と秋」なので、季節は書かない）。料金・時間は書かない。
// 三条実美・中村外二・佐野藤右衛門一統・臥龍の庭は、サライだけなので出典名をつける。
// 写真の庭が「瑠璃の庭」か「臥龍の庭」かは Commons の説明にないので、「苔の庭」とだけ書く。「京都人の密かな愉しみ Blue」のロケ地一覧からリンクする。

export const RURIKOIN: KyotoSpot = {
  id: "rurikoin",
  kind: "tera",
  name: "瑠璃光院",
  reading: "るりこういん",
  formal: "無量寿山光明寺 京都本院 瑠璃光院",
  hitokoto:
    "比叡山のふもと、八瀬にある寺。書院のみがかれた床や机に、青もみじや紅葉がうつりこむ景色で知られる。ふだんは公開しておらず、特別拝観の期間だけ入れる。",
  data: [
    ["正式な名", "無量寿山光明寺 京都本院 瑠璃光院"],
    ["広さ", "約12,000坪"],
    ["建物", "数寄屋造"],
    ["公開", "特別拝観の期間だけ（期間外は入れない）"],
    ["場所", "京都市左京区上高野東山（八瀬。比叡山のふもと）"],
  ],
  image: {
    src: "/media/kyoto/rurikoin.jpg",
    width: 1280,
    height: 853,
    alt: "書院の窓の外の紅葉が、みがかれた床にうつりこんでいる",
    credit: {
      via: "Wikimedia Commons",
      author: "Luka Peternel",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Rurikoin-autumn-reflection-2019-Luka-Peternel.jpg",
    },
  },
  official: {
    label: "瑠璃光院 公式サイト",
    url: "https://rurikoin.komyoji.com/",
  },
  tour: [
    {
      src: "/media/kyoto/rurikoin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石段の上の、木の門",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Komyoji_Rurikoin,_Main_gate_01.jpg",
      },
    },
    {
      src: "/media/kyoto/rurikoin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "苔と石、もみじの木がしげる庭",
      caption: "庭の苔と石",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Komyoji_Rurikoin,_Japanese_Garden_03.jpg",
      },
    },
  ],
  points: [
    {
      title: "机にうつる青もみじと紅葉",
      body: "書院では、みがかれた床や机に、庭の青もみじや紅葉がうつりこみます。サライは、新緑の濃い緑が、書院の写経机にまでうつりこむと書いています。春や秋には、この景色を見にたくさんの人がおとずれます。",
      kata: ["niwa", "tatemono"],
      image: {
        src: "/media/kyoto/rurikoin-p0.jpg",
        width: 1280,
        height: 960,
        alt: "書院の2階から見た新緑。机に緑がうつりこんでいる",
        caption: "書院の机にうつる新緑",
        credit: {
          via: "Wikimedia Commons",
          author: "Naokijp",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Komyoji_Rurikoin,_Reflection_of_Fresh_Green_Maple_Leaves_01.jpg",
        },
      },
    },
    {
      title: "瑠璃色にかがやく苔の庭",
      body: "「瑠璃の庭」は、苔が瑠璃色にきらめく庭です。サライによると、雨あがりには苔全体がかがやいて瑠璃色になります。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/rurikoin-p1.jpg",
        width: 1280,
        height: 960,
        alt: "木々にかこまれ、苔が一面に広がる庭",
        caption: "苔の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Naokijp",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Komyoji_Rurikoin,_Japanese_Garden_01.jpg",
        },
      },
    },
    {
      title: "龍をあらわした庭",
      body: "サライによると、「臥龍の庭」は、いまにもかけのぼろうとする龍を、水の流れと石組であらわした庭です。",
      kata: ["niwa", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "名人がつくった建物と庭",
      body: "サライによると、建物は大正の終わりから昭和のはじめに、京数寄屋造の名人とよばれた中村外二が大きくつくりかえました。庭は、佐野藤右衛門一統がつくりました。",
    },
    {
      title: "やすらぎの郷・八瀬",
      body: "八瀬は、むかしの貴族や武士が「やすらぎの郷」として愛した土地です。サライは、八瀬は古く「矢背」とも書き、壬申の乱で背中に矢のきずを負った大海人皇子（のちの天武天皇）が、八瀬の釜風呂できずをいやしたと伝わる、と書いています。",
    },
  ],
  values: [
    { key: "古さ", score: 2, why: "寺の始まりの年は資料で確かめられなかった" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 3, why: "八瀬は貴族が愛したやすらぎの郷" },
    { key: "技", score: 5, why: "床や机にうつる庭、名人の数寄屋造と庭" },
    {
      key: "影響",
      score: 4,
      why: "うつりこむ紅葉の景色を見に、多くの人がおとずれる",
    },
  ],
  compare: [
    {
      id: "jissoin",
      text: "実相院も、みがかれた床に紅葉がうつる「床もみじ」で知られます。2つの寺のうつりこみを比べましょう。",
    },
    {
      id: "nashinoki",
      text: "梨木神社は、三条家の屋敷あとにある神社です。サライは、瑠璃光院を幕末の三条実美ゆかりの寺と書いています。三条家ゆかりの2か所を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "書院で、庭の木々がうつりこんでいるところをさがそう。どこにうつっている？",
      choices: ["みがかれた机や床", "池の水", "かべの絵", "天井"],
      answer: 0,
      reveal: "みがかれた机や床。青もみじや紅葉がうつりこみます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "苔が一面に広がる庭を見よう。この庭の名は？",
      choices: ["瑠璃の庭", "枯山水の庭", "石の庭", "砂の庭"],
      answer: 0,
      reveal: "瑠璃の庭。苔が瑠璃色にきらめきます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この寺がある、比叡山のふもとの土地の名前は？",
      choices: ["八瀬", "大原", "嵐山", "宇治"],
      answer: 0,
      reveal: "八瀬。むかしの貴族が愛した「やすらぎの郷」です。",
    },
  ],
  quiz: [
    {
      q: "瑠璃光院の書院で、青もみじや紅葉がうつりこむのはどこですか。",
      a: "みがかれた床や机",
      why: "新緑のころは写経机まで緑にそまる。",
    },
    {
      q: "苔が瑠璃色にきらめく、瑠璃光院の庭の名前は何ですか。",
      a: "瑠璃の庭",
      why: "雨あがりには苔全体がかがやくという。",
    },
    {
      q: "瑠璃光院には、いつでも入れますか。",
      a: "入れない。特別拝観の期間だけ",
      why: "公式サイトは、公開期間のほかは中に入れないと書いている。",
    },
  ],
  sources: [
    {
      label: "瑠璃光院 公式サイト",
      url: "https://rurikoin.komyoji.com/",
    },
    {
      label: "ANA「瑠璃光院」",
      url: "https://www.ana.co.jp/ja/jp/japan-travel-planner/kyoto/0000023.html",
    },
    {
      label: "サライ.jp「瑠璃光院」（2018年）",
      url: "https://serai.jp/tour/313159",
    },
  ],
  checkedAt: "2026-12-05",
};

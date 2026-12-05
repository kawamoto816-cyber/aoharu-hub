import type { KyotoSpot } from "../types";

// 岡崎神社（東天王 岡﨑神社。京都市左京区岡崎東天王町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、岡崎神社 公式サイト（トップ・ご由緒・境内のご案内）で確かめた（2026-12-05）。
// 公式に「創建」の年を書いた一文はないので、「平安京にうつったとき、都の四方に建てられた社の1つ」と公式の言い方で書く。
// 狛うさぎ・招きうさぎは、公式に名前と写真だけで説明がないので、名前だけ書く。料金・時間は書かない。

export const OKAZAKIJINJA: KyotoSpot = {
  id: "okazakijinja",
  kind: "jinja",
  name: "岡崎神社",
  reading: "おかざきじんじゃ",
  formal: "東天王 岡﨑神社",
  hitokoto:
    "平安京の東を守る「東天王」とよばれた神社。むかしは野うさぎがたくさんいたことから、うさぎが神の使いとされ、子授け・安産の神として知られる。",
  data: [
    ["まつる神", "速素戔嗚尊・奇稲田姫命・八柱御子神"],
    ["始まり", "794年の平安京遷都のとき、都の四方に建てられた社の1つ"],
    ["ご利益", "子授け・安産"],
    ["場所", "京都市左京区岡崎東天王町"],
  ],
  image: {
    src: "/media/kyoto/okazakijinja.jpg",
    width: 1280,
    height: 960,
    alt: "白い石の鳥居と、うさぎの絵のちょうちん",
    credit: {
      via: "Wikimedia Commons",
      author: "Yanajin33",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E5%B2%A1%E5%B4%8E%E7%A5%9E%E7%A4%BE_-_%E5%85%A5%E5%8F%A3%E7%9F%B3%E9%B3%A5%E5%B1%85.jpg",
    },
  },
  official: {
    label: "岡崎神社 公式サイト",
    url: "https://okazakijinja.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/okazakijinja-t1.jpg",
      width: 1280,
      height: 853,
      alt: "ちょうちんがならぶ、木造の拝殿",
      caption: "拝殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Hironoyama",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Haiden_of_Okazaki-jinja.jpg",
      },
    },
    {
      src: "/media/kyoto/okazakijinja-t2.jpg",
      width: 1280,
      height: 853,
      alt: "朱色の小さな社",
      caption: "境内の小さな社",
      credit: {
        via: "Wikimedia Commons",
        author: "Hironoyama",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sub_shrine_of_Okazaki-jinja.jpg",
      },
    },
  ],
  points: [
    {
      title: "子授けうさぎ",
      body: "手水舎には、黒い御影石でできた「子授けうさぎ」の像があります。月をあおいで体に力をみたしたうさぎのすがたで、水をかけておなかをなでていのると、子宝にめぐまれ安産になると信じられています。境内には「狛うさぎ」や「招きうさぎ」もいます。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/okazakijinja-p0.jpg",
        width: 1280,
        height: 960,
        alt: "手水舎の、黒い石でできたうさぎの像",
        caption: "子授けうさぎ",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%B2%A1%E5%B4%8E%E7%A5%9E%E7%A4%BE_-_%E5%AD%90%E6%8E%88%E3%81%91%E3%81%86%E3%81%95%E3%81%8E%E5%83%8F.jpg",
        },
      },
    },
    {
      title: "なぜうさぎ？",
      body: "公式サイトによると、むかしは境内やこのあたり一帯が野うさぎのすみかでした。子どもをたくさん生むうさぎは、古くから神さまの使いと伝えられています。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/okazakijinja-p1.jpg",
        width: 960,
        height: 1280,
        alt: "石の台の上にすわる、うさぎの像",
        caption: "狛うさぎ",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%B2%A1%E5%B4%8E%E7%A5%9E%E7%A4%BE_-_%E7%8B%9B%E3%81%86%E3%81%95%E3%81%8E1.JPG",
        },
      },
    },
    {
      title: "雨の神・雨社",
      body: "境内の雨社は、もとは大文字山（如意ヶ岳）の山の中の石のほこらにまつられていた神さまです。雨をふらせて五穀豊穣をもたらす雨乞いの神で、目の病気にもご利益があるとされます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "都の東の守り",
      body: "794年、桓武天皇が長岡京から平安京に都をうつしたとき、都を守るため、四方に社が建てられました。岡崎神社はその1つで、日がのぼる都の東（卯の方角）にあることから「東天王」とよばれました。",
    },
    {
      title: "たくさんの子どもの神",
      body: "まつられている2柱の神は、8柱もの子どもの神をもうけました。そのため、子授け・安産の神とされます。1178年には、高倉天皇の中宮が安産をいのったと伝わります。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安京遷都のときに都の東を守った" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "都の四方を守る社の1つ" },
    { key: "技", score: 3, why: "黒御影石の子授けうさぎ像" },
    { key: "影響", score: 4, why: "子授け・安産の神としてお参りされる" },
  ],
  compare: [
    {
      id: "heianjingu",
      text: "平安神宮も岡崎にあり、平安京とゆかりのある神社です。2つの神社の始まりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "手水舎にいる、黒いうさぎの像をさがそう。何とよばれる？",
      choices: ["子授けうさぎ", "月見うさぎ", "福うさぎ", "雪うさぎ"],
      answer: 0,
      reveal: "子授けうさぎ。水をかけておなかをなでていのります。",
    },
    {
      id: "m2",
      kind: "count",
      task: "境内で、うさぎの像やちょうちんをいくつ見つけられるかな？",
      choices: ["3つ以上", "1つ", "2つ", "0"],
      answer: 0,
      reveal: "子授けうさぎ、狛うさぎ、招きうさぎなど、たくさんいます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "岡崎神社は、平安京のどちらを守る神社だった？",
      choices: ["東", "西", "南", "北"],
      answer: 0,
      reveal: "東。そのため「東天王」とよばれました。",
    },
  ],
  quiz: [
    {
      q: "岡崎神社が「東天王」とよばれるのはなぜですか。",
      a: "平安京の東（卯の方角）にあるから",
      why: "都を守るため四方に建てられた社の1つ。",
    },
    {
      q: "岡崎神社で、うさぎが神の使いとされるのはなぜですか。",
      a: "むかしこのあたりが野うさぎのすみかで、子どもをたくさん生むから",
      why: "公式サイトによる。",
    },
    {
      q: "岡崎神社の主なご利益は何ですか。",
      a: "子授け・安産",
      why: "まつる神が8柱の子どもの神をもうけたことから。",
    },
  ],
  sources: [
    {
      label: "岡崎神社 公式サイト",
      url: "https://okazakijinja.jp/",
    },
    {
      label: "岡崎神社 公式サイト「ご由緒」",
      url: "https://okazakijinja.jp/history/",
    },
    {
      label: "岡崎神社 公式サイト「境内のご案内」",
      url: "https://okazakijinja.jp/precincts/",
    },
  ],
  checkedAt: "2026-12-05",
};

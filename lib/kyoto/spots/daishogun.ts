import type { KyotoSpot } from "../types";

// 大将軍八神社（星の神さま「大将軍」をまつる神社。京都市上京区一条通御前西入西町48）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「大将軍八神社」・「大将軍八神社方徳殿」・「方徳殿の特別公開【大将軍八神社】」、
// まっぷる「大将軍八神社」、じゃらん「大将軍八神社」（編集の説明だけ）、京都観光Naviぷらすの記事（大将軍八神社の項）で確かめた（2026-12-05）。
// 方徳殿（宝物殿）は春と秋の決まった日だけ公開なので、そのことを書く。中の神像は写真にしない。
// 天球儀の説明は資料によってちがうので、出典名をつけて書く。料金・時間は書かない。

export const DAISHOGUN: KyotoSpot = {
  id: "daishogun",
  kind: "jinja",
  name: "大将軍八神社",
  reading: "だいしょうぐんはちじんじゃ",
  hitokoto:
    "方位をつかさどる星の神さま「大将軍」をまつる神社。方除け・厄除けの神として信仰される。方徳殿には、重要文化財の神像が80体ある。",
  data: [
    ["始まり", "794年（延暦13）、桓武天皇が星神大将軍を勧請したといわれる"],
    ["まつる神", "大将軍（方位をつかさどる陰陽道の星神）"],
    ["宝物殿", "方徳殿（春と秋の決まった日に公開）"],
    ["場所", "京都市上京区一条通御前西入西町48"],
  ],
  image: {
    src: "/media/kyoto/daishogun.jpg",
    width: 1280,
    height: 851,
    alt: "「大将軍」と書かれたちょうちんが下がる、瓦屋根の門",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Daishogunhachi-jinja_Kyoto_Japan03s3.jpg",
    },
  },
  official: {
    label: "京都観光Navi「大将軍八神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=406",
  },
  tour: [
    {
      src: "/media/kyoto/daishogun-t1.jpg",
      width: 1280,
      height: 961,
      alt: "石だたみの境内と、奥の門",
      caption: "境内",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Daishogunhachi-jinja_(Kamigyo-Ku_Kyoto)_Shrine_hdsr_S5_01.jpg",
      },
    },
    {
      src: "/media/kyoto/daishogun-t2.jpg",
      width: 1280,
      height: 853,
      alt: "しめ縄をかけた朱色の鳥居と、灯ろう",
      caption: "朱色の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Daishogun_hashijinja_9999_51.jpg",
      },
    },
    {
      src: "/media/kyoto/daishogun-t3.jpg",
      width: 853,
      height: 1280,
      alt: "木の扉にかざられた金色の金具",
      caption: "扉の金具",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Daishogun_hashijinja_9999_53.jpg",
      },
    },
  ],
  points: [
    {
      title: "都の北西を守る",
      body: "京都観光Naviによると、平安京をつくるとき、都の北西（天門）を守る役目をになって建てられたのが始まりです。桓武天皇が、都を守るために星神大将軍を勧請したといわれます。",
      kata: ["ricchi"],
    },
    {
      title: "星と八方位の石柱",
      body: "京都観光Naviぷらすの記事によると、本殿の前には、大将軍（星神）をあらわすような星の形と、八つの方位を表現した石柱があります。",
      kata: ["tatemono"],
    },
    {
      title: "方徳殿の神像",
      body: "京都観光Naviによると、方徳殿には百体あまりの神像がおさめられ、そのうち80体が重要文化財です。多くは、大将軍への信仰がもっともさかんだった平安時代の中ごろから鎌倉時代のものです。公開は春と秋の決まった日です。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "星と暦の資料",
      body: "京都観光Naviによると、陰陽道の安倍家に伝わる古い天文暦道の資料（京都府の文化財）も持っています。",
    },
    {
      title: "星座がえがかれた天球儀",
      body: "京都観光Naviの特別公開の案内では、江戸時代のはじめの天文暦学者・渋川春海による星座がえがかれた天球儀が紹介されています。京都観光Naviぷらすの記事では、木でできた日本最古級の天球儀とされています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安京づくりのころに始まる" },
    { key: "文化財", score: 5, why: "重要文化財の神像80体" },
    { key: "歴史の舞台", score: 4, why: "都の北西を守る役目" },
    { key: "技", score: 4, why: "平安〜鎌倉時代の神像" },
    { key: "影響", score: 3, why: "方除け・厄除けの神" },
  ],
  compare: [
    {
      id: "kitanotenmangu",
      text: "北野天満宮も、同じ一条通のあたりにある神社です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本殿の前の石柱には、どんな形がある？",
      choices: ["星の形", "月の形", "花の形", "波の形"],
      answer: 0,
      reveal: "星の形。八つの方位もあらわしています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "大将軍は、何をつかさどる神さま？",
      choices: ["方位", "雨", "学問", "商売"],
      answer: 0,
      reveal: "方位。陰陽道の星の神さまです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "方徳殿にある、重要文化財の神像は何体？",
      choices: ["80体", "8体", "18体", "800体"],
      answer: 0,
      reveal: "80体。百体あまりのうち80体が重要文化財です。",
    },
  ],
  quiz: [
    {
      q: "大将軍八神社は、平安京のどの方角を守る役目をもっていましたか。",
      a: "北西（天門）",
      why: "京都観光Naviの特別公開の案内による。",
    },
    {
      q: "方徳殿の神像の多くは、いつの時代のものですか。",
      a: "平安時代の中ごろから鎌倉時代",
      why: "大将軍信仰がもっともさかんなころ（京都観光Navi）。",
    },
    {
      q: "大将軍八神社は、何の神として信仰されていますか。",
      a: "方除け・厄除けの神",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「大将軍八神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=406",
    },
    {
      label: "京都観光Navi「大将軍八神社方徳殿」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=11&tourism_id=805",
    },
    {
      label: "京都観光Navi「方徳殿の特別公開【大将軍八神社】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=3765",
    },
    {
      label: "まっぷる「大将軍八神社」",
      url: "https://www.mapple.net/spot/26011034/",
    },
    {
      label: "じゃらん「大将軍八神社」（編集の説明）",
      url: "https://www.jalan.net/kankou/spt_guide000000185759/",
    },
    {
      label:
        "京都観光Naviぷらす「京都のパワースポットは珍スポット続出!?ご利益抜群の寺院・神社5選」",
      url: "https://plus.kyoto.travel/entry/2020/09/14/172657",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { KyotoSpot } from "../types";

// 折上稲荷神社（京都市山科区西野山中臣町25）。働く女性の守り神として知られる稲荷の神社。
// 事実は、京都観光Navi「折上稲荷神社」・京都観光Navi 駒札「折上神社」、まっぷる「折上稲荷神社」、
// じゃらんnet「折上稲荷神社」（紹介文・基本情報だけ）、とっておきの京都の記事（折上稲荷の部分だけ）で確かめた（2026-12-06）。クチコミは使わない。
// 始まりの年は「711年」（京都観光Navi・とっておきの京都）と「712年に社殿を建てた（社伝）」（駒札）で書き方がちがうので、出典名をつけて書く。
// 駒札は、この社伝には伏見稲荷社の社伝とのまざりがあるとしているので、そのことも書く。
// 二柱の祭神の名はクチコミにしかないので書かない。料金・時間は書かない。
// 写真の車のナンバーはぼかした。

export const ORIKAMI: KyotoSpot = {
  id: "orikami",
  kind: "jinja",
  name: "折上稲荷神社",
  reading: "おりかみいなりじんじゃ",
  hitokoto:
    "山科の西野山にある稲荷の神社。昔から女性を守るお稲荷さんとされ、今は「働く女性の守り神」として知られる。境内には古墳とみられる稲荷塚がある。",
  data: [
    [
      "始まり",
      "711年（和銅4年）、稲荷神がこの地に降りたと伝わる（京都観光Navi）",
    ],
    ["祭神", "倉稲魂神ほか二柱（駒札）"],
    ["場所", "京都市山科区西野山中臣町25"],
  ],
  image: {
    src: "/media/kyoto/orikami.jpg",
    width: 1280,
    height: 960,
    alt: "白い石の鳥居の先に見える朱色の社殿",
    credit: {
      via: "Wikimedia Commons",
      author: "運動会プロテインパワー",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Origami-Inari-Shrine.jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「折上神社」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=271",
  },
  points: [
    {
      title: "「折上」は「織上げ」",
      body: "駒札によると、「折上」という名前が、布を織り上げる「織上げ」に通じることから、西陣の織物の仕事をする人たちにあつく信仰されてきました。",
      kata: ["kurashi"],
    },
    {
      title: "働く女性の守り神",
      body: "京都観光Naviによると、昔から女性を守るお稲荷さんとされてきました。京都観光Navi、まっぷる、じゃらんnet、とっておきの京都が、そろって「働く女性の守り神」と紹介しています。女性も神輿をかつぎます（京都観光Navi）。",
      kata: ["butsuzo"],
    },
    {
      title: "古墳とみられる稲荷塚",
      body: "境内の稲荷塚は京都市の史跡で、6世紀の古墳とみられています（京都観光Navi・駒札）。じゃらんnetでは、およそ1500年前のものと書かれています。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "稲荷山の奥にあたる場所",
      body: "京都観光Naviによると、伏見稲荷から見て、稲荷山の中心を一直線に通ったその奥にあたります。とっておきの京都では、伏見稲荷大社の奥宮とも伝えられると書かれています。",
    },
    {
      title: "始まりの伝え",
      body: "京都観光Naviでは、711年に稲荷神が稲荷山の峯とこの折上の森に降りたとされています。駒札では、社伝として712年に社殿が建てられ、908年に藤原時平が修造したと伝わるとしたうえで、この社伝には伏見稲荷社の社伝とのまざりがみられる、と書いています。",
    },
    {
      title: "長命祭と長命箸",
      body: "駒札によると、毎年12月13日に長命祭が行われ、長命箸がさずけられます。",
    },
  ],
  values: [
    {
      key: "古さ",
      score: 4,
      why: "711年の伝えと、6世紀の古墳とみられる稲荷塚",
    },
    { key: "文化財", score: 2, why: "京都市史跡の稲荷塚" },
    { key: "歴史の舞台", score: 2, why: "伏見稲荷の奥宮とも伝わる" },
    { key: "技", score: 1, why: "朱色の社殿" },
    { key: "影響", score: 3, why: "西陣の織物業者や働く女性の信仰" },
  ],
  compare: [
    {
      id: "fushimiinari",
      text: "伏見稲荷大社も稲荷の神をまつる神社です。折上稲荷神社は、稲荷山をはさんだその奥にあたる場所にあります（京都観光Navi）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "鳥居の先に見える社殿は、何色？",
      choices: ["朱色", "白", "黒", "緑"],
      answer: 0,
      reveal: "朱色です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "「折上」という名前が通じることばは？",
      choices: ["織上げ", "折り紙", "織姫", "降りる"],
      answer: 0,
      reveal:
        "「織上げ」です。そのため西陣の織物業者に信仰されてきました（駒札）。",
    },
    {
      id: "m3",
      kind: "find",
      task: "境内にある、京都市の史跡になっている塚の名前は？",
      choices: ["稲荷塚", "将軍塚", "筆塚", "狐塚"],
      answer: 0,
      reveal: "稲荷塚です。古墳とみられています（京都観光Navi・駒札）。",
    },
  ],
  quiz: [
    {
      q: "折上稲荷神社は、どんな人たちの守り神として知られていますか。",
      a: "働く女性",
      why: "京都観光Navi、まっぷる、じゃらんnet、とっておきの京都による。",
    },
    {
      q: "長命祭が行われるのは、毎年何月何日ですか。",
      a: "12月13日",
      why: "駒札による。",
    },
    {
      q: "稲荷塚は、何世紀ごろの古墳とみられていますか。",
      a: "6世紀",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「折上稲荷神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=248",
    },
    {
      label: "京都観光Navi 駒札「折上神社」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=271",
    },
    {
      label: "まっぷる「折上稲荷神社」",
      url: "https://www.mapple.net/spot/26013568/",
    },
    {
      label: "じゃらんnet「折上稲荷神社」",
      url: "https://www.jalan.net/kankou/spt_guide000000205120/",
    },
    {
      label:
        "とっておきの京都「玉の輿伝説と世界三大美女ゆかりの地散策【山科】」",
      url: "https://totteoki.kyoto.travel/36863/",
    },
  ],
  checkedAt: "2026-12-06",
};

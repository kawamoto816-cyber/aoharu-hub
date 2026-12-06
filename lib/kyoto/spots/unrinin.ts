import type { KyotoSpot } from "../types";

// 雲林院（京都市北区紫野雲林院町23）。平安時代の天皇の離宮が始まりの寺。今は大徳寺の塔頭。
// 事実は、京都観光Navi「雲林院」・京都観光Navi 駒札「雲林院」、ニッポン旅マガジン「雲林院」で確かめた（2026-12-06）。クチコミは使わない。
// 離宮の主は「淳和天皇」（京都観光Navi・駒札）と「淳和天皇・仁明天皇」（旅マガジン）で書き方がちがうので、出典名をつけて書く。料金・時間は書かない。

export const UNRININ: KyotoSpot = {
  id: "unrinin",
  kind: "tera",
  name: "雲林院",
  reading: "うんりんいん",
  hitokoto:
    "北区の紫野にある小さな寺。平安時代の天皇の離宮「紫野院」が始まりで、『源氏物語』や『大鏡』など、平安時代の多くの文学に登場する。",
  data: [
    ["始まり", "淳和天皇（在位823〜833年）の離宮・紫野院（駒札）"],
    ["寺になった年", "869年（貞観11年）（駒札・旅マガジン）"],
    ["宗派", "臨済宗大徳寺派（大徳寺の塔頭）（旅マガジン）"],
    ["本尊", "十一面千手観世音菩薩"],
    ["場所", "京都市北区紫野雲林院町23"],
  ],
  image: {
    src: "/media/kyoto/unrinin.jpg",
    width: 960,
    height: 1280,
    alt: "ちょうちんの下がる小さなお堂と、手前の石灯籠",
    credit: {
      via: "Wikimedia Commons",
      author: "もかめーる",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Unrin%27in02.JPG",
    },
  },
  official: {
    label: "京都観光Navi 駒札「雲林院」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=2247",
  },
  tour: [
    {
      src: "/media/kyoto/unrinin-t1.jpg",
      width: 1280,
      height: 961,
      alt: "青空を背にした、瓦屋根の鬼瓦とかざり瓦",
      caption: "屋根のかざり瓦",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Urin-in_(Kita-Ku_Kyoto)_Temple_hdsr_S5_20.jpg",
      },
    },
    {
      src: "/media/kyoto/unrinin-t2.jpg",
      width: 961,
      height: 1280,
      alt: "木の屋根の手水舎",
      caption: "手水舎",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Urin-in_(Kita-Ku_Kyoto)_Temple_hdsr_S5_04.jpg",
      },
    },
  ],
  points: [
    {
      title: "天皇の離宮から寺へ",
      body: "駒札によると、淳和天皇がここに広い離宮「紫野院」をつくり、のちに仁明天皇の皇子・常康親王に伝えられました。869年に僧正遍昭をまねいて「雲林院」とよばれ、国の寺になりました。旅マガジンでは、淳和天皇と仁明天皇の離宮と書かれています。",
      kata: ["ricchi"],
    },
    {
      title: "平安の文学に何度も登場",
      body: "京都観光Naviによると、『大鏡』『源氏物語』『古今和歌集』など、平安時代のほとんどの文献に登場します。『大鏡』は、雲林院の菩提講で出会った老人たちの昔話という形で進みます（駒札・旅マガジン）。",
      kata: ["sakuhin"],
    },
    {
      title: "1707年に建てなおされた観音堂",
      body: "今の観音堂は、1707年（宝永4年）に建てなおされたものです（駒札・旅マガジン）。本尊の十一面千手観世音菩薩がまつられています。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "大徳寺が建った場所",
      body: "鎌倉時代、雲林院の敷地に大徳寺が建てられました（駒札・旅マガジン）。京都観光Naviでは、元亨4年に宗峰妙超が敷地をもらって大徳寺を開いたとされています。",
    },
    {
      title: "220m四方の広さ",
      body: "旅マガジンによると、いちばんさかえたころの敷地は、およそ220m四方もありました。",
    },
    {
      title: "光源氏がこもった寺",
      body: "旅マガジンによると、『源氏物語』の第10帖「賢木」では、光源氏が雲林院にこもる場面があります。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代の離宮が始まり" },
    { key: "文化財", score: 1, why: "文化財の指定は資料に書かれていない" },
    { key: "歴史の舞台", score: 4, why: "大徳寺が建った場所" },
    { key: "技", score: 2, why: "1707年の観音堂" },
    { key: "影響", score: 4, why: "平安時代の多くの文学に登場" },
  ],
  compare: [
    {
      id: "daitokuji",
      text: "大徳寺は、雲林院の敷地に建てられた寺です。今の雲林院は、その大徳寺の塔頭になっています（駒札・旅マガジン）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "雲林院の本堂にあたるお堂は、何とよばれる？",
      choices: ["観音堂", "阿弥陀堂", "大師堂", "薬師堂"],
      answer: 0,
      reveal:
        "観音堂です。十一面千手観世音菩薩がまつられています（京都観光Navi・駒札）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "雲林院のもとになった離宮の名前は？",
      choices: ["紫野院", "嵯峨院", "冷泉院", "朱雀院"],
      answer: 0,
      reveal: "紫野院です（京都観光Navi・駒札）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "雲林院の菩提講で出会った老人たちの昔話という形の歴史物語は？",
      choices: ["大鏡", "今昔物語集", "平家物語", "徒然草"],
      answer: 0,
      reveal: "『大鏡』です（駒札）。",
    },
  ],
  quiz: [
    {
      q: "雲林院が寺になったのは何年ですか。",
      a: "869年（貞観11年）",
      why: "駒札、旅マガジンによる。",
    },
    {
      q: "雲林院の敷地に建てられた大きな寺は何ですか。",
      a: "大徳寺",
      why: "京都観光Navi、駒札、旅マガジンによる。",
    },
    {
      q: "今の観音堂が建てなおされたのは何年ですか。",
      a: "1707年（宝永4年）",
      why: "駒札、旅マガジンによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「雲林院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=565",
    },
    {
      label: "京都観光Navi 駒札「雲林院」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=2247",
    },
    {
      label: "ニッポン旅マガジン「雲林院」",
      url: "https://tabi-mag.jp/ky0738/",
    },
  ],
  checkedAt: "2026-12-06",
};

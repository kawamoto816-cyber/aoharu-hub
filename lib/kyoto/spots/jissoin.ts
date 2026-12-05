import type { KyotoSpot } from "../types";

// 実相院（岩倉実相院。京都市左京区岩倉上蔵町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、実相院 公式サイト（「実相院の歴史」「拝観案内」「寺宝」、トップ）、京都観光Navi（京都市観光協会）の紅葉のページ、ニッポン旅マガジンで確かめた（2026-12-05）。
// 宗派は、公式の「元天台宗の寺門派」「単立寺院」の言い方で書く。山号は資料にないので書かない。
// 岩倉へ移った年（1474年）は旅マガジンだけなので、本文は公式の「応仁の乱の戦火をのがれるため移ったと言われる」で書く。
// 移築の建物は公式の「四脚門・御車寄・客殿」で書く（旅マガジンは「本堂」）。襖絵の作者・文化財の指定は資料でそろわないので、作者名は書かない。
// 公式は「床もみじ」「床みどり」をふくむ屋内の撮影をかたく断っている → ミッションで「撮る」は出さず、写真も屋内の床のものは使わない。拝観料・時間は書かない。

export const JISSOIN: KyotoSpot = {
  id: "jissoin",
  kind: "tera",
  name: "実相院",
  reading: "じっそういん",
  hitokoto:
    "皇族などが住職をつとめた「門跡寺院」。みがかれた黒い床に紅葉がうつる「床もみじ」で知られる、岩倉の寺。",
  data: [
    ["宗派", "もとは天台宗の寺門派。いまは単立寺院"],
    ["始まり", "1229年（寛喜元年）、静基僧正が紫野に開いた"],
    ["岩倉へ", "応仁の乱の戦火をのがれるため、移ったと言われる"],
    ["建物", "1721年（享保6年）、御所の建物の一部をたまわり移した"],
    ["紅葉", "例年11月中旬〜12月上旬"],
    ["場所", "京都市左京区岩倉上蔵町"],
  ],
  image: {
    src: "/media/kyoto/jissoin.jpg",
    width: 1280,
    height: 853,
    alt: "石段の上に、瓦屋根の門と白い土塀。おくに大きな木",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:230603_Jisso-in_Kyoto_Japan01s3.jpg",
    },
  },
  official: {
    label: "実相院 公式サイト（拝観の案内はこちら）",
    url: "https://www.jissoin.com/",
  },
  tour: [
    {
      src: "/media/kyoto/jissoin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "建物の縁側の前に、池と緑の庭が広がる",
      caption: "西側の池のある庭",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:230603_Jisso-in_Kyoto_Japan08s3.jpg",
      },
    },
    {
      src: "/media/kyoto/jissoin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "木々と苔にかこまれた、石の手水鉢のある庭",
      caption: "池泉回遊式の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "＋－",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:JissoinTeien_01.jpg",
      },
    },
  ],
  points: [
    {
      title: "床にうつる紅葉",
      body: "西側の山水庭園の紅葉が、みがかれた黒い床にうつりこみます。これが「床もみじ」で、新緑のころは「床みどり」とよばれます。寺は、床もみじ・床みどりをふくむ屋内の写真撮影をかたく断っています。カメラはしまって、目で見ましょう。",
      kata: ["niwa", "tatemono"],
    },
    {
      title: "御所から来た門と客殿",
      body: "1721年、第20世の門主・義周法親王のときに、御所にあった大宮御所（承秋門院の宮殿）の一部をたまわりました。正面の四脚門、玄関横の御車寄、そして客殿が、そのとき移された建物です。",
      kata: ["tatemono", "ricchi"],
    },
    {
      title: "みんなでつくった石庭",
      body: "東側の石庭は「こころのお庭」とよばれます。庭師の小川勝章さんの監修のもと、市民も参加してつくられました。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/jissoin-p2.jpg",
        width: 1280,
        height: 922,
        alt: "白い砂の上に、苔の丸い山と黒い石がならぶ石庭",
        caption: "東側の石庭「こころのお庭」",
        credit: {
          via: "Wikimedia Commons",
          author: "WolfgangMichel",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Jissoin-Temple-Stone-Garden.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "門跡寺院",
      body: "実相院は、天皇家の血をひく人が住職をつとめた門跡寺院で、「岩倉門跡」「岩倉御殿」ともよばれます。公式サイトによると、室町時代から江戸時代には、寺門派の数少ない門跡寺院のなかでも、いちばんの寺とされました。",
    },
    {
      title: "書きつがれた日記",
      body: "寺には「実相院日記」がのこっています。江戸時代のはじめから書きつづられた日記で、寺の宝の1つです。後水尾天皇が書いた「忍」の字も伝わっています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1229年に開かれた" },
    { key: "文化財", score: 3, why: "本尊の不動明王像、実相院日記など" },
    { key: "歴史の舞台", score: 4, why: "皇族が住職をつとめた門跡寺院" },
    { key: "技", score: 4, why: "床にうつる紅葉「床もみじ」" },
    { key: "影響", score: 3, why: "寺門派の門跡寺院で、いちばんの寺とされた" },
  ],
  compare: [
    {
      id: "shorenin",
      text: "青蓮院も、皇族などが住職をつとめた門跡寺院です。2つの門跡の建物と庭を比べましょう。",
    },
    {
      id: "manshuin",
      text: "曼殊院も門跡寺院です。御殿のような建物のつくりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "紅葉がうつる黒い床を見よう（写真はとらない）。秋のよび名は？",
      choices: ["床もみじ", "床ざくら", "床ゆき", "床つき"],
      answer: 0,
      reveal:
        "床もみじ。新緑のころは「床みどり」。屋内の撮影は、寺がかたく断っています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。正面の門や客殿は、どこから移された建物？",
      choices: ["御所", "城", "大名屋敷", "別の寺"],
      answer: 0,
      reveal:
        "御所。1721年に、大宮御所（承秋門院の宮殿）の一部をたまわりました。",
    },
    {
      id: "m3",
      kind: "find",
      task: "東側の石庭を見よう。この庭のよび名は？",
      choices: ["こころのお庭", "虎の子渡し", "七五三の庭", "鶴亀の庭"],
      answer: 0,
      reveal: "こころのお庭。市民も参加してつくられた石庭です。",
    },
  ],
  quiz: [
    {
      q: "実相院で、みがかれた床に紅葉がうつるようすを何とよびますか。",
      a: "床もみじ",
      why: "新緑のころは「床みどり」。屋内は撮影禁止。",
    },
    {
      q: "門跡寺院とは、どんな寺ですか。",
      a: "皇族など、天皇家の血をひく人が住職をつとめた寺",
      why: "実相院は「岩倉御殿」ともよばれる。",
    },
    {
      q: "実相院の客殿などは、どこからたまわった建物ですか。",
      a: "御所（大宮御所）",
      why: "1721年、第20世門主のときに移された。",
    },
  ],
  sources: [
    {
      label: "実相院 公式サイト「実相院の歴史」",
      url: "https://www.jissoin.com/history/",
    },
    {
      label: "実相院 公式サイト「拝観案内」",
      url: "https://www.jissoin.com/information/",
    },
    {
      label: "実相院 公式サイト「寺宝」",
      url: "https://www.jissoin.com/treasure/",
    },
    {
      label: "京都観光Navi「実相院」（紅葉）",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1171",
    },
    {
      label: "ニッポン旅マガジン「実相院」",
      url: "https://tabi-mag.jp/ky0256/",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { KyotoSpot } from "../types";

// 常照寺（寂光山。京都市北区鷹峯北鷹峯町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi（京都市観光協会）の桜のページと「吉野太夫追善花供養」のページ、ニッポン旅マガジン、るるぶ&more. で確かめた（2026-12-04）。
// 公式サイトは京都観光Navi とるるぶにある URL。
// 土地は、旅マガジンのとおり「家康が光悦にあたえた土地」で、光悦が日乾をまねいて寺を開いた、と書く（光悦が土地を寄付した、とは書かない）。
// 吉野太夫が山門を寄進した年は資料にない（23歳のとき、とだけある）。年は書かない。
// 吉野太夫は「太夫」とだけ書き、くわしい仕事の中身には立ち入らない（子どもも読むため。資料にない説明も足さない）。
// 桜の本数は約100本（京都観光Navi・旅マガジン）と約120本（るるぶ）。「約100本」と書く。花供養の今年の日付は書かない。拝観料・時間は書かない。

export const JOSHOJI: KyotoSpot = {
  id: "joshoji",
  kind: "tera",
  name: "常照寺",
  reading: "じょうしょうじ",
  hitokoto:
    "本阿弥光悦がまねいた僧が開いた、鷹峯の日蓮宗の寺。江戸時代のはじめに名をはせた吉野太夫がおさめた、朱色の山門「吉野門」で知られる。",
  data: [
    ["宗派", "日蓮宗"],
    ["始まり", "1616年（元和2年）、本阿弥光悦がまねいた日乾上人が開いた"],
    ["吉野門", "吉野太夫がおさめたと伝わる、朱塗りの山門"],
    ["桜", "吉野桜・山桜・ウコン桜など約100本（例年3月下旬〜4月中ごろ）"],
    ["場所", "京都市北区鷹峯北鷹峯町。市バス「鷹峯源光庵前」から歩いて約2分"],
  ],
  image: {
    src: "/media/kyoto/joshoji.jpg",
    width: 1280,
    height: 853,
    alt: "瓦屋根をのせた朱色の門。奥に石だたみの参道が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:J%C5%8Dsh%C5%8D-ji_Jakko-san_Kyoto_HDSR_IMG_3077.jpg",
    },
  },
  official: {
    label: "常照寺（公式サイト）",
    url: "http://tsakae.justhpbs.jp/joshoji/toppage.html",
  },
  tour: [
    {
      src: "/media/kyoto/joshoji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "手前に大きな蓮の花、奥に瓦屋根の本堂",
      caption: "本堂（夏の蓮）",
      credit: {
        via: "Wikimedia Commons",
        author: "Dr BUER",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%B8%B8%E7%85%A7%E5%AF%BA.jpg",
      },
    },
    {
      src: "/media/kyoto/joshoji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "背の高い木々にかこまれた、静かな境内の植えこみ",
      caption: "境内の木立",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:J%C5%8Dsh%C5%8D-ji_Jakko-san_Kyoto_HDSR_IMG_3121.jpg",
      },
    },
  ],
  points: [
    {
      title: "朱色の山門「吉野門」",
      body: "入り口の朱塗りの山門は、吉野太夫が23歳のときにおさめたと伝わり、「吉野門」とよばれています。いまも、そのまま立っています。",
      kata: ["tatemono"],
    },
    {
      title: "吉野桜の参道",
      body: "参道には吉野桜が植えられ、山桜やウコン桜もふくめて約100本の桜があります。旅マガジンによると、京都の町なかより1週間ほどおそくさきます。",
      kata: ["niwa", "kurashi"],
    },
    {
      title: "学問所「鷹峰檀林」のあと",
      body: "旅マガジンによると、常照寺には、日蓮宗の僧が学ぶ学問所「鷹峰檀林」があり、関西の6つの檀林の1つでした。るるぶ&more. は、数百人の僧が学んだと紹介しています。檀林は明治のはじめになくなりました。",
      kata: ["ricchi"],
    },
    {
      title: "吉野太夫のお墓",
      body: "境内には吉野太夫のお墓があります。るるぶ&more. によると、夫の灰屋紹益とならんだ「比翼塚」がそばにあります。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "光悦の村に開かれた寺",
      body: "旅マガジンによると、1615年、本阿弥光悦は徳川家康から鷹峯の土地をあたえられました（光悦寺のページも見てください）。光悦は日蓮宗の僧・日乾上人をまねき、1616年にこの寺が開かれました。",
    },
    {
      title: "吉野太夫",
      body: "旅マガジンによると、吉野太夫は1606年に生まれ、14歳で「太夫」になりました。江戸時代のはじめの「寛永三名妓」の1人に数えられます。38歳で亡くなり、日乾上人が戒名をさずけました。",
    },
    {
      title: "春の花供養",
      body: "毎年4月の第2日曜日に「吉野太夫追善花供養」が行われ、島原の太夫が山門から本堂まで歩く「太夫道中」や、お茶の法要、音楽の奉納があります。くわしい日程と参加のしかたは、京都観光Navi や寺の案内で確かめてください。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1616年に開かれた" },
    { key: "文化財", score: 2, why: "国宝や重要文化財の建物はない" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "本阿弥光悦の村と、吉野太夫ゆかりの寺",
    },
    { key: "技", score: 3, why: "朱塗りの山門「吉野門」" },
    { key: "影響", score: 3, why: "日蓮宗の学問所「鷹峰檀林」があった" },
  ],
  compare: [
    {
      id: "koetsuji",
      text: "光悦寺も常照寺も、本阿弥光悦ゆかりの鷹峯の寺です。2つの寺の門と庭を比べましょう。",
    },
    {
      id: "genkoan",
      text: "源光庵も常照寺も、同じバス停のすぐ近くにあります。歩いて2つの寺をめぐり、雰囲気を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "入り口の山門を見よう。何色にぬられている？",
      choices: ["朱色（赤）", "黒", "白", "金色"],
      answer: 0,
      reveal: "朱塗りの山門で、吉野太夫がおさめたと伝わる「吉野門」です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "説明の札を読もう。この寺を開いた僧の名前は？",
      choices: ["日乾上人", "日蓮上人", "法然上人", "空海"],
      answer: 0,
      reveal: "本阿弥光悦がまねいた日乾上人が、1616年に開きました。",
    },
    {
      id: "m3",
      kind: "find",
      task: "参道の木を見よう。この寺で知られる花の木は？",
      choices: ["桜", "梅", "あじさい", "ツツジ"],
      answer: 0,
      reveal: "吉野桜など約100本の桜があります。",
    },
  ],
  quiz: [
    {
      q: "常照寺の朱色の山門は、何とよばれていますか。",
      a: "吉野門",
      why: "吉野太夫がおさめたと伝わる。",
    },
    {
      q: "常照寺を開いた日乾上人をまねいたのはだれですか。",
      a: "本阿弥光悦",
      why: "家康からあたえられた鷹峯の土地に、1616年に開かれた。",
    },
    {
      q: "常照寺にあった、日蓮宗の僧が学ぶ学問所の名前は何ですか。",
      a: "鷹峰檀林",
      why: "関西の6つの檀林の1つ。明治のはじめになくなった。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「常照寺（桜）」",
      url: "https://ja.kyoto.travel/flower/sakura/single.php?flower_id=1101",
    },
    {
      label: "京都観光Navi「吉野太夫追善花供養【常照寺】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4647",
    },
    {
      label: "ニッポン旅マガジン「常照寺」",
      url: "https://tabi-mag.jp/ky0101/",
    },
    {
      label: "るるぶ&more.「常照寺（吉野太夫菩提所）」",
      url: "https://rurubu.jp/andmore/spot/80025993/",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { KyotoSpot } from "../types";

// 東林院（妙心寺の塔頭。「沙羅双樹の寺」。京都市右京区花園妙心寺町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、るるぶ&more.「東林院(沙羅双樹の寺)」、京都観光Navi（沙羅の花を愛でる会・小豆粥で初春を祝う会・東林院・宿坊）、
// まっぷる「東林院」で確かめた（2026-12-05）。
// ふだんは非公開なので、そのことを先に書き、ミッションは「読む」だけにする。
// 会の日にちは年によって変わるので「6月中旬〜下旬ごろ」「1月中旬〜下旬ごろ」とだけ書く。料金・時間は書かない。

export const TORININ: KyotoSpot = {
  id: "torinin",
  kind: "tera",
  name: "東林院",
  reading: "とうりんいん",
  hitokoto:
    "妙心寺の塔頭（境内の小さな寺）。十数本の沙羅双樹（沙羅の木）があり、「沙羅双樹の寺」として知られる。ふだんは非公開で、花のころなどの特別公開のときに、お参りできる。",
  data: [
    ["始まり", "1531年（享禄4年）、細川氏綱が父をとむらうために建てる"],
    ["見どころ", "庭の十数本の沙羅双樹（梅雨のころに白い花）"],
    ["拝観", "ふだんは非公開（特別公開のときのみ）"],
    ["場所", "京都市右京区花園妙心寺町"],
  ],
  image: {
    src: "/media/kyoto/torinin.jpg",
    width: 1280,
    height: 960,
    alt: "石段の上に建つ、瓦屋根の門",
    credit: {
      via: "Wikimedia Commons",
      author: "運動会プロテインパワー",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Torin-in,_Kyoto.jpg",
    },
  },
  official: {
    label: "るるぶ&more.「東林院(沙羅双樹の寺)」",
    url: "https://rurubu.jp/andmore/spot/80027210",
  },
  points: [
    {
      title: "沙羅の花を愛でる会",
      body: "京都観光Naviによると、方丈の前の庭には十数本の沙羅の木があり、梅雨のころに白い花をさかせます。毎年6月中旬から下旬ごろ、お釈迦さまゆかりの沙羅の花をながめながら、精進料理やお抹茶をいただく「沙羅の花を愛でる会」が開かれ、特別公開されます。",
      kata: ["niwa"],
    },
    {
      title: "小豆粥で初春を祝う会",
      body: "京都観光Naviによると、1月の小正月のころから、新年にめでたい小豆粥を、禅寺の作法でいただく会が開かれます。",
      kata: ["kurashi"],
    },
    {
      title: "精進料理の宿坊",
      body: "るるぶ&more.によると、住職の手作りの精進料理が食べられる宿坊（お寺の宿）としても知られ、精進料理の体験教室も開かれています。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "父をとむらう寺",
      body: "るるぶ&more.によると、東林院は1531年、細川氏綱が父をとむらうために建てた寺です。",
    },
    {
      title: "ふだんは見られない庭",
      body: "京都観光Navi、るるぶ&more.、まっぷるによると、東林院はふだんは非公開で、会のある特別公開のときだけ境内に入ることができます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1531年に始まる" },
    { key: "文化財", score: 2, why: "国の指定は資料に書かれていない" },
    { key: "歴史の舞台", score: 3, why: "細川氏綱が父をとむらうために建てた" },
    { key: "技", score: 3, why: "精進料理と禅寺の作法を伝える" },
    { key: "影響", score: 4, why: "「沙羅双樹の寺」として知られる" },
  ],
  compare: [
    {
      id: "myoshinji",
      text: "東林院は妙心寺の塔頭です。本山と比べましょう。",
    },
    {
      id: "shunkoin",
      text: "春光院も妙心寺の塔頭で、ふだんは非公開です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "東林院は、何の木の寺として知られる？",
      choices: ["沙羅双樹", "しだれ桜", "楓（もみじ）", "梅"],
      answer: 0,
      reveal: "沙羅双樹。十数本の沙羅の木があります。",
    },
    {
      id: "m2",
      kind: "read",
      task: "沙羅の花がさくのは、どの季節？",
      choices: ["梅雨のころ", "真冬", "秋の紅葉のころ", "春の桜のころ"],
      answer: 0,
      reveal: "梅雨のころ。白い花をさかせます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "1月の会でいただく、めでたいおかゆは？",
      choices: ["小豆粥", "七草粥", "白粥", "芋粥"],
      answer: 0,
      reveal: "小豆粥。禅寺の作法でいただきます。",
    },
  ],
  quiz: [
    {
      q: "東林院を建てたのはだれですか。",
      a: "細川氏綱",
      why: "1531年、父をとむらうため（るるぶ&more.）。",
    },
    {
      q: "6月の「沙羅の花を愛でる会」では、何をいただきますか。",
      a: "精進料理やお抹茶",
      why: "京都観光Naviによる。",
    },
    {
      q: "お寺に泊まれる宿のことを何といいますか。",
      a: "宿坊",
      why: "東林院は精進料理の宿坊としても知られる。",
    },
  ],
  sources: [
    {
      label: "るるぶ&more.「東林院(沙羅双樹の寺)」",
      url: "https://rurubu.jp/andmore/spot/80027210",
    },
    {
      label: "京都観光Navi「沙羅の花を愛でる会【妙心寺塔頭 東林院】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4464",
    },
    {
      label: "京都観光Navi「小豆粥で初春を祝う会【妙心寺塔頭 東林院】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=3872",
    },
    {
      label: "京都観光Navi「東林院・宿坊」",
      url: "https://ja.kyoto.travel/tourism/single-hotel02.php?category_id=13&tourism_id=2050",
    },
    {
      label: "まっぷる「東林院」",
      url: "https://www.mapple.net/spot/26011344/",
    },
  ],
  checkedAt: "2026-12-05",
};

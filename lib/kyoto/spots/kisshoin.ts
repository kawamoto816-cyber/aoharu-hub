import type { KyotoSpot } from "../types";

// 吉祥院天満宮（京都市南区吉祥院政所町3）。菅原道真をまつる神社。
// 事実は、京都観光Navi「吉祥院天満宮」・京都観光Navi 駒札「吉祥院天満宮」、とっておきの京都の記事（由緒と史跡の部分だけ）、
// るるぶ&more.「春季大祭（吉祥院六斎念仏）」、じゃらんnet「吉祥院六斎念仏」（紹介文だけ）で確かめた（2026-12-06）。クチコミは使わない。
// 「道真が生まれた地」はとっておきの京都だけなので、出典名をつけて書く。
// 夏の大祭の日は「8月25日」（京都観光Navi・駒札・じゃらん・るるぶ）と「8月20日」（とっておきの京都）でちがうので、日にちは書かない。
// 道真の死、料金・時間は書かない。キャラクターの像が写る写真は使わない（本殿の写真は左はしを切った）。

export const KISSHOIN: KyotoSpot = {
  id: "kisshoin",
  kind: "jinja",
  name: "吉祥院天満宮",
  reading: "きっしょういんてんまんぐう",
  hitokoto:
    "菅原道真をまつる南区の神社。934年、朱雀天皇が道真をうやまってまつった、はじめての天満宮とされる。道真の祖父が建てた菅原家の寺「吉祥院」が名前の始まり。",
  data: [
    ["始まり", "934年（承平4年）、朱雀天皇がまつった（京都観光Navi・駒札）"],
    ["祭神", "菅原道真"],
    ["場所", "京都市南区吉祥院政所町3"],
  ],
  image: {
    src: "/media/kyoto/kisshoin.jpg",
    width: 1160,
    height: 870,
    alt: "大きな木の下の、横に長い瓦屋根の社殿と、石の台にのった牛の像",
    credit: {
      via: "Wikimedia Commons",
      author: "Wikiwikiyarou",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Main_Hall_of_Kisshoin_Tenmangu_Shrine.jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「吉祥院天満宮」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=314",
  },
  tour: [
    {
      src: "/media/kyoto/kisshoin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石灯籠が両わきに立つ、木々に囲まれた鳥居",
      caption: "鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Wikiwikiyarou",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Torii_of_Kisshoin_Tenmangu_Shrine.jpg",
      },
    },
  ],
  points: [
    {
      title: "道真が顔をうつした「鑑の井」",
      body: "駒札によると、境内には、道真が朝廷へ出かけるときに顔をうつしたといわれる「鑑（かがみ）の井」があります。道真のへその緒をうめたと伝わる「胞衣（えな）塚」もあります（とっておきの京都）。",
      kata: ["sakuhin"],
    },
    {
      title: "習字に使った「硯の水」",
      body: "とっておきの京都によると、道真が少年のころ、習字に使ったという「硯の水」が残っています。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/kisshoin-p1.jpg",
        width: 1280,
        height: 960,
        alt: "「硯之水」と彫られた石と、苔むした石の手水",
        caption: "硯之水",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Le_Temple_Shint%C3%B4_Kissh%C3%B4-in_Ten%27man-g%C3%BB_-_Le_temizuya_%22Suzuri-no-mizu%22.jpg",
        },
      },
    },
    {
      title: "国の重要無形民俗文化財「六斎念仏」",
      body: "春と夏の大祭では、吉祥院六斎念仏が奉納されます。笛・太鼓・鉦などで、獅子舞や祇園囃子などが演じられます（るるぶ&more.）。国の重要無形民俗文化財に指定されています（駒札・とっておきの京都・じゃらんnet）。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "名前は菅原家の寺「吉祥院」から",
      body: "駒札によると、道真の祖父・清公が、屋敷の中にお堂を建てて「吉祥院」と名づけ、菅原家の寺としました。遣唐使として唐へ向かうとちゅう、海の上で吉祥天女の力を感じた祖父が、帰ってきてからその像を刻んでまつったといわれます（京都観光Navi）。",
      image: {
        src: "/media/kyoto/kisshoin-s0.jpg",
        width: 1280,
        height: 960,
        alt: "しめ縄のかかった、瓦屋根の小さな社殿",
        caption: "吉祥天女社",
        credit: {
          via: "Wikimedia Commons",
          author: "Wikiwikiyarou",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kisshoten_oratory_of_Kisshoin_Tenmangu_Shrine.jpg",
        },
      },
    },
    {
      title: "朱雀天皇がまつった、はじめての天満宮",
      body: "934年、朱雀天皇がみずから道真の像を刻み、この地に社殿を建てました（駒札）。京都観光Naviでは、天皇が道真をうやまってまつった、はじめての天満宮とされています。",
    },
    {
      title: "道真が生まれた地",
      body: "とっておきの京都では、ここは道真が生まれた地で、18歳で引っこすまですごしたと伝えられる、と書かれています。駒札では、洛陽天満宮25社の一つに数えられています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "934年の始まり" },
    { key: "文化財", score: 3, why: "国の重要無形民俗文化財の六斎念仏" },
    { key: "歴史の舞台", score: 4, why: "菅原家の寺「吉祥院」の地" },
    { key: "技", score: 2, why: "六斎念仏の笛・太鼓・鉦" },
    { key: "影響", score: 3, why: "天皇がまつったはじめての天満宮" },
  ],
  compare: [
    {
      id: "kitanotenmangu",
      text: "北野天満宮も菅原道真をまつる神社です。吉祥院天満宮は、道真の祖父が建てた菅原家の寺の地にあります（駒札）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "道真が習字に使ったと伝わる水の名前は？",
      choices: ["硯の水", "筆の水", "墨の水", "紙の水"],
      answer: 0,
      reveal: "「硯の水」です（とっておきの京都）。",
    },
    {
      id: "m2",
      kind: "find",
      task: "道真が顔をうつしたといわれる井戸の名前は？",
      choices: ["鑑の井", "星の井", "月の井", "梅の井"],
      answer: 0,
      reveal: "「鑑（かがみ）の井」です（駒札）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "934年、この地に社殿を建てた天皇は？",
      choices: ["朱雀天皇", "桓武天皇", "嵯峨天皇", "醍醐天皇"],
      answer: 0,
      reveal: "朱雀天皇です（駒札）。",
    },
  ],
  quiz: [
    {
      q: "吉祥院天満宮の祭神はだれですか。",
      a: "菅原道真",
      why: "駒札による。",
    },
    {
      q: "「吉祥院」というお堂を建てた、道真の祖父の名前は何ですか。",
      a: "清公（きよきみ）",
      why: "駒札による。",
    },
    {
      q: "大祭で奉納される、国の重要無形民俗文化財は何ですか。",
      a: "六斎念仏",
      why: "駒札、とっておきの京都、じゃらんnetによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「吉祥院天満宮」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=260",
    },
    {
      label: "京都観光Navi 駒札「吉祥院天満宮」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=314",
    },
    {
      label: "とっておきの京都「吉祥院天満宮」",
      url: "https://totteoki.kyoto.travel/9682/",
    },
    {
      label: "るるぶ&more.「春季大祭（吉祥院六斎念仏）」",
      url: "https://rurubu.jp/andmore/spot/20001701",
    },
    {
      label: "じゃらんnet「吉祥院六斎念仏」",
      url: "https://www.jalan.net/event/evt_345089/",
    },
  ],
  checkedAt: "2026-12-06",
};

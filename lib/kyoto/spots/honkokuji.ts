import type { KyotoSpot } from "../types";

// 本圀寺（大光山本圀寺。京都市山科区御陵大岩6）。日蓮宗の大本山。
// 事実は、京都観光Navi「大本山 本圀寺」、とっておきの京都の記事3本（桜・紅葉・九頭龍銭洗弁財天。歴史の部分だけ）で確かめた（2026-12-06）。クチコミは使わない。
// 「文明14年」は資料に西暦1428年とあるが、文明14年は1482年にあたるので、西暦はつけない。
// 金運などのご利益、加藤清正の出征のことは書かない。料金・時間は書かない。

export const HONKOKUJI: KyotoSpot = {
  id: "honkokuji",
  kind: "tera",
  name: "本圀寺",
  reading: "ほんこくじ",
  hitokoto:
    "山科の山すそにある日蓮宗の大本山。鎌倉で日蓮が住んだ小さな庵が始まりで、京都の六条堀川をへて、1969年に山科に移った。朱色の赤門で知られる。",
  data: [
    [
      "始まり",
      "1253年（建長5年）、日蓮が鎌倉の松葉ヶ谷に住んだ庵の法華堂（とっておきの京都）",
    ],
    ["宗派", "日蓮宗の大本山"],
    ["場所", "京都市山科区御陵大岩6"],
  ],
  image: {
    src: "/media/kyoto/honkokuji.jpg",
    width: 1280,
    height: 960,
    alt: "「大光山」の額がかかった、朱色の門",
    credit: {
      via: "Wikimedia Commons",
      author: "Shigeru-a24",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Honkokuji_temple_(2).JPG",
    },
  },
  official: {
    label: "京都観光Navi「大本山 本圀寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=2478",
  },
  tour: [
    {
      src: "/media/kyoto/honkokuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "坂道の先に見える、朱色の橋",
      caption: "入口へ向かう道と朱色の橋",
      credit: {
        via: "Wikimedia Commons",
        author: "Shigeru-a24",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Honkokuji_temple_(1).JPG",
      },
    },
    {
      src: "/media/kyoto/honkokuji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "木の色のままの柱が立つ、大きな門",
      caption: "大きな門",
      credit: {
        via: "Wikimedia Commons",
        author: "Shigeru-a24",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Honkokuji_temple_(3).JPG",
      },
    },
    {
      src: "/media/kyoto/honkokuji-t3.jpg",
      width: 1280,
      height: 960,
      alt: "石段の上に建つ、大きなお堂",
      caption: "大きなお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Shigeru-a24",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Honkokuji_temple_(7).JPG",
      },
    },
  ],
  points: [
    {
      title: "朱色の赤門（開運門）",
      body: "山門の赤門は「開運門」ともよばれ、加藤清正が寄進したものです（京都観光Navi・とっておきの京都）。1592年（文禄元年）の寄進とされ、「清正門」ともよばれます（とっておきの京都）。",
      kata: ["tatemono"],
    },
    {
      title: "「国」が「圀」になったわけ",
      body: "とっておきの京都によると、もとは「本国寺」と書いていましたが、水戸藩主の徳川光圀（水戸黄門）が深く信仰したことから、「本圀寺」と書くようになりました。",
      kata: ["sakuhin"],
    },
    {
      title: "疏水にかかる朱色の橋",
      body: "寺へ向かう道には、山科疏水にかかる朱ぬりの「正嫡橋」があります（京都観光Navi・とっておきの京都）。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "鎌倉から京都へ",
      body: "とっておきの京都によると、1253年、日蓮が鎌倉の松葉ヶ谷に住んだ庵の法華堂が始まりです。1345年（貞和元年）、光厳天皇の命で、京都の六条堀川に移りました。",
    },
    {
      title: "天皇がみとめた寺",
      body: "とっておきの京都によると、1328年（嘉暦3年）に後醍醐天皇の勅願所となり、文明14年には後土御門天皇から「法華総本寺」とみとめられました。「西の祖山」ともよばれます。",
    },
    {
      title: "1969年に山科へ",
      body: "1969年（昭和44年）、六条堀川から今の山科の地に移りました（京都観光Navi・とっておきの京都）。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1253年の鎌倉の庵が始まり" },
    { key: "文化財", score: 1, why: "文化財の指定は資料に書かれていない" },
    { key: "歴史の舞台", score: 4, why: "鎌倉・六条堀川・山科とうつった寺" },
    { key: "技", score: 3, why: "朱色の赤門" },
    { key: "影響", score: 4, why: "日蓮宗の大本山" },
  ],
  compare: [
    {
      id: "bishamondo",
      text: "毘沙門堂も山科の山すそにある寺です。あわせて、山科の寺めぐりができます。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "赤門にかかっている額には、何と書いてある？",
      choices: ["大光山", "本圀寺", "開運門", "法華堂"],
      answer: 0,
      reveal: "「大光山」です。本圀寺の山号です（とっておきの京都）。",
    },
    {
      id: "m2",
      kind: "find",
      task: "寺へ向かう道で、疏水にかかっている橋は何色？",
      choices: ["朱色", "白", "黒", "緑"],
      answer: 0,
      reveal: "朱色です。「正嫡橋」といいます（京都観光Navi）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「本国寺」を「本圀寺」と書くようになったのは、だれの信仰から？",
      choices: ["徳川光圀", "徳川家康", "豊臣秀吉", "織田信長"],
      answer: 0,
      reveal: "水戸藩主の徳川光圀（水戸黄門）です（とっておきの京都）。",
    },
  ],
  quiz: [
    {
      q: "本圀寺の宗派は何ですか。",
      a: "日蓮宗（その大本山）",
      why: "とっておきの京都による。",
    },
    {
      q: "本圀寺が山科に移ったのは何年ですか。",
      a: "1969年（昭和44年）",
      why: "京都観光Navi、とっておきの京都による。",
    },
    {
      q: "赤門（開運門）を寄進したのはだれですか。",
      a: "加藤清正",
      why: "京都観光Navi、とっておきの京都による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「大本山 本圀寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=2478",
    },
    {
      label:
        "とっておきの京都「本圀寺の桜♪水戸黄門ゆかり日蓮宗の大本山はお花見の穴場スポット」",
      url: "https://totteoki.kyoto.travel/49067/",
    },
    {
      label:
        "とっておきの京都「本圀寺の紅葉♪日蓮宗の大本山は隠れた紅葉スポット」",
      url: "https://totteoki.kyoto.travel/41908/",
    },
    {
      label: "とっておきの京都「山科『大光山 本圀寺』九頭龍銭洗弁財天」",
      url: "https://totteoki.kyoto.travel/34470/",
    },
  ],
  checkedAt: "2026-12-06",
};

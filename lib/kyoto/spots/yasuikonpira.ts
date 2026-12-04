import type { KyotoSpot } from "../types";

// 安井金比羅宮（京都市東山区）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は GOOD LUCK TRIP（監修：安井金比羅宮）、るるぶ&more.（2020年の記事）、ウォーカープラス（2026年8月時点）で確認（2026-12-03）。
// ご利益は「とされる」「といわれる」の形だけで書き、効き目は書かない。値段は書かない。

export const YASUIKONPIRA: KyotoSpot = {
  id: "yasuikonpira",
  kind: "jinja",
  name: "安井金比羅宮",
  reading: "やすいこんぴらぐう",
  hitokoto:
    "崇徳天皇をまつる東山の神社。悪い縁を切り、良い縁を結ぶとされる石の碑をくぐってお参りする。",
  data: [
    ["まつる神", "崇徳上皇・大物主神（讃岐の金刀比羅宮から迎えた）・源頼政"],
    ["はじまり", "天智天皇の時代（668〜671年）に藤原鎌足が建てたお堂から"],
    ["縁切り縁結び碑", "高さ約1.5m・幅約3mの、絵馬のような形の大きな石"],
    ["信仰", "断ち物祈願"],
    ["場所", "京都市東山区"],
  ],
  image: {
    src: "/media/kyoto/yasuikonpira.jpg",
    width: 1280,
    height: 960,
    alt: "安井金比羅宮の参道。ちょうちんの並ぶ門",
    credit: {
      via: "Wikimedia Commons",
      author: "Yanajin33",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Yasui_Kompira-gû_-_Sacred_lantern_%22Goshint%C3%B4%22.jpg",
    },
  },
  official: {
    label: "安井金比羅宮 公式サイト（参拝の案内はこちら）",
    url: "http://www.yasui-konpiragu.or.jp/",
  },
  points: [
    {
      title: "穴をくぐる碑",
      body: "拝殿の隣に、高さ約1.5m・幅約3mの絵馬のような形の巨石「縁切り縁結び碑」があります。身代わりのお札「形代」に願いを書き、表から穴をくぐって悪い縁を切り、裏から表へくぐって良い縁を結ぶとされます。最後に形代を碑にはります。",
      kata: ["kurashi"],
    },
    {
      title: "断ち物祈願",
      body: "崇徳天皇が、讃岐の金刀比羅宮にこもって一切の欲を断ち切ることを祈ったことから、断ち物祈願の信仰があるとされます。人間関係だけでなく、お酒やタバコ、病気など、自分で断ちたいものも「縁」にふくまれるとされます。",
      kata: ["butsuzo", "kurashi"],
      image: {
        src: "/media/kyoto/yasuikonpira-p1.jpg",
        width: 1280,
        height: 853,
        alt: "石の鳥居に「悪縁を切り良縁を結ぶ祈願所」と書かれた白い幕がかかる",
        caption: "鳥居にかかる「悪縁を切り良縁を結ぶ祈願所」の幕",
        credit: {
          via: "Wikimedia Commons",
          author: "Suicasmo",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Yasui_Kompira-gu_torii.jpg",
        },
      },
    },
    {
      title: "藤の花",
      body: "崇徳天皇は紫色の藤の花を好んだと伝わり、境内には藤棚があります（境内の整備のため一時撤去され、2027年に再び設ける予定とされます）。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "鎌足のお堂から",
      body: "安井金比羅宮は、天智天皇の時代に藤原鎌足が建てたお堂から始まったとされます。",
    },
    {
      title: "櫛の塚",
      body: "本殿の北側には、使い古した櫛を供養する「久志塚」があります。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "7世紀の藤原鎌足のお堂から" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 3, why: "崇徳天皇の信仰と藤原鎌足" },
    { key: "技", score: 2, why: "穴をくぐる大きな石の碑" },
    { key: "影響", score: 4, why: "縁切り縁結びの神社として知られる" },
  ],
  compare: [
    {
      id: "kenninji",
      text: "安井金比羅宮と建仁寺は、どちらも東山区にあります。神社と禅寺のつくりを比べましょう。",
    },
    {
      id: "nonomiya",
      text: "野宮神社は縁結びの神社として知られ、安井金比羅宮は縁切り縁結びの碑で知られます。人の「縁」を願う形のちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "拝殿のとなりの「縁切り縁結び碑」を見つけよう。どんな形？",
      choices: [
        "絵馬のような形の大きな石で、穴があいている",
        "丸い玉の形の石",
        "細長い石の柱",
        "木でできた門",
      ],
      answer: 0,
      reveal:
        "絵馬のような形の巨石。高さ約1.5m・幅約3mで、まん中の穴をくぐります。",
    },
    {
      id: "m2",
      kind: "read",
      task: "碑をくぐる前に願いを書く、身代わりのお札を何という？",
      choices: ["形代", "絵馬", "護符", "短冊"],
      answer: 0,
      reveal:
        "形代。表からくぐって悪い縁を切り、裏からくぐって良い縁を結ぶとされます。",
    },
    {
      id: "m3",
      kind: "find",
      task: "本殿の北側の「久志塚」を見つけよう。何を供養する塚？",
      choices: ["使い古した櫛", "古い筆", "古い人形", "古い針"],
      answer: 0,
      reveal: "使い古した櫛。「久志」は櫛のことです。",
    },
  ],
  quiz: [
    {
      q: "縁切り縁結び碑をくぐる前に、願いを書く身代わりのお札を何といいますか。",
      a: "形代",
      why: "くぐり終えたら、碑にはる。",
    },
    {
      q: "安井金比羅宮の主な神はだれですか。",
      a: "崇徳上皇（崇徳天皇）",
      why: "藤の花を好んだと伝わる。",
    },
    {
      q: "縁切り縁結び碑は、表からくぐると何、裏からくぐると何とされますか。",
      a: "表からは悪い縁を切る、裏からは良い縁を結ぶ",
      why: "高さ約1.5m・幅約3mの、絵馬のような形の石。",
    },
  ],
  sources: [
    {
      label: "GOOD LUCK TRIP「安井金比羅宮」（監修：安井金比羅宮）",
      url: "https://www.gltjp.com/ja/directory/item/14263/",
    },
    {
      label: "るるぶ&more.「安井金比羅宮」の記事（2020年）",
      url: "https://rurubu.jp/andmore/article/11973",
    },
    {
      label: "ウォーカープラス「安井金比羅宮」",
      url: "https://www.walkerplus.com/spot/ar0726s30741/",
    },
  ],
  checkedAt: "2026-12-03",
};

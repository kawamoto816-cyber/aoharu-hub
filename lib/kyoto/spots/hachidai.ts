import type { KyotoSpot } from "../types";

// 八大神社（京都市左京区一乗寺松原町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「八大神社」と、京都市左京区役所「左京伝統行事ぐるり旅2014」で確かめた（2026-12-05）。
// 宮本武蔵の話は、下り松の古株と像があることだけにし、戦いの場面は書かない。
// Commons に座標がないので geo.ts には入れない。料金・時間は書かない。

export const HACHIDAI: KyotoSpot = {
  id: "hachidai",
  kind: "jinja",
  name: "八大神社",
  reading: "はちだいじんじゃ",
  hitokoto:
    "一乗寺の氏神で、1294年創建と伝わる古い神社。「北天王（北の祇園）」とよばれる。5月5日には、剣鉾を先頭に御輿が町をめぐる。",
  data: [
    ["始まり", "1294年（永仁2年）創建と伝わる"],
    ["祭神", "素盞嗚命・稲田姫命・八王子命"],
    ["祭り", "5月5日 神幸祭（剣鉾と御輿）、8月31日 八朔祭"],
    ["場所", "京都市左京区一乗寺松原町（詩仙堂の東どなり）"],
  ],
  image: {
    src: "/media/kyoto/hachidai.jpg",
    width: 1280,
    height: 961,
    alt: "石段の上に建つ本殿と石灯籠",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Hachidai_jinja_(Kyoto_Saky%C5%8D-ku)_Hatida_hdsr_S5_06.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「八大神社」",
    url: "https://tabi-mag.jp/ky0535/",
  },
  tour: [
    {
      src: "/media/kyoto/hachidai-t1.jpg",
      width: 961,
      height: 1280,
      alt: "石の鳥居と参道",
      caption: "鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Hachidai_jinja_(Kyoto_Saky%C5%8D-ku)_Hatida_hdsr_S5_04.jpg",
      },
    },
    {
      src: "/media/kyoto/hachidai-t2.jpg",
      width: 1280,
      height: 961,
      alt: "金のかざりがついた屋根と鈴",
      caption: "拝殿の屋根",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Hachidai_jinja_(Kyoto_Saky%C5%8D-ku)_Hatida_hdsr_S5_11.jpg",
      },
    },
  ],
  points: [
    {
      title: "「北の祇園」",
      body: "ニッポン旅マガジンによると、八大神社は「北天王」（北の祇園）とよばれ、皇居を守る神社十二社のひとつにかぞえられています。祭神は、素盞嗚命・稲田姫命・八王子命です。",
      kata: ["ricchi"],
    },
    {
      title: "剣鉾が先頭の神幸祭",
      body: "左京区役所の冊子によると、5月5日には、勇ましい剣鉾を先頭に、御輿が町の中をねり歩く神幸祭が行われます。神社には、柏鉾・菊鉾・龍鉾とよばれる剣鉾があります。",
      kata: ["kurashi"],
    },
    {
      title: "一乗寺下り松の古株",
      body: "ニッポン旅マガジンによると、明治時代まで茂っていた初代の「一乗寺下り松」の古株が、境内に大切に残されています。宮本武蔵ゆかりの松として知られ、武蔵の像も立っています。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "一乗寺の氏神",
      body: "ニッポン旅マガジンによると、八大神社は1294年創建と伝わる古社で、一乗寺の氏神です。狸谷山不動院への登り口、詩仙堂の東どなりにあります。",
    },
    {
      title: "夏の八朔祭",
      body: "左京区役所の冊子によると、8月31日の八朔祭では、神事とお千度詣りのあと、「一乗寺鉄扇」の音頭とおどりが奉納されます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1294年創建と伝わる" },
    { key: "文化財", score: 2, why: "初代の下り松の古株" },
    { key: "歴史の舞台", score: 4, why: "宮本武蔵ゆかりの下り松" },
    { key: "技", score: 3, why: "3つの剣鉾" },
    { key: "影響", score: 3, why: "一乗寺の氏神として祭りが続く" },
  ],
  compare: [
    {
      id: "shisendo",
      text: "詩仙堂は、八大神社のすぐ西どなりにあります。神社と寺のちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "八大神社は、何とよばれている？",
      choices: ["北天王（北の祇園）", "東の伏見", "西の清水", "南の金閣"],
      answer: 0,
      reveal: "北天王（北の祇園）です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "境内に残されている古い木の株は、何の木？",
      choices: ["松", "桜", "杉", "楓"],
      answer: 0,
      reveal: "松。初代の「一乗寺下り松」の古株です。",
    },
    {
      id: "m3",
      kind: "count",
      task: "神社にある剣鉾は、いくつ？",
      choices: ["3つ", "1つ", "5つ", "8つ"],
      answer: 0,
      reveal: "3つ。柏鉾・菊鉾・龍鉾です。",
    },
  ],
  quiz: [
    {
      q: "八大神社の神幸祭は、何月何日ですか。",
      a: "5月5日",
      why: "剣鉾を先頭に御輿が町をねり歩く。",
    },
    {
      q: "八大神社は、どの寺の東どなりにありますか。",
      a: "詩仙堂",
      why: "狸谷山不動院への登り口にある。",
    },
    {
      q: "八大神社の祭神のうち、「すさのおのみこと」はどれですか。",
      a: "素盞嗚命",
      why: "稲田姫命・八王子命とともにまつられる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「八大神社」",
      url: "https://tabi-mag.jp/ky0535/",
    },
    {
      label: "京都市左京区役所「左京伝統行事ぐるり旅2014」",
      url: "https://www.city.kyoto.lg.jp/sakyo/cmsfiles/contents/0000020/20267/denntougyouzigururitabi2014.pdf",
    },
  ],
  checkedAt: "2026-12-05",
};

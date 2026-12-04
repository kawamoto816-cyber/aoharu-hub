import type { KyotoSpot } from "../types";

// 壬生寺。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は京都観光Navi（京都市観光協会。寺の紹介・壬生狂言秋の公開）、壬生寺 公式サイト、サライ.jp（2017年）で確認（2026-12-03）。
// 節分会の歴史の長さは資料で分かれる（約900年／950年余）ので書かない。新選組は寺とのかかわりの事実だけ。

export const MIBUDERA: KyotoSpot = {
  id: "mibudera",
  kind: "tera",
  name: "壬生寺",
  reading: "みぶでら",
  hitokoto:
    "鎌倉時代から続く無言劇「壬生狂言」の寺。幕末には新選組が境内で訓練をした。",
  data: [
    ["宗派", "律宗の大本山"],
    ["はじまり", "991年（正暦2年）、快賢僧都が開いた"],
    ["本尊", "延命地蔵菩薩（重要文化財）"],
    ["壬生狂言", "正式名は壬生大念仏狂言。重要無形民俗文化財"],
    ["新選組", "境内が兵法の訓練場に。壬生塚に隊士をまつる"],
    ["場所", "京都市中京区"],
  ],
  image: {
    src: "/media/kyoto/mibudera.jpg",
    width: 1280,
    height: 961,
    alt: "壬生寺の本堂と境内",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Mibu-dera_(Nakagyo-ku_Kyoto)_Main_hall_hdsr_S5_03.jpg",
    },
  },
  official: {
    label: "壬生寺 公式サイト（拝観・公開の案内はこちら）",
    url: "https://www.mibudera.com/",
  },
  points: [
    {
      title: "セリフのない狂言",
      body: "壬生狂言は、鎌倉時代に円覚上人が念仏を広めるために始めたと伝わる、セリフのない無言劇です。面をつけた演者が、鉦・太鼓・笛の音に合わせて動き、仏教の教えを伝えます。京都の人からは「壬生さんのカンデンデン」と親しまれています。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/mibudera-p0.jpg",
        width: 1280,
        height: 966,
        alt: "木の舞台の上に、面をつけた演者が2人。1人は紫の衣、もう1人は白い衣で身をかがめている",
        caption: "壬生狂言。演者は面をつけ、声を出さずに演じる",
        credit: {
          via: "Wikimedia Commons",
          author: "Chris Gladis",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
          source: "https://commons.wikimedia.org/wiki/File:Mibu_Kyogen_04.jpg",
        },
      },
    },
    {
      title: "狂言のための舞台",
      body: "壬生狂言を演じる大念仏堂（重要文化財）は、1856年に建て直された建物で、「狂言堂」ともよばれます。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/mibudera-p1.jpg",
        width: 1280,
        height: 853,
        alt: "舞台のへりに素焼きの皿が高く積まれ、面をつけた演者たちがならぶ",
        caption: "大念仏堂の舞台。素焼きの皿を積んだ場面",
        credit: {
          via: "Wikimedia Commons",
          author: "Chris Gladis",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
          source: "https://commons.wikimedia.org/wiki/File:Mibu_Kyogen_02.jpg",
        },
      },
    },
    {
      title: "唐招提寺から来た本尊",
      body: "1962年に本堂が全焼し、もとの本尊などを失いました。そのあと、奈良の唐招提寺から延命地蔵菩薩立像（重要文化財）が本尊として移されました。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/mibudera-p2.jpg",
        width: 1280,
        height: 960,
        alt: "石だたみのおくに立つ、朱色の柱の本堂",
        caption: "本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source: "https://commons.wikimedia.org/wiki/File:Mibu-dera_hondo.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "新選組の訓練場",
      body: "1863年、壬生で新選組がつくられ、境内は隊士が武芸や大砲の訓練をする場所になりました。境内の壬生塚には、近藤勇の像と、芹沢鴨らの墓があり、隊士11人がまつられています。",
    },
    {
      title: "厄除けの節分会",
      body: "2月の節分会は、厄除けを祈る長い歴史のある行事です。",
    },
    {
      title: "鑑真ゆかりの律宗",
      body: "公式サイトは、壬生寺を「鑑真和上縁の律宗」の寺と紹介しています。律宗は、奈良時代からの南都六宗の1つです。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "991年に開かれた" },
    {
      key: "文化財",
      score: 4,
      why: "壬生狂言（重要無形民俗文化財）、大念仏堂、本尊",
    },
    { key: "歴史の舞台", score: 4, why: "円覚上人の狂言と、幕末の新選組" },
    { key: "技", score: 4, why: "700年続く無言劇" },
    { key: "影響", score: 3, why: "律宗の大本山" },
  ],
  compare: [
    {
      id: "rokuharamitsuji",
      text: "六波羅蜜寺には「空也踊躍念仏」、壬生寺には「壬生狂言」。念仏を広めるための踊りや劇が、いまも続いています。",
    },
    {
      id: "toji",
      text: "東寺は密教の寺、壬生寺は鑑真ゆかりの律宗の寺。同じ京都の町なかでも、宗派によって寺の成り立ちがちがいます。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "壬生狂言を演じる大念仏堂を見つけよう。もう1つの名前は？",
      choices: ["狂言堂", "能楽堂", "神楽殿", "舞殿"],
      answer: 0,
      reveal: "狂言堂。1856年に建て直された重要文化財です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "壬生塚の案内を読もう。まつられている新選組の隊士は何人？",
      choices: ["3人", "7人", "11人", "47人"],
      answer: 2,
      reveal: "11人。近藤勇の像と、芹沢鴨らの墓があります。",
    },
    {
      id: "m3",
      kind: "read",
      task: "いまの本尊は、どこの寺から移された？",
      choices: ["東大寺", "唐招提寺", "薬師寺", "興福寺"],
      answer: 1,
      reveal:
        "奈良の唐招提寺。1962年の火事でもとの本尊を失ったあと、延命地蔵菩薩立像が移されました。",
    },
  ],
  quiz: [
    {
      q: "壬生狂言はどんな劇ですか。",
      a: "セリフのない無言劇",
      why: "面をつけた演者が、鉦・太鼓・笛に合わせて動く。",
    },
    {
      q: "壬生狂言は、京都の人から何とよばれて親しまれていますか。",
      a: "壬生さんのカンデンデン",
      why: "正式名は「壬生大念仏狂言」。",
    },
    {
      q: "幕末に、壬生寺の境内で訓練をしたのはどんな集団ですか。",
      a: "新選組",
      why: "1863年に壬生でつくられた。壬生塚に隊士がまつられている。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi（京都市観光協会）「壬生寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?tourism_id=468",
    },
    {
      label: "京都観光Navi「壬生狂言 秋の公開【壬生寺】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4809",
    },
    { label: "壬生寺 公式サイト", url: "https://www.mibudera.com/" },
    {
      label: "サライ.jp「壬生寺」の記事（2017年）",
      url: "https://serai.jp/hobby/145667",
    },
  ],
  checkedAt: "2026-12-03",
};

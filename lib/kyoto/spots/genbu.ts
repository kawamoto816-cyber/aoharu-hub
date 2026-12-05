import type { KyotoSpot } from "../types";

// 玄武神社（京都市北区紫野雲林院町88）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「玄武神社」・京都観光Naviの駒札「玄武神社」・京都観光Navi「玄武やすらい祭【玄武神社】」で確かめた（2026-12-05）。
// るるぶ&more.の「やすらい祭」は今宮神社の祭として書かれているので、玄武神社のページには使わない。
// 座標が確かめられないので geo.ts には入れない。人が写る写真は使わない。料金・時間は書かない。

export const GENBU: KyotoSpot = {
  id: "genbu",
  kind: "jinja",
  name: "玄武神社",
  reading: "げんぶじんじゃ",
  hitokoto:
    "紫野にある、京の北を守る神社。社名の「玄武」は、都を守る4つの神（四神）のひとつ。毎年4月には、花で飾った風流傘をかこんで鬼たちが踊り歩く「やすらい祭」が行われる。",
  data: [
    ["まつる神", "惟喬親王（文徳天皇の皇子）"],
    [
      "始まり",
      "元慶年間（877〜885）、星野茂光が親王ゆかりの剣をまつったと伝わる（駒札）",
    ],
    ["祭", "玄武やすらい祭（毎年4月の第2日曜）"],
    ["場所", "京都市北区紫野雲林院町88"],
  ],
  image: {
    src: "/media/kyoto/genbu.jpg",
    width: 1280,
    height: 961,
    alt: "石の鳥居と、そのおくの緑の屋根の社殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kyoto_Genbu_jinja_hdsr_S5_1.jpg",
    },
  },
  official: {
    label: "京都観光Navi「玄武神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=546",
  },
  tour: [
    {
      src: "/media/kyoto/genbu-t1.jpg",
      width: 1280,
      height: 853,
      alt: "しめなわのかかった鳥居と社殿",
      caption: "鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Genbu_Kyoto_hdsr_IMG_9349.jpg",
      },
    },
    {
      src: "/media/kyoto/genbu-t2.jpg",
      width: 1280,
      height: 961,
      alt: "「玄武神社」と書かれた鳥居の額",
      caption: "鳥居の額",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Genbu_jinja_hdsr_S5_4.jpg",
      },
    },
    {
      src: "/media/kyoto/genbu-t3.jpg",
      width: 1280,
      height: 961,
      alt: "そりかえった緑の屋根の社殿",
      caption: "社殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Genbu_jinja_hdsr_S5_5.jpg",
      },
    },
  ],
  points: [
    {
      title: "北を守る「玄武」",
      body: "京都観光Naviの駒札によると、「玄武」は、青竜・白虎・朱雀とともに都を守る四神のひとつです。神社が平安京の北にあることから、北を守る神としてこう名づけられました。",
      kata: ["ricchi"],
    },
    {
      title: "やすらい祭",
      body: "京都観光Naviの駒札によると、毎年4月の第2日曜日に、桜や椿で飾った風流傘を中心に、鉦・太鼓・笛ではやしながら、鬼や小鬼が町を踊り歩きます。平安時代の花鎮めの祭に由来します。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "親王の剣",
      body: "京都観光Naviの駒札によると、惟喬親王の祖父にあたる紀名虎が持っていた、親王の大切にした剣を、元慶年間にこの地に住んでいた星野茂光がまつったのが始まりと伝えられます。",
    },
    {
      title: "京都三奇祭のひとつ",
      body: "京都観光Naviによると、玄武やすらい祭は、鞍馬の火祭・太秦の牛祭とならぶ京都三奇祭のひとつとされます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "平安時代の元慶年間と伝わる" },
    { key: "文化財", score: 3, why: "平安時代に由来するやすらい祭" },
    { key: "歴史の舞台", score: 3, why: "惟喬親王ゆかり" },
    { key: "技", score: 3, why: "花で飾った風流傘" },
    { key: "影響", score: 3, why: "京の北を守る神社" },
  ],
  compare: [
    {
      id: "imamiya",
      text: "今宮神社も、紫野にある神社です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "「玄武」は、都を守る四神のうち、どの方角の神？",
      choices: ["北", "東", "南", "西"],
      answer: 0,
      reveal: "北です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "鳥居の額に書かれている神社の名前は？",
      choices: ["玄武神社", "朱雀神社", "白虎神社", "青竜神社"],
      answer: 0,
      reveal: "玄武神社です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "やすらい祭で、風流傘を飾る花は？",
      choices: ["桜や椿", "菊や萩", "梅や水仙", "藤や菖蒲"],
      answer: 0,
      reveal: "桜や椿です。",
    },
  ],
  quiz: [
    {
      q: "玄武神社にまつられているのはだれですか。",
      a: "惟喬親王",
      why: "文徳天皇の皇子（京都観光Navi、駒札）。",
    },
    {
      q: "玄武やすらい祭はいつ行われますか。",
      a: "毎年4月の第2日曜日",
      why: "京都観光Navi、駒札による。",
    },
    {
      q: "四神のうち、玄武のほかの3つは何ですか。",
      a: "青竜・白虎・朱雀",
      why: "京都観光Naviの駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「玄武神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=546",
    },
    {
      label: "京都観光Navi「玄武神社」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=11",
    },
    {
      label: "京都観光Navi「玄武やすらい祭【玄武神社】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4592",
    },
  ],
  checkedAt: "2026-12-05",
};

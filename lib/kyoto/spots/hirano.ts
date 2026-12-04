import type { KyotoSpot } from "../types";

// 平野神社（京都市北区平野宮本町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実はニッポン旅マガジン、るるぶ&more.、GOOD LUCK TRIP（監修：平野神社）で確認（2026-12-03）。公式サイトの URL は GOOD LUCK TRIP の掲載による。
// 創建の年は資料にないので「平安遷都のとき移されたと伝わる」で書く。本殿の建立年も資料にないので書かない。
// 観光庁の解説文（docx）は本文を読めなかったので使わない。

export const HIRANO: KyotoSpot = {
  id: "hirano",
  kind: "jinja",
  name: "平野神社",
  reading: "ひらのじんじゃ",
  hitokoto:
    "平安遷都のときに奈良から移されたと伝わる神社。約60品種・400本の桜が咲く、平安時代からの桜の名所。",
  data: [
    ["はじまり", "794年の平安遷都のとき、桓武天皇が大和国から移したと伝わる"],
    ["まつる神", "今木皇大神など4柱をあわせて「平野皇大神」"],
    ["本殿", "比翼春日造（平野造）。2棟4殿。重要文化財"],
    ["桜", "約60品種・400本。神紋も桜"],
    ["桜花祭", "4月10日"],
    ["場所", "京都市北区平野宮本町"],
  ],
  image: {
    src: "/media/kyoto/hirano.jpg",
    width: 1280,
    height: 720,
    alt: "平野神社の社殿と石灯籠",
    credit: {
      via: "Wikimedia Commons",
      author: "掬茶",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Hirano_Shrine_(Kyoto)_20260921.jpg",
    },
  },
  official: {
    label: "平野神社 公式サイト（拝観の案内はこちら）",
    url: "https://www.hiranojinja.com/",
  },
  points: [
    {
      title: "2つ並んだ本殿",
      body: "本殿は「比翼春日造」という特別な形で、「平野造」ともよばれます。2棟の建物に4つの神殿があり、重要文化財です。荒れていた神社を、公家の西洞院時慶が後陽成天皇の許しを得て再建したときに建てられました。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/hirano-p0.jpg",
        width: 1280,
        height: 851,
        alt: "軒の下から見た本殿。金のかざりのある社殿がならぶ",
        caption: "本殿（第三殿・第四殿）",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Hirano-jinja_(Kyoto,_Kyoto)_honden_3_%26_4.JPG",
        },
      },
    },
    {
      title: "都のお花見を告げる桜",
      body: "境内には約60品種・400本の桜があります。この神社が発祥とされる早咲きの「魁桜（さきがけざくら）」は、例年3月中旬〜下旬に咲き、京都のお花見の始まりを告げるといわれます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/hirano-p1.jpg",
        width: 1280,
        height: 960,
        alt: "しだれ桜が咲く境内と、石だたみの道",
        caption: "3月の早咲きの桜と境内",
        credit: {
          via: "Wikimedia Commons",
          author: "中司智大",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Hirano_shrine_in_Kyoto.jpg",
        },
      },
    },
    {
      title: "平野の夜桜",
      body: "江戸時代には「平野の夜桜」として親しまれ、京都でも指折りの桜の名所になりました。公家が家のしるしとして奉納した桜が、いまも受けつがれています。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "桓武天皇の母の祖神",
      body: "平野神社は、桓武天皇の母・高野新笠の祖神として平城京にまつられていた神のほこらが始まりとされます。平安遷都のとき、いまの場所に移されたと伝わります。",
      image: {
        src: "/media/kyoto/hirano-s0.jpg",
        width: 1280,
        height: 851,
        alt: "青空の下に立つ、朱色の大きな鳥居",
        caption: "鳥居",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Hirano-jinja_(Kyoto,_Kyoto)_torii.JPG",
        },
      },
    },
    {
      title: "花山天皇の桜",
      body: "985年（寛和元年）、花山天皇が境内に桜を植えたといわれます。当時は「花見」といえば梅のことでした。花山天皇がここで行った祭りが、いまの桜花祭の始まりとされます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安遷都のときに移されたと伝わる" },
    {
      key: "文化財",
      score: 4,
      why: "本殿が重要文化財",
    },
    { key: "歴史の舞台", score: 4, why: "桓武天皇・花山天皇ゆかり" },
    { key: "技", score: 4, why: "2棟4殿の比翼春日造" },
    {
      key: "影響",
      score: 4,
      why: "平安時代からの桜の名所。魁桜の発祥とされる",
    },
  ],
  compare: [
    {
      id: "heianjingu",
      text: "平安神宮は桓武天皇をまつる神社、平野神社は桓武天皇が奈良から移したと伝わる神社。平安遷都にかかわる2つを比べましょう。",
    },
    {
      id: "matsunoo",
      text: "松尾大社は平安京より前からの秦氏の神社、平野神社は平城京から移された神社。都ができる前からの神さまを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "本殿を見よう。2棟の建物に、神殿はいくつある？",
      choices: ["2つ", "3つ", "4つ", "8つ"],
      answer: 2,
      reveal: "4つ。「比翼春日造」という特別な形で、「平野造」ともよばれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。境内の桜は、およそ何品種？",
      choices: ["約6品種", "約60品種", "約600品種", "約6000品種"],
      answer: 1,
      reveal:
        "約60品種・400本。江戸時代には「平野の夜桜」として親しまれました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この神社が発祥とされる、早咲きの桜の名前は？",
      choices: ["魁桜", "千眼桜", "渓仙桜", "御室桜"],
      answer: 0,
      reveal: "魁桜（さきがけざくら）。京都のお花見の始まりを告げる桜です。",
    },
  ],
  quiz: [
    {
      q: "平野神社が発祥とされ、京都のお花見の始まりを告げる早咲きの桜を何といいますか。",
      a: "魁桜（さきがけざくら）",
      why: "例年3月中旬〜下旬に咲く。",
    },
    {
      q: "平野神社の本殿の形「比翼春日造」は、別の名前で何とよばれますか。",
      a: "平野造",
      why: "2棟4殿の特別な形。",
    },
    {
      q: "985年に平野神社に桜を植えたといわれる天皇はだれですか。",
      a: "花山天皇",
      why: "桜花祭も花山天皇の祭りが始まりとされる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「平野神社」",
      url: "https://tabi-mag.jp/ky0104/",
    },
    {
      label: "るるぶ&more.「平野神社」",
      url: "https://rurubu.jp/andmore/spot/80025973",
    },
    {
      label: "GOOD LUCK TRIP「平野神社」",
      url: "https://www.gltjp.com/ja/directory/item/17148/",
    },
  ],
  checkedAt: "2026-12-03",
};

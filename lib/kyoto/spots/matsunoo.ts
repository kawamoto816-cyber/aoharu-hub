import type { KyotoSpot } from "../types";

// 松尾大社（京都市西京区嵐山宮町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「松尾大社」（2023年）、るるぶ&more.、ニッポン旅マガジンで確認（2026-12-03）。
// 公式サイトの URL は今回の資料で確かめられなかったので、official は観光庁の解説。
// 創建は観光庁の「701年に秦氏」で書く。神像の重要文化財指定は旅マガジンだけなので書かない。亀の井の位置は資料で食いちがうので「境内」。

export const MATSUNOO: KyotoSpot = {
  id: "matsunoo",
  kind: "jinja",
  name: "松尾大社",
  reading: "まつのおたいしゃ",
  hitokoto:
    "平安京より古い、秦氏ゆかりの神社。お酒の神として、全国の酒造りの人びとに信仰されている。",
  data: [
    ["はじまり", "701年（大宝元年）、秦氏が建てたとされる"],
    ["まつる神", "大山咋神（山の神）、市杵島姫命（水運の女神）"],
    ["神の使い", "亀と鯉"],
    ["本殿", "室町時代の応永年間の建物。「松尾造」。重要文化財"],
    ["庭", "重森三玲の最後の作品となった3つの庭（1975年）"],
    ["場所", "京都市西京区嵐山宮町"],
  ],
  image: {
    src: "/media/kyoto/matsunoo.jpg",
    width: 1280,
    height: 853,
    alt: "松尾大社の手水舎。亀の像の口から水が出ている",
    credit: {
      via: "Wikimedia Commons",
      author: "foooomio",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Temizuya_at_Matsuo_Taisha_(15435489965).jpg",
    },
  },
  official: {
    label: "松尾大社の紹介（観光庁 多言語解説文）",
    url: "https://www.mlit.go.jp/tagengo-db/R5-00183.html",
  },
  tour: [
    {
      src: "/media/kyoto/matsunoo-t1.jpg",
      width: 1280,
      height: 845,
      alt: "山を背にして立つ社殿と、広い境内",
      caption: "山を背にした社殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Matsunoo-taisha_honden-1.JPG",
      },
    },
    {
      src: "/media/kyoto/matsunoo-t2.jpg",
      width: 1280,
      height: 960,
      alt: "石段の上の、かざりのある屋根の社殿",
      caption: "社殿の正面",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Matsuo_Taisha_honden1.jpg",
      },
    },
    {
      src: "/media/kyoto/matsunoo-t3.jpg",
      width: 1280,
      height: 849,
      alt: "川と橋のむこうに、なだらかな山がつらなる",
      caption: "川ごしに見た松尾山",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Matsunoo-taisha_matsunoo-yama.JPG",
      },
    },
  ],
  points: [
    {
      title: "前と後ろが同じ屋根",
      body: "本殿は「松尾造」という形で、屋根の前と後ろの長さが同じです（よくある流造は、前が長く後ろが短い）。応永年間（1394〜1428年）に建てられ、1542年に大きく修理されました。京都市内でも最古級の建物のひとつとされ、重要文化財です。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/matsunoo-p0.jpg",
        width: 1280,
        height: 838,
        alt: "木々のあいだから見た本殿。白いかべと金のかざり",
        caption: "本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Matsunoo-taisha_honden-2.JPG",
        },
      },
    },
    {
      title: "酒が腐らない井戸",
      body: "境内の「亀の井」の水を加えて酒を造ると、酒が腐らないという言い伝えがあります。境内には、全国の酒造元から奉納された酒樽が並んでいます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/matsunoo-p1.jpg",
        width: 1280,
        height: 960,
        alt: "屋根の下に酒樽がずらりと積まれている（白黒写真）",
        caption: "奉納された酒樽",
        credit: {
          via: "Wikimedia Commons",
          author: "ketou-daisuki",
          license: "CC BY-SA 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E6%9D%BE%E5%B0%BE%E5%A4%A7%E7%A4%BE_(1482939647).jpg",
        },
      },
    },
    {
      title: "3つの時代の庭",
      body: "重森三玲（1896〜1975年）が設計した3つの庭は1975年に完成し、重森の最後の作品とされます。平安時代風の「曲水の庭」、「上古の庭」、鎌倉時代風の池の「蓬莱の庭」があります。",
      kata: ["niwa", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "亀と鯉に乗る神",
      body: "大山咋神は、亀と鯉を交互に乗りかえて川を旅したという伝説があります。境内には亀と鯉の像があり、なでると幸運が訪れるとされる小さな黒い「撫で亀」もあります。",
    },
    {
      title: "古い神像",
      body: "神像館には21体の神像があります。そのうち3柱の主な神の大きな木像は平安時代の作で、いまに残る神の像の中で最古級とされます。神道の神を像にするのはめずらしいことです。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "701年に建てられたとされる" },
    {
      key: "文化財",
      score: 4,
      why: "本殿が重要文化財",
    },
    { key: "歴史の舞台", score: 4, why: "平安京より前からの秦氏の神社" },
    { key: "技", score: 4, why: "松尾造の本殿と、重森三玲の庭" },
    { key: "影響", score: 4, why: "全国の酒造りの人びとが信仰" },
  ],
  compare: [
    {
      id: "fushimiinari",
      text: "伏見稲荷大社にも秦氏の言い伝えがあります。秦氏とつながる2つの神社を比べましょう。",
    },
    {
      id: "tofukuji",
      text: "東福寺の本坊の庭も、松尾大社の庭も、重森三玲の作品。寺と神社で、重森の庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本殿の屋根を横から見よう。前と後ろの長さは？",
      choices: ["同じ長さ", "前が長い", "後ろが長い", "後ろには屋根がない"],
      answer: 0,
      reveal:
        "同じ長さ。「松尾造」という形です（よくある流造は、前が長く後ろが短い）。",
    },
    {
      id: "m2",
      kind: "find",
      task: "境内の「亀の井」を見つけよう。この水で酒を造ると、どうなるといわれる？",
      choices: [
        "酒が腐らない",
        "酒があまくなる",
        "酒が金色になる",
        "酒がふえる",
      ],
      answer: 0,
      reveal:
        "酒が腐らない、という言い伝えがあります。境内には全国の酒造元から奉納された酒樽がならびます。",
    },
    {
      id: "m3",
      kind: "count",
      task: "神像館の神像は、ぜんぶで何体？",
      choices: ["3体", "7体", "21体", "108体"],
      answer: 2,
      reveal: "21体。3柱の主な神の木像は平安時代の作で、最古級とされます。",
    },
  ],
  quiz: [
    {
      q: "松尾大社の神の使いとされる2つの生きものは何ですか。",
      a: "亀と鯉",
      why: "大山咋神は亀と鯉に乗りかえて川を旅したと伝わる。",
    },
    {
      q: "「亀の井」の水には、どんな言い伝えがありますか。",
      a: "酒に加えると、酒が腐らない",
      why: "そのため酒造りの人びとに信仰されている。",
    },
    {
      q: "松尾大社の本殿の「松尾造」は、屋根がどうなっていますか。",
      a: "前と後ろの長さが同じ",
      why: "流造は前が長く後ろが短い。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「松尾大社」",
      url: "https://www.mlit.go.jp/tagengo-db/R5-00183.html",
    },
    {
      label: "るるぶ&more.「松尾大社」",
      url: "https://rurubu.jp/andmore/spot/80027383",
    },
    {
      label: "ニッポン旅マガジン「松尾大社」",
      url: "https://tabi-mag.jp/ky0302/",
    },
  ],
  checkedAt: "2026-12-03",
};

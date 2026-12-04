import type { KyotoSpot } from "../types";

// 神護寺（京都市右京区高雄）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は GOOD LUCK TRIP（監修：神護寺）、るるぶ&more.で確認（2026-12-03）。
// 建てた年は「伝わる」として書く。かわらけ投げの発祥は「とも言われる」。仏像の写真は使わない。

export const JINGOJI: KyotoSpot = {
  id: "jingoji",
  kind: "tera",
  name: "神護寺",
  reading: "じんごじ",
  hitokoto:
    "高雄山の中腹に建つ真言宗の古い寺。空海が住み、文覚が立て直した。紅葉と「かわらけ投げ」で知られる。",
  data: [
    ["宗派", "真言宗"],
    ["開基", "和気清麻呂（781年に建てたと伝わる）"],
    ["空海", "809年から14年間、この寺に入った"],
    ["本尊", "薬師如来立像（国宝）"],
    ["梵鐘", "国宝。「日本三名鐘」の1つとされる"],
    ["場所", "京都市右京区高雄"],
  ],
  image: {
    src: "/media/kyoto/jingoji.jpg",
    width: 1280,
    height: 853,
    alt: "神護寺の紅葉と、木々の向こうに見えるお堂の屋根",
    credit: {
      via: "Wikimedia Commons",
      author: "KimonBerlin",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Jingo-ji_(6920614316).jpg",
    },
  },
  official: {
    label: "神護寺 公式サイト（拝観の案内はこちら）",
    url: "http://www.jingoji.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/jingoji-t1.jpg",
      width: 1280,
      height: 857,
      alt: "広い石段の上に立つ、横に長い金堂",
      caption: "金堂",
      credit: {
        via: "Wikimedia Commons",
        author: "ketou-daisuki",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E7%A5%9E%E8%AD%B7%E5%AF%BA%EF%BC%A0%E9%AB%98%E9%9B%84_(2050248588).jpg",
      },
    },
    {
      src: "/media/kyoto/jingoji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "赤いもみじごしに見た金堂の屋根",
      caption: "もみじと金堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Nankou Oronain",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E7%A5%9E%E8%AD%B7%E5%AF%BA%E9%87%91%E5%A0%82_%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA_Main_hall_of_Jingoji_2013.11.21_-_panoramio_(1).jpg",
      },
    },
    {
      src: "/media/kyoto/jingoji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "まっすぐな杉の木が立ちならぶ山の斜面",
      caption: "山の杉木立",
      credit: {
        via: "Wikimedia Commons",
        author: "KimonBerlin",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Jingo-ji_(6920612150).jpg",
      },
    },
  ],
  points: [
    {
      title: "色をほとんどぬらない仏",
      body: "本尊の薬師如来立像（国宝）は、唇に朱、眉やひとみに墨をさすだけで、木の地をそのまま見せる「素木仕上げ」です。榧の一木から彫られた、平安時代の密教彫刻の傑作とされます。",
      kata: ["butsuzo"],
    },
    {
      title: "空海の住まい",
      body: "唐から帰った空海は、809年から14年間、この寺で過ごしました。空海の住まいを再建した大師堂（重要文化財）には、板彫の弘法大師像がまつられています。",
      kata: ["tatemono", "butsuzo"],
      image: {
        src: "/media/kyoto/jingoji-p1.jpg",
        width: 1280,
        height: 848,
        alt: "紅葉の木々にかこまれた、板ぶき屋根の大師堂",
        caption: "大師堂",
        credit: {
          via: "Wikimedia Commons",
          author: "Nankou Oronain",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E7%A5%9E%E8%AD%B7%E5%AF%BA%E3%81%AB%E3%81%A6%E5%A4%A7%E5%B8%AB%E5%A0%82_%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA_Daishi-d%C5%8D_in_Jingoji_2013.11.21_-_panoramio.jpg",
        },
      },
    },
    {
      title: "谷に向かってかわらけを投げる",
      body: "地蔵院の前から、眼下の錦雲渓に向かって素焼きの小皿（かわらけ）を投げ、厄除けを願います。神護寺は、このかわらけ投げの発祥の地とも言われます。",
      kata: ["kurashi", "ricchi"],
    },
  ],
  stories: [
    {
      title: "文覚の再興",
      body: "神護寺は一度荒れましたが、平安時代の終わりに文覚上人が、後白河法皇と源頼朝の寄進を受けて立て直しました。",
    },
    {
      title: "日本三名鐘",
      body: "寺の梵鐘は国宝で、「日本三名鐘」の1つとされます。多宝塔には、全身を胡粉で彩色した五大虚空蔵菩薩坐像（国宝）がまつられています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "奈良時代の終わりに建てられたと伝わる" },
    {
      key: "文化財",
      score: 5,
      why: "薬師如来立像・五大虚空蔵菩薩・梵鐘が国宝",
    },
    { key: "歴史の舞台", score: 5, why: "空海が住み、文覚と頼朝が再興" },
    { key: "技", score: 4, why: "素木仕上げの一木造の薬師如来" },
    { key: "影響", score: 4, why: "真言宗の古い寺。空海ゆかり" },
  ],
  compare: [
    {
      id: "toji",
      text: "空海は神護寺で14年を過ごし、のちに東寺をまかされました。空海ゆかりの2つの寺を比べましょう。",
    },
    {
      id: "kozanji",
      text: "神護寺と高山寺は、どちらも右京区の山の中の寺。山の寺の立地と建物の並び方を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "地蔵院の前から谷を見下ろそう。厄除けに投げるものは？",
      choices: ["素焼きの小皿", "豆", "小石", "おみくじ"],
      answer: 0,
      reveal:
        "素焼きの小皿（かわらけ）。神護寺は、かわらけ投げの発祥の地ともいわれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。空海はこの寺で何年間すごした？",
      choices: ["3年間", "7年間", "14年間", "30年間"],
      answer: 2,
      reveal: "14年間。唐から帰った空海が、809年からすごしました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "国宝の梵鐘は、「日本◯名鐘」の1つ。◯に入る数は？",
      choices: ["二", "三", "五", "七"],
      answer: 1,
      reveal: "三。「日本三名鐘」の1つとされます。",
    },
  ],
  quiz: [
    {
      q: "神護寺で、谷に向かって素焼きの小皿を投げて厄除けをすることを何といいますか。",
      a: "かわらけ投げ",
      why: "神護寺は、その発祥の地とも言われる。",
    },
    {
      q: "空海は神護寺に何年間いましたか。",
      a: "14年間（809年から）",
      why: "空海の住まいを再建した大師堂は重要文化財。",
    },
    {
      q: "本尊の薬師如来立像は、色をほとんどぬらない仕上げです。何とよばれますか。",
      a: "素木仕上げ",
      why: "唇に朱、眉やひとみに墨をさすだけ。",
    },
  ],
  sources: [
    {
      label: "GOOD LUCK TRIP「神護寺」（監修：神護寺）",
      url: "https://www.gltjp.com/ja/directory/item/15565/",
    },
    {
      label: "るるぶ&more.「神護寺」",
      url: "https://rurubu.jp/andmore/spot/80027235",
    },
  ],
  checkedAt: "2026-12-03",
};

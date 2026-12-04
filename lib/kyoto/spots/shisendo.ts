import type { KyotoSpot } from "../types";

// 詩仙堂（京都市左京区一乗寺）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は るるぶ&more.、ことりっぷ、京都観光Navi（紅葉情報）で確認（2026-12-03）。公式サイトの URL は京都観光Navi の掲載による。
// ししおどしの考案者は「だという」で書く。史跡の指定は資料にないので書かない。

export const SHISENDO: KyotoSpot = {
  id: "shisendo",
  kind: "tera",
  name: "詩仙堂",
  reading: "しせんどう",
  formal: "凹凸窠（おうとつか）・丈山寺",
  hitokoto:
    "江戸時代のはじめ、武士をやめた石川丈山が暮らした山荘。中国の詩人36人の肖像をかかげた「詩仙の間」と白砂の庭で知られる。",
  data: [
    ["はじまり", "1641年（寛永18年）、石川丈山が建てた山荘"],
    ["石川丈山", "江戸時代はじめの文人。もとは徳川家康の家臣"],
    ["いま", "1966年から曹洞宗の寺「丈山寺」"],
    ["詩仙の間", "狩野探幽が描いた中国の詩人36人の肖像"],
    ["庭", "白砂の唐様庭園。サツキが白砂を囲む"],
    ["場所", "京都市左京区一乗寺"],
  ],
  image: {
    src: "/media/kyoto/shisendo.jpg",
    width: 1280,
    height: 853,
    alt: "詩仙堂の庭。丸くかりこんだ木と紅葉",
    credit: {
      via: "Wikimedia Commons",
      author: "ttshr1970",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Shisen-do,_Garden_-1_(November_2014)_-_panoramio.jpg",
    },
  },
  official: {
    label: "詩仙堂 公式サイト（拝観の案内はこちら）",
    url: "https://kyoto-shisendo.net/",
  },
  points: [
    {
      title: "36人の詩人の部屋",
      body: "「詩仙堂」という名は、狩野探幽が描いた中国の詩人36人の肖像をかかげた「詩仙の間」から来ています。それぞれの肖像の上には、石川丈山が隷書で書いた漢詩がそえられています。",
      kata: ["sakuhin"],
    },
    {
      title: "でこぼこの土地の家",
      body: "建物の本来の名前は「凹凸窠（おうとつか）」で、でこぼこの土地に建てた住まいという意味です。坂道の上の山門「小有洞」から入ります。",
      kata: ["ricchi", "tatemono"],
      image: {
        src: "/media/kyoto/shisendo-p1.jpg",
        width: 1280,
        height: 853,
        alt: "木の手すりのある縁側と、丸くかりこんだ木のならぶ庭",
        caption: "建物の縁側と庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Fg2",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Shisendo_DSC0480.jpg",
        },
      },
    },
    {
      title: "白砂とサツキの庭",
      body: "白砂をしいた唐様の庭を、サツキの低い木が囲み、山の木々を借景にしています。庭には小川が流れ、ししおどし（添水）がひびきます。ししおどしは丈山が考えたものだといわれます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/shisendo-p2.jpg",
        width: 1280,
        height: 853,
        alt: "丸くかりこんだサツキと、赤く色づいたもみじの庭",
        caption: "サツキのかりこみと紅葉",
        credit: {
          via: "Wikimedia Commons",
          author: "ttshr1970",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Shisen-do,_Garden_-2_(November_2014)_-_panoramio.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "武士から文人へ",
      body: "石川丈山は、関ケ原の戦いや大坂夏の陣で活躍したあと武士をやめ、59歳でこの地に草庵を結びました。",
    },
    {
      title: "山荘から寺へ",
      body: "丈山の山荘は、1966年に曹洞宗の寺「丈山寺」になりました。本尊は秘仏の馬郎婦観音です。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1641年に建てられた山荘" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 3, why: "武士から文人になった石川丈山" },
    { key: "技", score: 4, why: "探幽の肖像と丈山の書、白砂の庭" },
    { key: "影響", score: 3, why: "ししおどしを考えたといわれる" },
  ],
  compare: [
    {
      id: "honenin",
      text: "法然院は参道の白砂壇、詩仙堂は白砂の唐様の庭。どちらも左京区の寺です。白い砂の使い方を比べましょう。",
    },
    {
      id: "daitokuji",
      text: "大徳寺の法堂の龍も、詩仙堂の詩人の肖像も、狩野探幽の作品。探幽の描き分けを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "「詩仙の間」の肖像を数えよう。中国の詩人は何人？",
      choices: ["12人", "24人", "36人", "100人"],
      answer: 2,
      reveal: "36人。狩野探幽が描き、石川丈山が漢詩を書きそえました。",
    },
    {
      id: "m2",
      kind: "find",
      task: "庭で、ときどきひびく音のもとをさがそう。何の音？",
      choices: ["ししおどし", "鐘", "水琴窟", "風鈴"],
      answer: 0,
      reveal: "ししおどし（添水）。石川丈山が考えたものだといわれます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。この建物の本来の名前は？",
      choices: ["凹凸窠", "小有洞", "丈山寺", "詩仙閣"],
      answer: 0,
      reveal:
        "凹凸窠（おうとつか）。でこぼこの土地に建てた住まい、という意味です。",
    },
  ],
  quiz: [
    {
      q: "詩仙の間にかかげられているのは、何人の詩人の肖像ですか。",
      a: "36人",
      why: "狩野探幽が描いた中国の詩人たち。",
    },
    {
      q: "詩仙堂の本来の名前「凹凸窠」は、どんな意味ですか。",
      a: "でこぼこの土地に建てた住まい",
      why: "坂の上にある。",
    },
    {
      q: "詩仙堂を建てた石川丈山は、もとはだれの家臣でしたか。",
      a: "徳川家康",
      why: "武士をやめたあと、1641年にこの山荘を建てた。",
    },
  ],
  sources: [
    {
      label: "るるぶ&more.「詩仙堂」",
      url: "https://rurubu.jp/andmore/spot/80026238/",
    },
    {
      label: "ことりっぷ「四季の草花が彩る京都・洛北の名庭『詩仙堂』」",
      url: "https://co-trip.jp/article/625351",
    },
    {
      label: "京都観光Navi（京都市観光協会）紅葉情報「詩仙堂」",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1178",
    },
  ],
  checkedAt: "2026-12-03",
};

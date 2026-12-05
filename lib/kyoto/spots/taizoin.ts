import type { KyotoSpot } from "../types";

// 退蔵院（妙心寺の塔頭。京都市右京区花園妙心寺町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「退蔵院」、るるぶ&more.「退蔵院」、政府広報オンライン「不変にして移ろう日本庭園の石」（2021年）で確かめた（2026-12-05）。
// 瓢鮎図の「足利義持の命」「禅問答の中身」「京都国立博物館への寄託」は読んだ資料にないので書かない（絵に描かれているものだけを書く）。
// 料金・時間は書かない。

export const TAIZOIN: KyotoSpot = {
  id: "taizoin",
  kind: "tera",
  name: "退蔵院",
  reading: "たいぞういん",
  hitokoto:
    "妙心寺の塔頭（境内の小さな寺）。国宝の水墨画「瓢鮎図」をもつ。室町時代の「元信の庭」、昭和の「余香苑」と「陰陽の庭」の、趣のちがう3つの庭がある。",
  data: [
    ["始まり", "1404年、波多野出雲守重通が建てる"],
    ["国宝", "瓢鮎図（如拙の筆）"],
    ["史跡・名勝", "元信の庭（方丈の西の庭）"],
    ["場所", "京都市右京区花園妙心寺町"],
  ],
  image: {
    src: "/media/kyoto/taizoin.jpg",
    width: 1280,
    height: 853,
    alt: "池と石橋、石灯籠のある庭",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Myoshinji_taizoin03s3.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「退蔵院」",
    url: "https://tabi-mag.jp/ky0284/",
  },
  tour: [
    {
      src: "/media/kyoto/taizoin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "退蔵院の額がかかる建物の入り口",
      caption: "入り口",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Myoshinji_taizoin01n2040.jpg",
      },
    },
    {
      src: "/media/kyoto/taizoin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "石組の間を流れ落ちる滝",
      caption: "余香苑の滝",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Myoshinji_taizoin04s3.jpg",
      },
    },
  ],
  points: [
    {
      title: "国宝「瓢鮎図」",
      body: "ニッポン旅マガジンによると、退蔵院は、水墨画の祖といわれる画僧・如拙がえがいた室町時代の名作「瓢鮎図」（国宝）をもっています。絵には、ひょうたんを持った人と、川の中の魚がえがかれています。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/taizoin-p0.jpg",
        width: 1280,
        height: 914,
        alt: "竹の生えた川べりで、ひょうたんを持つ人をえがいた墨の絵",
        caption: "瓢鮎図（如拙）",
        credit: {
          via: "Wikimedia Commons",
          author: "如拙 (Josetsu)",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Hy%C3%B4nen_zu_by_Josetsu.jpg",
        },
      },
    },
    {
      title: "絵のような「元信の庭」",
      body: "方丈の西の枯山水の庭は、狩野元信の作と伝わり、国の史跡・名勝です。政府広報オンラインによると、白砂を池に見立て、奥に滝や山を石組であらわし、白砂の川には石の橋がかかります。元信が70歳ごろにつくったと考えられています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/taizoin-p1.jpg",
        width: 816,
        height: 612,
        alt: "石組と木々の枯山水の庭",
        caption: "元信の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "＋－",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:MyoshinjiTaizoinGenshinnoniwa.jpg",
        },
      },
    },
    {
      title: "余香苑と陰陽の庭",
      body: "政府広報オンラインによると、池を中心にした回遊式の「余香苑」と石庭「陰陽の庭」は、1965年に中根金作がつくりました。陰の庭には黒い砂、陽の庭には白い砂がしかれています。るるぶ&more.によると、余香苑では、滝のせせらぎ・水琴窟・筧の3つの水の姿を楽しめます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/taizoin-p2.jpg",
        width: 1280,
        height: 853,
        alt: "白い砂に石がおかれた庭",
        caption: "陽の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Myoshinji_taizoin06s3.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "600年の歴史",
      body: "ニッポン旅マガジンによると、退蔵院は1404年に波多野出雲守重通が建てました。方丈は慶長年間（1596〜1615年）の建物で、国の重要文化財です。",
    },
    {
      title: "2つの面をむすぶ桜",
      body: "政府広報オンラインによると、陰陽の庭の中央にある紅しだれ桜は、陰と陽の2つの面がひとつになることをあらわすともいわれます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1404年に始まる" },
    { key: "文化財", score: 5, why: "瓢鮎図が国宝、方丈が重要文化財" },
    { key: "歴史の舞台", score: 3, why: "室町時代の画僧・如拙の名作" },
    { key: "技", score: 5, why: "時代のちがう3つの庭" },
    { key: "影響", score: 4, why: "水墨画の名作として知られる" },
  ],
  compare: [
    {
      id: "myoshinji",
      text: "退蔵院は、妙心寺の境内にあります。大きな本山と塔頭のつくりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "国宝「瓢鮎図」をえがいた画僧はだれ？",
      choices: ["如拙", "雪舟", "狩野永徳", "長谷川等伯"],
      answer: 0,
      reveal: "如拙。水墨画の祖といわれます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "陰の庭にしかれている砂は、何色？",
      choices: ["黒", "白", "赤", "青"],
      answer: 0,
      reveal: "黒。陽の庭には白い砂がしかれています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「瓢鮎図」のような、墨でえがく絵を何という？",
      choices: ["水墨画", "油絵", "浮世絵", "水彩画"],
      answer: 0,
      reveal: "水墨画。如拙は水墨画の祖といわれます。",
    },
  ],
  quiz: [
    {
      q: "「元信の庭」をつくったと伝わる絵師はだれですか。",
      a: "狩野元信",
      why: "国の史跡・名勝。",
    },
    {
      q: "余香苑と陰陽の庭をつくった人はだれですか。",
      a: "中根金作（1965年）",
      why: "政府広報オンラインによる。",
    },
    {
      q: "退蔵院には、趣のちがう庭がいくつありますか。",
      a: "3つ",
      why: "元信の庭、余香苑、陰陽の庭。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「退蔵院」",
      url: "https://tabi-mag.jp/ky0284/",
    },
    {
      label: "るるぶ&more.「退蔵院」",
      url: "https://rurubu.jp/andmore/spot/80027225",
    },
    {
      label: "政府広報オンライン「不変にして移ろう日本庭園の石」（2021年）",
      url: "https://www.gov-online.go.jp/eng/publicity/book/hlj/html/202110/202110_08_jp.html",
    },
  ],
  checkedAt: "2026-12-05",
};

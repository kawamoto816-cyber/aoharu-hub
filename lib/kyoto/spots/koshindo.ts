import type { KyotoSpot } from "../types";

// 八坂庚申堂（大黒山延命院金剛寺。京都市東山区金園町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 公式サイトは読めなかったので、ニッポン旅マガジン「八坂庚申堂」と、るるぶ&more.（2018年）で確かめた（2026-12-05）。
// 「庚申信仰発祥の地」は、るるぶ「ともいわれる」、旅マガジンは四天王寺庚申堂を「日本最初の庚申尊出現の地」とするので書かない。
// くくり猿の意味（欲をひとつがまんする）はるるぶだけなので、出典名をつける。始まりの年は資料にないので書かない。
// 写真は、人の顔がはっきり写るものは使わない。料金・時間は書かない。

export const KOSHINDO: KyotoSpot = {
  id: "koshindo",
  kind: "tera",
  name: "八坂庚申堂",
  reading: "やさかこうしんどう",
  formal: "大黒山 延命院 金剛寺",
  hitokoto:
    "東山区の下河原通にある天台宗の寺。「八坂の庚申さん」とよばれ、手足をくくられた色とりどりの猿のお守り「くくり猿」が、お堂のまわりをうめつくす。",
  data: [
    ["宗派", "天台宗"],
    ["本尊", "青面金剛"],
    ["日本三庚申", "大坂の四天王寺庚申堂、江戸の入谷庚申堂とならぶ"],
    ["場所", "京都市東山区金園町（下河原通八坂鳥居前下ル）"],
  ],
  image: {
    src: "/media/kyoto/koshindo.jpg",
    width: 1280,
    height: 853,
    alt: "色とりどりのくくり猿にかこまれた石の像",
    credit: {
      via: "Wikimedia Commons",
      author: "Basile Morin",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Multi-coloured_kukuri-zaru_talismans_at_Kongoji_Yasaka_K%C5%8Dshin-d%C5%8D_temple,_Kyoto,_Japan.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「八坂庚申堂」",
    url: "https://tabi-mag.jp/ky0077/",
  },
  tour: [
    {
      src: "/media/kyoto/koshindo-t1.jpg",
      width: 1280,
      height: 960,
      alt: "朱色の門と、石の碑",
      caption: "入り口の門",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Yasaka_Koshin-do_on_Yumemizaka_of_Kyoto.jpg",
      },
    },
  ],
  points: [
    {
      title: "くくり猿",
      body: "お堂のまわりには、色とりどりの布の玉のようなお守り「くくり猿」がたくさんつるされています。るるぶ&more.によると、くくり猿は、猿が手足をくくられて動けないすがたをあらわし、心がうまくおさえられている状態のしるしです。くくり猿に願いをかけて、欲をひとつがまんすると、願いがかなうといわれます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/koshindo-p0.jpg",
        width: 1280,
        height: 853,
        alt: "柱いっぱいにつるされた、色とりどりのくくり猿",
        caption: "くくり猿",
        credit: {
          via: "Wikimedia Commons",
          author: "Celuici",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Yasaka_Koshindo,_May_2017.jpg",
        },
      },
    },
    {
      title: "見ざる・言わざる・聞かざる",
      body: "庚申の信仰では、猿は神の使いとされます。境内には「見ざる・言わざる・聞かざる」の三猿が、本堂をはじめあちこちにまつられています。",
      kata: ["butsuzo"],
    },
    {
      title: "こんにゃくで病気をふうじる",
      body: "旅マガジンによると、病気をふうじこめる「こんにゃく封じ」の寺としても知られ、縁日にはこんにゃくを炊く行事も行われます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "秦氏の仏さま",
      body: "旅マガジンによると、飛鳥時代、渡来人の一族・秦氏が大切にしていた青面金剛を、人びとに公開したのが寺の始まりとされます。青面金剛は、庚申の信仰と結びついて、庚申堂にまつられるようになりました。",
    },
    {
      title: "日本三庚申",
      body: "江戸時代、八坂庚申堂は、大坂の四天王寺庚申堂、江戸の入谷庚申堂とともに「日本三庚申」に数えられました。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "始まりは飛鳥時代と伝わる" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 3, why: "江戸時代の日本三庚申の1つ" },
    { key: "技", score: 3, why: "手づくりのくくり猿" },
    { key: "影響", score: 4, why: "くくり猿の願かけで多くの人がおとずれる" },
  ],
  compare: [
    {
      id: "kiyomizudera",
      text: "清水寺も東山区の寺です。2つの寺の、お参りのしかたやお守りを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "お堂のまわりの、色とりどりのお守りを見よう。何とよばれる？",
      choices: ["くくり猿", "おみくじ", "絵馬", "千羽鶴"],
      answer: 0,
      reveal: "くくり猿。手足をくくられた猿のすがたです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "「見ざる・言わざる・聞かざる」の猿をさがそう。何匹？",
      choices: ["3匹", "1匹", "5匹", "7匹"],
      answer: 0,
      reveal: "3匹。三猿とよばれます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この寺の本尊は何？",
      choices: ["青面金剛", "阿弥陀如来", "大日如来", "不動明王"],
      answer: 0,
      reveal: "青面金剛。庚申の信仰と結びついています。",
    },
  ],
  quiz: [
    {
      q: "八坂庚申堂の正式な名前は何ですか。",
      a: "大黒山 延命院 金剛寺",
      why: "「八坂の庚申さん」とよばれる。",
    },
    {
      q: "くくり猿に願いをかけるとき、何をがまんするとよいとされますか。",
      a: "欲をひとつ",
      why: "るるぶ&more.による。",
    },
    {
      q: "八坂庚申堂とならぶ「日本三庚申」の残りの2つはどこですか。",
      a: "四天王寺庚申堂（大坂）と入谷庚申堂（江戸）",
      why: "江戸時代にこう数えられた。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「八坂庚申堂」",
      url: "https://tabi-mag.jp/ky0077/",
    },
    {
      label: "るるぶ&more.「八坂庚申堂とは？」（2018年）",
      url: "https://rurubu.jp/andmore/article/140",
    },
  ],
  checkedAt: "2026-12-05",
};

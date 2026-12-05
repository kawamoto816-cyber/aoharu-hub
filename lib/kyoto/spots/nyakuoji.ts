import type { KyotoSpot } from "../types";

// 熊野若王子神社（京都市左京区若王子町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 公式サイトは見つからなかったので、ニッポン旅マガジン（「熊野若王子神社」と「京都三熊野」の2ページ）で確かめた（2026-12-05）。
// 1つの資料だけによる事実なので、本文に「旅マガジンによると」と出典名をつける。
// 主祭神は資料によって書き方がちがうので書かない。後白河は資料で「法皇」「上皇」がゆれるので「後白河上皇」（創建当時の立場）と書く。
// 旅マガジンの「寛正6年（1465年）に足利義満の花見」は年と人が合わないので書かない。滝の名前・行事は資料にないので書かない。料金・時間は書かない。

export const NYAKUOJI: KyotoSpot = {
  id: "nyakuoji",
  kind: "jinja",
  name: "熊野若王子神社",
  reading: "くまのにゃくおうじじんじゃ",
  hitokoto:
    "哲学の道の起点に建つ神社。1160年、後白河上皇が、紀州（和歌山県）の熊野の神をまねいて、永観堂（禅林寺）の守り神としたのが始まりとされる。「京都三熊野」の1つ。",
  data: [
    ["始まり", "1160年（永暦元年）、後白河上皇が熊野の神をまねいた"],
    ["京都三熊野", "熊野神社・新熊野神社とならぶ。熊野那智大社にあたる"],
    ["御神木", "梛（なぎ）の木"],
    ["場所", "京都市左京区若王子町"],
  ],
  image: {
    src: "/media/kyoto/nyakuoji.jpg",
    width: 1280,
    height: 960,
    alt: "ちょうちんがならぶ拝殿と、こま犬",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kumano-nyakuoji-jinja.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「熊野若王子神社」",
    url: "https://tabi-mag.jp/ky0040/",
  },
  tour: [
    {
      src: "/media/kyoto/nyakuoji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "ちょうちんがならぶ、小さな社殿",
      caption: "恵比須殿",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kumano-nyakuoji-jinja_ebisuden.jpg",
      },
    },
    {
      src: "/media/kyoto/nyakuoji-t2.jpg",
      width: 680,
      height: 390,
      alt: "木々にかこまれた神社の境内をえがいた、白黒の絵",
      caption: "明治時代の案内書にえがかれた若王子",
      credit: {
        via: "Wikimedia Commons",
        author: "Saijiro Ishida (illustrator) Kakuma Yamamoto (writer)",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Illustration_from_the_guide_to_the_celebrated_places_in_Kiyoto_%26_the_surrounding_places_-_07_Nyakuoji.jpg",
      },
    },
  ],
  points: [
    {
      title: "哲学の道の起点",
      body: "旅マガジンによると、熊野若王子神社は、疏水の分流ぞいの「哲学の道」の起点にあたる場所に建っています。桜の季節や秋の紅葉も見事な神社です。",
      kata: ["ricchi"],
    },
    {
      title: "梛の木のお守り",
      body: "境内の御神木は梛（なぎ）の木です。旅マガジンによると、梛は「みそぎの木」として知られ、その葉でつくった「梛守（なぎまもり）」は、あらゆる苦しみを「なぎはらう」お守りとされます。",
      kata: ["kurashi"],
    },
    {
      title: "おみくじマッチ",
      body: "旅マガジンによると、マッチ棒の色で運勢をうらなう「おみくじマッチ」という、めずらしい授与品もあります。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "京都の中の熊野",
      body: "後白河上皇は、紀州の熊野へ何度もお参りしました。旅マガジンによると、京都にも熊野の神をまねいて、新熊野神社とともに熊野若王子神社をつくりました。神社の後ろの山の中にある小さな滝は、熊野の那智の滝にあたる場所で、上皇は熊野へ出かける前に、ここで身を清めたと伝わります。",
    },
    {
      title: "京都三熊野",
      body: "京都には、熊野の3つの大社にあたる3つの神社があり、「京都三熊野」とよばれます。熊野若王子神社は熊野那智大社、熊野神社は熊野速玉大社、新熊野神社は熊野本宮大社にあたります。",
    },
    {
      title: "名前のなぞ",
      body: "「若王子」は、熊野の神さまの1つ「若一王子（にゃくいちおうじ）」をまねいたことから来ています。明治のはじめに神と仏が分けられてから、「熊野若王子神社」となりました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1160年に始まったとされる" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "後白河上皇の熊野への信仰" },
    { key: "技", score: 2, why: "資料で確かめられた技の話は少ない" },
    { key: "影響", score: 3, why: "哲学の道の起点として多くの人が通る" },
  ],
  compare: [
    {
      id: "eikando",
      text: "熊野若王子神社は、永観堂（禅林寺）の守り神としてまねかれたと伝わります。2つをあわせて歩いてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "熊野若王子神社は、熊野の3つの大社のうち、どれにあたる？",
      choices: ["熊野那智大社", "熊野本宮大社", "熊野速玉大社", "伊勢神宮"],
      answer: 0,
      reveal: "熊野那智大社。京都三熊野の1つです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "境内の御神木をさがそう。何の木？",
      choices: ["梛（なぎ）", "杉", "桜", "松"],
      answer: 0,
      reveal: "梛（なぎ）。葉でお守りがつくられます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "熊野若王子神社は、どの道の起点にある？",
      choices: ["哲学の道", "東海道", "鯖街道", "山の辺の道"],
      answer: 0,
      reveal: "哲学の道。疏水の分流にそってのびます。",
    },
  ],
  quiz: [
    {
      q: "熊野若王子神社をつくったとされるのはだれですか。",
      a: "後白河上皇",
      why: "1160年、熊野の神をまねいた。",
    },
    {
      q: "「京都三熊野」の3つの神社をあげてください。",
      a: "熊野若王子神社・熊野神社・新熊野神社",
      why: "熊野の3つの大社にあたる。",
    },
    {
      q: "梛守（なぎまもり）は、どんなお守りとされますか。",
      a: "あらゆる苦しみを「なぎはらう」お守り",
      why: "ニッポン旅マガジンによる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「熊野若王子神社」",
      url: "https://tabi-mag.jp/ky0040/",
    },
    {
      label: "ニッポン旅マガジン「京都三熊野」",
      url: "https://tabi-mag.jp/kumanoshrine-kyoto/",
    },
  ],
  checkedAt: "2026-12-05",
};

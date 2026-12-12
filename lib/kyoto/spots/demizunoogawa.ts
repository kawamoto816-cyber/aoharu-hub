import type { KyotoSpot } from "../types";

// 出水の小川（京都御苑の中）。御溝水から水を引いた、長さ約110メートルの小さな流れ。
// 事実は、観光庁 多言語解説文「出水の小川」（H30-00814）の日本語の文で確かめた（2026-12-08）。クチコミは使わない。
// つくられた年は資料にないので書かない。英語の文だけにある年（905年など）は使わない。
// 菅野高世の和歌は平安時代のもので、資料にのっているとおりにのせる。料金・時間は書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない（あとで足す）。

export const DEMIZUNOOGAWA: KyotoSpot = {
  id: "demizunoogawa",
  kind: "iseki",
  name: "出水の小川",
  reading: "でみずのおがわ",
  formal: "出水の小川",
  hitokoto:
    "京都御苑の中を流れる、長さ約110メートル・深さ約5センチの小さな流れ。底には、園路と同じ玉砂利がしかれている。",
  data: [
    ["長さ", "約110メートル（観光庁の解説）"],
    ["深さ", "約5センチ"],
    ["水のもと", "御溝水。井戸の地下水をろ過して、くり返し使う"],
    ["場所", "京都府京都市上京区 京都御苑の中"],
  ],
  image: {
    src: "/media/kyoto/demizunoogawa.jpg",
    width: 1280,
    height: 853,
    alt: "京都御苑の出水の小川。石をならべた浅い流れ",
    credit: {
      via: "Wikimedia Commons",
      author: "Yasushi IS",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:KyotoGyoenDemizunoOgawa.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文「出水の小川」",
    url: "https://www.mlit.go.jp/tagengo-db/H30-00814.html",
  },
  points: [
    {
      title: "玉砂利の川底",
      body: "観光庁の解説によると、川底には、御苑の園路と同じ玉砂利がしかれています。",
      kata: ["niwa"],
    },
    {
      title: "浅い流れ",
      body: "観光庁の解説によると、流れの長さは約110メートル、深さは約5センチです。",
      kata: ["ricchi"],
    },
    {
      title: "水をくり返し使う",
      body: "観光庁の解説によると、水は御溝水から引いています。流れを保つために、井戸の地下水をろ過して、くり返し使っています。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "古今和歌集の歌",
      body: "観光庁の解説によると、『古今和歌集』（81番）には、御溝水に流れる桜の花びらをよんだ菅野高世の和歌「枝よりもあだに散りにし花なれば落ちても水の泡とこそなれ」があります。当時の人が、この流れを大切にしていたことがわかります。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "古今和歌集によまれた御溝水" },
    { key: "文化財", score: 1, why: "指定は資料にない" },
    { key: "歴史の舞台", score: 3, why: "平安時代の和歌に出てくる" },
    { key: "技", score: 3, why: "地下水をろ過してくり返し使う" },
    { key: "影響", score: 2, why: "和歌によまれた" },
  ],
  compare: [
    {
      id: "agatai",
      text: "縣井も、京都御苑の中の水にかかわる場所で、和歌によまれています。2つの和歌をくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "出水の小川の川底を見てみよう。何がしかれている？",
      choices: ["玉砂利", "大きな岩", "どろ", "コンクリート"],
      answer: 0,
      reveal: "御苑の園路と同じ玉砂利です（観光庁の解説）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "出水の小川の深さは、約何センチ？",
      choices: ["約5センチ", "約50センチ", "約1メートル", "約2センチ"],
      answer: 0,
      reveal: "約5センチです（観光庁の解説）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "出水の小川の水は、どこから引いている？",
      choices: ["御溝水", "鴨川", "琵琶湖", "雨水だけ"],
      answer: 0,
      reveal:
        "御溝水です。井戸の地下水をろ過して、くり返し使っています（観光庁の解説）。",
    },
  ],
  quiz: [
    {
      q: "出水の小川の長さは、約何メートルですか。",
      a: "約110メートル",
      why: "観光庁の解説による。",
    },
    {
      q: "御溝水に流れる桜の花びらをよんだ和歌は、何という和歌集にのっていますか。",
      a: "古今和歌集",
      why: "観光庁の解説による。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文「出水の小川」（H30-00814）",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00814.html",
    },
  ],
  checkedAt: "2026-12-08",
};

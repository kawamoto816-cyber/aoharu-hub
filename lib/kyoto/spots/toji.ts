import type { KyotoSpot } from "../types";

// 東寺（教王護国寺）。事実は東寺の公式サイト（東寺とは・五重塔）と、アート鑑賞の技法の作品ページ（立体曼荼羅・風信帖）で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const TOJI: KyotoSpot = {
  id: "toji",
  kind: "tera",
  name: "東寺",
  reading: "とうじ",
  formal: "教王護国寺（きょうおうごこくじ）",
  hitokoto:
    "平安京とともに建てられ、空海にまかされた密教の寺。木造で日本一高い五重塔が建つ。",
  data: [
    ["正式な名前", "教王護国寺（真言宗総本山）"],
    [
      "はじまり",
      "平安遷都とともに建てられた。平安京の建物で今に残るただ1つの寺",
    ],
    ["空海", "嵯峨天皇が空海にまかせ、日本で最初の密教の寺になった"],
    ["五重塔", "寛永21年（1644年）再建。高さ約55メートル。国宝"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市南区"],
  ],
  image: {
    src: "/media/kyoto/toji.jpg",
    width: 1280,
    height: 960,
    alt: "東寺の五重塔と、手前の池と庭の木々",
    credit: {
      via: "Wikimedia Commons",
      author: "Simone Urbinati",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Japan_2006_-_Kyoto_-_Toji_Pagoda.JPG",
    },
  },
  official: {
    label: "東寺 公式サイト（拝観の案内はこちら）",
    url: "https://toji.or.jp/",
  },
  points: [
    {
      title: "日本一高い木造の塔",
      body: "五重塔は高さ約55メートルで、木造の建物として日本一の高さです。雷で4回焼け、いまの塔は寛永21年（1644年）に建てられた5代目です。",
      kata: ["tatemono"],
    },
    {
      title: "講堂の立体曼荼羅",
      body: "講堂には、空海が置いた仏像の群れ（立体曼荼羅）がならびます。839年に開眼しました。中央の大日如来のまわりに、如来・菩薩・明王・天がならび、4つのグループを1か所で見くらべられます。",
      kata: ["butsuzo", "sakuhin"],
    },
    {
      title: "平安京の入り口",
      body: "東寺は、平安遷都とともに平安京に建てられた寺で、平安京の建物として今に残るただ1つの寺です。京都の町の中での位置から、都の形を思いうかべてみましょう。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "唐から来た仏舎利",
      body: "五重塔の中には、唐から伝わった仏舎利が納められているとされます。空海は講堂のあとに塔の建設を始め、826年に材木を集めた記録が残っています。",
    },
    {
      title: "空海の手紙",
      body: "東寺には、空海が最澄に送った手紙「風信帖」が伝わっています。書き出しの「風信雲書」から名前がついた、書の国宝です。",
    },
    {
      title: "5代目の塔",
      body: "塔は雷で何度も焼け、そのたびに建て直されました。いまの塔は5代目で、江戸時代の建物です。中は、ふだんは公開されていません。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安遷都とともに建てられた" },
    {
      key: "文化財",
      score: 5,
      why: "五重塔・立体曼荼羅・風信帖など国宝が多い",
    },
    { key: "歴史の舞台", score: 5, why: "空海にまかされた密教の寺" },
    { key: "技", score: 5, why: "木造で日本一高い五重塔" },
    { key: "影響", score: 5, why: "日本で最初の密教の寺。真言宗の総本山" },
  ],
  compare: [
    {
      id: "daigoji",
      text: "同じ真言宗の醍醐寺の五重塔（951年、京都府最古の木造建築）と比べましょう。古さと高さのちがいです。",
    },
  ],
  quiz: [
    {
      q: "五重塔の高さはおよそ何メートルですか。",
      a: "約55メートル",
      why: "木造の建物として日本一の高さ。",
    },
    {
      q: "いまの五重塔は何代目ですか。",
      a: "5代目",
      why: "雷で4回焼けた。いまの塔は1644年に建てられた。",
    },
    {
      q: "東寺をまかされた僧はだれですか。",
      a: "空海",
      why: "嵯峨天皇がまかせ、日本で最初の密教の寺になった。",
    },
  ],
  related: [
    {
      label: "作品ページ：東寺 講堂の立体曼荼羅",
      href: "/learn/art/works/toji",
    },
    { label: "作品ページ：風信帖（空海）", href: "/learn/art/works/fushin" },
  ],
  sources: [
    { label: "東寺 公式サイト「東寺とは」", url: "https://toji.or.jp/about/" },
    {
      label: "東寺 公式サイト「五重塔」",
      url: "https://toji.or.jp/guide/gojunoto/",
    },
  ],
  checkedAt: "2026-12-03",
};

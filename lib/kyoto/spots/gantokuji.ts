import type { KyotoSpot } from "../types";

// 宝菩提院 願徳寺（京都市西京区大原野南春日町1223-2）。国宝の如意輪観世音菩薩をまつる天台宗の寺。
// 事実は、京都観光Navi「宝菩提院願徳寺」と京都観光Navi 駒札「宝菩提院 願徳寺」で確かめた（2026-12-06）。クチコミは使わない。
// 公開のようすや撮影のきまりは資料にないので、ミッションは「読む」だけにする。
// 戦いで焼けたことは短くだけ書く。料金・時間は書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない（あとで足す）。

export const GANTOKUJI: KyotoSpot = {
  id: "gantokuji",
  kind: "tera",
  name: "願徳寺",
  reading: "がんとくじ",
  formal: "仏華林山 宝菩提院 願徳寺",
  hitokoto:
    "西京区の大原野にある天台宗の寺。平安時代の国宝の仏像「如意輪観世音菩薩」を本尊としてまつる。",
  data: [
    [
      "始まり",
      "寺伝では、679年（白鳳8年）、持統天皇の願いで、今の向日市寺戸に建てられた",
    ],
    ["宗派", "天台宗"],
    ["本尊", "如意輪観世音菩薩（国宝）"],
    ["場所", "京都市西京区大原野南春日町1223-2"],
  ],
  image: {
    src: "/media/kyoto/gantokuji.jpg",
    width: 1280,
    height: 960,
    alt: "願徳寺の山門。おくに山が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "運動会プロテインパワー",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Gantoku-ji,_Gate.jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「宝菩提院 願徳寺」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=2154",
  },
  points: [
    {
      title: "国宝の如意輪観音",
      body: "駒札と京都観光Naviによると、本尊の如意輪観世音菩薩は国宝です。駒札によると、平安時代のすがたで、唐から来た仏像か、海をわたって来た人がつくったものと伝えられます。",
      kata: ["butsuzo"],
    },
    {
      title: "片足を下ろしたすがた",
      body: "駒札によると、片方の足を下ろした「半跏」のすがたで、左手は施無畏印、右手は与願印という手の形をしています。",
      kata: ["butsuzo"],
    },
    {
      title: "向日市から大原野へ",
      body: "駒札によると、はじめは今の向日市寺戸にあり、約1キロメートル四方の大きな寺でした。1962年（昭和37年）に、寺戸から今の場所に移って建てなおされました。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "家康の助け",
      body: "駒札によると、戦乱で多くの建物を失いましたが、江戸時代には徳川家康の助けを受けました。",
    },
    {
      title: "寺の宝",
      body: "駒札によると、薬師如来、青不動の掛軸、聖徳太子の2歳のすがたの像なども寺の宝として伝わっています。",
    },
    {
      title: "天台密教の大きな寺",
      body: "駒札によると、昔は天台密教の大きな寺院でした。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "679年の始まりと伝わる" },
    { key: "文化財", score: 5, why: "国宝の本尊" },
    { key: "歴史の舞台", score: 3, why: "持統天皇の願いと伝わる" },
    { key: "技", score: 5, why: "平安時代の国宝の仏像" },
    { key: "影響", score: 3, why: "天台密教の大寺院だった" },
  ],
  compare: [
    {
      id: "mukojinja",
      text: "向日神社は、願徳寺がもともとあった向日市にある神社です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "願徳寺の本尊の仏さまは？",
      choices: ["如意輪観世音菩薩", "阿弥陀如来", "大日如来", "不動明王"],
      answer: 0,
      reveal: "如意輪観世音菩薩です。国宝です（駒札・京都観光Navi）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "願徳寺がもともとあったのは、今のどこ？",
      choices: ["向日市", "宇治市", "亀岡市", "大津市"],
      answer: 0,
      reveal: "向日市の寺戸です（駒札）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "願徳寺の宗派は？",
      choices: ["天台宗", "浄土宗", "臨済宗", "日蓮宗"],
      answer: 0,
      reveal: "天台宗です（駒札）。",
    },
  ],
  quiz: [
    {
      q: "願徳寺が今の場所に移ったのは何年ですか。",
      a: "1962年（昭和37年）",
      why: "駒札による。",
    },
    {
      q: "願徳寺を建てるよう願ったと伝わる天皇はだれですか。",
      a: "持統天皇",
      why: "駒札（寺伝）による。",
    },
    {
      q: "本尊の如意輪観世音菩薩は、何時代のすがたですか。",
      a: "平安時代",
      why: "駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「宝菩提院願徳寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=536",
    },
    {
      label: "京都観光Navi 駒札「宝菩提院 願徳寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=2154",
    },
  ],
  checkedAt: "2026-12-06",
};

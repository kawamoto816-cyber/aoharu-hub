import type { KyotoSpot } from "../types";

// 新熊野神社（京都市東山区今熊野椥ノ森町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 公式サイトは見つからなかったので、ニッポン旅マガジン（「新熊野神社」「京都三熊野」）と、
// JR西日本の広報誌『Blue Signal』（2012年11月号・能楽の特集）で確かめた（2026-12-05）。
// 祭神・本殿・1374年の演能の年・大樟の大きさや指定は資料にないので書かない。
// 旅マガジンは「平清盛・重盛に命じて」「平清盛に命じて」の両方の書き方があるので、「平清盛に命じて」と書く。料金・時間は書かない。

export const IMAKUMANO: KyotoSpot = {
  id: "imakumano",
  kind: "jinja",
  name: "新熊野神社",
  reading: "いまくまのじんじゃ",
  hitokoto:
    "1160年、後白河上皇が平清盛に命じて、紀州の熊野から土や材木を運ばせてつくったと伝わる神社。「京都三熊野」の1つで、能が生まれた地ともいわれる。",
  data: [
    ["始まり", "1160年（永暦元年）、後白河上皇がつくった"],
    ["京都三熊野", "熊野神社・熊野若王子神社とならぶ。熊野本宮大社にあたる"],
    ["御神木", "後白河上皇が植えたと伝わる大クスノキ"],
    ["場所", "京都市東山区今熊野椥ノ森町"],
  ],
  image: {
    src: "/media/kyoto/imakumano.jpg",
    width: 1280,
    height: 853,
    alt: "しめなわのかかった社殿と、こま犬",
    credit: {
      via: "Wikimedia Commons",
      author: "Bittercup",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Imakumono-jinja.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「新熊野神社」",
    url: "https://tabi-mag.jp/ky0079/",
  },
  tour: [
    {
      src: "/media/kyoto/imakumano-t1.jpg",
      width: 1280,
      height: 960,
      alt: "大きな木の下の石の鳥居と、ちょうちん",
      caption: "入り口の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Cakoko23",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E6%96%B0%E7%86%8A%E9%87%8E%E7%A5%9E%E7%A4%BE_-_%E5%85%A5%E5%8F%A3%E7%9F%B3%E9%B3%A5%E5%B1%85.jpg",
      },
    },
  ],
  points: [
    {
      title: "後白河上皇の大クスノキ",
      body: "境内の大クスノキは、後白河上皇が植えたと伝わる巨木です。『Blue Signal』は「樹齢900年」と書いています。旅マガジンによると、願いをこめて木をさすると、願いがかなうといわれます。",
      kata: ["niwa"],
    },
    {
      title: "能が生まれた地",
      body: "室町時代、この境内で、観阿弥・世阿弥の父子が「今熊野猿楽」を演じました。それを見た17歳の将軍・足利義満が感動し、父子をかかえるようになりました。『Blue Signal』によると、ここは今日の能の発祥の地といわれます。",
      kata: ["sakuhin"],
    },
    {
      title: "八咫烏のちょうちん",
      body: "境内のちょうちんには、カラスの紋「八咫烏（やたがらす）」がえがかれています。旅マガジンによると、八咫烏の絵馬は、車や馬の安全をいのるものです。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/imakumano-p2.jpg",
        width: 960,
        height: 1280,
        alt: "黒いカラスの紋がえがかれた、白いちょうちん",
        caption: "八咫烏のちょうちん",
        credit: {
          via: "Wikimedia Commons",
          author: "Cakoko23",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E6%96%B0%E7%86%8A%E9%87%8E%E7%A5%9E%E7%A4%BE_-_%E5%85%AB%E5%92%AB%E7%83%8F_%E6%8F%90%E7%81%AF.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "熊野の土で、京都に熊野を",
      body: "後白河上皇は、熊野をあつく信仰していました。旅マガジンによると、1160年、上皇は平清盛に命じて、紀州から土や材木を運ばせ、熊野になぞらえて新熊野神社をつくりました。上皇の御所・法住寺殿の守り神（鎮守社）でした。",
    },
    {
      title: "京都三熊野",
      body: "京都の3つの熊野の神社は、熊野の3つの大社にあたります。新熊野神社は熊野本宮大社、熊野神社は熊野速玉大社、熊野若王子神社は熊野那智大社にあたります。",
    },
    {
      title: "安産とお腹の神さま",
      body: "旅マガジンによると、平安時代から安産の神さまとして知られ、地元では健康長寿や病気をはらう「お腹の神さま」としても信仰されています。能が生まれた地なので、芸能が上達するお守りもあります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1160年に後白河上皇がつくった" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 5, why: "観阿弥・世阿弥と足利義満の出会い" },
    { key: "技", score: 3, why: "能の始まりにかかわる" },
    { key: "影響", score: 4, why: "能の発祥の地といわれる" },
  ],
  compare: [
    {
      id: "kumanojinja",
      text: "熊野神社も「京都三熊野」の1つです。2つの神社の始まりの年と、まねいた熊野の神を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内の大きな木をさがそう。何の木？",
      choices: ["クスノキ", "スギ", "イチョウ", "サクラ"],
      answer: 0,
      reveal: "クスノキ。後白河上皇が植えたと伝わります。",
    },
    {
      id: "m2",
      kind: "find",
      task: "ちょうちんにえがかれた鳥をさがそう。何という鳥？",
      choices: ["八咫烏", "ツル", "ハト", "ニワトリ"],
      answer: 0,
      reveal: "八咫烏。絵馬にもえがかれています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この境内で演じられたことから、何の発祥の地といわれる？",
      choices: ["能", "歌舞伎", "落語", "文楽"],
      answer: 0,
      reveal: "能。観阿弥・世阿弥が今熊野猿楽を演じました。",
    },
  ],
  quiz: [
    {
      q: "新熊野神社をつくるとき、後白河上皇は平清盛に何を運ばせたと伝わりますか。",
      a: "紀州の熊野の土や材木",
      why: "ニッポン旅マガジンによる。",
    },
    {
      q: "新熊野神社の境内で今熊野猿楽を演じた父子はだれですか。",
      a: "観阿弥・世阿弥",
      why: "17歳の足利義満が感動して父子をかかえた。",
    },
    {
      q: "新熊野神社は、熊野の3つの大社のうち、どれにあたりますか。",
      a: "熊野本宮大社",
      why: "京都三熊野の1つ。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「新熊野神社」",
      url: "https://tabi-mag.jp/ky0079/",
    },
    {
      label: "ニッポン旅マガジン「京都三熊野」",
      url: "https://tabi-mag.jp/kumanoshrine-kyoto/",
    },
    {
      label: "JR西日本『Blue Signal』2012年11月号「能楽」",
      url: "https://www.westjr.co.jp/company/info/issue/bsignal/12_vol_145/issue/01.html",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { KyotoSpot } from "../types";

// 六角堂（紫雲山頂法寺、京都市中京区）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実はニッポン旅マガジン、JR西日本「Blue Signal」2013年1月号で確認（2026-12-03）。
// 公式サイトの URL は確かめられなかったので、official は JR西日本の記事。宗派は資料にないので書かない。
// いけばなを始めた人は資料で書き方がちがうので、「池坊がいけばなの発祥の地とされる」までにして、専慶・専応は資料どおりに並べる。

export const ROKKAKUDO: KyotoSpot = {
  id: "rokkakudo",
  kind: "tera",
  name: "六角堂",
  reading: "ろっかくどう",
  formal: "紫雲山 頂法寺",
  hitokoto:
    "聖徳太子が開いたと伝わる、六角形のお堂の寺。いけばなの池坊の発祥の地とされ、境内には京都の中心を示すという「へそ石」がある。",
  data: [
    ["はじまり", "587年、聖徳太子が建てたと伝わる"],
    ["本尊", "如意輪観音（秘仏。約5.5cm）"],
    ["本堂", "六角形。いまの建物は明治時代の再建"],
    ["札所", "西国三十三所の第18番"],
    ["池坊", "いけばなの発祥の地とされる。住職は代々池坊家"],
    ["場所", "京都市中京区（六角通）"],
  ],
  image: {
    src: "/media/kyoto/rokkakudo.jpg",
    width: 1280,
    height: 853,
    alt: "六角堂の境内の道しるべと、とまっている鳩",
    credit: {
      via: "Wikimedia Commons",
      author: "Sarah Stierch",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Pigeons_at_Rokkaku-dō_temple_in_Kyoto,_Japan_-_Stierch_-_A.jpg",
    },
  },
  official: {
    label: "六角堂の紹介（JR西日本「Blue Signal」）",
    url: "https://www.westjr.co.jp/company/info/issue/bsignal/13_vol_146/issue/01.html",
  },
  points: [
    {
      title: "六角形のお堂",
      body: "本堂が六角形なので「六角堂」とよばれ、「六角さん」の愛称で親しまれています。何度も火事にあい、いまの建物は明治時代に再建されたものですが、六角形の形は始まりから変わらないとされます。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/rokkakudo-p0.jpg",
        width: 1280,
        height: 960,
        alt: "赤い大きな提灯と五色の幕がかかった本堂の正面",
        caption: "本堂の正面",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E9%A0%82%E6%B3%95%E5%AF%BA_%E5%85%AD%E8%A7%92%E5%A0%82_-_%E6%9C%AC%E5%A0%823.JPG",
        },
      },
    },
    {
      title: "京都のへそ",
      body: "本堂の前の「へそ石」は、京都の中心を示すと伝わる石です。平安京をつくるとき、道の予定地にあったお堂を北へ移し、もとの場所に残った礎石のひとつだといわれます。",
      kata: ["ricchi"],
    },
    {
      title: "いけばなの発祥",
      body: "聖徳太子が沐浴したと伝わる池のほとりに僧の住まい（坊）があり、「池坊」とよばれました。ここはいけばなの発祥の地とされ、室町時代の池坊専慶や、「立花」の理論をまとめた池坊専応の名が伝わります。いまも住職は代々池坊家がつとめています。",
      kata: ["kurashi", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "聖徳太子の小さな観音",
      body: "本尊の如意輪観音は、聖徳太子が身につけて守り仏にしていたと伝わる、約5.5cm（1寸8分）の小さな像です。秘仏で、ふだんは見られません。",
    },
    {
      title: "親鸞の百日参籠",
      body: "寺の言い伝えでは、親鸞は毎夜、比叡山から六角堂に通って百日間こもり、95日目に本尊のお告げを受けたといいます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "587年に聖徳太子が建てたと伝わる" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 4, why: "聖徳太子と親鸞の伝え" },
    { key: "技", score: 3, why: "六角形のお堂" },
    { key: "影響", score: 5, why: "いけばなの池坊の発祥の地とされる" },
  ],
  compare: [
    {
      id: "yoshiminedera",
      text: "六角堂は西国三十三所の第18番、善峯寺は第20番。町の真ん中の札所と、山の上の札所を比べましょう。",
    },
    {
      id: "mimurotoji",
      text: "三室戸寺も六角堂も、観音をまつる西国三十三所の札所。お堂の形を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本堂の屋根を、少しはなれて見よう。どんな形？",
      choices: ["六角形", "八角形", "四角形", "円形"],
      answer: 0,
      reveal:
        "六角形。だから「六角堂」とよばれ、「六角さん」の愛称で親しまれています。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本堂の前で「へそ石」を見つけよう。何を示すと伝わる石？",
      choices: ["京都の中心", "お堂の入口", "川のあと", "お墓の場所"],
      answer: 0,
      reveal: "京都の中心。「京都のへそ」ともいわれます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。本尊の如意輪観音の大きさは、およそどれくらい？",
      choices: ["約5.5cm", "約55cm", "約5.5m", "約15m"],
      answer: 0,
      reveal:
        "約5.5cm（1寸8分）。聖徳太子が守り仏にしていたと伝わる、小さな秘仏です。",
    },
  ],
  quiz: [
    {
      q: "六角堂の境内にある、京都の中心を示すと伝わる石を何といいますか。",
      a: "へそ石",
      why: "平安京の道をつくるとき、お堂を北へ移して残った礎石といわれる。",
    },
    {
      q: "六角堂が発祥の地とされる、いけばなの流派は何ですか。",
      a: "池坊",
      why: "池のほとりの坊（僧の住まい）から来た名前。",
    },
    {
      q: "六角堂を建てたと伝わる人はだれですか。",
      a: "聖徳太子",
      why: "587年と伝わる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「六角堂（紫雲山頂法寺）」",
      url: "https://tabi-mag.jp/ky0241/",
    },
    {
      label: "JR西日本「Blue Signal」vol.146（2013年1月）",
      url: "https://www.westjr.co.jp/company/info/issue/bsignal/13_vol_146/issue/01.html",
    },
  ],
  checkedAt: "2026-12-03",
};

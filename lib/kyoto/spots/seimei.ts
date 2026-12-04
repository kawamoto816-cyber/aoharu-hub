import type { KyotoSpot } from "../types";

// 晴明神社（京都市上京区晴明町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は国土交通省（観光庁）の多言語解説文データベース、ニッポン旅マガジン、るるぶ&more. の記事で確かめた（2026-12-04）。
// 公式サイトの URL は確かめられなかったので、official は観光庁の多言語解説文。
// 晴明井の水は「飲めば無病息災」（旅マガジン）と「飲用には向かない」（るるぶ、2026年更新）で分かれる。新しいほうにあわせ、飲めるとは書かない。井戸の場所も書き方がちがうので書かない。
// 境内の「旧・一条戻橋」は、「移した橋」（旅マガジン）と「親柱を使って再現した橋」（るるぶ）で書き方がちがう。「以前の橋の親柱を使った」とだけ書く。
// 仕えた天皇が6代であること、85歳で亡くなったこと、厄除桃、晴明の像は旅マガジンだけ。鳥居の額と式神の言い伝えは るるぶ だけ。
// 晴明祭、千利休とのつながり、御神木の樹齢、応仁の乱の話は、読めた資料にないので書かない。拝観料・時間・授与品の値段は書かない。

export const SEIMEI: KyotoSpot = {
  id: "seimei",
  kind: "jinja",
  name: "晴明神社",
  reading: "せいめいじんじゃ",
  hitokoto:
    "平安時代の陰陽師・安倍晴明をまつる神社。晴明の屋敷のあとと伝わる場所にあり、境内のあちこちに星のしるし「五芒星」がある。",
  data: [
    ["まつる神", "安倍晴明（921〜1005年）"],
    [
      "はじまり",
      "1007年（寛弘4年）、一条天皇の命で、晴明の屋敷のあとと伝わる地に社殿が建てられた",
    ],
    ["社紋", "晴明桔梗（五芒星）。魔よけのしるし"],
    ["安倍晴明", "天文や暦、うらないに通じ、朝廷に仕えた陰陽師"],
    ["場所", "京都市上京区晴明町（堀川通一条上ル）"],
  ],
  image: {
    src: "/media/kyoto/seimei.jpg",
    width: 1280,
    height: 960,
    alt: "反りのある屋根の社殿。前にちょうちんがならぶ",
    credit: {
      via: "Wikimedia Commons",
      author: "Fg2",
      license: "Public domain",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Seimei_Shrine-3520.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「晴明神社」",
    url: "https://www.mlit.go.jp/tagengo-db/R2-01419.html",
  },
  tour: [
    {
      src: "/media/kyoto/seimei-t1.jpg",
      width: 1280,
      height: 960,
      alt: "青空の下に立つ石の鳥居。まん中の額に星のしるしがある",
      caption: "一の鳥居。額には社紋の晴明桔梗",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Seimei_Jinja,_First_torii_gate_001.jpg",
      },
    },
    {
      src: "/media/kyoto/seimei-t2.jpg",
      width: 1280,
      height: 801,
      alt: "「一條」「戻橋」ときざまれた石の柱のある小さな石の橋。そばに石の像がすわっている",
      caption: "境内の旧・一条戻橋",
      credit: {
        via: "Wikimedia Commons",
        author: "Fg2",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Seimei_Shrine-3481.jpg",
      },
    },
    {
      src: "/media/kyoto/seimei-t3.jpg",
      width: 1280,
      height: 960,
      alt: "「晴明井」ときざまれた、角ばった石の井戸",
      caption: "晴明井",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Seimei_Jinja,_Seimei_Well_001.jpg",
      },
    },
    {
      src: "/media/kyoto/seimei-t4.jpg",
      width: 1280,
      height: 960,
      alt: "「厄除桃」ときざまれた石の台の上に、金色に光る大きな桃の像",
      caption: "厄除桃",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Seimei_Jinja,_Amulet_Peach_001.jpg",
      },
    },
  ],
  points: [
    {
      title: "星のしるし・五芒星",
      body: "境内でいちばん目につくのが、星の形のしるし「五芒星」です。晴明神社の社紋で、「晴明桔梗」とよばれます。陰陽道の考えで世界をつくるとされる5つの要素、木・火・土・金・水をあらわし、魔よけのしるしとされてきました。",
      kata: ["kurashi"],
    },
    {
      title: "社紋をかかげた鳥居",
      body: "一の鳥居のまん中には、神社の名前ではなく、社紋の晴明桔梗の額がかかっています。鳥居の額に社紋をかかげるのは、全国でもめずらしいとされています。",
      kata: ["tatemono"],
    },
    {
      title: "向きを変える晴明井",
      body: "境内の井戸「晴明井」は、晴明が力でわき出させたと伝わります。水の出口は、その年の縁起のよい方角（恵方）を向いていて、立春の日に向きを変えます。",
      kata: ["kurashi"],
    },
    {
      title: "厄除桃と晴明の像",
      body: "境内には、桃の形をした「厄除桃」があります。桃は昔から魔よけのくだものとされ、身についた厄を桃になでつけてはらいます。安倍晴明の像は、衣の下で印をむすび、空の星を観測しているすがたをあらわしています。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "6代の天皇に仕えた",
      body: "ニッポン旅マガジンによると、晴明は朱雀・村上・冷泉・円融・花山・一条の6代の天皇に仕えました。1005年に85歳で亡くなり、その2年後、一条天皇がその功績をたたえて神社をつくらせたといいます。",
    },
    {
      title: "橋の下の式神",
      body: "神社のすぐ近くの堀川には、一条戻橋がかかっています。晴明は、自分があやつる「式神」を、この橋の下に住まわせていたという言い伝えがあります。境内には、以前の橋の親柱を使った「旧・一条戻橋」があります。",
    },
    {
      title: "もっと広かった境内",
      body: "晴明神社の境内は、もとはいまよりずっと広かったといいます。15世紀からあと、何度も小さくなりました。豊臣秀吉の町づくりや、いくさのためと伝えられます。いまのすがたになったのは、20世紀のなかばです。",
    },
    {
      title: "小説や映画の主人公に",
      body: "晴明には、ふしぎな力で活やくした伝説がたくさんのこっています。観光庁の解説文は、荒俣宏の小説『帝都物語』などを通じて、晴明がいまも広く知られていることを紹介しています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1007年に社殿が建てられた" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    {
      key: "歴史の舞台",
      score: 4,
      why: "安倍晴明の屋敷のあとと伝わる。一条戻橋の言い伝え",
    },
    { key: "技", score: 3, why: "社紋の額をかかげた鳥居、恵方を向く晴明井" },
    { key: "影響", score: 5, why: "陰陽師・安倍晴明の神社として広く知られる" },
  ],
  compare: [
    {
      id: "kitanotenmangu",
      text: "北野天満宮も晴明神社も、じっさいにいた人を神としてまつります。菅原道真と安倍晴明、それぞれどんな仕事をした人かを比べましょう。",
    },
    {
      id: "kurumazaki",
      text: "車折神社も晴明神社も、学者や知識のある人をまつる神社。境内で目につくしるし（玉垣と五芒星）を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "五芒星（星のしるし）の角はいくつ？",
      choices: ["5つ", "4つ", "6つ", "8つ"],
      answer: 0,
      reveal: "木・火・土・金・水の5つをあらわす、魔よけのしるしです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "一の鳥居の額を見よう。何がかかれている？",
      choices: ["星のしるし（社紋）", "神社の名前", "龍の絵", "年号"],
      answer: 0,
      reveal:
        "社紋の晴明桔梗。鳥居の額に社紋をかかげるのはめずらしいとされます。",
    },
    {
      id: "m3",
      kind: "find",
      task: "「厄除桃」を見つけよう。何の形をしている？",
      choices: ["桃", "亀", "うし", "ひょうたん"],
      answer: 0,
      reveal: "桃は昔から魔よけのくだもの。厄をなでつけてはらいます。",
    },
  ],
  quiz: [
    {
      q: "晴明神社にまつられている、平安時代の陰陽師はだれですか。",
      a: "安倍晴明",
      why: "天文や暦、うらないに通じ、朝廷に仕えた。",
    },
    {
      q: "晴明神社の社紋になっている、星の形のしるしを何といいますか。",
      a: "五芒星（晴明桔梗）",
      why: "木・火・土・金・水の5つをあらわす、魔よけのしるし。",
    },
    {
      q: "晴明神社の社殿を建てるよう命じた天皇はだれですか。",
      a: "一条天皇",
      why: "1007年、晴明の屋敷のあとと伝わる地に建てられた。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「晴明神社」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01419.html",
    },
    {
      label: "ニッポン旅マガジン「晴明神社」",
      url: "https://tabi-mag.jp/ky0059/",
    },
    {
      label: "るるぶ&more.「晴明神社」の記事（2026年6月更新）",
      url: "https://rurubu.jp/andmore/article/24879",
    },
  ],
  checkedAt: "2026-12-04",
};

import type { KyotoSpot } from "../types";

// 住蓮山 安楽寺（京都市左京区鹿ケ谷御所ノ段町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 公式サイトはURLが資料でちがい確かめられなかったので、ニッポン旅マガジン「安楽寺」、るるぶ&more.、
// 京都観光Navi（鹿ケ谷カボチャ供養・絵解き公演）で確かめた（2026-12-05）。
// 「建永の法難」の年は資料で1206年・1207年とちがうので、「鎌倉時代のはじめ」と書く。
// 2人の僧の死罪は事実として短く書き、くわしくはえがかない。ふだんは非公開（日付・料金・時間は書かない）。

export const ANRAKUJI: KyotoSpot = {
  id: "anrakuji",
  kind: "tera",
  name: "安楽寺",
  reading: "あんらくじ",
  formal: "住蓮山 安楽寺",
  hitokoto:
    "法然の弟子、住蓮と安楽にゆかりのある浄土宗の寺。後鳥羽上皇につかえた松虫・鈴虫の2人が出家した話で知られ、7月25日の「鹿ケ谷カボチャ供養」でも有名。ふだんは公開されていない。",
  data: [
    ["宗派", "浄土宗"],
    ["本尊", "阿弥陀如来"],
    ["名前の由来", "法然の弟子、住蓮と安楽の名から"],
    ["行事", "7月25日 鹿ケ谷カボチャ供養"],
    ["場所", "京都市左京区鹿ケ谷御所ノ段町"],
  ],
  image: {
    src: "/media/kyoto/anrakuji.jpg",
    width: 1280,
    height: 853,
    alt: "赤や黄色の紅葉の中の、石段と山門",
    credit: {
      via: "Wikimedia Commons",
      author: "Raita Futo from Tokyo, Japan",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Anrakuji_temple_entrance_(51473401164).jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「安楽寺」",
    url: "https://tabi-mag.jp/ky0447/",
  },
  tour: [
    {
      src: "/media/kyoto/anrakuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "2重の屋根のお堂と、庭の木",
      caption: "本堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Anraku-ji_Hond%C3%B4.jpg",
      },
    },
  ],
  points: [
    {
      title: "鹿ケ谷カボチャ供養",
      body: "毎年7月25日、鹿ケ谷カボチャをお供えし、お参りの人にふるまいます。旅マガジンによると、江戸時代、この寺の真空上人が「夏の土用に鹿ケ谷カボチャを食べると病気にかからない」という夢のお告げを受けたのが始まりです。京都観光Naviによると、220年つづく行事です。",
      kata: ["kurashi"],
    },
    {
      title: "住蓮・安楽のお墓",
      body: "るるぶ&more.によると、境内には、住蓮・安楽の五輪の石塔と、松虫・鈴虫の供養の塔があります。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/anrakuji-p1.jpg",
        width: 1280,
        height: 960,
        alt: "石段の上にならぶ、古い石の塔",
        caption: "住蓮・安楽の五輪塔",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Anraku-ji_Gorint%C3%B4s.jpg",
        },
      },
    },
    {
      title: "紅葉の山門",
      body: "旅マガジンによると、ふだんは公開されていませんが、桜・つつじ・紅葉の季節などに特別に公開されます。山門前の石の柱には「浄土礼讃根元地」と刻まれています。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "松虫と鈴虫",
      body: "鎌倉時代のはじめ、法然の弟子の住蓮と安楽は、この近くの鹿ケ谷で念仏の道場を開いていました。後鳥羽上皇につかえていた女官の松虫と鈴虫は、2人の教えにひかれて出家し、尼になりました。このことで住蓮と安楽は罪に問われて死罪となり、法然も讃岐（香川県）へ流されました。",
    },
    {
      title: "2人の名を寺の名に",
      body: "旅マガジンによると、1211年、京都にもどった法然は、荒れはてた鹿ケ谷の道場のあとに庵をつくり、2人をとむらいました。これが安楽寺の始まりで、「住蓮山 安楽寺」という名前は2人の名前から来ています。",
    },
    {
      title: "むかしの京都のカボチャ",
      body: "旅マガジンによると、明治時代まで、京都でカボチャといえば、鹿ケ谷カボチャのことでした。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "鎌倉時代のはじめにさかのぼる" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "松虫・鈴虫の出家と法然の流罪" },
    { key: "技", score: 2, why: "資料で確かめられた技の話は少ない" },
    { key: "影響", score: 3, why: "カボチャ供養が夏の京都の行事になっている" },
  ],
  compare: [
    {
      id: "honenin",
      text: "法然院も、法然にゆかりのある鹿ケ谷の寺です。2つの寺と法然とのつながりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "7月25日に、この寺でお供えされる野菜は何？",
      choices: ["カボチャ", "大根", "なす", "きゅうり"],
      answer: 0,
      reveal: "カボチャ。鹿ケ谷カボチャ供養です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "寺の名前「住蓮山 安楽寺」は、だれの名前から来ている？",
      choices: ["法然の弟子2人", "後鳥羽上皇", "松虫と鈴虫", "寺をたてた大工"],
      answer: 0,
      reveal: "法然の弟子、住蓮と安楽です。",
    },
    {
      id: "m3",
      kind: "find",
      task: "山門前の石の柱に刻まれた言葉をさがそう。何と書いてある？",
      choices: ["浄土礼讃根元地", "南無阿弥陀仏", "一期一会", "諸行無常"],
      answer: 0,
      reveal: "浄土礼讃根元地。",
    },
  ],
  quiz: [
    {
      q: "鹿ケ谷カボチャ供養は、どんなお告げから始まったと伝わりますか。",
      a: "夏の土用に鹿ケ谷カボチャを食べると病気にかからない",
      why: "江戸時代、真空上人の夢のお告げ。",
    },
    {
      q: "松虫と鈴虫は、だれにつかえていた女官ですか。",
      a: "後鳥羽上皇",
      why: "住蓮・安楽の教えにひかれて出家した。",
    },
    {
      q: "安楽寺は、何宗の寺ですか。",
      a: "浄土宗",
      why: "法然の弟子にゆかりがある。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「安楽寺」",
      url: "https://tabi-mag.jp/ky0447/",
    },
    {
      label: "るるぶ&more.「安楽寺」",
      url: "https://rurubu.jp/andmore/spot/80026308/",
    },
    {
      label: "京都観光Navi「鹿ケ谷カボチャ供養【安楽寺】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4558",
    },
    {
      label: "京都観光Navi「絵解き公演 住蓮安楽の物語」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=15372",
    },
  ],
  checkedAt: "2026-12-05",
};

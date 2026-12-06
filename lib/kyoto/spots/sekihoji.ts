import type { KyotoSpot } from "../types";

// 石峰寺（京都市伏見区深草石峰寺山町26）。伊藤若冲が下絵をかいた五百羅漢で知られる黄檗宗の寺。
// 事実は、京都観光Navi「石峰寺」・京都観光Navi 駒札「石峯寺」・石峰寺の公式サイト（交通・拝観・石峰寺と伊藤若冲）・
// じゃらん（紹介文だけ）で確かめた（2026-12-06）。クチコミは使わない。
// 五百羅漢は撮影とスケッチが禁止（公式・京都観光Navi・じゃらん）。五百羅漢の写真は使わず、門・本堂・石段の写真だけにする。
// 五百羅漢をつくった年代は資料で分かれる（京都観光Navi：安永の半ば〜天明の初め／公式：天明8年以後と推定）ので、出典名をつけて書く。
// 若冲の墓のこと、火事・放火のことは書かない。料金・時間は書かない。

const CREDIT = {
  via: "Wikimedia Commons",
  author: "663highland",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

export const SEKIHOJI: KyotoSpot = {
  id: "sekihoji",
  kind: "tera",
  name: "石峰寺",
  reading: "せきほうじ",
  hitokoto:
    "伏見の深草にある黄檗宗の寺。江戸時代の画家・伊藤若冲が下絵をかいた石の五百羅漢が、本堂のうしろの山にならぶ。",
  data: [
    ["始まり", "宝永年間（1704〜1711年）、黄檗宗の千呆が開いた"],
    ["宗派", "黄檗宗"],
    ["本尊", "釈迦如来（公式）"],
    ["場所", "京都市伏見区深草石峰寺山町26"],
  ],
  image: {
    src: "/media/kyoto/sekihoji.jpg",
    width: 1280,
    height: 853,
    alt: "白いアーチの入口がある、赤いかべの門",
    credit: {
      ...CREDIT,
      source:
        "https://commons.wikimedia.org/wiki/File:170325_Sekihouji_Kyoto_Japan02n.jpg",
    },
  },
  official: {
    label: "石峰寺 公式サイト",
    url: "https://www.sekihoji.com/",
  },
  tour: [
    {
      src: "/media/kyoto/sekihoji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "赤い門の白いアーチの向こうに見える、参道と本堂",
      caption: "門の向こうの参道",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:170325_Sekihouji_Kyoto_Japan03n.jpg",
      },
    },
    {
      src: "/media/kyoto/sekihoji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "木々にかこまれた、瓦屋根の本堂",
      caption: "本堂",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:170325_Sekihouji_Kyoto_Japan04n.jpg",
      },
    },
    {
      src: "/media/kyoto/sekihoji-t3.jpg",
      width: 853,
      height: 1280,
      alt: "門へと上っていく、長い石段",
      caption: "門へ上る石段",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:170325_Sekihouji_Kyoto_Japan01s3.jpg",
      },
    },
  ],
  points: [
    {
      title: "若冲の五百羅漢",
      body: "京都観光Naviと駒札によると、画家の伊藤若冲が、寺の住職と力をあわせてつくった石の仏たちです。若冲が下絵をかき、石にほらせました。本堂のうしろの山に、釈迦如来を中心に、十大弟子や羅漢、鳥やけものの石像がならびます。",
      kata: ["butsuzo"],
    },
    {
      title: "お釈迦さまの一生",
      body: "京都観光Naviによると、石像は、お釈迦さまが生まれてから亡くなるまでの一生をあらわしています。公式サイトによると、当時は千体以上あったとされ、今は五百体が残っています。",
      kata: ["sakuhin"],
    },
    {
      title: "写真とスケッチは禁止",
      body: "公式サイト・京都観光Navi によると、五百羅漢は写真をとることもスケッチすることも禁止されています。境内のスケッチも禁止です。目でよく見て、心にきざみましょう。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "青物問屋の長男だった若冲",
      body: "公式サイトによると、若冲は1716年（享保元年）、京都の青物問屋の長男に生まれました。40歳で家を弟にゆずり、絵に打ちこみました。",
    },
    {
      title: "いつつくられた？",
      body: "京都観光Naviでは、安永の半ばから天明の初めまで10年あまりかけてつくったとしています。公式サイトでは、完成には諸説あり、1788年（天明8年）の京都の大火よりあとと考えています。",
    },
    {
      title: "黄檗宗の寺",
      body: "駒札と公式サイトによると、黄檗宗の寺で、宝永年間に、万福寺の千呆が開いたと伝えられます。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "宝永年間（1704〜1711年）の始まり" },
    { key: "文化財", score: 2, why: "指定の記載は資料にない" },
    { key: "歴史の舞台", score: 3, why: "若冲の晩年とかかわる寺" },
    { key: "技", score: 5, why: "若冲の下絵による石像群" },
    { key: "影響", score: 4, why: "若冲の作品として知られる" },
  ],
  compare: [
    {
      id: "manpukuji",
      text: "萬福寺は、黄檗宗の本山です。同じ黄檗宗の寺として、建物のつくりをくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "石段を上った先の門のかべは、何色？",
      choices: ["赤", "白", "黒", "緑"],
      answer: 0,
      reveal: "赤です。入口は白いアーチになっています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "五百羅漢の下絵をかいた画家は？",
      choices: ["伊藤若冲", "葛飾北斎", "尾形光琳", "雪舟"],
      answer: 0,
      reveal: "伊藤若冲です（京都観光Navi・駒札・公式）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "五百羅漢の前で、してはいけないことは？",
      choices: [
        "写真やスケッチ",
        "静かに見ること",
        "手をあわせること",
        "歩くこと",
      ],
      answer: 0,
      reveal: "写真をとることとスケッチは禁止です（公式・京都観光Navi）。",
    },
  ],
  quiz: [
    {
      q: "石峰寺の宗派は何ですか。",
      a: "黄檗宗",
      why: "駒札、公式サイトによる。",
    },
    {
      q: "五百羅漢の石像は、だれの一生をあらわしていますか。",
      a: "お釈迦さま（釈迦）",
      why: "京都観光Navi、駒札による。",
    },
    {
      q: "伊藤若冲が生まれたのは何年ですか。",
      a: "1716年（享保元年）",
      why: "公式サイトによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「石峰寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=393",
    },
    {
      label: "京都観光Navi 駒札「石峯寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=416",
    },
    {
      label: "石峰寺「石峰寺と伊藤若冲」",
      url: "https://www.sekihoji.com/about/",
    },
    {
      label: "石峰寺「拝観のご案内」",
      url: "https://www.sekihoji.com/seeing/",
    },
    {
      label: "石峰寺「交通のご案内」",
      url: "https://www.sekihoji.com/access",
    },
    {
      label: "じゃらん「石峰寺」",
      url: "https://www.jalan.net/kankou/spt_guide000000195499/",
    },
  ],
  checkedAt: "2026-12-06",
};

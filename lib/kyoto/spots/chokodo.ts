import type { KyotoSpot } from "../types";

// 長講堂（京都市下京区富小路五条下る本塩竈町）。後白河法皇の持仏堂が始まりの寺。
// 事実は、京都観光Navi「長講堂」・京都観光Navi 駒札「長講堂」、京都観光Navi「平清盛の京を歩く：長講堂」で確かめた（2026-12-06）。クチコミは使わない。
// ふだん公開されているかどうかは資料に書かれておらず、法皇像は4月13日の法要のときだけ公開（平清盛の京を歩く）なので、ミッションは「読む」だけにする。
// 火事のことは短くだけ書く。料金・時間は書かない。

export const CHOKODO: KyotoSpot = {
  id: "chokodo",
  kind: "tera",
  name: "長講堂",
  reading: "ちょうこうどう",
  hitokoto:
    "五条通の近くにある西山浄土宗の寺。平安時代の終わりに、後白河法皇が御所の中に建てた持仏堂が始まり。法皇がよせた広い領地は「長講堂領」として知られる。",
  data: [
    ["始まり", "1183年（寿永2年）、後白河法皇が持仏堂を建てた（京都観光Navi）"],
    ["宗派", "西山浄土宗"],
    ["本尊", "阿弥陀三尊（重要文化財）"],
    ["場所", "京都市下京区富小路五条下る本塩竈町"],
  ],
  image: {
    src: "/media/kyoto/chokodo.jpg",
    width: 1280,
    height: 863,
    alt: "石だたみの道の先に建つ本堂と、手前の松",
    credit: {
      via: "Wikimedia Commons",
      author: "KishujiRapid",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Cyoukoudo.JPG",
    },
  },
  official: {
    label: "京都観光Navi 駒札「長講堂」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=301",
  },
  tour: [
    {
      src: "/media/kyoto/chokodo-t1.jpg",
      width: 1280,
      height: 956,
      alt: "通りに面した山門と、寺の名前を刻んだ石柱",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "IMZANIROH",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:Chokodo-temple.jpg",
      },
    },
  ],
  points: [
    {
      title: "名前は「法華経を講じるお堂」",
      body: "正しい名前は「法華長講弥陀三昧堂」です（駒札）。法華経を講義するお堂だったことが、名前の始まりです（京都観光Navi・平清盛の京を歩く）。",
      kata: ["sakuhin"],
    },
    {
      title: "重要文化財の後白河法皇像",
      body: "御影堂には、重要文化財の木造の後白河法皇像がまつられています（京都観光Navi・駒札・平清盛の京を歩く）。この像は、4月13日の法皇の法要のときだけ公開されます（平清盛の京を歩く）。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/chokodo-p1.jpg",
        width: 1280,
        height: 983,
        alt: "数珠を手に座る、僧の姿の人物の木像の古い写真",
        caption: "後白河法皇の木像（古い写真）",
        credit: {
          via: "Wikimedia Commons",
          author: "作者不明",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:Statue_of_Emperor_Go-Shirakawa,_Choko-do_temple,_Kyoto.jpg",
        },
      },
    },
    {
      title: "本尊の阿弥陀三尊",
      body: "本堂の本尊は、阿弥陀如来と両わきの2体からなる阿弥陀三尊で、重要文化財です（京都観光Navi・駒札・平清盛の京を歩く）。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "御所の中の持仏堂",
      body: "京都観光Naviによると、1183年、後白河法皇が六条御所の中に持仏堂を建てました。駒札では、この年に法皇が六条西洞院の平業忠の屋敷にうつったので、お堂もそこにうつされ「六条長講堂」とよばれた、と書かれています。",
    },
    {
      title: "「長講堂領」",
      body: "駒札によると、法皇はたくさんの領地をこのお堂によせ、それは「長講堂領」として歴史に名高いものになりました。法皇のあとは、皇女の宣陽門院に受けつがれました。",
    },
    {
      title: "1578年に今の場所へ",
      body: "駒札によると、何度か火事にあって場所をうつり、1578年（天正6年）に今の場所に移りました。平清盛の京を歩くでは、豊臣秀吉によって今の場所に移されたとされています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1183年の持仏堂が始まり" },
    { key: "文化財", score: 4, why: "重要文化財の阿弥陀三尊と後白河法皇像" },
    { key: "歴史の舞台", score: 4, why: "後白河法皇と「長講堂領」" },
    { key: "技", score: 3, why: "法皇の姿を伝える木像" },
    { key: "影響", score: 3, why: "広い領地「長講堂領」" },
  ],
  compare: [
    {
      id: "hojuji",
      text: "法住寺も、後白河法皇にゆかりのある寺です。2つの寺をあわせて、法皇の時代の京都を考えられます。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "長講堂を建てたのはだれ？",
      choices: ["後白河法皇", "平清盛", "源頼朝", "後鳥羽上皇"],
      answer: 0,
      reveal: "後白河法皇です（京都観光Navi・駒札）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "長講堂の正しい名前は？",
      choices: [
        "法華長講弥陀三昧堂",
        "法華経講堂",
        "長講阿弥陀院",
        "六条長講寺",
      ],
      answer: 0,
      reveal: "「法華長講弥陀三昧堂」です（駒札）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "後白河法皇の像が公開されるのは、いつ？",
      choices: ["4月13日の法要のとき", "毎日", "正月だけ", "秋の夜だけ"],
      answer: 0,
      reveal: "4月13日の法皇の法要のときです（平清盛の京を歩く）。",
    },
  ],
  quiz: [
    {
      q: "長講堂の宗派は何ですか。",
      a: "西山浄土宗",
      why: "京都観光Navi、駒札による。",
    },
    {
      q: "後白河法皇が長講堂によせた領地は、何とよばれますか。",
      a: "長講堂領",
      why: "駒札による。",
    },
    {
      q: "長講堂が今の場所に移ったのは何年ですか。",
      a: "1578年（天正6年）",
      why: "駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「長講堂」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=422",
    },
    {
      label: "京都観光Navi 駒札「長講堂」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=301",
    },
    {
      label: "京都観光Navi「平清盛の京を歩く：長講堂」",
      url: "https://ja.kyoto.travel/kiyomori/detail/036.html",
    },
  ],
  checkedAt: "2026-12-06",
};

import type { KyotoSpot } from "../types";

// 安祥寺（京都市山科区御陵平林町22）。平安時代のはじめに開かれた高野山真言宗の寺。ふだんは非公開。
// 事実は、とっておきの京都の記事3本（紅葉・青龍殿・特別拝観。由緒の部分だけ）で確かめた（2026-12-06）。クチコミは使わない。
// ふだんは非公開で、限られた日だけ特別に公開されるので、ミッションは「読む」だけにする。
// 2022年・2024年に新しく作られた庭は、新しい作品なので写真は使わない。日程・料金・時間は書かない。

export const ANSHOJI: KyotoSpot = {
  id: "anshoji",
  kind: "tera",
  name: "安祥寺",
  reading: "あんしょうじ",
  hitokoto:
    "山科にある高野山真言宗の寺。848年に藤原順子が建立を願い、恵運が開いた。国宝の五智如来像が伝わる。ふだんは非公開で、限られた日だけ公開される。",
  data: [
    [
      "始まり",
      "848年（嘉祥元年）、藤原順子の願いで恵運が開いた（とっておきの京都）",
    ],
    ["宗派", "高野山真言宗"],
    ["本尊", "十一面観音菩薩立像（重要文化財）"],
    ["場所", "京都市山科区御陵平林町22"],
  ],
  image: {
    src: "/media/kyoto/anshoji.jpg",
    width: 1280,
    height: 853,
    alt: "石段の上の、木々にかこまれたお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:240316_Ansho-ji_Yamashina_Kyoto_Japan01s3.jpg",
    },
  },
  official: {
    label: "とっておきの京都「安祥寺」",
    url: "https://totteoki.kyoto.travel/events/8888/",
  },
  tour: [
    {
      src: "/media/kyoto/anshoji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "白い塀にはさまれた、反りのある屋根の門",
      caption: "門",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:240316_Ansho-ji_Yamashina_Kyoto_Japan03s3.jpg",
      },
    },
  ],
  points: [
    {
      title: "国宝の五智如来像",
      body: "安祥寺には、国宝の木造五智如来坐像が伝わります。今は京都国立博物館にあずけられています（とっておきの京都）。江戸時代には、境内の多宝塔にまつられていました（とっておきの京都）。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/anshoji-p1.jpg",
        width: 1064,
        height: 1280,
        alt: "光背の前で手を組んで座る仏像の古い白黒写真",
        caption: "五智如来のうち大日如来（古い写真）",
        credit: {
          via: "Wikimedia Commons",
          author: "作者不明",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:Vairocana_Buddha_from_Seated_Five_Tathagatas_(Ansh%C5%8D-ji_Temple).jpg",
        },
      },
    },
    {
      title: "本尊の十一面観音",
      body: "本尊は、カヤの木の一本から彫り出した十一面観音菩薩立像で、重要文化財です（とっておきの京都）。観音堂（本堂）は、1817年（文化14年）に建てられました（とっておきの京都）。",
      kata: ["butsuzo"],
    },
    {
      title: "長安から来た青龍権現",
      body: "開いた恵運は、中国・長安の青龍寺から、寺を守る青龍権現をむかえました。今の青龍殿は、1853年（嘉永6年）に造りかえられたものです（とっておきの京都）。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "皇太后の願いで",
      body: "848年、藤原順子皇太后が寺を建てることを願い、弘法大師の孫弟子にあたる恵運が開きました（とっておきの京都）。",
    },
    {
      title: "700をこえるお堂",
      body: "いちばんさかえたころは、山科の広い土地を寺の領地とし、700あまりの坊舎がならんでいたといわれます（とっておきの京都）。",
    },
    {
      title: "江戸時代の再建",
      body: "江戸時代に、観音堂（本堂）、多宝塔、地蔵堂、大師堂などが建てなおされました（とっておきの京都）。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "848年の始まり" },
    { key: "文化財", score: 5, why: "国宝の五智如来像と重要文化財の本尊" },
    { key: "歴史の舞台", score: 3, why: "皇太后の願いで開かれた寺" },
    { key: "技", score: 3, why: "カヤの一木から彫った十一面観音" },
    { key: "影響", score: 3, why: "山科に広い領地をもった寺" },
  ],
  compare: [
    {
      id: "bishamondo",
      text: "毘沙門堂も、山科の山すそにある寺です。安祥寺とあわせて、山科の寺の歴史を考えられます。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "安祥寺に伝わる国宝の仏像は？",
      choices: ["五智如来坐像", "千手観音立像", "釈迦如来坐像", "不動明王像"],
      answer: 0,
      reveal:
        "五智如来坐像です。今は京都国立博物館にあずけられています（とっておきの京都）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "安祥寺を開いたお坊さんは？",
      choices: ["恵運", "空海", "最澄", "円仁"],
      answer: 0,
      reveal:
        "恵運です。弘法大師（空海）の孫弟子にあたります（とっておきの京都）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "恵運が中国の長安からむかえた、寺を守る神さまは？",
      choices: ["青龍権現", "白虎明神", "朱雀大神", "玄武天王"],
      answer: 0,
      reveal: "青龍権現です（とっておきの京都）。",
    },
  ],
  quiz: [
    {
      q: "安祥寺の宗派は何ですか。",
      a: "高野山真言宗",
      why: "とっておきの京都による。",
    },
    {
      q: "安祥寺が開かれたのは何年ですか。",
      a: "848年（嘉祥元年）",
      why: "とっておきの京都による。",
    },
    {
      q: "安祥寺の国宝の五智如来像は、今どこにありますか。",
      a: "京都国立博物館（あずけられている）",
      why: "とっておきの京都による。",
    },
  ],
  sources: [
    {
      label:
        "とっておきの京都「安祥寺の紅葉♪通常非公開の寺院が紅葉シーズンに特別公開」",
      url: "https://totteoki.kyoto.travel/41776/",
    },
    {
      label:
        "とっておきの京都「山科 安祥寺～龍神様を祀る『青龍殿』と昇天する雌雄の龍の庭園『蘚苔蟠龍』～」",
      url: "https://totteoki.kyoto.travel/34703/",
    },
    {
      label: "とっておきの京都「京都山科『安祥寺』特別拝観」",
      url: "https://totteoki.kyoto.travel/events/8888/",
    },
  ],
  checkedAt: "2026-12-06",
};

import type { KyotoSpot } from "../types";

// 両足院（建仁寺の塔頭。京都市東山区小松町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、きょうと修学旅行ナビ「両足院」、京都観光Navi「両足院」、まっぷる（祇園周辺の記事の両足院の項）、
// じゃらん「両足院」（編集の説明だけ）で確かめた（2026-12-05）。
// 創建の年は資料にないので「室町時代」とだけ書く。本尊は資料によって書き方がちがうので書かない。
// 京都府の名勝の庭の呼び方が資料でちがうので、出典名をつけて書く。座標が確かめられないので geo.ts には入れない。
// 公開のしかたは資料によってちがうので、出典名をつけて書く。料金・時間は書かない。

export const RYOSOKUIN: KyotoSpot = {
  id: "ryosokuin",
  kind: "tera",
  name: "両足院",
  reading: "りょうそくいん",
  hitokoto:
    "建仁寺の塔頭（境内の小さな寺）。室町時代に龍山徳見が開いた。初夏には、池のほとりに半夏生（はんげしょう）の白い葉がしげる。日本ではじめてまんじゅうを作った人とゆかりがあり、「饅頭始祖の寺」として知られる。",
  data: [
    ["始まり", "室町時代、龍山徳見が開く"],
    ["庭", "枯山水の方丈前庭と、池泉回遊式の庭（京都府の名勝）"],
    ["体験", "坐禅・写経・お守りづくり（予約制）"],
    ["場所", "京都市東山区小松町（建仁寺の境内）"],
  ],
  image: {
    src: "/media/kyoto/ryosokuin.jpg",
    width: 1280,
    height: 853,
    alt: "池のまわりに白い葉の草がしげる庭と、瓦屋根の建物",
    credit: {
      via: "Wikimedia Commons",
      author: "Tetsuhiro Terada",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ry%C5%8Dsoku-in_temple,_Kyoto_-_Jul_7,_2013_(1).jpg",
    },
  },
  official: {
    label: "きょうと修学旅行ナビ「両足院」",
    url: "https://shugakuryoko.kyoto.travel/experience/415/",
  },
  tour: [
    {
      src: "/media/kyoto/ryosokuin-t1.jpg",
      width: 1280,
      height: 961,
      alt: "石段と石灯籠の先にある門",
      caption: "入口",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ry%C5%8Dsoku-in_Kennin-ji_(Higashiyama_Kyoto)_Sub-temple_hdsr_S5_35.jpg",
      },
    },
    {
      src: "/media/kyoto/ryosokuin-t2.jpg",
      width: 1280,
      height: 961,
      alt: "竹のといから水が落ちる石の手水鉢",
      caption: "手水鉢",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ry%C5%8Dsoku-in_Kennin-ji_(Higashiyama_Kyoto)_Chozuya_hdsr_S5_02.jpg",
      },
    },
  ],
  points: [
    {
      title: "半夏生の池の庭",
      body: "まっぷるによると、6月になると、池のほとりに半夏生の白い葉がしげり、庭が特別公開されます。きょうと修学旅行ナビによると、この池のまわりを歩いてめぐる池泉回遊式の庭は、京都府の名勝です（京都観光Naviでは「書院前庭園」が京都府名勝と書かれています）。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/ryosokuin-p0.jpg",
        width: 1280,
        height: 961,
        alt: "建物の前に広がる池と、石の岸",
        caption: "池の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ry%C5%8Dsoku-in_Kennin-ji_(Higashiyama_Kyoto)_Shoinzentei_hdsr_S5_13.jpg",
        },
      },
    },
    {
      title: "枯山水の方丈前庭",
      body: "きょうと修学旅行ナビによると、両足院には、池の庭のほかに、桃山時代の枯山水の庭もあります。じゃらんの説明では、方丈の前の庭が枯山水の庭です。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/ryosokuin-p1.jpg",
        width: 1280,
        height: 961,
        alt: "苔が広がり、松が立つ庭",
        caption: "苔と松の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ry%C5%8Dsoku-in_Kennin-ji_(Higashiyama_Kyoto)_Sub-temple_hdsr_S5_01.jpg",
        },
      },
    },
    {
      title: "坐禅とお守りづくり",
      body: "京都観光Naviによると、両足院では、初心者にもわかりやすく説明する坐禅体験や、写経、自分だけのお守りづくりの体験ができます（予約制）。きょうと修学旅行ナビでは、お守り袋に決意や願いごとを書いて納める「お守りづくり体験」が紹介されています。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "饅頭始祖の寺",
      body: "きょうと修学旅行ナビによると、両足院を開いた龍山徳見は、足利尊氏にまねかれて宋（いまの中国）から帰国しました。そのときいっしょに来た林浄因が、日本ではじめてまんじゅうを作った人だったことから、「饅頭始祖の寺」として知られています。",
    },
    {
      title: "ふだんの公開",
      body: "まっぷるは「通常非公開だが、坐禅体験などを予約制で開催している」と書いています。じゃらんによると、初夏と冬に特別公開があります。行く前に、寺の案内で確かめましょう。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "室町時代に始まる" },
    { key: "文化財", score: 3, why: "京都府の名勝の庭" },
    { key: "歴史の舞台", score: 4, why: "日本のまんじゅうの始まりとゆかり" },
    { key: "技", score: 4, why: "池の庭と枯山水の2つの庭" },
    { key: "影響", score: 4, why: "坐禅や写経の体験で知られる" },
  ],
  compare: [
    {
      id: "kenninji",
      text: "両足院は建仁寺の塔頭です。京都観光Naviが「京都最古の禅寺」と書く本山と比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "初夏、池のほとりで白い葉をしげらせる植物は？",
      choices: ["半夏生", "あじさい", "はす", "かきつばた"],
      answer: 0,
      reveal: "半夏生（はんげしょう）。6月になると白い葉がしげります。",
    },
    {
      id: "m2",
      kind: "read",
      task: "両足院は「何の始祖の寺」として知られる？",
      choices: ["饅頭", "豆腐", "お茶", "うどん"],
      answer: 0,
      reveal: "饅頭（まんじゅう）。林浄因とのゆかりからです。",
    },
    {
      id: "m3",
      kind: "count",
      task: "両足院には、いくつの庭がある？",
      choices: ["2つ", "1つ", "3つ", "5つ"],
      answer: 0,
      reveal: "2つ。枯山水の庭と、池泉回遊式の庭です。",
    },
  ],
  quiz: [
    {
      q: "両足院を開いた禅僧はだれですか。",
      a: "龍山徳見",
      why: "室町時代（きょうと修学旅行ナビ）。",
    },
    {
      q: "日本ではじめてまんじゅうを作ったといわれる人はだれですか。",
      a: "林浄因",
      why: "龍山徳見といっしょに宋から来た（きょうと修学旅行ナビ）。",
    },
    {
      q: "両足院は、どの寺の塔頭ですか。",
      a: "建仁寺",
      why: "建仁寺の境内にある。",
    },
  ],
  sources: [
    {
      label: "きょうと修学旅行ナビ「両足院」",
      url: "https://shugakuryoko.kyoto.travel/experience/415/",
    },
    {
      label: "京都観光Navi「両足院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=3&tourism_id=1959",
    },
    {
      label:
        "まっぷる「祇園周辺の神社とお寺を中心に見どころピックアップ！」（両足院）",
      url: "https://www.mapple.net/article/37100/",
    },
    {
      label: "じゃらん「両足院」（編集の説明）",
      url: "https://www.jalan.net/kankou/spt_guide000000204291/",
    },
  ],
  checkedAt: "2026-12-05",
};

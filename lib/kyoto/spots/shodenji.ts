import type { KyotoSpot } from "../types";

// 正伝寺（正伝護国禅寺。京都市北区西賀茂北鎮守庵町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「正伝寺」、京都観光Navi「正伝寺」、きょうと修学旅行ナビ「正伝寺」、るるぶ&more.「正伝寺」で確かめた（2026-12-05）。
// 本堂を移した年は、資料によって西暦が1652年・1653年とゆれるので「承応2年」とだけ書く。
// 刈りこみの木は、ニッポン旅マガジンは「ツツジ」、京都観光Navi・きょうと修学旅行ナビは「サツキ」と書くので、多い方の「サツキ」にして出典名をつける。
// 血天井は、たたかいのことをくわしく書かず、「伏見城の板を天井に使ったと伝わる」とだけ書く。料金・時間は書かない。

export const SHODENJI: KyotoSpot = {
  id: "shodenji",
  kind: "tera",
  name: "正伝寺",
  reading: "しょうでんじ",
  hitokoto:
    "鎌倉時代に始まった禅寺。白砂にサツキの刈りこみを置いた枯山水の庭から、比叡山を借景にながめる。庭は「獅子の児渡しの庭」ともよばれる。",
  data: [
    ["始まり", "鎌倉時代、東巌慧安が開く（1282年にいまの地へ）"],
    ["重要文化財", "本堂（伏見城から移したと伝わる）"],
    ["庭", "比叡山を借景にした枯山水（獅子の児渡しの庭）"],
    ["場所", "京都市北区西賀茂"],
  ],
  image: {
    src: "/media/kyoto/shodenji.jpg",
    width: 1280,
    height: 961,
    alt: "白砂に丸い刈りこみがならぶ庭と、白い塀の向こうの山",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Shoden_Gokoku-zenji_Shoden-ji_(Kita-ku_Kyoto)_Temple_hdsr_S5_39.jpg",
    },
  },
  official: {
    label: "京都観光Navi「正伝寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=327",
  },
  tour: [
    {
      src: "/media/kyoto/shodenji-t1.jpg",
      width: 1280,
      height: 961,
      alt: "杉林の中にのびる参道と門",
      caption: "参道の門",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shoden_Gokoku-zenji_Shoden-ji_(Kita-ku_Kyoto)_Temple_hdsr_S5_12.jpg",
      },
    },
    {
      src: "/media/kyoto/shodenji-t2.jpg",
      width: 1280,
      height: 961,
      alt: "木々の間をのぼる石段の先の建物",
      caption: "石段",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shoden_Gokoku-zenji_Shoden-ji_(Kita-ku_Kyoto)_Temple_hdsr_S5_24.jpg",
      },
    },
  ],
  points: [
    {
      title: "比叡山を借景にした庭",
      body: "京都観光Naviによると、白砂の上に、石のかわりにサツキの刈りこみを置いて「七五三」を表した、江戸時代の初めの枯山水です。遠くの比叡山を庭の景色の一部にしています（借景）。きょうと修学旅行ナビによると、小堀遠州の作といわれます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/shodenji-p0.jpg",
        width: 1280,
        height: 961,
        alt: "白砂の上の刈りこみと、遠くに見える山",
        caption: "借景の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Shoden_Gokoku-zenji_Shoden-ji_(Kita-ku_Kyoto)_Temple_hdsr_S5_40.jpg",
        },
      },
    },
    {
      title: "獅子の児渡し",
      body: "きょうと修学旅行ナビによると、刈りこみが獅子の親子に見えることから「獅子の児渡し」の庭ともよばれます。龍安寺の石庭は「虎の児渡し」とよばれます。",
      kata: ["niwa"],
    },
    {
      title: "伏見城から来た本堂",
      body: "京都観光Naviによると、本堂（重要文化財）は承応2年に伏見城の御成御殿を移したもので、中の襖絵は狩野山楽の筆です。廊下の天井には、伏見城の板を使ったと伝わる「血天井」があります。",
      kata: ["tatemono", "sakuhin"],
      image: {
        src: "/media/kyoto/shodenji-p2.jpg",
        width: 1280,
        height: 961,
        alt: "白いかべと黒い柱の、大きな屋根の建物",
        caption: "建物",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Shoden_Gokoku-zenji_Shoden-ji_(Kita-ku_Kyoto)_H%C5%8Dj%C5%8D_hdsr_S5_34.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "一条今出川から西賀茂へ",
      body: "京都観光Naviによると、鎌倉時代、東巌慧安が一条今出川に仏殿をかまえ、1282年にいまの地に移りました。ニッポン旅マガジンによると、正式な名前は「正伝護国禅寺」です。",
    },
    {
      title: "本堂の長い旅",
      body: "ニッポン旅マガジンによると、本堂は、もとは豊臣秀吉の聚楽第の一部で、伏見城の御成殿になり、そのあと金地院へ、最後に正伝寺へ移されたと伝えられます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "鎌倉時代に始まる" },
    { key: "文化財", score: 4, why: "重要文化財の本堂、狩野山楽の襖絵" },
    { key: "歴史の舞台", score: 4, why: "伏見城から移されたと伝わる本堂" },
    { key: "技", score: 5, why: "比叡山を借景にした刈りこみの庭" },
    { key: "影響", score: 3, why: "「獅子の児渡し」の庭として知られる" },
  ],
  compare: [
    {
      id: "ryoanji",
      text: "龍安寺の石庭は「虎の児渡し」とよばれます。石と刈りこみ、2つの庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "正伝寺の庭から借景としてながめる山は？",
      choices: ["比叡山", "富士山", "愛宕山", "大文字山"],
      answer: 0,
      reveal: "比叡山。庭の塀の向こうに見えます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "白砂の上に置かれ、「七五三」を表しているものは？",
      choices: ["サツキの刈りこみ", "大きな石", "苔の島", "石灯籠"],
      answer: 0,
      reveal: "サツキの刈りこみ。石を使わずに「七五三」を表しています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本堂は、どこから移されたと伝わる？",
      choices: ["伏見城", "大阪城", "二条城", "安土城"],
      answer: 0,
      reveal: "伏見城。御成御殿を移したものです。",
    },
  ],
  quiz: [
    {
      q: "正伝寺の庭は、俗に何の庭とよばれますか。",
      a: "獅子の児渡しの庭",
      why: "刈りこみが獅子の親子に見える（きょうと修学旅行ナビ）。",
    },
    {
      q: "本堂の襖絵をえがいた絵師はだれですか。",
      a: "狩野山楽",
      why: "京都観光Naviによる。",
    },
    {
      q: "正伝寺を開いた禅僧はだれですか。",
      a: "東巌慧安",
      why: "鎌倉時代（京都観光Navi）。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「正伝寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=327",
    },
    {
      label: "ニッポン旅マガジン「正伝寺」",
      url: "https://tabi-mag.jp/ky0280/",
    },
    {
      label: "きょうと修学旅行ナビ「正伝寺」",
      url: "https://shugakuryoko.kyoto.travel/spot/380/",
    },
    {
      label: "るるぶ&more.「正伝寺」",
      url: "https://rurubu.jp/andmore/spot/80025990",
    },
  ],
  checkedAt: "2026-12-05",
};

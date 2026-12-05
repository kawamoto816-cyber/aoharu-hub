import type { KyotoSpot } from "../types";

// 蓮華寺（京都市左京区上高野八幡町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi（京都市観光協会）の紅葉のページ、るるぶ&more.、京都市交通局「off time」2016年 No.191 で確かめた（2026-12-05）。
// 山号・開山・文化財の指定・名勝の指定は、読んだ資料にないので書かない。「蓮華寺型」の石灯籠、床もみじも資料にないので書かない。
// 庭は「石川丈山作とも伝える」（京都観光Navi）の言い方。狩野探幽は「造営にかかわったと伝わる」（off time）とだけ書き、庭の作者とは書かない。
// 公式サイトは読んでいないので、公式リンクは京都観光Navi にする。拝観料・時間は書かない。

export const RENGEJI: KyotoSpot = {
  id: "rengeji",
  kind: "tera",
  name: "蓮華寺",
  reading: "れんげじ",
  hitokoto:
    "上高野の山すそにある天台宗の寺。江戸時代のはじめに加賀藩の家老が町なかから移して建て直し、石川丈山がつくったとも伝わる池の庭を、書院から眺める。",
  data: [
    ["宗派", "天台宗"],
    [
      "再興",
      "寛文年間（1661〜73年）、加賀藩の家老・今枝近義が洛中から移して建て直した",
    ],
    ["庭", "池泉回遊式。石川丈山の作とも伝わる"],
    ["紅葉", "例年11月中旬〜12月上旬"],
    ["場所", "京都市左京区上高野八幡町"],
  ],
  image: {
    src: "/media/kyoto/rengeji.jpg",
    width: 1024,
    height: 768,
    alt: "緑の木々にかこまれた池に、石がならぶ庭",
    credit: {
      via: "Wikimedia Commons",
      author: "user:KMR",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Garden_Pond_Rengeji_(Kyoto,_Sakyo-ku).jpg",
    },
  },
  official: {
    label: "京都観光Navi「蓮華寺」",
    url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1173",
  },
  tour: [
    {
      src: "/media/kyoto/rengeji-t1.jpg",
      width: 1024,
      height: 768,
      alt: "縁側のそばにある、苔むした石の手水鉢",
      caption: "庭のつくばい",
      credit: {
        via: "Wikimedia Commons",
        author: "user:KMR",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Tsukubai_Rengeji_(Kyoto,_Sakyo-ku).jpg",
      },
    },
  ],
  points: [
    {
      title: "書院から眺める庭",
      body: "書院に座ると、柱と柱のあいだから、池と石組み、石灯籠のある庭が見えます。秋には、苔の緑と紅葉がいっしょに楽しめます。庭を「額縁」の中の絵のように見るつくりです。",
      kata: ["niwa", "tatemono"],
      image: {
        src: "/media/kyoto/rengeji-p0.jpg",
        width: 1024,
        height: 768,
        alt: "柱のあいだから見える、池と石の庭",
        caption: "書院から眺める庭",
        credit: {
          via: "Wikimedia Commons",
          author: "user:KMR",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Garden_of_Rengeji_1_(Sakyo-ku,_Kyoto).jpg",
        },
      },
    },
    {
      title: "池にうかぶ船の石",
      body: "池には「入船の船石」とよばれる石があります。京都市交通局の冊子は、蓮華寺でしか見られない石だと紹介しています。池の中で、船の形をした石をさがしてみましょう。",
      kata: ["niwa"],
    },
    {
      title: "江戸のはじめの文化人",
      body: "寺をつくるときには、詩人の石川丈山や、絵師の狩野探幽など、江戸時代のはじめの文化人がかかわったと伝わります。山門は、建てたころの姿を残しているといいます。",
      kata: ["tatemono", "ricchi"],
    },
  ],
  stories: [
    {
      title: "町なかから山すそへ",
      body: "蓮華寺は、もとは洛中（京都の町なか）にありました。江戸時代のはじめの寛文年間に、加賀藩の家老・今枝近義が、いまの上高野に移して建て直しました。",
    },
    {
      title: "高野川を見おろす道",
      body: "京都市の景観の資料は、谷あいの道を高野川の流れを見おろしながら進むと、蓮華寺が見えてくると書いています。寺のまわりの上高野の古い集落もあわせて歩いてみましょう。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "江戸時代のはじめ（寛文年間）に再興" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 3, why: "加賀藩の家老と江戸はじめの文化人" },
    { key: "技", score: 4, why: "書院から眺める池泉の庭と船石" },
    { key: "影響", score: 2, why: "静かな山すその寺" },
  ],
  compare: [
    {
      id: "shisendo",
      text: "詩仙堂は、石川丈山が自分で住んだところです。丈山の作とも伝わる蓮華寺の庭と、くらべてみましょう。",
    },
    {
      id: "jissoin",
      text: "岩倉の実相院も、書院から紅葉の庭を眺める寺です。2つの寺の「庭の見せ方」を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "書院から庭を見よう。池の中で、船の形をした石を見つけた？",
      choices: ["見つけた", "見つからなかった"],
      answer: 0,
      reveal: "「入船の船石」。蓮華寺でしか見られない石と紹介されています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。蓮華寺を上高野に移して建て直したのは、どこの藩の家老？",
      choices: ["加賀藩", "薩摩藩", "長州藩", "仙台藩"],
      answer: 0,
      reveal: "加賀藩の家老・今枝近義。寛文年間（1661〜73年）のことです。",
    },
    {
      id: "m3",
      kind: "find",
      task: "庭のつくりを見よう。池のまわりを歩いて楽しむ庭を何という？",
      choices: ["池泉回遊式", "枯山水", "坪庭", "露地"],
      answer: 0,
      reveal: "池泉回遊式。石川丈山の作とも伝わります。",
    },
  ],
  quiz: [
    {
      q: "蓮華寺の庭をつくったと伝わる江戸時代の文化人はだれですか。",
      a: "石川丈山",
      why: "詩仙堂をつくった人。",
    },
    {
      q: "蓮華寺を上高野に移して建て直したのはだれですか。",
      a: "加賀藩の家老・今枝近義",
      why: "江戸時代のはじめの寛文年間。",
    },
    {
      q: "蓮華寺の池にある、ここでしか見られない石は何ですか。",
      a: "入船の船石",
      why: "京都市交通局の冊子が紹介している。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「蓮華寺」（紅葉）",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1173",
    },
    {
      label: "るるぶ&more.「蓮華寺」",
      url: "https://rurubu.jp/andmore/spot/80026163/",
    },
    {
      label: "京都市交通局「off time」2016年 No.191",
      url: "https://www.city.kyoto.lg.jp/kotsu/cmsfiles/contents/0000078/78335/off-9-s.pdf",
    },
    {
      label: "京都市「修学院離宮周辺」の景観の資料",
      url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000339/339942/16_syuugakuinrikyu.pdf",
    },
  ],
  checkedAt: "2026-12-05",
};

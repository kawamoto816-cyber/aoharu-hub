import type { KyotoSpot } from "../types";

// 芳春院（大徳寺の塔頭。京都市北区紫野大徳寺町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「芳春院」で確かめた（2026-12-05）。資料が1つなので、本文に出典名をつける。
// ニッポン旅マガジンによると境内は撮影禁止なので、写真は門と外の道・塀だけにする。料金・時間は書かない。

export const HOSHUNIN: KyotoSpot = {
  id: "hoshunin",
  kind: "tera",
  name: "芳春院",
  reading: "ほうしゅんいん",
  hitokoto:
    "大徳寺の塔頭（境内の小さな寺）。加賀藩の前田利家の妻・松子（芳春院）が1608年に建てた、前田家の菩提寺。池に建つ楼閣「呑湖閣」は「京の四閣」のひとつとされる。",
  data: [
    ["始まり", "1608年、前田利家の妻・松子（芳春院）が建てる"],
    ["開いた僧", "玉室宗珀"],
    ["見どころ", "呑湖閣と飽雲池の庭（例年、春と秋に特別公開）"],
    ["場所", "京都市北区紫野大徳寺町"],
  ],
  image: {
    src: "/media/kyoto/hoshunin.jpg",
    width: 1280,
    height: 1098,
    alt: "瓦屋根の門と、芳春院ときざまれた石の標",
    credit: {
      via: "Wikimedia Commons",
      author: "＋－",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:DaitokujiHosyunin.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「芳春院」",
    url: "https://tabi-mag.jp/ky0403/",
  },
  tour: [
    {
      src: "/media/kyoto/hoshunin-t1.jpg",
      width: 1280,
      height: 889,
      alt: "紅葉にかこまれた石だたみの参道",
      caption: "参道の紅葉",
      credit: {
        via: "Wikimedia Commons",
        author: "KimonBerlin",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_2008-11-20_(3104900017).jpg",
      },
    },
    {
      src: "/media/kyoto/hoshunin-t2.jpg",
      width: 1280,
      height: 720,
      alt: "瓦を重ねてつくった土の塀",
      caption: "塀",
      credit: {
        via: "Wikimedia Commons",
        author: "Ka23 13",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_20190104_121340.jpg",
      },
    },
  ],
  points: [
    {
      title: "京の四閣「呑湖閣」",
      body: "ニッポン旅マガジンによると、池の中に建つ2階建ての楼閣「呑湖閣」は、金閣・銀閣・西本願寺の飛雲閣とともに「京の四閣」にかぞえられます。「呑湖」は、比叡山の向こうの琵琶湖を飲む、という意味です。いまの建物は1804年に建てなおされたものです。",
      kata: ["tatemono"],
    },
    {
      title: "飽雲池の庭",
      body: "ニッポン旅マガジンによると、方丈のうしろの庭は、1617年につくられた飽雲池を中心にした庭で、小堀遠州の作と伝わります。池には打月橋がかかり、呑湖閣とつながっています。",
      kata: ["niwa"],
    },
    {
      title: "前田家の霊屋",
      body: "ニッポン旅マガジンによると、芳春院は加賀藩主・前田家の菩提寺で、境内には松子、長男の前田利長、2代藩主の前田利常などの霊屋があります。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "芳春院という名前",
      body: "ニッポン旅マガジンによると、1599年に前田利家がなくなると、妻の松子は出家して「芳春院」と名のりました。寺の名前は、この松子の名からとられています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1608年に始まる" },
    { key: "文化財", score: 3, why: "京の四閣のひとつ、呑湖閣" },
    {
      key: "歴史の舞台",
      score: 5,
      why: "前田利家の妻・松子が建てた前田家の菩提寺",
    },
    { key: "技", score: 4, why: "池に建つ2階建ての楼閣" },
    { key: "影響", score: 3, why: "加賀藩の前田家とのつながり" },
  ],
  compare: [
    {
      id: "kinkakuji",
      text: "金閣も「京の四閣」のひとつです。池に建つ楼閣どうしを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "芳春院を建てたのはだれ？",
      choices: [
        "前田利家の妻・松子",
        "豊臣秀吉の妻・ねね",
        "徳川家康",
        "細川ガラシャ",
      ],
      answer: 0,
      reveal: "前田利家の妻・松子（芳春院）です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "「京の四閣」にふくまれないのはどれ？",
      choices: ["清水の舞台", "金閣", "銀閣", "飛雲閣"],
      answer: 0,
      reveal: "清水の舞台。四閣は金閣・銀閣・飛雲閣・呑湖閣です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「呑湖閣」の「湖」は、どの湖のこと？",
      choices: ["琵琶湖", "芦ノ湖", "諏訪湖", "宍道湖"],
      answer: 0,
      reveal: "琵琶湖。比叡山の向こうの琵琶湖を飲む、という意味です。",
    },
  ],
  quiz: [
    {
      q: "芳春院の庭の池の名前は何ですか。",
      a: "飽雲池",
      why: "1617年につくられ、小堀遠州の作と伝わる。",
    },
    {
      q: "芳春院は、どの大名家の菩提寺ですか。",
      a: "加賀藩の前田家",
      why: "ニッポン旅マガジンによる。",
    },
    {
      q: "呑湖閣は、いつ建てなおされましたか。",
      a: "1804年",
      why: "ニッポン旅マガジンによる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「芳春院」",
      url: "https://tabi-mag.jp/ky0403/",
    },
  ],
  checkedAt: "2026-12-05",
};

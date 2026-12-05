import type { KyotoSpot } from "../types";

// 興聖寺（京都府宇治市宇治山田）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 公式サイトのURLは、読んだ資料からは確かめられなかったので、JTB総合研究所「観光資源」のページを入口にする。
// 事実は、JTB総合研究所「観光資源 興聖寺」、ニッポン旅マガジン「興聖寺」、宇治市観光協会などの2022年のお知らせ（@Press）で確かめた（2026-12-05）。
// いまの場所に建て直した年は、JTB「1645年」、旅マガジン「1648年」でちがうので、「江戸時代のはじめ」と書き、両方を出す。建て直した人の名前は表記がゆれるので「淀藩の初代藩主」とだけ書く。
// 血天井は、JTB「伏見城の遺構」、旅マガジン「ともいわれる」なので「伝わる」と書く。法堂はふだん公開されていない（@Press、2022年）。
// 「京都人の密かな愉しみ」番外編のロケ地一覧（興聖寺・琴坂・朝霧橋）からリンクする。料金・時間は書かない。

export const KOSHOJI: KyotoSpot = {
  id: "koshoji",
  kind: "tera",
  name: "興聖寺",
  reading: "こうしょうじ",
  formal: "仏徳山 興聖寺",
  hitokoto:
    "道元が開いた、日本で最初の曹洞宗の寺。宇治の山すそにあり、山門へつづく坂「琴坂」は、桜と紅葉の名所として知られる。",
  data: [
    ["宗派", "曹洞宗"],
    ["始まり", "1236年（嘉禎2年）、道元が深草（いまの伏見区）に開いた"],
    [
      "いまの場所へ",
      "江戸時代のはじめ（1645年とも1648年とも）、宇治に建て直された",
    ],
    ["琴坂", "山門へつづく約200mの参道。京都府の名勝"],
    ["場所", "京都府宇治市宇治山田"],
  ],
  image: {
    src: "/media/kyoto/koshoji.jpg",
    width: 1280,
    height: 852,
    alt: "紅葉の山を背に立つ、白いかべの竜宮造の山門",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Koshoji_Uji_Kyoto05n4592.jpg",
    },
  },
  official: {
    label: "JTB総合研究所「観光資源 興聖寺」",
    url: "https://www.gltjp.com/ja/directory/item/14548/",
  },
  tour: [
    {
      src: "/media/kyoto/koshoji-t1.jpg",
      width: 1280,
      height: 852,
      alt: "岩と松がならぶ庭と、その奥の建物",
      caption: "境内の庭と建物",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Koshoji_Uji_Kyoto10n4592.jpg",
      },
    },
    {
      src: "/media/kyoto/koshoji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "屋根のある門の先につづく、石垣の道",
      caption: "境内へつづく道の門",
      credit: {
        via: "Wikimedia Commons",
        author: "Motokoka",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Yakuimon_gate,_K%C5%8Dsh%C5%8D-ji_01.jpg",
      },
    },
  ],
  points: [
    {
      title: "琴の音が聞こえる坂",
      body: "山門へつづく約200mのゆるやかな坂は「琴坂」とよばれます。坂のそばを流れる小川の音が、琴の音のように聞こえたことからついた名前だといいます。春は桜、秋は紅葉の名所で、京都府の名勝です。",
      kata: ["ricchi", "niwa"],
      image: {
        src: "/media/kyoto/koshoji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "石垣と木々にはさまれた、ゆるやかな坂道",
        caption: "琴坂",
        credit: {
          via: "Wikimedia Commons",
          author: "Motokoka",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Koto-saka_slope_to_K%C5%8Dsh%C5%8D-ji_01.jpg",
        },
      },
    },
    {
      title: "竜宮造の山門",
      body: "坂の上には、白いかべの上に建物をのせた「竜宮造」の山門が立っています。旅マガジンは「白亜の楼門」とよんでいます。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/koshoji-p1.jpg",
        width: 1280,
        height: 960,
        alt: "石段の上の、白いかべの竜宮造の山門",
        caption: "竜宮造の山門",
        credit: {
          via: "Wikimedia Commons",
          author: "Motokoka",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Sanmon_gate,_K%C5%8Dsh%C5%8D-ji_01.jpg",
        },
      },
    },
    {
      title: "宇治川の水を引いた庭",
      body: "大書院からは、宇治川の水を引いてつくった池のある庭をながめられます。この庭も京都府の名勝です。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "深草から宇治へ",
      body: "道元は1236年、いまの京都市伏見区深草で、この寺を開きました。旅マガジンによると、道元が1243年に越前（いまの福井県）へうつったあと寺はおとろえ、応仁の乱であれました。江戸時代のはじめ、淀藩の初代藩主が宇治のいまの場所に建て直しました。",
    },
    {
      title: "伏見城から来たと伝わる天井",
      body: "法堂（本堂）の天井は、伏見城の床板を使った「血天井」と伝わります。法堂には、歩くと鳥の声のような音がする鶯張りのろう下もあります。",
    },
    {
      title: "源氏物語の観音",
      body: "境内には、『源氏物語』宇治十帖の「手習」の巻にゆかりがあるとされる「手習観音」がまつられています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1236年に道元が開いた" },
    { key: "文化財", score: 3, why: "琴坂と庭が京都府の名勝" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "日本で最初の曹洞宗の寺。伏見城の床板と伝わる天井",
    },
    { key: "技", score: 3, why: "竜宮造の山門、宇治川の水を引いた庭" },
    { key: "影響", score: 4, why: "曹洞宗が日本で始まった寺" },
  ],
  compare: [
    {
      id: "genkoan",
      text: "源光庵も曹洞宗の寺で、伏見城の床板と伝わる血天井があります。2つの寺の天井の言い伝えを比べましょう。",
    },
    {
      id: "byodoin",
      text: "平等院も宇治にある寺です。同じ宇治の、平安時代の寺と、鎌倉時代に始まった禅の寺を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "山門へつづく坂を歩こう。この坂は何とよばれる？",
      choices: ["琴坂", "三年坂", "二寧坂", "花見小路"],
      answer: 0,
      reveal:
        "琴坂。小川の音が琴の音のように聞こえたことから名がついたといいます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "坂の上の山門を見よう。どんな形？",
      choices: [
        "白いかべの上に建物がのった竜宮造",
        "朱ぬりの二重の門",
        "わらぶき屋根の門",
        "石の鳥居",
      ],
      answer: 0,
      reveal: "竜宮造。白いかべの上に建物をのせた形です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この寺を開いた僧はだれ？",
      choices: ["道元", "栄西", "親鸞", "隠元"],
      answer: 0,
      reveal: "道元。日本で最初の曹洞宗の寺です。",
    },
  ],
  quiz: [
    {
      q: "興聖寺は、何という宗派の寺ですか。",
      a: "曹洞宗",
      why: "道元が開いた、日本で最初の曹洞宗の寺。",
    },
    {
      q: "興聖寺の山門へつづく、名勝の坂は何ですか。",
      a: "琴坂",
      why: "小川の音が琴の音のように聞こえたことから名がついたという。",
    },
    {
      q: "興聖寺が最初に開かれたのは、いまの京都市のどこですか。",
      a: "伏見区深草",
      why: "1236年。江戸時代のはじめに宇治へ建て直された。",
    },
  ],
  sources: [
    {
      label: "JTB総合研究所「観光資源 興聖寺」",
      url: "https://www.gltjp.com/ja/directory/item/14548/",
    },
    {
      label: "ニッポン旅マガジン「興聖寺」",
      url: "https://tabi-mag.jp/ky0161/",
    },
    {
      label:
        "@Press「曹洞宗初開道場 仏徳山 興聖寺」寺宝公開のお知らせ（2022年）",
      url: "https://www.atpress.ne.jp/news/307825",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { KyotoSpot } from "../types";

// 雲龍院（泉涌寺の別院。京都市東山区泉涌寺山内町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「雲龍院」、京都観光Navi（雲龍院の特別拝観の案内、2026年）、トラベルjp（泉涌寺周辺の記事、2015年）で確かめた（2026-12-05）。
// 本尊・「色紙の窓」・写仏は読んだ資料にないので書かない。4つの障子窓は京都観光Naviの言い方で書く。
// 竹巌聖皐の名は京都観光Naviだけ、本堂の名「龍華殿」と窓の意味はトラベルjpだけなので、出典名をつける。料金・時間は書かない。

export const UNRYUIN: KyotoSpot = {
  id: "unryuin",
  kind: "tera",
  name: "雲龍院",
  reading: "うんりゅういん",
  hitokoto:
    "皇室の菩提所・泉涌寺の別院。南北朝時代の1372年、後光厳天皇の願いでひらかれた。書院には、四角い「迷いの窓」と丸い「悟りの窓」がならぶ。",
  data: [
    ["始まり", "1372年、後光厳天皇の願い（勅願）でひらかれる"],
    ["寺の格", "泉涌寺の別院で、「別格本山」という高い格をもつ"],
    ["重要文化財", "本堂（江戸時代のはじめ、寛永年間の再建）"],
    ["場所", "京都市東山区泉涌寺山内町"],
  ],
  image: {
    src: "/media/kyoto/unryuin.jpg",
    width: 1280,
    height: 852,
    alt: "参道の先に建つ大きな屋根のお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Unryuin_Kyoto15n4592.jpg",
    },
  },
  official: {
    label: "御寺泉涌寺別院 雲龍院",
    url: "https://www.unryuin.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/unryuin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "石段の上の門",
      caption: "門",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Unryuin_Kyoto02n4500.jpg",
      },
    },
    {
      src: "/media/kyoto/unryuin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "白い塀の前の庭と石の塔",
      caption: "境内の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Unryuin_Kyoto10n4380.jpg",
      },
    },
    {
      src: "/media/kyoto/unryuin-t3.jpg",
      width: 1280,
      height: 852,
      alt: "瓦屋根の門と石段",
      caption: "境内の建物",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Unryuin_Kyoto01n4592.jpg",
      },
    },
  ],
  points: [
    {
      title: "迷いの窓と悟りの窓",
      body: "書院の「悟りの間」には、四角い「迷いの窓」と、丸い「悟りの窓」があります。トラベルjpによると、四角い窓は人生の苦しみ（生老病死、四苦八苦）を、丸い窓は禅の悟りの心をあらわします。ニッポン旅マガジンによると、京都でこの2つの窓が両方あるのは、雲龍院と鷹峯の源光庵だけです。",
      kata: ["tatemono"],
    },
    {
      title: "4つの障子窓",
      body: "京都観光Naviによると、「蓮華の間」には4つの障子窓があり、のぞくと、それぞれ椿・灯籠・紅葉・松が見えます。同じ部屋から、4つのちがう景色を楽しめます。",
      kata: ["tatemono", "niwa"],
    },
    {
      title: "菊の紋の砂もよう",
      body: "ニッポン旅マガジンによると、方丈・書院から見る枯山水の庭の砂もようは、皇室の菊の紋をかたどっています。2つの庭石は、方広寺の大仏殿の礎石だったと伝わり、石灯籠は徳川慶喜が寄進したものです。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "北朝の天皇の位牌",
      body: "ニッポン旅マガジンによると、霊明殿には、北朝の歴代天皇の位牌がまつられています。皇室とのゆかりが深いことから、泉涌寺の境内にある寺ながら「別格本山」という高い格をあたえられています。",
    },
    {
      title: "ひと文字ずつ写経",
      body: "トラベルjpによると、本堂（龍華殿）では、ひと文字ずつ心をこめてお経を書きうつす写経を体験できます。京都観光Naviによると、寺をひらいたのは竹巌聖皐という僧です。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1372年に始まる" },
    { key: "文化財", score: 4, why: "本堂が国の重要文化財" },
    { key: "歴史の舞台", score: 4, why: "後光厳天皇の勅願、北朝の天皇の位牌" },
    { key: "技", score: 4, why: "窓と庭で景色を見せる工夫" },
    { key: "影響", score: 3, why: "写経を体験できる" },
  ],
  compare: [
    {
      id: "kaikoji",
      text: "戒光寺も、泉涌寺の境内にある寺です。2つの寺の見どころを比べましょう。",
    },
    {
      id: "genkoan",
      text: "源光庵にも、迷いの窓と悟りの窓があります。2つの寺の窓を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "「悟りの窓」はどんな形？",
      choices: ["丸", "四角", "三角", "ひし形"],
      answer: 0,
      reveal: "丸。四角いほうは「迷いの窓」です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "雲龍院をひらくよう願った天皇はだれ？",
      choices: ["後光厳天皇", "後水尾天皇", "桓武天皇", "明治天皇"],
      answer: 0,
      reveal: "後光厳天皇。1372年のことです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "庭の砂もようは、何をかたどっている？",
      choices: ["菊の紋", "波", "龍", "雲"],
      answer: 0,
      reveal: "菊の紋。皇室の紋です。",
    },
  ],
  quiz: [
    {
      q: "雲龍院は、どの大きな寺の別院ですか。",
      a: "泉涌寺",
      why: "皇室の菩提所で「御寺」とよばれる。",
    },
    {
      q: "京都で、迷いの窓と悟りの窓が両方あるもう1つの寺はどこですか。",
      a: "源光庵（鷹峯）",
      why: "ニッポン旅マガジンによる。",
    },
    {
      q: "雲龍院の霊明殿には、何がまつられていますか。",
      a: "北朝の歴代天皇の位牌",
      why: "ニッポン旅マガジンによる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「雲龍院」",
      url: "https://tabi-mag.jp/ky0655/",
    },
    {
      label: "京都観光Navi「雲龍院 特別拝観」（2026年）",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4064",
    },
    {
      label: "トラベルjp「泉涌寺周辺」（2015年）",
      url: "https://www.travel.co.jp/guide/article/11884/",
    },
  ],
  checkedAt: "2026-12-05",
};

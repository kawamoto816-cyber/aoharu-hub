import type { KyotoSpot } from "../types";

// 大報恩寺（千本釈迦堂。京都市上京区）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、文化遺産オンライン「大報恩寺本堂（千本釈迦堂）」と観光庁 多言語解説文「大報恩寺（千本釈迦堂）」（R2-01424）で確かめた（2026-12-05）。
// 公式サイトとされていた daihoonji.com は売りに出されたドメインになっていたので、公式リンクは文化遺産オンラインにする。
// 「最古」は、文化遺産オンラインの「京都市街中にある最古の建築」の言い方で書く。開創は「用明天皇の開創と伝える」「のち義空によって中興」のとおり。
// 応仁の乱の刀傷、本尊・霊宝殿の仏像、大根焚きは、確かめた2つの資料にないので書かない。おかめの話は伝説として書く。拝観料・時間は書かない。

export const DAIHOONJI: KyotoSpot = {
  id: "daihoonji",
  kind: "tera",
  name: "大報恩寺",
  reading: "だいほうおんじ",
  hitokoto:
    "1227年に建てられた本堂が、何度もの戦火をくぐりぬけて残った真言宗の寺。京都の町なかでいちばん古い建物とされる国宝の本堂と、「おかめ」の伝説で知られる。",
  data: [
    ["よび名", "千本釈迦堂"],
    ["宗派", "真言宗"],
    ["始まり", "用明天皇が開いたと伝わり、のちに義空が中興した"],
    ["本堂", "1227年（安貞元年）。国宝（1952年指定）"],
    ["本堂の形", "入母屋造・檜皮葺き。桁行5間・梁間6間"],
    ["場所", "京都市上京区"],
  ],
  image: {
    src: "/media/kyoto/daihoonji.jpg",
    width: 1280,
    height: 853,
    alt: "檜皮ぶきの大きな屋根をもつ、木造の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Daih%C5%8Don-ji_Hondo_37.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「大報恩寺本堂（千本釈迦堂）」",
    url: "https://online.bunka.go.jp/heritages/detail/146811",
  },
  tour: [
    {
      src: "/media/kyoto/daihoonji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "灯籠がならぶ石だたみの参道のおくに、お堂が見える",
      caption: "参道",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Daih%C5%8Don-ji_Sando_25.jpg",
      },
    },
    {
      src: "/media/kyoto/daihoonji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "瓦屋根の小さなお堂。前に灯籠と赤い柱が立つ",
      caption: "境内のお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Daih%C5%8Don-ji_b%C3%A2timent_27.jpg",
      },
    },
  ],
  points: [
    {
      title: "棟木に書かれた年",
      body: "本堂がいつ建てられたかは、屋根をささえる棟木に墨で書かれた文字（墨書銘）からわかります。そこには安貞元年、つまり1227年と書かれていました。建物そのものが、自分の生まれた年を教えてくれているのです。",
      kata: ["tatemono"],
    },
    {
      title: "町なかで最古の建物",
      body: "本堂は「京都市街中にある最古の建築」とされ、国宝に指定されています。京都の町は何度も戦火にあいましたが、この本堂はそれをまぬがれました。文化遺産オンラインは、それを「奇跡的」と書いています。",
      kata: ["tatemono", "ricchi"],
    },
    {
      title: "おかめの像",
      body: "境内には、おかめの像や人形がたくさんあります。結婚や家庭円満をねがう人が訪れ、建物を建てる工事の前にお参りする人も多いといいます。下の「おかめの伝説」を読んでから見てみましょう。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/daihoonji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "着物すがたの、ふっくらした顔のおかめの人形",
        caption: "境内のおかめの人形",
        credit: {
          via: "Wikimedia Commons",
          author: "＋－",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%8D%83%E6%9C%AC%E9%87%88%E8%BF%A6%E5%A0%82%E3%81%AE%E3%81%8A%E3%81%8B%E3%82%81%E4%BA%BA%E5%BD%A2.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "おかめの伝説",
      body: "本堂を建てるとき、棟梁がまちがえて柱を短く切ってしまいました。妻のおかめは、ほかの柱もすべて同じ長さにそろえ、枡組（柱の上で屋根をささえる木の組み物）で高さをおぎなう案を出しました。本堂は期限までに完成しました。伝説では、おかめはそのあと、夫の名誉を守るために亡くなったと伝えられ、のちに境内にまつられました。",
    },
    {
      title: "何度も直して残した",
      body: "本堂は、1290年ごろの屋根の葺きかえから始まり、室町時代から江戸時代にかけても何度も修理されてきました。1954年（昭和29年）の修理で、屋根の中の骨組みまで、建てられたころの形にもどされました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "本堂は1227年。町なかで最古の建物とされる" },
    { key: "文化財", score: 5, why: "本堂は国宝" },
    { key: "歴史の舞台", score: 3, why: "何度もの戦火をまぬがれた" },
    { key: "技", score: 4, why: "棟木の墨書銘と、枡組で高さをおぎなう伝説" },
    {
      key: "影響",
      score: 3,
      why: "おかめの伝説が、建築にたずさわる人の信仰を集める",
    },
  ],
  compare: [
    {
      id: "sanjusangendo",
      text: "三十三間堂の本堂も、鎌倉時代（1266年）に建てられた国宝です。40年ほど古い大報恩寺の本堂と、大きさや形を比べましょう。",
    },
    {
      id: "kitanotenmangu",
      text: "北野天満宮も同じ上京区にあります。寺と神社の建物のちがいを、歩いて比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本堂の屋根を見よう。屋根の形は？",
      choices: ["入母屋造", "切妻造", "宝形造", "寄棟造"],
      answer: 0,
      reveal:
        "入母屋造。上は2方向に流れ、下は4方向に流れる形の屋根で、檜の皮でふいています（檜皮葺き）。",
    },
    {
      id: "m2",
      kind: "find",
      task: "境内で、おかめの像や人形をさがそう。どんなねがいで、人はお参りする？",
      choices: ["結婚や家庭円満", "合格祈願", "商売はんじょう", "旅の安全"],
      answer: 0,
      reveal:
        "結婚や家庭円満。建物を建てる工事の前にお参りする人も多いといいます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本堂が建てられた年は、何に書いてあった？",
      choices: ["棟木の墨書銘", "山門の額", "古い地図", "鐘の銘"],
      answer: 0,
      reveal: "棟木の墨書銘。安貞元年（1227年）と書かれていました。",
    },
  ],
  quiz: [
    {
      q: "大報恩寺の本堂が建てられたのは何年ですか。",
      a: "1227年（安貞元年）",
      why: "棟木の墨書銘からわかる。国宝。",
    },
    {
      q: "大報恩寺の本堂は、京都の町なかでどんな建物とされていますか。",
      a: "いちばん古い建物",
      why: "何度もの戦火をまぬがれた。",
    },
    {
      q: "おかめの伝説で、おかめが出した案は何ですか。",
      a: "柱をすべて同じ長さにそろえ、枡組で高さをおぎなう",
      why: "棟梁が柱を短く切ってしまったため。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「大報恩寺本堂（千本釈迦堂）」",
      url: "https://online.bunka.go.jp/heritages/detail/146811",
    },
    {
      label: "観光庁 多言語解説文データベース「大報恩寺（千本釈迦堂）」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01424.html",
    },
  ],
  checkedAt: "2026-12-05",
};

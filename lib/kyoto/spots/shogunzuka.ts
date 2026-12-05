import type { KyotoSpot } from "../types";

// 将軍塚青龍殿（青蓮院門跡の飛地境内。京都東山の山頂。住所は京都市山科区厨子奥花鳥町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、将軍塚青龍殿 公式サイト（将軍塚・青龍殿・大舞台・青不動・庭園・拝観アクセス）と青蓮院門跡 公式サイトで確かめた（2026-12-05）。
// 将軍像を埋めた話は、公式の「伝えられています」のとおり伝説として書く。青不動の公開の期間は資料にないので書かない（ふだんは複製を拝む）。
// 大舞台の「ガラスの茶室」は現代の作品なので、写真も説明も使わない。拝観料・時間は書かない。
// 「京都人の密かな愉しみ」番外編のロケ地一覧からリンクする。

export const SHOGUNZUKA: KyotoSpot = {
  id: "shogunzuka",
  kind: "tera",
  name: "将軍塚青龍殿",
  reading: "しょうぐんづかせいりゅうでん",
  hitokoto:
    "桓武天皇がここから都を見下ろして平安京を決めたと伝わる、東山の山頂。青蓮院門跡の飛地境内で、清水寺の舞台の4.6倍の大舞台から京都の町を一望できる。",
  data: [
    ["寺", "青蓮院門跡の飛地境内"],
    ["将軍塚", "平安京の守りに、将軍の像を埋めたと伝わる塚（約20m四方）"],
    [
      "青龍殿",
      "2014年（平成26年）完成。大正時代の武道場を移した木造の大きなお堂",
    ],
    ["国宝", "青不動（青不動明王二童子像）を奥殿にまつる"],
    ["大舞台", "清水寺の舞台の4.6倍（延べ面積1046㎡）"],
    ["場所", "京都東山の山頂（住所は京都市山科区）"],
  ],
  image: {
    src: "/media/kyoto/shogunzuka.jpg",
    width: 1280,
    height: 960,
    alt: "山の上に立つ、大きな瓦屋根の木造のお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "tanohei",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E9%9D%92%E9%BE%8D%E6%AE%BF.JPG",
    },
  },
  official: {
    label: "将軍塚青龍殿 公式サイト（拝観の案内はこちら）",
    url: "https://www.shogunzuka.com/",
  },
  points: [
    {
      title: "都をきめた場所",
      body: "公式サイトによると、桓武天皇は都をさだめるとき、和気清麻呂とここに登り、この地を都にすることを決めたとされます。将軍塚は、京都の中心の四条通の真上にあたります。",
      kata: ["ricchi"],
    },
    {
      title: "清水の舞台の4.6倍",
      body: "青龍殿には、木でつくった大舞台があります。広さは清水寺の舞台の4.6倍。目の下に京都の町が広がり、西の展望台からは大阪のビルまで見えることもあります。",
      kata: ["tatemono", "ricchi"],
      image: {
        src: "/media/kyoto/shogunzuka-p1.jpg",
        width: 1024,
        height: 768,
        alt: "山の上から見下ろした、京都の町並みと遠くの山々",
        caption: "将軍塚から見た京都の町",
        credit: {
          via: "Wikimedia Commons",
          author: "Nryate",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kyoto_Skylines_from_Sh%C5%8Dren-in01.jpg",
        },
      },
    },
    {
      title: "国宝の青不動",
      body: "青龍殿には、国宝「青不動明王二童子像」がまつられています。体の色が青黒いことから「青不動」とよばれる、平安時代中期の絵です。本物は奥殿に安置し、手前の精巧な複製を拝みます。",
      kata: ["butsuzo", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "土の将軍",
      body: "794年に平安京づくりが始まったとき、都を守るために、高さ約2.5mの将軍の像を土でつくり、よろいかぶとを着せ、鉄の弓矢と太刀を持たせて塚に埋めたと伝えられています。国に大事があると塚が鳴りひびいたという伝説も、『源平盛衰記』や『太平記』に残っています。",
      image: {
        src: "/media/kyoto/shogunzuka-s0.jpg",
        width: 1280,
        height: 960,
        alt: "石でかこまれた、芝生の丸い塚",
        caption: "将軍塚",
        credit: {
          via: "Wikimedia Commons",
          author: "tanohei",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%B0%86%E8%BB%8D%E5%A1%9A.JPG",
        },
      },
    },
    {
      title: "武道場から山頂のお堂へ",
      body: "青龍殿のもとの建物は、1915年に北野天満宮の前に建てられた武道場（武徳殿）です。のちに京都府の警察の道場「平安道場」になりましたが、取りこわしが決まりました。青蓮院がそれを山頂に移して建て直し、2014年に青龍殿として完成しました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "平安京づくりのころの伝説がのこる" },
    { key: "文化財", score: 5, why: "国宝・青不動をまつる" },
    { key: "歴史の舞台", score: 5, why: "桓武天皇が都を決めたと伝わる場所" },
    { key: "技", score: 4, why: "大正の木造建築を山頂に移した青龍殿" },
    { key: "影響", score: 4, why: "京都の町を一望する大舞台" },
  ],
  compare: [
    {
      id: "shorenin",
      text: "将軍塚青龍殿は、青蓮院門跡の飛地境内です。ふもとの青蓮院から、東山トレイルの山道を歩いて約30〜40分。2つをセットでめぐりましょう。",
    },
    {
      id: "kiyomizudera",
      text: "大舞台の広さは、清水寺の舞台の4.6倍。2つの舞台からの眺めを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "大舞台に立とう。清水寺の舞台と比べて、広さは何倍？",
      choices: ["4.6倍", "2倍", "10倍", "同じ"],
      answer: 0,
      reveal: "4.6倍（延べ面積1046㎡）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。将軍塚に埋められたと伝わるものは？",
      choices: ["将軍の像", "天皇の刀", "お経", "鏡"],
      answer: 0,
      reveal:
        "土でつくった、高さ約2.5mの将軍の像。よろいかぶとを着せて埋めたと伝わります。",
    },
    {
      id: "m3",
      kind: "find",
      task: "青龍殿にまつられる国宝の仏画を見よう（複製）。何とよばれる？",
      choices: ["青不動", "赤不動", "黄不動", "白不動"],
      answer: 0,
      reveal: "青不動。体の色が青黒いことからそうよばれます。",
    },
  ],
  quiz: [
    {
      q: "将軍塚から都を見下ろして、平安京を決めたと伝わる天皇はだれですか。",
      a: "桓武天皇",
      why: "和気清麻呂とともに登ったとされる。",
    },
    {
      q: "青龍殿にまつられる国宝の仏画は何ですか。",
      a: "青不動（青不動明王二童子像）",
      why: "平安時代中期の絵。ふだんは複製を拝む。",
    },
    {
      q: "青龍殿のもとの建物は、何でしたか。",
      a: "大正時代の武道場（武徳殿）",
      why: "北野天満宮の前にあった。2014年に山頂に移した。",
    },
  ],
  sources: [
    {
      label: "将軍塚青龍殿 公式サイト「将軍塚」",
      url: "https://www.shogunzuka.com/shogunzuka.html",
    },
    {
      label: "将軍塚青龍殿 公式サイト「青龍殿」",
      url: "https://www.shogunzuka.com/seiryuden.html",
    },
    {
      label: "将軍塚青龍殿 公式サイト「大舞台」",
      url: "https://www.shogunzuka.com/obutai.html",
    },
    {
      label: "将軍塚青龍殿 公式サイト「青不動」",
      url: "https://www.shogunzuka.com/aofudou.html",
    },
    { label: "青蓮院門跡 公式サイト", url: "https://www.shorenin.com/" },
  ],
  checkedAt: "2026-12-05",
};

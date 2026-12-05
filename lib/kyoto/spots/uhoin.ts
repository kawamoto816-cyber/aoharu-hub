import type { KyotoSpot } from "../types";

// 雨宝院（北向山。西陣聖天。京都市上京区聖天町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、雨宝院 公式サイト（トップ・「見どころ」・「年中行事」）と観光庁 多言語解説文「雨宝院（西陣聖天宮）」（R2-01429）で確かめた（2026-12-05）。
// 開いた年は公式「821年（弘仁12年）」、観光庁「812年」で食いちがうので、年は書かず「平安時代のはじめ、空海が開いたと伝わる」と書く。
// 「西陣聖天」のよび名の由来、「歓喜桜」、桜の例年の時期は資料にないので書かない（御衣黄だけ）。本尊は秘仏で見られない。
// 「京都人の密かな愉しみ」番外編のロケ地一覧からリンクする。拝観料・時間は書かない。公式は桜の開花の問い合わせを受けていない。

export const UHOIN: KyotoSpot = {
  id: "uhoin",
  kind: "tera",
  name: "雨宝院",
  reading: "うほういん",
  formal: "北向山 雨宝院（大聖歓喜寺）",
  hitokoto:
    "「西陣聖天」とよばれ、西陣の織物や染めの職人が信仰してきた小さな寺。井戸の水は染め物によく染まるといわれ、春にはみどり色の桜「御衣黄」がさく。",
  data: [
    ["よび名", "西陣聖天（にしじんしょうてん）"],
    ["宗派", "真言宗泉涌寺派"],
    ["始まり", "平安時代のはじめ、空海（弘法大師）が開いたと伝わる"],
    ["本尊", "大聖歓喜天（秘仏で、見ることはできない）"],
    ["文化財", "木造千手観音菩薩像（重要文化財）"],
    ["場所", "京都市上京区聖天町（智恵光院通上立売上ル）"],
  ],
  image: {
    src: "/media/kyoto/uhoin.jpg",
    width: 1280,
    height: 960,
    alt: "瓦屋根の門。おくに石だたみの道とお堂が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "運動会プロテインパワー",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Uho-in,_Kyoto.jpg",
    },
  },
  official: {
    label: "雨宝院 公式サイト（拝観の案内はこちら）",
    url: "https://www.uhoin.com/",
  },
  tour: [
    {
      src: "/media/kyoto/uhoin-t1.jpg",
      width: 1280,
      height: 961,
      alt: "木の棚の下の石だたみの道。おくに赤いちょうちんのお堂",
      caption: "境内の参道",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Uh%C5%8D-in_(Kamigyo-ku_Kyoto)_Temple_hdsr_S5_04.jpg",
      },
    },
    {
      src: "/media/kyoto/uhoin-t2.jpg",
      width: 1280,
      height: 961,
      alt: "石の上に置かれた、波と鳥をかたどった金属のかざり",
      caption: "境内のかざり",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Uh%C5%8D-in_(Kamigyo-ku_Kyoto)_Temple_hdsr_S5_05.jpg",
      },
    },
  ],
  points: [
    {
      title: "染め物の井戸",
      body: "境内の「染殿井」は、西陣五名水の1つです。水不足のときもかれなかったといわれ、この水を使うと染め物がよく染まると伝えられてきました。観光庁の解説文は、とくに染めの職人があつく信仰したと書いています。",
      kata: ["kurashi", "ricchi"],
    },
    {
      title: "みどり色の桜「御衣黄」",
      body: "春には、つぼみがみどり色のめずらしい桜「御衣黄」がさきます。江戸時代に京都で、ながめて楽しむために作られた品種と考えられています。花のころには、たくさんの人がお参りに来ます。",
      kata: ["niwa"],
    },
    {
      title: "口を開けた大師さま",
      body: "境内の弘法大師像は、口を開いた姿です。寺は、これを「阿」の形（東寺の像は「吽」）と伝えています。つらいときに助けてくれる像とされています。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "聖天さん",
      body: "本尊の「大聖歓喜天」の「聖」と「天」をとって、「聖天さん」とよばれます。秘仏なので、ふだんは見ることができません。",
    },
    {
      title: "焼けては建て直した",
      body: "応仁の乱で荒れはて、安土桃山時代の天正年間に建て直されました。いまの建物は、1788年の天明の大火のあとに建てられたものです。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "平安時代のはじめ、空海が開いたと伝わる" },
    { key: "文化財", score: 3, why: "千手観音像は重要文化財" },
    { key: "歴史の舞台", score: 3, why: "西陣の職人の信仰を集めた" },
    { key: "技", score: 3, why: "染め物によく染まるといわれる井戸" },
    { key: "影響", score: 3, why: "西陣五名水の1つ「染殿井」" },
  ],
  compare: [
    {
      id: "toji",
      text: "東寺の弘法大師像は口を閉じた「吽」、雨宝院の像は口を開いた「阿」と伝わります。2つの大師像を見くらべましょう。",
    },
    {
      id: "honpoji",
      text: "本法寺も、同じ西陣の近くにある寺です。歩いて2つの寺をめぐりましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内の井戸「染殿井」をさがそう。この水を使うと、何がよくなるといわれる？",
      choices: ["染め物の色", "お茶の味", "米のたき方", "墨の色"],
      answer: 0,
      reveal: "染め物の色。西陣五名水の1つです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "弘法大師像の口を見よう。どうなっている？",
      choices: ["開いている", "閉じている"],
      answer: 0,
      reveal: "開いている。寺は「阿」の形と伝えています（東寺は「吽」）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この寺の有名な桜「御衣黄」のつぼみは、何色？",
      choices: ["みどり色", "白", "こい赤", "黄色"],
      answer: 0,
      reveal: "みどり色。江戸時代に京都で作られたと考えられる品種です。",
    },
  ],
  quiz: [
    {
      q: "雨宝院は、ふつう何とよばれていますか。",
      a: "西陣聖天",
      why: "本尊は大聖歓喜天（聖天さん）。",
    },
    {
      q: "雨宝院の井戸「染殿井」は、どんな職人に信仰されましたか。",
      a: "染めの職人",
      why: "水を使うと染め物がよく染まるといわれた。",
    },
    {
      q: "雨宝院の桜「御衣黄」の特ちょうは何ですか。",
      a: "つぼみがみどり色",
      why: "江戸時代に京都で作られたと考えられる。",
    },
  ],
  sources: [
    { label: "雨宝院 公式サイト", url: "https://www.uhoin.com/" },
    {
      label: "雨宝院 公式サイト「見どころ」",
      url: "https://www.uhoin.com/high-spot",
    },
    {
      label: "観光庁 多言語解説文データベース「雨宝院（西陣聖天宮）」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01429.html",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { KyotoSpot } from "../types";

// 蟹満寺（京都府木津川市山城町綺田浜36）。白鳳時代の国宝・釈迦如来坐像と、カニの恩返しの話で知られる寺。
// 事実は、木津川市「蟹満寺」、京都府「山城地域の国宝（蟹満寺）」、観光庁 多言語解説文「蟹満寺 概要」「蟹満寺 釈迦如来坐像」で確かめた（2026-12-06）。
// 宗派は読んだ資料にないので書かない。仏像の重さ（2トンか約2.2トンか）は資料で分かれるので書かない。
// カニの恩返しの話は、ヘビのことや生き物が死ぬところは書かず、「助けたカニが恩を返した」とだけ書く。
// 料金・時間は書かない。写真は、このとき Commons の画像の権利を確かめられなかったので、のせない（あとで足す）。

export const KANIMANJI: KyotoSpot = {
  id: "kanimanji",
  kind: "tera",
  name: "蟹満寺",
  reading: "かにまんじ",
  formal: "普門山 蟹満寺",
  hitokoto:
    "木津川市にある寺。本尊の釈迦如来坐像は、1300年以上前につくられた金銅の仏像で、国宝。カニの恩返しの話でも知られる。",
  data: [
    ["始まり", "7世紀の終わりごろ（木津川市は680年前後とする）"],
    ["本尊", "釈迦如来坐像（国宝・金銅）"],
    ["場所", "京都府木津川市山城町綺田浜36"],
  ],
  image: {
    src: "/media/kyoto/kanimanji.jpg",
    width: 1280,
    height: 853,
    alt: "蟹満寺の入口。寺の名前をきざんだ石柱と参道",
    credit: {
      via: "Wikimedia Commons",
      author: "ignis",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kanimanji_Kyoto_JPN_001.JPG",
    },
  },
  official: {
    label: "木津川市「蟹満寺」",
    url: "https://www.city.kizugawa.lg.jp/index.cfm/8,28749,36,421,html",
  },
  points: [
    {
      title: "国宝の釈迦如来",
      body: "木津川市・京都府・観光庁の解説によると、本尊の釈迦如来坐像は国宝です。観光庁の解説によると、高さは約240センチ、1300年以上前につくられた金銅の仏像で、この時代の金銅仏は日本に4体しかのこっていません。",
      kata: ["butsuzo"],
    },
    {
      title: "カニの恩返し",
      body: "観光庁の解説と京都府によると、観音を信じる娘が助けたカニが、のちに娘の家族の危ないところを救ったという話が、「今昔物語集」に伝わります。寺の名前は、このカニにちなむといわれます。",
      kata: ["kurashi"],
    },
    {
      title: "はじめからの本尊",
      body: "木津川市によると、2005年（平成17年）の調査で、本尊は白鳳時代の、もとからの仏像だとわかりました。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "大きな寺のあと",
      body: "観光庁の解説によると、1990年の発掘で、7世紀の終わりの、もっと大きな寺のあとが見つかりました。",
    },
    {
      title: "地名からついた名前",
      body: "木津川市によると、寺の名前は、昔の地名「蟹幡郷」にちなみます。",
    },
    {
      title: "カニを放つ行事",
      body: "観光庁の解説によると、毎年4月18日に、サワガニを放す「蟹供養放生会」が行われます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "7世紀の終わりの寺、1300年以上前の仏像" },
    { key: "文化財", score: 5, why: "国宝の釈迦如来坐像" },
    { key: "歴史の舞台", score: 3, why: "今昔物語集のカニの話" },
    { key: "技", score: 5, why: "日本に4体しかない時代の金銅仏" },
    { key: "影響", score: 3, why: "カニの恩返しの話" },
  ],
  compare: [
    {
      id: "kaijusenji",
      text: "海住山寺も、同じ木津川市にある古い寺です。2つの寺の始まりのころをくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "蟹満寺の本尊の釈迦如来坐像は何でできている？",
      choices: ["金銅（金色にした銅）", "木", "石", "粘土"],
      answer: 0,
      reveal: "金銅です（京都府・観光庁の解説）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "寺の名前にちなむといわれる生き物は？",
      choices: ["カニ", "カメ", "サル", "ツル"],
      answer: 0,
      reveal: "カニです（観光庁の解説・京都府）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "カニの恩返しの話がのっている、古い物語の本は？",
      choices: ["今昔物語集", "枕草子", "源氏物語", "徒然草"],
      answer: 0,
      reveal: "今昔物語集です（観光庁の解説）。",
    },
  ],
  quiz: [
    {
      q: "蟹満寺の本尊の高さはどれくらいですか。",
      a: "約240センチ",
      why: "観光庁の解説、京都府による。",
    },
    {
      q: "蟹満寺の本尊の文化財としての指定は何ですか。",
      a: "国宝",
      why: "木津川市、京都府、観光庁の解説による。",
    },
    {
      q: "毎年4月18日に、蟹満寺で行われる行事は何ですか。",
      a: "蟹供養放生会",
      why: "観光庁の解説による。",
    },
  ],
  sources: [
    {
      label: "木津川市「蟹満寺」",
      url: "https://www.city.kizugawa.lg.jp/index.cfm/8,28749,36,421,html",
    },
    {
      label: "京都府「山城地域の国宝（蟹満寺）」",
      url: "https://www.pref.kyoto.jp/kyotoyamashiro/treasure_5.html",
    },
    {
      label: "観光庁 多言語解説文「蟹満寺 概要」",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00791.html",
    },
    {
      label: "観光庁 多言語解説文「蟹満寺 釈迦如来坐像」",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00792.html",
    },
  ],
  checkedAt: "2026-12-06",
};

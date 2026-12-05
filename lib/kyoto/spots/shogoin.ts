import type { KyotoSpot } from "../types";

// 聖護院門跡（京都市左京区聖護院中町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、聖護院門跡 公式サイト（トップ・聖護院門跡とは・皇室とのゆかり・修験道）で確かめた（2026-12-05）。
// 聖護院だいこん・かぶら・八ッ橋の話は公式の読んだページになく、京都春秋のお知らせ（PR TIMES、2026年5月）だけなので、出典名をつける。
// 障壁画の数は資料で120〜200面とちがうので、公式の「約200面」を「公式サイトによると」として書く。書院の重要文化財は公式で確かめられなかったので書かない。
// 料金・時間は書かない。宸殿は通常は見られない（公式）。

export const SHOGOIN: KyotoSpot = {
  id: "shogoin",
  kind: "tera",
  name: "聖護院",
  reading: "しょうごいん",
  formal: "本山修験宗 総本山 聖護院門跡",
  hitokoto:
    "山伏の寺。1090年、白河上皇の熊野参詣で先達をつとめた増誉が寺をたまわったのが始まり。皇族が門主をつとめた門跡寺院で、江戸時代には御所が焼けたとき、天皇の仮の住まい（仮皇居）になった。",
  data: [
    ["宗派", "本山修験宗（総本山）"],
    ["本尊", "不動明王（重要文化財、平安時代後期）"],
    ["始まり", "1090年（寛治4年）、増誉が寺をたまわる"],
    ["仮皇居", "1788年 光格天皇、1854年 孝明天皇"],
    ["場所", "京都市左京区聖護院中町"],
  ],
  image: {
    src: "/media/kyoto/shogoin.jpg",
    width: 1280,
    height: 853,
    alt: "反りのある屋根の、大きな玄関",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:170216_Shogoin_Kyoto_Japan04s3.jpg",
    },
  },
  official: {
    label: "聖護院門跡 公式サイト",
    url: "https://www.shogoin.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/shogoin-t1.jpg",
      width: 960,
      height: 1280,
      alt: "瓦屋根の門と、増誉の名が書かれた立て札",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "Mariemon at Japanese Wikipedia",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Syogoin5529.jpg",
      },
    },
    {
      src: "/media/kyoto/shogoin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "朱色の柱のお堂と、石の塔",
      caption: "本堂",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:170216_Shogoin_Kyoto_Japan08n.jpg",
      },
    },
  ],
  points: [
    {
      title: "山伏の寺",
      body: "聖護院は、役行者を開祖とする修験道の寺で、本山修験宗の総本山です。春の葛城修行や、毎年9月の大峰奥駈修行など、山に入る修行が行われ、僧侶も一般の人も多く参加します。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/shogoin-p0.jpg",
        width: 633,
        height: 1280,
        alt: "山の中にたくさんの仏や神がえがかれた、古い絵",
        caption: "熊野本地仏曼荼羅図（鎌倉時代、聖護院）",
        credit: {
          via: "Wikimedia Commons",
          author: "作者不明",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:%E3%80%8A%E7%86%8A%E9%87%8E%E6%9C%AC%E5%9C%B0%E4%BB%8F%E6%9B%BC%E8%8D%BC%E7%BE%85%E5%9B%B3%E3%80%8B13%EF%BD%9E14%E4%B8%96%E7%B4%80%E3%80%81%E9%8E%8C%E5%80%89%E6%99%82%E4%BB%A3%E3%80%81%E8%81%96%E8%AD%B7%E9%99%A2%E3%80%81%E4%BA%AC%E9%83%BD.jpg",
        },
      },
    },
    {
      title: "仮皇居になった宸殿",
      body: "1788年（天明8年）と1854年（安政元年）、京都御所が火事で焼けたとき、光格天皇と孝明天皇が一時ここに住みました。光格天皇は、宸殿を約3年間、御座所として使いました。「聖護院旧仮皇居」として、日本でただ1つの仮皇居の史跡になっています。",
      kata: ["tatemono"],
    },
    {
      title: "金色の障壁画",
      body: "公式サイトによると、宸殿には、狩野永納と狩野益信による、金をつかった障壁画が約200面あります。宸殿は、ふだんのお参りでは見ることができません。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "「聖体を護持」した寺",
      body: "1090年、白河上皇が熊野へお参りしたとき、増誉が先達（案内役）をつとめました。上皇の体（聖体）を守った（護持した）ことから、「聖護院」という名前がつきました。",
    },
    {
      title: "皇族が門主の寺",
      body: "聖護院は、皇子や皇孫が入る、数少ない「宮門跡」の1つです。明治維新までの37代の門主のうち、25代が皇室、12代が摂家から入りました。",
    },
    {
      title: "大根も、八ッ橋も「聖護院」",
      body: "京都春秋のお知らせ（2026年）によると、寺の領地だった聖護院村でつくられたものが、「聖護院だいこん」「聖護院かぶら」や八ッ橋などとして、いまも名前にのこっています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1090年に始まった" },
    {
      key: "文化財",
      score: 4,
      why: "本尊の不動明王は重要文化財。仮皇居の史跡",
    },
    { key: "歴史の舞台", score: 5, why: "光格天皇・孝明天皇の仮皇居" },
    { key: "技", score: 4, why: "狩野派の金色の障壁画" },
    { key: "影響", score: 4, why: "修験道の総本山。山伏の修行が続く" },
  ],
  compare: [
    {
      id: "kumanojinja",
      text: "熊野神社は、聖護院の守り神（鎮守社）になった神社です。どちらも熊野とつながりがあります。2つをあわせて歩いてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "聖護院は、どんな人たちの寺？",
      choices: ["山伏（修験者）", "お茶の先生", "大工", "画家"],
      answer: 0,
      reveal: "山伏。本山修験宗の総本山です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "御所が焼けたとき、聖護院に住んだ天皇はだれ？（2人のうち1人）",
      choices: ["光格天皇", "桓武天皇", "後醍醐天皇", "明治天皇"],
      answer: 0,
      reveal: "光格天皇。孝明天皇も住みました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本尊の仏さまはだれ？",
      choices: ["不動明王", "阿弥陀如来", "釈迦如来", "観音菩薩"],
      answer: 0,
      reveal: "不動明王。平安時代後期の作で、重要文化財です。",
    },
  ],
  quiz: [
    {
      q: "「聖護院」という名前は、どんなことから来ていますか。",
      a: "白河上皇の体（聖体）を守った（護持した）こと",
      why: "1090年の熊野参詣で、増誉が先達をつとめた。",
    },
    {
      q: "聖護院が仮皇居になったのは、何があったときですか。",
      a: "京都御所が火事で焼けたとき",
      why: "1788年と1854年。",
    },
    {
      q: "聖護院が総本山の宗派は何ですか。",
      a: "本山修験宗",
      why: "役行者を開祖とする修験道。",
    },
  ],
  sources: [
    {
      label: "聖護院門跡 公式サイト",
      url: "https://www.shogoin.or.jp/",
    },
    {
      label: "聖護院門跡 公式サイト「聖護院門跡とは」",
      url: "https://www.shogoin.or.jp/about/",
    },
    {
      label: "聖護院門跡 公式サイト「皇室とのゆかり」",
      url: "https://www.shogoin.or.jp/kousitu/",
    },
    {
      label: "聖護院門跡 公式サイト「修験道」",
      url: "https://www.shogoin.or.jp/road/",
    },
    {
      label: "京都春秋（PR TIMES、2026年5月）「後水尾天皇と聖護院」展",
      url: "https://prtimes.jp/main/html/rd/p/000000028.000063967.html",
    },
  ],
  checkedAt: "2026-12-05",
};

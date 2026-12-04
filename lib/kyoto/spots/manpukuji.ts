import type { KyotoSpot } from "../types";

// 萬福寺（京都府宇治市）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は萬福寺 公式サイト、京阪電車の沿線案内（2025年4月）、GOOD LUCK TRIP（監修：萬福寺）で確認（2026-12-03）。
// 国宝に指定された年は今回の資料で公的に確かめられなかったので書かない。隠元が伝えたとされるものは「〜とされる」で書く。

export const MANPUKUJI: KyotoSpot = {
  id: "manpukuji",
  kind: "tera",
  name: "萬福寺",
  reading: "まんぷくじ",
  formal: "黄檗山 萬福寺",
  hitokoto:
    "中国・明の僧、隠元が開いた黄檗宗の大本山。中国の明の様式の建物が、左右対称に並ぶ。",
  data: [
    ["宗派", "黄檗宗の大本山"],
    ["はじまり", "1661年（寛文元年）、明から来た隠元隆琦が開いた"],
    ["国宝", "天王殿・大雄宝殿・法堂の3棟"],
    ["重要文化財", "主な建物20棟と回廊・額など"],
    ["料理", "隠元が伝えた精進料理「普茶料理」"],
    ["場所", "京都府宇治市"],
  ],
  image: {
    src: "/media/kyoto/manpukuji.jpg",
    width: 1280,
    height: 853,
    alt: "萬福寺の境内。松の木の奥に建つお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:260117_Manpuku-ji_Uji_Kyoto_pref_Japan01s3.jpg",
    },
  },
  official: {
    label: "萬福寺 公式サイト（拝観の案内はこちら）",
    url: "https://www.obakusan.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/manpukuji-t1.jpg",
      width: 1280,
      height: 964,
      alt: "松の木のあいだに立つ、2階建ての大きな門。石だたみの道がまっすぐのびる",
      caption: "三門",
      credit: {
        via: "Wikimedia Commons",
        author: "ONO Masanobu",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Manpuku-ji_Sanmon_2025.jpg",
      },
    },
    {
      src: "/media/kyoto/manpukuji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "白いかべに、上が丸いアーチ形の入口がある門",
      caption: "白いかべの丸い門",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:260117_Manpuku-ji_Uji_Kyoto_pref_Japan41s3.jpg",
      },
    },
    {
      src: "/media/kyoto/manpukuji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "石段の上に立つ、白いかべの門",
      caption: "石段の上の門",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:260117_Manpuku-ji_Uji_Kyoto_pref_Japan57s3.jpg",
      },
    },
  ],
  points: [
    {
      title: "中国の寺をそのまま写す",
      body: "萬福寺は、中国の明の様式を今に伝える寺で、建物は左右対称に並びます。隠元が中国で住職をしていた同じ名前の萬福寺の姿を写したとされます。法堂の手すりの卍くずしの模様や、アーチ形の天井を探してみましょう。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/manpukuji-p0.jpg",
        width: 1280,
        height: 948,
        alt: "卍をくずした模様の手すりのむこうに、そり返った屋根のお堂が見える",
        caption: "法堂の卍くずしの手すりと大雄宝殿",
        credit: {
          via: "Wikimedia Commons",
          author: "NEXT-EXIT",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Daiyuhoden_and_railing_of_Hatto,_Manpukuji,_Japan.jpg",
        },
      },
    },
    {
      title: "チーク材の本堂",
      body: "本尊の釈迦如来をまつる大雄宝殿（国宝）は、東南アジア原産のチーク材を使った建物で、日本ではほかにないと言われています。",
      kata: ["tatemono"],
    },
    {
      title: "木魚のもと「開梆」",
      body: "斎堂の前には、魚の形をした木の「開梆」があり、たたいて儀式や食事の時刻を知らせます。木魚の原型とも言われ、魚は夜も目を閉じないことから「寝る間もおしんで修行せよ」という意味がこめられているとされます。",
      kata: ["kurashi", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "隠元が伝えたもの",
      body: "隠元は、インゲンマメやタケノコ（孟宗竹）、スイカ、煎茶などを日本に伝えたとされます。",
    },
    {
      title: "日本の三つの禅宗",
      body: "黄檗宗は、臨済宗・曹洞宗とならぶ日本の三つの禅宗の1つです。江戸時代、幕府の支援を受けて、萬福寺の土地は隠元に与えられました。",
    },
    {
      title: "布袋さま",
      body: "天王殿（国宝）には布袋の坐像がまつられ、中国では弥勒菩薩の化身と伝えられています。萬福寺では、2月と8月をのぞく毎月「ほていまつり」が開かれます。",
      image: {
        src: "/media/kyoto/manpukuji-s2.jpg",
        width: 1280,
        height: 960,
        alt: "石段の上に立つ、横に広い屋根のお堂",
        caption: "天王殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%C3%94baku-san_Manpuku-ji_Buddhist_Temple_-_Ten%27n%C3%B4-den.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1661年に開かれた" },
    { key: "文化財", score: 5, why: "国宝3棟、重要文化財の建物20棟" },
    { key: "歴史の舞台", score: 4, why: "明から来た隠元と、江戸幕府の支援" },
    { key: "技", score: 5, why: "明の様式と、チーク材の本堂" },
    { key: "影響", score: 5, why: "黄檗宗の大本山。普茶料理や煎茶など" },
  ],
  compare: [
    {
      id: "myoshinji",
      text: "妙心寺（臨済宗）と萬福寺（黄檗宗）。同じ禅宗でも、日本の禅寺と、明の様式の禅寺では、建物の形がちがいます。",
    },
    {
      id: "byodoin",
      text: "同じ宇治にある平等院は平安時代、萬福寺は江戸時代。宇治で、時代のちがう2つの寺を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "法堂の手すりを見よう。何の形をくずした模様？",
      choices: ["卍", "菊", "波", "雲"],
      answer: 0,
      reveal: "卍。「卍くずし」の模様で、中国の明の様式を伝えています。",
    },
    {
      id: "m2",
      kind: "find",
      task: "斎堂の前で、魚の形をした木の道具を見つけよう。名前は？",
      choices: ["開梆", "木魚", "雲版", "梵鐘"],
      answer: 0,
      reveal:
        "開梆。たたいて儀式や食事の時刻を知らせます。木魚の原型ともいわれます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。大雄宝殿に使われている、東南アジア原産の木は？",
      choices: ["ひのき", "けやき", "チーク", "杉"],
      answer: 2,
      reveal: "チーク材。日本ではほかにないといわれる建物で、国宝です。",
    },
  ],
  quiz: [
    {
      q: "萬福寺を開いた、中国の明から来た僧はだれですか。",
      a: "隠元隆琦",
      why: "1661年に開いた。インゲンマメや煎茶を伝えたとされる。",
    },
    {
      q: "斎堂の前にある、魚の形の木の道具を何といいますか。",
      a: "開梆",
      why: "時刻を知らせる道具で、木魚の原型とも言われる。",
    },
    {
      q: "大雄宝殿に使われている、東南アジア原産の木は何ですか。",
      a: "チーク材",
      why: "日本ではほかにない建物と言われる。国宝。",
    },
  ],
  sources: [
    { label: "萬福寺 公式サイト", url: "https://www.obakusan.or.jp/" },
    {
      label: "京阪電車 沿線案内「萬福寺」（2025年4月）",
      url: "https://www.keihan.co.jp/navi/kyoto_tsu/tsu202504.html",
    },
    {
      label: "GOOD LUCK TRIP「萬福寺」（監修：萬福寺）",
      url: "https://www.gltjp.com/zh-hant/directory/item/15504/",
    },
  ],
  checkedAt: "2026-12-03",
};

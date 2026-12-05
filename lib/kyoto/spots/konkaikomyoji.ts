import type { KyotoSpot } from "../types";

// 金戒光明寺（くろ谷さん。京都市左京区黒谷町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、金戒光明寺 公式サイト（トップ・金戒光明寺について・見どころ・五劫思惟阿弥陀仏・会津藩と黒谷と新選組）で確かめた（2026-12-05）。
// 「アフロ仏」は公式にない言い方なので使わない（公式は「五劫思惟阿弥陀仏」）。「紫雲の庭」も今回読んだページにないので書かない。
// 文化財は、公式に書かれた「文殊菩薩など4体が京都市の文化財」だけを書く（山門・阿弥陀堂などの指定は公式に書かれていない）。
// 会津藩殉難者墓地の人数は公式（237霊と115霊）による。料金・時間は書かない。

export const KONKAIKOMYOJI: KyotoSpot = {
  id: "konkaikomyoji",
  kind: "tera",
  name: "金戒光明寺",
  reading: "こんかいこうみょうじ",
  formal: "紫雲山 くろ谷 金戒光明寺",
  hitokoto:
    "法然が比叡山を下りて、初めて草庵を結んだ地。「くろ谷さん」とよばれる浄土宗の大本山で、幕末には会津藩の本陣となり、新選組が生まれた地でもある。",
  data: [
    ["宗派", "浄土宗（大本山）"],
    ["始まり", "1175年（承安5年）、法然が草庵を結んだ"],
    ["幕末", "1862年から京都守護職・会津藩の本陣"],
    ["山門", "1860年（万延元年）完成"],
    ["場所", "京都市左京区黒谷町"],
  ],
  image: {
    src: "/media/kyoto/konkaikomyoji.jpg",
    width: 1280,
    height: 853,
    alt: "長い石段の上に立つ、2階建ての大きな山門",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:170216_Konkaikomyoji_Kyoto_Japan03s3.jpg",
    },
  },
  official: {
    label: "金戒光明寺 公式サイト",
    url: "https://www.kurodani.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/konkaikomyoji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "大きな屋根のお堂と、前の広場",
      caption: "御影堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Konkai-Komyoji_Main_Hall_001.jpg",
      },
    },
    {
      src: "/media/kyoto/konkaikomyoji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "白いかべと黒い柱の、瓦屋根のお堂",
      caption: "阿弥陀堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Konkai-Komyoji_Amida-do_001.jpg",
      },
    },
    {
      src: "/media/kyoto/konkaikomyoji-t3.jpg",
      width: 1280,
      height: 960,
      alt: "見上げた三重塔の屋根",
      caption: "三重塔",
      credit: {
        via: "Wikimedia Commons",
        author: "Muscla3pin",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:Kurotani-nt-4737.JPG",
      },
    },
  ],
  points: [
    {
      title: "石段の上の大きな山門",
      body: "山門は1860年に完成しました。上の階の正面には、後小松天皇が書いた「浄土真宗最初門」という額がかかっています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/konkaikomyoji-p0.jpg",
        width: 1280,
        height: 853,
        alt: "長い石段の上に立つ、2階建ての大きな山門",
        caption: "山門（1860年完成）",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:170216_Konkaikomyoji_Kyoto_Japan03s3.jpg",
        },
      },
    },
    {
      title: "大きな髪型の石仏",
      body: "境内には、頭に大きな髪をのせたような「五劫思惟阿弥陀仏」の石仏があります。公式サイトによると、江戸時代の中ごろの作と思われ、このすがたの仏は全国に16体ほどしかありません。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/konkaikomyoji-p1.jpg",
        width: 1280,
        height: 853,
        alt: "頭に大きな丸い髪をのせたような石仏",
        caption: "五劫思惟阿弥陀仏",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:170216_Konkaikomyoji_Kyoto_Japan05n.jpg",
        },
      },
    },
    {
      title: "会津藩殉難者墓地",
      body: "山の上の墓地の北東に、約300坪の会津藩の墓地があります。1862年から1867年の5年間に亡くなった237人と、鳥羽伏見の戦いで亡くなった115人がまつられています。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/konkaikomyoji-p2.jpg",
        width: 1280,
        height: 721,
        alt: "石の門柱と石段の先にのびる、墓地への道",
        caption: "会津藩殉難者墓地の入り口",
        credit: {
          via: "Wikimedia Commons",
          author: "Kamigata0",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Aizu_han_jyunnansha_tomb.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "紫の雲と光",
      body: "公式サイトによると、1175年、43歳の法然が、この地の石の上で念仏をとなえると、紫の雲が山にみち、光があたりを照らしました。法然はここに草庵を結び、これが浄土宗の最初の寺の始まりとされます。",
    },
    {
      title: "会津藩の本陣",
      body: "1862年12月24日、京都守護職になった会津藩主・松平容保は、家臣1,000人をつれて京都に入り、くろ谷に本陣をおきました。公式サイトは、城のようなつくりで、大事な場所に近く、1,000人がとまれることを、選ばれた理由にあげています。",
    },
    {
      title: "新選組の発祥の地",
      body: "1863年3月、近藤勇たちは京都守護職の預かりとなり、3月16日に、くろ谷で松平容保に会いました。公式サイトは、くろ谷を「新選組発祥の地」と紹介しています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1175年、法然が草庵を結んだ" },
    { key: "文化財", score: 3, why: "文殊菩薩など4体が京都市の文化財" },
    {
      key: "歴史の舞台",
      score: 5,
      why: "浄土宗の始まりの地、会津藩の本陣、新選組",
    },
    { key: "技", score: 4, why: "1860年の大きな山門と、めずらしい石仏" },
    { key: "影響", score: 5, why: "浄土宗の大本山。幕末の京都の守りの中心" },
  ],
  compare: [
    {
      id: "chionin",
      text: "知恩院も浄土宗の総本山で、法然ゆかりの寺です。法然とのつながりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "山門の上の額を見よう。何と書かれている？",
      choices: ["浄土真宗最初門", "南無阿弥陀仏", "紫雲山", "大本山"],
      answer: 0,
      reveal: "浄土真宗最初門。後小松天皇が書いた額です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "大きな髪型の石仏をさがそう。名前は？",
      choices: ["五劫思惟阿弥陀仏", "見返り阿弥陀", "鳴虎", "大仏"],
      answer: 0,
      reveal: "五劫思惟阿弥陀仏。全国に16体ほどしかありません。",
    },
    {
      id: "m3",
      kind: "read",
      task: "幕末、この寺に本陣をおいた藩はどこ？",
      choices: ["会津藩", "長州藩", "薩摩藩", "土佐藩"],
      answer: 0,
      reveal: "会津藩。藩主の松平容保が京都守護職でした。",
    },
  ],
  quiz: [
    {
      q: "金戒光明寺の始まりは、だれが草庵を結んだことですか。",
      a: "法然",
      why: "1175年。浄土宗の最初の寺の始まりとされる。",
    },
    {
      q: "幕末、金戒光明寺に本陣をおいた京都守護職はだれですか。",
      a: "松平容保（会津藩主）",
      why: "1862年、家臣1,000人をつれて本陣をおいた。",
    },
    {
      q: "金戒光明寺が「発祥の地」とされる幕末の組は何ですか。",
      a: "新選組",
      why: "1863年、近藤勇たちがくろ谷で松平容保に会った。",
    },
  ],
  sources: [
    {
      label: "金戒光明寺 公式サイト",
      url: "https://www.kurodani.jp/",
    },
    {
      label: "金戒光明寺 公式サイト「金戒光明寺について」",
      url: "https://www.kurodani.jp/about/",
    },
    {
      label: "金戒光明寺 公式サイト「見どころ」",
      url: "https://www.kurodani.jp/recommend/",
    },
    {
      label: "金戒光明寺 公式サイト「五劫思惟阿弥陀仏」",
      url: "https://www.kurodani.jp/recommend/gokoh.php",
    },
    {
      label: "金戒光明寺 公式サイト「会津藩と黒谷と新選組」",
      url: "https://www.kurodani.jp/roots/",
    },
  ],
  checkedAt: "2026-12-05",
};

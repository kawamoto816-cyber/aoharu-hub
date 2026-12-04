import type { KyotoSpot } from "../types";

// 曼殊院（京都市左京区）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は るるぶ&more.（記事）、ニッポン旅マガジンで確認（2026-12-03）。
// 公式サイトの URL は今回の資料で確かめられなかったので、official は るるぶ&more. の記事。
// 延暦年間の年の範囲は資料で食いちがうので、年号だけ書く。住所の町名も資料で食いちがうので区まで。国宝は資料にないので書かない。

export const MANSHUIN: KyotoSpot = {
  id: "manshuin",
  kind: "tera",
  name: "曼殊院",
  reading: "まんしゅいん",
  formal: "曼殊院門跡（竹ノ内門跡）",
  hitokoto:
    "代々、皇族や公家が住職をつとめた天台宗の門跡寺院。桂離宮に似た書院から「小さな桂離宮」ともよばれる。",
  data: [
    ["宗派", "天台宗"],
    ["寺格", "門跡寺院。京都五ケ室門跡のひとつ"],
    ["はじまり", "延暦年間、最澄が比叡山に建てたと伝わる"],
    ["いまの場所へ", "1656年（明暦2年）、良尚法親王のときに移る"],
    ["重要文化財", "大書院・小書院・八窓軒茶室・庫裏（1656年）"],
    ["庭", "枯山水。国の名勝"],
    ["場所", "京都市左京区"],
  ],
  image: {
    src: "/media/kyoto/manshuin.jpg",
    width: 1280,
    height: 960,
    alt: "曼殊院の「丸炉の間」。炉のある小さな部屋",
    credit: {
      via: "Wikimedia Commons",
      author: "Yanajin33",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Manshu-in_Buddhist_Temple_-_Ganro-no-ma.jpg",
    },
  },
  official: {
    label: "曼殊院の紹介（るるぶ&more.）",
    url: "https://rurubu.jp/andmore/article/17966",
  },
  tour: [
    {
      src: "/media/kyoto/manshuin-t1.jpg",
      width: 1280,
      height: 852,
      alt: "建物の軒のあいだから見た庭。白い砂と紅葉",
      caption: "軒ごしに見た庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Lordcolus",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Manshuin_Garden_Nov_16,_2010.jpg",
      },
    },
    {
      src: "/media/kyoto/manshuin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "白い砂の道と、丸くかりこんだ木。右に書院の屋根",
      caption: "庭と書院",
      credit: {
        via: "Wikimedia Commons",
        author: "bethom33",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Manshuin_Garden,_Kyoto_-_01_Oct_31,_2016.jpg",
      },
    },
    {
      src: "/media/kyoto/manshuin-t3.jpg",
      width: 1280,
      height: 960,
      alt: "石段の上の、瓦屋根の小さな門",
      caption: "拝観の入口になる通用門",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Manshu-in_Buddhist_Temple_-_Entrance.jpg",
      },
    },
  ],
  points: [
    {
      title: "門の5本の線",
      body: "門の白壁には「定規筋」という5本の線があり、門跡寺院の格式の高さを示すしるしとされます。正面の勅使門は天皇家のための門で、拝観する人は西側の通用門から入ります。",
      kata: ["tatemono"],
    },
    {
      title: "小さな桂離宮",
      body: "大書院・小書院は数寄屋風の書院造りで、桂離宮に似ているため「小さな桂離宮」ともよばれます。欄干や釘隠し、ふすまの引き手は桂離宮と同じ形式で、同じ系列の工房で作られたとされます。",
      kata: ["tatemono", "sakuhin"],
    },
    {
      title: "白砂の川と2つの島",
      body: "枯山水の庭は国の名勝で、「小堀遠州好み」といわれます。白砂は川の流れや池を表すといわれ、中には亀島と鶴島があります。鶴島には樹齢400年の五葉松が植えられています。小書院は海にうかぶ屋形船にたとえられます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/manshuin-p2.jpg",
        width: 1280,
        height: 960,
        alt: "白い砂の庭にうかぶ島のような苔の上に、えだを横にのばした松が立つ",
        caption: "枯山水の庭と、樹齢400年の五葉松",
        credit: {
          via: "Wikimedia Commons",
          author: "Daderot",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Manshuin_Temple,_Kyoto_-_garden.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "比叡山から一乗寺へ",
      body: "曼殊院は、はじめ比叡山の中にありました。その後、北山、さらに洛中（いまの相国寺の近く）へと移り、1656年に修学院離宮に近いいまの場所に移りました。",
    },
    {
      title: "桂離宮の親王の子",
      body: "1656年に入寺した良尚法親王は、桂離宮をつくった八条宮智仁親王の第二皇子です。いまの書院の意匠は、良尚法親王の時代に形づくられたとされます。",
    },
    {
      title: "北野天満宮とのつながり",
      body: "開山の是算は菅原家の出身とされ、その縁で曼殊院は明治のはじめまで北野天満宮を管理していました。",
    },
  ],
  values: [
    {
      key: "古さ",
      score: 4,
      why: "延暦年間に始まったと伝わり、いまの建物は1656年",
    },
    {
      key: "文化財",
      score: 4,
      why: "大書院・小書院など4棟が重要文化財、庭が名勝",
    },
    { key: "歴史の舞台", score: 3, why: "皇族が住職をつとめた門跡寺院" },
    { key: "技", score: 5, why: "桂離宮と同じ形式の欄干・釘隠し・引き手" },
    { key: "影響", score: 3, why: "北野天満宮を明治のはじめまで管理した" },
  ],
  compare: [
    {
      id: "shisendo",
      text: "詩仙堂と曼殊院は、どちらも左京区一乗寺の寺。白砂の庭を比べましょう。",
    },
    {
      id: "bishamondo",
      text: "毘沙門堂も曼殊院も、天台宗の五ケ室門跡のひとつ。門跡寺院の建物を比べましょう。",
    },
    {
      id: "kitanotenmangu",
      text: "曼殊院は明治のはじめまで北野天満宮を管理していました。寺と神社のつながりを確かめましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "門の白いかべの線を数えよう。何本？",
      choices: ["3本", "5本", "7本", "9本"],
      answer: 1,
      reveal:
        "5本。「定規筋」といい、門跡寺院の格式の高さを示すしるしとされます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "枯山水の庭で、鶴島に立つ木を見つけよう。何の木？",
      choices: ["五葉松", "しだれ桜", "もみじ", "竹"],
      answer: 0,
      reveal: "五葉松。樹齢400年とされます。白砂は川の流れや池をあらわします。",
    },
    {
      id: "m3",
      kind: "find",
      task: "拝観する人は、どの門から入る？",
      choices: ["正面の勅使門", "西側の通用門", "北側の裏門", "東側の山門"],
      answer: 1,
      reveal: "西側の通用門。正面の勅使門は天皇家のための門です。",
    },
  ],
  quiz: [
    {
      q: "曼殊院が「小さな桂離宮」とよばれるのはなぜですか。",
      a: "書院が桂離宮に似ているから",
      why: "欄干・釘隠し・引き手が桂離宮と同じ形式。",
    },
    {
      q: "門の白壁にある5本の線を何といいますか。",
      a: "定規筋",
      why: "門跡寺院の格式を示すしるしとされる。",
    },
    {
      q: "曼殊院が明治のはじめまで管理していた神社はどこですか。",
      a: "北野天満宮",
      why: "開山の是算が菅原家の出身とされる縁から。",
    },
  ],
  sources: [
    {
      label: "るるぶ&more.「曼殊院門跡」の記事",
      url: "https://rurubu.jp/andmore/article/17966",
    },
    {
      label: "ニッポン旅マガジン「曼殊院」",
      url: "https://tabi-mag.jp/ky0246/",
    },
  ],
  checkedAt: "2026-12-03",
};

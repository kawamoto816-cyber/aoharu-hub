import type { KyotoSpot } from "../types";

// 石清水八幡宮（京都府八幡市）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は文化遺産オンライン「石清水八幡宮本社 本殿」「同 楼門」、観光庁 多言語解説文「石清水八幡宮と男山」（中国語版）、石清水八幡宮 公式サイトで確認（2026-12-03）。
// 創建は文化庁の解説の860年（観光庁は859年に行教が神託を受け、860年に完工）。エジソン記念碑の建立年は公式の表記が食いちがうので書かない。

export const IWASHIMIZU: KyotoSpot = {
  id: "iwashimizu",
  kind: "jinja",
  name: "石清水八幡宮",
  reading: "いわしみずはちまんぐう",
  hitokoto:
    "3つの川が合流する男山の上にまつられた八幡の神。本殿は、八幡造で現存最古・最大の国宝。",
  data: [
    ["まつる神", "応神天皇・比咩大神・神功皇后"],
    ["はじまり", "860年（貞観2年）。僧の行教が宇佐の八幡神を男山に迎えた"],
    ["本殿", "1634年（寛永11年）に江戸幕府が建て替えた。国宝（2016年）"],
    ["男山", "桂川・宇治川・木津川が合流するところ"],
    ["石清水祭", "勅祭。9月に行われる"],
    ["場所", "京都府八幡市"],
  ],
  image: {
    src: "/media/kyoto/iwashimizu.jpg",
    width: 1280,
    height: 960,
    alt: "石清水八幡宮の朱塗りの社殿",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Iwashimizu_Hachimangu4.jpg",
    },
  },
  official: {
    label: "石清水八幡宮 公式サイト（参拝の案内はこちら）",
    url: "https://www.iwashimizu.or.jp/",
  },
  points: [
    {
      title: "3つの川の合流点",
      body: "石清水八幡宮がある男山は、桂川・宇治川・木津川の3つの川が合流するところにあります。川と山の位置から、なぜここに神をまつったのかを考えてみましょう。",
      kata: ["ricchi"],
    },
    {
      title: "前後に2つ並ぶ本殿",
      body: "本殿は、内殿と外殿を前後にならべてつないだ「八幡造」です。文化庁は、同じ形の本殿の中で現存最古で最大のものと説明しています。1634年に江戸幕府が建て替え、2016年に楼門などとともに国宝になりました。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/iwashimizu-p1.jpg",
        width: 1280,
        height: 857,
        alt: "石段の上に立つ、朱色の柱と金のかざりの社殿。石の灯籠がならぶ",
        caption: "朱色の楼門と社殿",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Iwashimizu_hachimangu02s3200.jpg",
        },
      },
    },
    {
      title: "3柱の神",
      body: "本殿には、中御前に応神天皇、西御前に比咩大神、東御前に神功皇后がまつられています。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "宇佐から都のそばへ",
      body: "僧の行教は、九州の宇佐で八幡神から「都のそばの男山に移りたい」というお告げを受けたといいます。朝廷が山の上に社を建て、860年に完成しました。",
    },
    {
      title: "神と仏がいっしょだった山",
      body: "男山には、神社と仏教の寺がならぶ大きな境内が広がり、神と仏をいっしょにまつる形が1000年あまり続きました。1868年の神仏分離で、仏教の建物は取りのぞかれました。",
    },
    {
      title: "エジソンと男山の竹",
      body: "エジソンが白熱電球の光る部分に、男山のあたりでとれた真竹を使ったという話が伝わり、境内の近くには記念碑があります。",
      image: {
        src: "/media/kyoto/iwashimizu-s2.jpg",
        width: 1280,
        height: 853,
        alt: "まっすぐな竹がびっしりと立つ竹林",
        caption: "男山の竹林",
        credit: {
          via: "Wikimedia Commons",
          author: "掬茶",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Bamboo_forest_in_Otokoyama.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "860年に創建" },
    { key: "文化財", score: 5, why: "本殿・楼門などが国宝" },
    {
      key: "歴史の舞台",
      score: 5,
      why: "信長・秀頼・江戸幕府が社殿を直した。勅祭の石清水祭",
    },
    { key: "技", score: 5, why: "現存最古・最大の八幡造" },
    { key: "影響", score: 4, why: "宇佐から迎えた八幡神の、都の近くの社" },
  ],
  compare: [
    {
      id: "shimogamo",
      text: "下鴨神社は2つの川の合流点、石清水八幡宮は3つの川の合流点。川が出会う場所にまつられた神社を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "男山から見下ろそう。ふもとで合流する川はいくつ？",
      choices: ["2つ", "3つ", "4つ", "5つ"],
      answer: 1,
      reveal: "3つ。桂川・宇治川・木津川が合流します。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。本殿が国宝になったのは何年？",
      choices: ["1634年", "1868年", "1994年", "2016年"],
      answer: 3,
      reveal:
        "2016年。内殿と外殿を前後にならべた「八幡造」で、1634年に建て替えられました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "八幡神を宇佐から男山にむかえた僧はだれ？",
      choices: ["行基", "行教", "空海", "最澄"],
      answer: 1,
      reveal: "行教。朝廷が山の上に社を建て、860年に完成しました。",
    },
  ],
  quiz: [
    {
      q: "男山のふもとで合流する3つの川は何ですか。",
      a: "桂川・宇治川・木津川",
      why: "男山は、3つの川が合流するところにある。",
    },
    {
      q: "内殿と外殿を前後にならべた本殿の形を何といいますか。",
      a: "八幡造",
      why: "石清水八幡宮の本殿は、この形で現存最古・最大。国宝。",
    },
    {
      q: "八幡神を宇佐から男山に迎えた僧はだれですか。",
      a: "行教",
      why: "860年に社が完成した。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「石清水八幡宮本社 本殿」",
      url: "https://online.bunka.go.jp/heritages/detail/200919",
    },
    {
      label: "文化遺産オンライン「石清水八幡宮本社 楼門」",
      url: "https://online.bunka.go.jp/heritages/detail/147191",
    },
    {
      label: "観光庁 多言語解説文「石清水八幡宮と男山」（中国語版・PDF）",
      url: "https://www.mlit.go.jp/tagengo-db/common/001647757.pdf",
    },
    { label: "石清水八幡宮 公式サイト", url: "https://www.iwashimizu.or.jp/" },
  ],
  checkedAt: "2026-12-03",
};

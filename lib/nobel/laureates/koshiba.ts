import type { NobelLaureate } from "../types";

// 小柴昌俊（2002年 物理学賞。デイビスと賞の半分を分け、取り分は4分の1）。2020年11月12日に亡くなった（ノーベル財団の facts）。
// 事実は nobelprize.org（facts・プレスリリース・図解「Kamiokande」・CV）で確かめた（2026-12-04）。私生活にはふれない。
// カミオカンデの水の量・光電子増倍管の数・深さ・もとの目的、スーパーカミオカンデは、今回読んだページにないので書かない。
// 超新星で通りぬけた数は、プレスリリースの「10の16乗」（検出器を通りぬけた数）を使う。写真は内閣広報室（CC BY 4.0）、Motokoka（CC BY-SA 4.0）、NASA ほか（PD）。

export const KOSHIBA: NobelLaureate = {
  id: "koshiba",
  name: "小柴昌俊",
  reading: "こしば まさとし",
  nameEn: "Masatoshi Koshiba",
  year: 2002,
  field: "physics",
  share: 0.25,
  motivationEn:
    "for pioneering contributions to astrophysics, in particular for the detection of cosmic neutrinos",
  motivationJa:
    "天体物理学を切りひらいた貢献、とくに宇宙から来るニュートリノをとらえたこと（デイビスと賞の半分を分けた）",
  living: false,
  hitokoto:
    "何でも通りぬけてしまう粒子「ニュートリノ」を、鉱山の中の大きな水のタンクでつかまえた人。星の爆発から来たニュートリノを、はじめてはっきりととらえた。",
  photo: {
    src: "/media/nobel/koshiba.jpg",
    width: 514,
    height: 784,
    alt: "白い髪の小柴昌俊の肖像写真",
    caption: "小柴昌俊（2002年、内閣広報室の写真）",
    credit: {
      via: "Wikimedia Commons",
      author: "内閣官房内閣広報室",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Masatoshi_Koshiba_2002_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1926年9月19日、愛知県豊橋市"],
    ["亡くなった日", "2020年11月12日、東京"],
    [
      "受賞",
      "2002年 ノーベル物理学賞（賞の半分をアメリカのデイビスと分け、のこり半分はジャコーニ）",
    ],
    ["受賞のときの所属", "東京大学"],
    ["大学", "1951年 東京大学を卒業。1955年 ロチェスター大学で博士号"],
    [
      "研究の場所",
      "1955〜1958年 シカゴ大学の研究員、1958年から東京大学。1970〜1987年 東京大学の教授、1987〜1997年 東海大学の教授",
    ],
    ["カミオカンデ", "鉱山の中の大きな水のタンク。1980年代から観測"],
    ["そのほかの賞", "1987年 仁科記念賞、1988年 文化勲章、2000年 ウルフ賞"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ニュートリノは、太陽やほかの星の中で水素がヘリウムに変わるとき（核融合）に生まれる粒子。物質とほとんど反応しないので、毎秒、何兆個ものニュートリノが私たちの体を通りぬけているのに、気づくことができない。つかまえて調べるのが、とてもむずかしかった。",
      fig: "koshiba-neutrino",
    },
    {
      title: "どう考えたか",
      body: "小柴たちは、日本の鉱山の中に、水をためた大きなタンク「カミオカンデ」をつくった。タンクの内がわは、光をとらえる装置（光電子増倍管）でおおわれている。ニュートリノがまれに水の中で反応すると、小さな光が出る。その光を記録すれば、ニュートリノが来たことと、来た向きがわかる。",
      fig: "koshiba-tank",
    },
    {
      title: "どう確かめられたか",
      body: "カミオカンデは、ニュートリノが太陽の方向から来ていることを示し、アメリカのデイビスの発見を確かめた。そして1987年2月23日、約17万光年はなれた超新星 SN 1987A からのニュートリノをとらえた。検出器を通りぬけた約1京個（10の16乗）のうち、つかまえたのは12個。ノーベル財団は、私たちの銀河の外で生まれたニュートリノの、はじめてのはっきりした観測だと説明している。",
      fig: "koshiba-sn",
    },
  ],
  stories: [
    {
      title: "1京個のうちの12個",
      body: "超新星から届いて検出器を通りぬけたニュートリノは約1京個。そのうち、つかまえられたのは12個だけだった。ノーベル財団は、私たちの銀河の外で生まれたニュートリノの、はじめてのはっきりした観測だと説明している。",
      image: {
        src: "/media/nobel/koshiba-sn1987a.jpg",
        width: 655,
        height: 512,
        alt: "暗い宇宙の中に、ピンク色に光る輪が見える。まわりに明るい星がある",
        caption:
          "超新星 SN 1987A のあと（ハッブル宇宙望遠鏡の写真、2007年公開）",
        credit: {
          via: "Wikimedia Commons",
          author:
            "NASA, ESA, P. Challis, R. Kirshner（Harvard-Smithsonian Center for Astrophysics）",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:HST_SN_1987A_20th_anniversary.jpg",
        },
      },
    },
    {
      title: "光をとらえる「目」",
      body: "カミオカンデのタンクの内がわには、光電子増倍管がならんでいた。ニュートリノが水の中で出すかすかな光を、この「目」が記録する。",
      image: {
        src: "/media/nobel/koshiba-pmt.jpg",
        width: 1280,
        height: 853,
        alt: "展示ケースの中に置かれた、大きな電球のような形のガラスの装置",
        caption: "光電子増倍管（岐阜かかみがはら航空宇宙博物館の展示）",
        credit: {
          via: "Wikimedia Commons",
          author: "Motokoka",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Photomultiplier_Tube_(PMT).jpg",
        },
      },
    },
    {
      title: "30年で2,000個",
      body: "いっしょに受賞したデイビスは、鉱山に約600トンの液体を入れたタンクを置き、30年かけて太陽からのニュートリノを2,000個つかまえた。太陽のエネルギーのもとが核融合であることを示す結果だった。小柴のカミオカンデは、別の方法でこれを確かめた。",
    },
    {
      title: "宇宙を見る新しい窓",
      body: "ノーベル財団は、2002年の物理学賞を「宇宙を見る2つの新しい窓」と紹介した。1つはニュートリノ、もう1つはジャコーニのX線。光では見えない宇宙のすがたを調べる道が開かれた。",
    },
  ],
  impact: {
    lead: "ニュートリノをとらえる研究は、すぐに商品になるものではありません。ノーベル財団は、デイビスと小柴の仕事から「ニュートリノ天文学」という新しい研究分野が生まれたと述べています。",
    items: [
      {
        label: "生まれた研究分野",
        value: "ニュートリノ天文学",
        note: "光ではなく、ニュートリノで太陽や星の中を調べる分野。ノーベル財団は、2人の仕事が思いがけない発見につながり、活発な新しい分野になったと説明している。",
        source: {
          label: "NobelPrize.org 2002年物理学賞 Press release",
          url: "https://nobelprize.org/prizes/physics/2002/press-release",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "レイモンド・デイビス（同じ年に受賞）", href: "/learn/nobel/rdavis" },
    { label: "リカルド・ジャコーニ（同じ年に受賞）", href: "/learn/nobel/giacconi" },
    { label: "中学理科（太陽・星と宇宙）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Masatoshi Koshiba – Facts」",
      url: "https://nobelprize.org/prizes/physics/2002/koshiba/facts",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Physics 2002 – Press release」",
      url: "https://nobelprize.org/prizes/physics/2002/press-release",
    },
    {
      label: "NobelPrize.org 図解「Kamiokande」",
      url: "https://nobelprize.org/nobel_prizes/physics/laureates/2002/illpres/kamiokande.html",
    },
    {
      label: "NobelPrize.org「Masatoshi Koshiba – Curriculum Vitae」",
      url: "https://nobelprize.org/prizes/physics/2002/koshiba/cv",
    },
  ],
  checkedAt: "2026-12-04",
};

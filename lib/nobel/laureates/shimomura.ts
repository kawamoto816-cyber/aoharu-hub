import type { NobelLaureate } from "../types";

// 下村脩（2008年 化学賞。チャルフィー、チェンと3人で受賞、取り分は3分の1）。2018年10月19日に亡くなった（ノーベル財団の facts）。
// 事実は nobelprize.org（facts・プレスリリース・図解・本人が書いた経歴）で確かめた（2026-12-04）。私生活と戦争中の体験にはふれない。
// 生まれた場所は facts が「Kyoto」、経歴が「Fukuchiyama, Kyoto-Fu」なので「京都府福知山」と書く。
// GFP の市場規模などの金額は今回読んだページにないので書かない。写真は Prolineserver（CC BY-SA 4.0）、Mnolf（CC BY-SA 3.0）。

export const SHIMOMURA: NobelLaureate = {
  id: "shimomura",
  name: "下村脩",
  reading: "しもむら おさむ",
  nameEn: "Osamu Shimomura",
  year: 2008,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the discovery and development of the green fluorescent protein, GFP",
  motivationJa:
    "緑色に光るたんぱく質 GFP の発見と開発（チャルフィー、チェンと3人で受賞）",
  living: false,
  hitokoto:
    "光るクラゲから、緑色に光るたんぱく質 GFP を見つけた人。GFP は、生きた細胞の中で起きていることを見るための「目印」として、世界中の研究で使われるようになった。",
  photo: {
    src: "/media/nobel/shimomura.jpg",
    width: 560,
    height: 806,
    alt: "スーツにネクタイをしめた下村脩の肖像写真",
    caption: "下村脩（2008年12月、ストックホルムでの記者会見）",
    credit: {
      via: "Wikimedia Commons",
      author: "Prolineserver",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Osamu_Shimomura-press_conference_Dec_06th,_2008-2_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1928年8月27日、京都府福知山"],
    ["亡くなった日", "2018年10月19日、長崎"],
    [
      "受賞",
      "2008年 ノーベル化学賞（チャルフィー、チェンと3人で、3分の1ずつ）",
    ],
    [
      "受賞のときの所属",
      "ウッズホール海洋生物学研究所、ボストン大学医学部（アメリカ）",
    ],
    [
      "学んだ場所",
      "1951年 長崎の薬学の学校を卒業。1955年から名古屋大学の平田研究室の研究生。1960年 名古屋大学で博士号",
    ],
    [
      "研究の場所",
      "1960年 プリンストン大学、1963年 名古屋大学の助教授、1981年からウッズホール海洋生物学研究所（2001年に退職）",
    ],
    ["集めたクラゲ", "1961〜1988年の19回の旅で、約85万匹"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "アメリカ西海岸の海にただようオワンクラゲ（Aequorea victoria）は、光る器官をもち、緑色に光る。なぜ光るのか、光のもとになっている物質は何なのか。それがわかっていなかった。下村は1961年の夏、フライデーハーバーへ行き、クラゲを集めて調べはじめた。",
    },
    {
      title: "どう考えたか",
      body: "下村がクラゲの光る器官からとり出したたんぱく質は、緑ではなく青く光った。クラゲは緑に光るのだから、もう1つ別のたんぱく質がかかわっているはずだ。そう考えてさがすと、もう1つ見つかった。それは自分では光らないが、紫外線をあてると明るい緑色に光った。これが GFP（緑色蛍光たんぱく質）である。ノーベル財団は、GFP がはじめて観察されたのを1962年としている。",
      fig: "shimomura-jelly",
    },
    {
      title: "どう確かめられたか",
      body: "のちにチャルフィーが、GFP を生きものの中の「光る目印」として使えることを示した。初期の実験では、線虫の6個の細胞に色をつけている。チェンは GFP が光るしくみを明らかにし、緑のほかの色でも光るようにした。調べたいたんぱく質に GFP をつなげば、それが細胞の中でどこにあり、どう動くかを、生きたまま見ることができる。",
      fig: "shimomura-tag",
    },
  ],
  stories: [
    {
      title: "19回の旅で約85万匹",
      body: "本人が書いた経歴によると、フライデーハーバーでは1日に約3,000匹のクラゲを集めて処理した。1961年から1988年までに19回の旅をして、集めたオワンクラゲは約85万匹にのぼる。",
      image: {
        src: "/media/nobel/shimomura-jelly.jpg",
        width: 1200,
        height: 900,
        alt: "青い水の中をただよう、すきとおったクラゲ。かさのふちから細い触手がのびている",
        caption: "オワンクラゲ（Aequorea victoria）",
        credit: {
          via: "Wikimedia Commons",
          author: "Mnolf",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Aequorea_victoria.jpg",
        },
      },
    },
    {
      title: "ねらっていたのは青く光るほう",
      body: "下村がまず追いかけたのは、青く光るたんぱく質「イクオリン」だった。1962年2月には、ほぼ純粋なイクオリンを約5ミリグラム手にしている。GFP は、そのとなりでいっしょに精製されたたんぱく質だった。",
    },
    {
      title: "ウミホタルの10か月",
      body: "名古屋大学の平田研究室では、ウミホタルの光る物質（ルシフェリン）にとりくんだ。本人によると、とり出して、きれいにして、結晶にするまでに、10か月のきびしい作業がかかった。そののち、プリンストン大学のジョンソンから招きの手紙がとどき、1960年にアメリカへわたった。",
    },
    {
      title: "脳を色分けする",
      body: "ノーベル財団は、GFP とその仲間を使った実験として、マウスの脳の神経細胞を、さまざまな色で色分けした例を紹介している。3種類の蛍光たんぱく質（シアン・黄・赤）を組み合わせたものだ。",
    },
  ],
  impact: {
    lead: "GFP は、研究の「道具」として広がりました。ノーベル財団は GFP を、いまの生命科学でもっとも大切な道具の1つと説明しています。",
    items: [
      {
        label: "見えるようになったもの",
        value: "生きた細胞の中のできごと",
        note: "ノーベル財団のプレスリリースは、脳の神経細胞が育つようす、がん細胞が広がるようすを例に挙げている。アルツハイマー病で神経細胞がこわれるようすや、すい臓でインスリンをつくる細胞ができるようすも追えるとしている。",
        source: {
          label: "NobelPrize.org 2008年化学賞 Press release",
          url: "https://www.nobelprize.org/prizes/chemistry/2008/press-release",
        },
      },
      {
        label: "ふえた色",
        value: "緑のほかに、シアン・青・黄など",
        note: "チェンたちの仕事で、緑のほかの色に光るたんぱく質がつくられた。色がふえたことで、いくつものできごとを同時に見分けられるようになった。",
        source: {
          label: "NobelPrize.org 2008年化学賞 図解",
          url: "https://nobelprize.org/prizes/chemistry/2008/illustrated-information",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マーティン・チャルフィー（同じ年に受賞）", href: "/learn/nobel/chalfie" },
    { label: "ロジャー・チェン（同じ年に受賞）", href: "/learn/nobel/rtsien" },
    { label: "中学理科（生物の体のつくりと細胞）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・たんぱく質と細胞）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Osamu Shimomura – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2008/shimomura/facts/",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Chemistry 2008 – Press release」",
      url: "https://www.nobelprize.org/prizes/chemistry/2008/press-release",
    },
    {
      label: "NobelPrize.org「2008年化学賞 Illustrated information」",
      url: "https://nobelprize.org/prizes/chemistry/2008/illustrated-information",
    },
    {
      label: "NobelPrize.org「Osamu Shimomura – Biographical」",
      url: "https://nobelprize.org/prizes/chemistry/2008/shimomura/biographical",
    },
  ],
  checkedAt: "2026-12-04",
};

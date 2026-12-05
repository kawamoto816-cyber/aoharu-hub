import type { NobelLaureate } from "../types";

// マルコーニ（1909年 物理学賞、ブラウンと2人で等分）。「世界の受賞者」。
// 事実は nobelprize.org（マルコーニとブラウンの facts・biographical、1909年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 1896年の特許は、biographical の「世界初の無線電信の特許」の言い方で書き、どこの国の特許かは書かない。
// 1895年の距離は biographical の約1.5マイル（約2.4km）、facts は「数キロメートル」。本文は「約2.4km」と biographical をもとに書く。
// 「ブラウン管」という言葉は資料にないので、ブラウンの仕事は「陰極線オシログラフ」と書く。タイタニック号など、資料にない話は書かない。授賞式に出たかは書かない。

export const MARCONI: NobelLaureate = {
  id: "marconi",
  group: "world",
  name: "マルコーニ",
  reading: "まるこーに",
  nameEn: "Guglielmo Marconi",
  year: 1909,
  field: "physics",
  share: 0.5,
  motivationEn:
    "in recognition of their contributions to the development of wireless telegraphy",
  motivationJa:
    "無線電信の発展への貢献をたたえて（ドイツのブラウンと2人で受賞）",
  living: false,
  hitokoto:
    "電線を使わずに、電波で文字を遠くへ送る「無線電信」を、実際に使えるしくみに仕上げた人。1895年に始めた実験は、6年後には大西洋をこえた。",
  photo: {
    src: "/media/nobel/marconi.jpg",
    width: 676,
    height: 900,
    alt: "えりの高いシャツにネクタイをしめた男性の白黒の肖像",
    caption: "マルコーニ（1908年ごろの肖像）",
    credit: {
      via: "Wikimedia Commons",
      author: "Pach Brothers",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Guglielmo_Marconi.jpg",
    },
  },
  data: [
    ["生まれ", "1874年4月25日、イタリアのボローニャ"],
    ["亡くなった日", "1937年7月20日、ローマ"],
    ["受賞", "1909年 ノーベル物理学賞（ブラウンと2人で受賞）"],
    ["受賞のときの所属", "マルコーニ無線電信会社（ロンドン）"],
    [
      "学び",
      "ボローニャ、フィレンツェ、リボルノで個人的に教育を受けた。少年のころから、マクスウェルやヘルツらの本で電気を学んだ",
    ],
    [
      "しごと",
      "1897年 無線の会社をつくる、1914年 イタリアの上院議員、1919年 パリ講和会議のイタリア全権代表",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1888年、ヘルツが電波を見つけた。でも、電波で遠くへ知らせを送れるのか、どうすれば実際に使える通信になるのかは、まだわかっていなかった。当時の遠くへの通信は、電線をはった「有線」の電信だった。",
      fig: "marconi-wire",
    },
    {
      title: "どう考えたか",
      body: "1895年、マルコーニは、父の田舎の家で実験を始め、約2.4km 先へ電波で信号を送ることに成功した。1896年にイギリスへわたり、世界初の無線電信の特許を受けた。1897年には、イタリアのスペツィアで約12マイル（約19km）先へ送った。こうして、とどく距離を少しずつのばしていった。",
      fig: "marconi-distance",
    },
    {
      title: "どう確かめられたか",
      body: "1899年にはイギリス海峡をこえてフランスとイギリスを結び、1901年12月には、イギリスのコーンウォールから北アメリカのニューファンドランドまで、約2100マイル（約3400km）、大西洋をこえて信号がとどいた。授賞式のスピーチは、大洋をわたる大きな船はみな無線の設備をもつようになったとのべている。",
      fig: "marconi-braun",
    },
  ],
  stories: [
    {
      title: "いっしょに受賞したブラウン",
      body: "ドイツのカール・フェルディナント・ブラウン（シュトラスブルク大学）は、送信機の回路を改良し、電波が弱まりやすいことや、ほかの局とまざってしまうことを減らした。授賞式のスピーチは、マルコーニのはじめのしくみの弱点を、ブラウンの改良がのりこえたと説明している。ブラウンは1897年に、電気の変化を目で見る「陰極線オシログラフ」も作っている。",
    },
    {
      title: "特許をとらなかったブラウン",
      body: "ノーベル財団のページによると、ブラウンは、当時の多くの研究者と同じように、自分の発明の特許をとらなかった。特許をとって会社をつくったマルコーニとは、対照的だ。",
    },
    {
      title: "大西洋をこえる商業通信",
      body: "1907年、マルコーニはカナダのグレース・ベイとアイルランドのクリフデンのあいだで、大西洋をこえる商業用の無線通信を始めた。",
    },
    {
      title: "レーダーも見通した",
      body: "マルコーニは1922年、ニューヨークでの講演でレーダーの登場を予見し、1935年にはイタリアでレーダーの原理を実演した。1932年には、バチカンと教皇の夏の住まいのあいだに、世界初のマイクロ波の無線電話をつないだ。",
    },
  ],
  impact: {
    lead: "電線がいらない通信は、海の上や遠く離れた場所をつなぎました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "とどいた距離",
        value: "約2.4km → 約3400km",
        note: "1895年の最初の実験は約1.5マイル（約2.4km）、1901年12月の大西洋横断は約2100マイル。",
        source: {
          label: "NobelPrize.org「Guglielmo Marconi – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1909/marconi/biographical/",
        },
      },
      {
        label: "海の上の通信",
        value: "大型船はみな無線を",
        note: "授賞式のスピーチは、大洋をわたる大型船がみな無線の設備をもち、海軍をもつおもな国がみな無線電信を使っているとのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1909年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1909/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "無線通信の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流と磁界）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電磁波）", href: "/learn/ko-rika" },
    { label: "J.J.トムソン（電子の発見）", href: "/learn/nobel/jjthomson" },
    {
      label: "アップルトン（電波をはね返す電離層）",
      href: "/learn/nobel/appleton",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1909」",
      url: "https://www.nobelprize.org/prizes/physics/1909/summary/",
    },
    {
      label: "NobelPrize.org「Guglielmo Marconi – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1909/marconi/facts/",
    },
    {
      label: "NobelPrize.org「Guglielmo Marconi – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1909/marconi/biographical/",
    },
    {
      label: "NobelPrize.org「Ferdinand Braun – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1909/braun/facts/",
    },
    {
      label: "NobelPrize.org「Ferdinand Braun – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1909/braun/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1909年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1909/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

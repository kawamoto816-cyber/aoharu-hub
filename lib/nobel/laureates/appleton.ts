import type { NobelLaureate } from "../types";

// エドワード・アップルトン（1947年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1947年の summary）で確かめた（2026-12-05）。
// 戦争・軍事のこと（レーダーの軍事利用、戦時の仕事など）は書かない。亡くなった場所は facts だけなので書かない。
// アップルトン層を見つけた年は facts が1927年、biographical が1926年なので、出典名をつけて両方書く。
// 高さはページのマイルの数字を書き、km はマイル×1.609 で計算したおよその値。
// 写真は1962年、リンダウの会議で話すアップルトン（ヴィリー・プラーガー撮影、CC BY 4.0）。

export const APPLETON: NobelLaureate = {
  id: "appleton",
  group: "world",
  name: "エドワード・アップルトン",
  reading: "えどわーど・あっぷるとん",
  nameEn: "Edward Victor Appleton",
  year: 1947,
  field: "physics",
  share: 1,
  motivationEn:
    "for his investigations of the physics of the upper atmosphere especially for the discovery of the so-called Appleton layer",
  motivationJa:
    "大気の上のほうの物理を調べ、とくに「アップルトン層」を発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "空の高いところに、電波をはね返す層（電離層）があることを確かめた人。さらに高いところにある層は「アップルトン層」とよばれる。",
  photo: {
    src: "/media/nobel/appleton.jpg",
    width: 400,
    height: 542,
    alt: "めがねをかけた男性が演台で話している白黒の写真",
    caption: "エドワード・アップルトン（1962年）",
    credit: {
      via: "Wikimedia Commons（バーデン＝ヴュルテンベルク州立文書館）",
      author: "Willy Pragher",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:12._Tagung_1962_Physik%3B_Er%C3%B6ffnung_25.6.1962-_Sir_Edward_Victor_Appleton_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._069596c.jpeg",
    },
  },
  data: [
    ["生まれ", "1892年9月6日、イギリスのブラッドフォード"],
    ["亡くなった日", "1965年4月21日"],
    ["受賞", "1947年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "科学産業研究庁（イギリス・ロンドン）"],
    [
      "学び",
      "ケンブリッジ大学（自然科学、J・J・トムソンやラザフォードのもとで研究）",
    ],
    [
      "しごと",
      "1924年 ロンドン大学の物理学の教授、1936年 ケンブリッジ大学の教授、1939年 科学産業研究庁の長官",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "20世紀のはじめ、大西洋をこえて電波を送ると、電波は地球の丸みにそって進んでいるようだった。まっすぐ進むはずの電波が、なぜ遠くまで届くのだろうか。",
      fig: "appleton-question",
    },
    {
      title: "どう考えたか",
      body: "空の高いところに、太陽の紫外線で電子がはなれた層があり、そこで電波がはね返されると考えられていた。アップルトンは、ちがう道すじを通ってきた電波の重なりかた（干渉）を調べた。",
      fig: "appleton-reflect",
    },
    {
      title: "どう確かめられたか",
      body: "1924年、この層（電離層）があることを確かめ、その高さを地上60マイル（約97km）と求めた。さらに外側に、もう一つの層があることも示した。その層は地上150マイル（約241km）にあり、「アップルトン層」とよばれる。",
      fig: "appleton-layers",
    },
  ],
  stories: [
    {
      title: "BBCの放送局で実験",
      body: "1924年の終わりから、BBC（イギリスの放送局）のボーンマスの送信所を使い、電波を空の層に向けて送る実験をした。",
    },
    {
      title: "オーロラを調べに北へ",
      body: "ノルウェーの北部まで出かけて、オーロラを調べた。",
    },
    {
      title: "太陽の黒点と電波",
      body: "電離層が電波をはね返す強さは、太陽の黒点の活動によって変わることを見つけた。電波のとどき方を予報するしくみもつくり、世界の40をこえる観測所が加わった。",
    },
  ],
  impact: {
    lead: "電離層のしくみがわかったことで、電波が遠くまで届くわけが明らかになり、電波で遠くと通信する研究が進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "電離層を確かめた年",
        value: "1924年",
        note: "電波の干渉を調べて、電波をはね返す層があることを確かめた。",
        source: {
          label: "NobelPrize.org「Edward V. Appleton – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1947/appleton/facts/",
        },
      },
      {
        label: "アップルトン層の高さ",
        value: "地上150マイル（約241km）",
        note: "見つけた年は、facts では1927年、biographical では1926年と書かれている。",
        source: {
          label: "NobelPrize.org「Edward V. Appleton – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1947/appleton/biographical/",
        },
      },
    ],
    moneyNote:
      "電離層の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（天気と大気）", href: "/learn/chu-rika" },
    { label: "マルコーニ（大西洋をこえる無線）", href: "/learn/nobel/marconi" },
    {
      label: "J・J・トムソン（ケンブリッジでの先生）",
      href: "/learn/nobel/jjthomson",
    },
    {
      label: "ラザフォード（ケンブリッジでの先生）",
      href: "/learn/nobel/rutherford",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1947」",
      url: "https://www.nobelprize.org/prizes/physics/1947/summary/",
    },
    {
      label: "NobelPrize.org「Edward V. Appleton – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1947/appleton/facts/",
    },
    {
      label: "NobelPrize.org「Edward V. Appleton – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1947/appleton/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

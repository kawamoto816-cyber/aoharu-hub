import type { NobelLaureate } from "../types";

// アンリ・ベクレル（1903年 物理学賞、2分の1。のこり2分の1はピエールとマリー・キュリー）。「世界の受賞者」。
// キュリー夫妻はマリー・キュリーのページ（curie）であつかう。このページはベクレルの発見を主にし、重ならないようにする。
// 事実は nobelprize.org（facts、biographical、1903年の summary、授賞式のスピーチ）で確かめた（2026-12-04）。
// 写真の板を引き出しにしまっていた話、レントゲンの発見の年、単位「ベクレル」は、読めたページにないので書かない。
// 写真は、ベクレル自身がつくった1896年の写真の板（パブリックドメイン）。本人の肖像は、出どころのはっきりしたものが見つからなかった。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1903年を入れていないので、「賞金の重み」は出ない。

export const BECQUEREL: NobelLaureate = {
  id: "becquerel",
  group: "world",
  name: "アンリ・ベクレル",
  reading: "あんり・べくれる",
  nameEn: "Antoine Henri Becquerel",
  year: 1903,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "in recognition of the extraordinary services he has rendered by his discovery of spontaneous radioactivity",
  motivationJa:
    "自然に放射線を出す性質（放射能）を発見した、とくにすぐれた働きをたたえて（2分の1。のこりはキュリー夫妻）",
  living: false,
  hitokoto:
    "ウランが、光を当てなくても自分で見えない放射線を出していることを見つけた人。この「放射能」の発見から、キュリー夫妻の研究がはじまった。",
  photo: {
    src: "/media/nobel/becquerel.jpg",
    width: 492,
    height: 397,
    alt: "白っぽい写真の板に、黒いしみが2つ。上の余白に手書きのフランス語のメモ",
    caption:
      "ベクレルがつくった写真の板。ウランの塩をおいたところが黒くなっている（1896年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Henri Becquerel",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Becquerel_plate.jpg",
    },
  },
  data: [
    ["生まれ", "1852年12月15日、フランスのパリ"],
    ["亡くなった日", "1908年8月25日、フランスのル・クロワジック"],
    [
      "受賞",
      "1903年 ノーベル物理学賞（2分の1。のこりはピエールとマリー・キュリー）",
    ],
    ["受賞のときの所属", "エコール・ポリテクニーク（パリ）"],
    ["学び", "1872年 エコール・ポリテクニークに入学。1888年に理学博士"],
    [
      "しごと",
      "1874年 国の土木局（技師）、1878年から自然史博物館の助手、1892年 同博物館の応用物理学の教授、1895年 エコール・ポリテクニークの教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "そのころ、レントゲンが見つけた「X線」が話題になっていた。X線が出るとき、管がぼんやり光っていた。ベクレルは数学者のポアンカレとX線について話したあと、考えた。光を当てると光る物（りん光を出す物）も、X線を出しているのではないか。",
      fig: "becquerel-question",
    },
    {
      title: "どう考えたか",
      body: "ベクレルは、父から受けついだウランの塩を使った。ウランの塩は、光を当てると光る。光を通さない紙でつつんだ写真の板の上に、ウランの塩をのせて調べた。すると板が黒くなった。さらに調べると、前もって光を当てなくても、同じことがおこった。ウランは、光とは関係なく、自分で見えない放射線を出していたのだ。",
      fig: "becquerel-plate",
    },
    {
      title: "どう確かめられたか",
      body: "ベクレルは、この放射線が金属や光を通さない物を通りぬけること、まわりの空気に電気を通すようにすることを示した。また、電気や磁石で曲げられるものがあり、X線とはちがうこともわかった。授賞式のスピーチは、この発見が「物質の新しい性質と、新しいエネルギーのみなもと」を明らかにした、とのべている。",
      fig: "becquerel-timeline",
    },
  ],
  stories: [
    {
      title: "4代つづいた科学者の家",
      body: "ベクレルの祖父も父も物理学者で、父は太陽の光や、りん光を研究していた。ベクレルの息子ジャンも物理学者になり、ノーベル財団の経歴ページは「ベクレル家の4代目の科学者」と書いている。",
    },
    {
      title: "キュリー夫妻へのバトン",
      body: "ベクレルの発見のあと、ピエールとマリー・キュリーは、いろいろな元素や鉱物を調べ、ポロニウムとラジウムを見つけた。授賞式のスピーチは、2つの発見がかたく結びついているので、賞を分けたとのべている。",
    },
    {
      title: "授賞式には来られなかった",
      body: "1903年12月10日の授賞式に、ベクレルとキュリー夫妻は、ほかの用事で出席できなかった。賞は、フランスの公使が代わりに受けとった。",
    },
  ],
  impact: {
    lead: "放射能の発見は、20世紀の物理学の入口になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "物理学の新しい時代",
        value: "新しい性質とエネルギー",
        note: "授賞式のスピーチは、この発見が物質の新しい性質と新しいエネルギーのみなもとを明らかにし、物理学の歴史に新しい時代を告げた、とのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1903年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1903/ceremony-speech/",
        },
      },
      {
        label: "放射能",
        value: "X線ではない新しい現象",
        note: "ノーベル財団のページは、ウランの放射線はX線ではなく、新しい現象「放射能」だったと書いている。",
        source: {
          label: "NobelPrize.org「Henri Becquerel – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1903/becquerel/facts/",
        },
      },
    ],
    moneyNote:
      "放射能の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（放射線の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核と放射線）", href: "/learn/ko-rika" },
    { label: "マリー・キュリー（同じ年に受賞）", href: "/learn/nobel/curie" },
    { label: "レントゲン（X線の発見）", href: "/learn/nobel/rontgen" },
    { label: "ラザフォード（放射線の正体）", href: "/learn/nobel/rutherford" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Henri Becquerel – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1903/becquerel/facts/",
    },
    {
      label: "NobelPrize.org「Henri Becquerel – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1903/becquerel/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1903」",
      url: "https://www.nobelprize.org/prizes/physics/1903/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1903年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1903/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-04",
};

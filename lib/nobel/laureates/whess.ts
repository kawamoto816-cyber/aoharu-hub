import type { NobelLaureate } from "../types";

// ヴァルター・ヘス（1949年 生理学・医学賞、半分。のこり半分はモニス）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1949年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。動物実験は「脳の一部に弱い電気の刺激をあたえた」とだけ短く書く。
// もう半分の受賞者の研究の中身は書かない。物理学賞のヴィクトール・ヘス（hess）とは別の人。
// 写真は1949年の肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団）。

export const WHESS: NobelLaureate = {
  id: "whess",
  group: "world",
  name: "ヴァルター・ヘス",
  reading: "ゔぁるたー・へす",
  nameEn: "Walter Rudolf Hess",
  year: 1949,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for his discovery of the functional organization of the interbrain as a coordinator of the activities of the internal organs",
  motivationJa:
    "間脳が、内臓のはたらきをまとめる役目をもっていることを発見したことに対して（半分。のこり半分はモニス）",
  living: false,
  hitokoto:
    "脳の奥にある「間脳」が、内臓のはたらきや、眠るなどのまとまった行動を調整していることを明らかにした人。眼科医をやめて、生理学の研究にもどった。",
  photo: {
    src: "/media/nobel/whess.jpg",
    width: 280,
    height: 396,
    alt: "めがねをかけ、あごひげのある男性の白黒の肖像写真",
    caption: "ヴァルター・ヘス（1949年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Walter_Hess.jpg",
    },
  },
  data: [
    ["生まれ", "1881年3月17日、スイスのフラウエンフェルト"],
    ["亡くなった日", "1973年8月12日"],
    ["受賞", "1949年 ノーベル生理学・医学賞（モニスとともに。半分）"],
    ["受賞のときの所属", "チューリッヒ大学（スイス）"],
    ["学び", "チューリッヒ大学（1906年 医学博士）"],
    [
      "しごと",
      "眼科医として働いたあと、1912年 生理学の研究にもどる、1917年 チューリッヒ大学の生理学研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "心臓や胃などの内臓は、自分の意思とは関係なくはたらいている。このはたらきをまとめている神経（植物神経系）は、脳のどこで、どのように調整されているのだろうか。",
      fig: "whess-question",
    },
    {
      title: "どう考えたか",
      body: "ヘスは、脳の奥の「間脳」に目をつけた。1930年代、動物の間脳の決まった場所に細い金属の線を入れ、弱い電気の刺激をあたえて、どんな変化が起きるかを調べた。",
      fig: "whess-brain",
    },
    {
      title: "どう確かめられたか",
      body: "刺激する場所によって、身を守るような動きや、丸くなって眠るなど、かんたんな反応ではない、まとまった行動が起きた。間脳が、内臓のはたらきや行動をまとめる役目をもっていることがわかった。",
      fig: "whess-map",
    },
  ],
  stories: [
    {
      title: "物理の先生だった父",
      body: "父は物理の先生で、小さいころから実験の道具を自由にさわらせてくれた。故郷の森や草原、湖や川を歩き回って、ものをよく見る力が育った。",
    },
    {
      title: "眼科医から研究者へ",
      body: "医者になったあと、しばらくは眼科医として働いた。1912年、すでに家族がいたが、うまくいっていた眼科の仕事をやめて、生理学の研究にもどった。",
    },
    {
      title: "反対をこえて所長に",
      body: "1917年、チューリッヒ大学の生理学研究所の所長にえらばれた。この任命には、大きな反対もあったという。",
    },
  ],
  impact: {
    lead: "脳と内臓、そして行動のつながりを調べる道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "間脳の実験",
        value: "1930年代",
        note: "間脳の決まった場所に弱い電気の刺激をあたえ、まとまった行動が起きることを確かめた。",
        source: {
          label: "NobelPrize.org「Walter Hess – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1949/hess/facts/",
        },
      },
      {
        label: "間脳の地図",
        value: "1956年",
        note: "間脳の、刺激した場所などをまとめた図の本（アトラス）を出した。",
        source: {
          label: "NobelPrize.org「Walter Hess – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1949/hess/biographical/",
        },
      },
    ],
    moneyNote:
      "間脳の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（刺激と反応・神経）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・自律神経）", href: "/learn/ko-rika" },
    {
      label: "シェリントン（神経のはたらき）",
      href: "/learn/nobel/sherrington",
    },
    { label: "デール（神経が伝えるしくみ）", href: "/learn/nobel/dale" },
    { label: "パブロフ（消化と神経）", href: "/learn/nobel/pavlov" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1949」",
      url: "https://www.nobelprize.org/prizes/medicine/1949/summary/",
    },
    {
      label: "NobelPrize.org「Walter Hess – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1949/hess/facts/",
    },
    {
      label: "NobelPrize.org「Walter Hess – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1949/hess/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

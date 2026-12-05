import type { NobelLaureate } from "../types";

// チャールズ・グローバー・バークラ（1917年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1917年の summary）で確かめた（2026-12-05）。
// summary によると、1917年の物理学賞は1年あとにまわされ、1918年にさずけられた。
// 「K系列・L系列」や「原子の中の電子の数」は読んだページにないので書かない。

export const BARKLA: NobelLaureate = {
  id: "barkla",
  group: "world",
  name: "チャールズ・バークラ",
  reading: "ちゃーるず・ばーくら",
  nameEn: "Charles Glover Barkla",
  year: 1917,
  field: "physics",
  share: 1,
  motivationEn:
    "for his discovery of the characteristic Röntgen radiation of the elements",
  motivationJa:
    "元素ごとに決まった「特性X線」を発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "物にX線を当てると、その物から出てくるX線の中に、元素ごとに決まったX線（特性X線）があることを見つけた人。X線が光と同じなかまだと示す「偏り（偏光）」も発見した。",
  photo: {
    src: "/media/nobel/barkla.jpg",
    width: 280,
    height: 396,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "チャールズ・バークラ（1917年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel 1917）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Charles_Glover_Barkla.jpg",
    },
  },
  data: [
    ["生まれ", "1877年6月7日、イギリスのウィドネス"],
    ["亡くなった日", "1944年10月23日、スコットランドのエディンバラ"],
    [
      "受賞",
      "1917年 ノーベル物理学賞（単独受賞。実際にさずけられたのは1918年）",
    ],
    ["受賞のときの所属", "エディンバラ大学"],
    [
      "学び",
      "リバプールのユニバーシティ・カレッジ（ロッジのもとで物理）、ケンブリッジ大学（J・J・トムソンのもとで研究）",
    ],
    [
      "しごと",
      "1909年 ロンドン大学の教授、1913年 エディンバラ大学の教授（亡くなるまで）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物にX線を当てると、その物からもX線（2次X線）が出てくる。このX線は、当てたX線がはね返っただけなのか。それとも、物によってちがうものなのか。",
      fig: "barkla-secondary",
    },
    {
      title: "どう考えたか",
      body: "バークラは、出てくるX線が2種類あることを、はじめて示した。1つは、当てたX線がそのまま散らばったもの。もう1つは、物によって決まった、その物ならではのX線だった。",
      fig: "barkla-two",
    },
    {
      title: "どう確かめられたか",
      body: "1906年ごろ、元素ごとに出てくるX線はちがい、温度や、どんな化合物になっているかには左右されないことを示した。この「特性X線」は原子の性質そのもので、原子を調べる大切な道具になった。",
      fig: "barkla-elements",
    },
  ],
  stories: [
    {
      title: "X線は光のなかま",
      body: "X線に、光と同じような「偏り（偏光）」があることも発見した。これで、X線はふつうの光と同じなかまだと考えられるようになった。",
    },
    {
      title: "一生をX線の研究に",
      body: "1902年にX線の研究を始め、それはほとんど一生つづいた。X線がどれだけ吸収されるか、写真にどう写るかなども調べた。",
    },
    {
      title: "歌が大好き",
      body: "いちばんの楽しみは歌で、力強いバリトンの声だった。ケンブリッジでは、キングス・カレッジの礼拝堂の聖歌隊に入っていた。のちにはゴルフも好きになった。",
    },
  ],
  impact: {
    lead: "特性X線は、原子を調べる大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "特性X線の発見",
        value: "1906年ごろ",
        note: "元素ごとに出てくるX線がちがうことを示した。",
        source: {
          label: "NobelPrize.org「Charles Glover Barkla – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1917/barkla/facts/",
        },
      },
      {
        label: "X線の研究",
        value: "1902年から",
        note: "X線の研究を始め、ほとんど一生つづけた。",
        source: {
          label: "NobelPrize.org「Charles Glover Barkla – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1917/barkla/biographical/",
        },
      },
    ],
    moneyNote:
      "特性X線の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子）", href: "/learn/ko-rika" },
    { label: "レントゲン（X線の発見）", href: "/learn/nobel/rontgen" },
    { label: "ラウエ（結晶によるX線の回折）", href: "/learn/nobel/laue" },
    {
      label: "シーグバーン（X線の波長を正確にはかる）",
      href: "/learn/nobel/siegbahn",
    },
    { label: "コンプトン（コンプトン効果）", href: "/learn/nobel/compton" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1917」",
      url: "https://www.nobelprize.org/prizes/physics/1917/summary/",
    },
    {
      label: "NobelPrize.org「Charles Glover Barkla – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1917/barkla/facts/",
    },
    {
      label: "NobelPrize.org「Charles Glover Barkla – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1917/barkla/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

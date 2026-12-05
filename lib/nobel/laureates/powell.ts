import type { NobelLaureate } from "../types";

// セシル・パウエル（1950年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1950年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts では国名だけなので書かない。
// 写真は、ノーベル財団の肖像の撮影者が英国の写真館（Elliott and Fry）で権利がはっきりしないこと、
// 1959年の写真はタバコを持つ場面で人物の特定もむずかしいことから、のせない。

export const POWELL: NobelLaureate = {
  id: "powell",
  group: "world",
  name: "セシル・パウエル",
  reading: "せしる・ぱうえる",
  nameEn: "Cecil Frank Powell",
  year: 1950,
  field: "physics",
  share: 1,
  motivationEn:
    "for his development of the photographic method of studying nuclear processes and his discoveries regarding mesons made with this method",
  motivationJa:
    "原子核の反応を写真で調べる方法を発展させ、その方法で中間子についての発見をしたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "写真のフィルムのような乳剤に残る粒のすじを調べて、湯川秀樹が予言した「パイ中間子」を見つけた人。",
  data: [
    ["生まれ", "1903年12月5日、イギリスのトンブリッジ"],
    ["亡くなった日", "1969年8月9日"],
    ["受賞", "1950年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "ブリストル大学（イギリス）"],
    [
      "学び",
      "ケンブリッジ大学（キャベンディッシュ研究所でC.T.R.ウィルソンとラザフォードのもとで研究、1927年 博士）",
    ],
    [
      "しごと",
      "1927年 ブリストル大学の研究助手、1948年 ブリストル大学の物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "湯川秀樹は、原子核の中で陽子と中性子をしっかり結びつける力を伝える粒（中間子）があると予言していた。この粒は、本当にあるのだろうか。",
      fig: "powell-question",
    },
    {
      title: "どう考えたか",
      body: "電気をおびた粒が写真の乳剤の中を通ると、現像したあとにすじが残る。パウエルは1938年ごろから、この方法で宇宙線を調べた。すじの長さから、粒がどれだけ進んだかを正確に測れることもわかった。",
      fig: "powell-emulsion",
    },
    {
      title: "どう確かめられたか",
      body: "1947年、宇宙線の粒が乳剤の中の原子核とぶつかって、寿命の短い別の粒ができることを見つけた。これが、湯川が予言した「パイ中間子」だった。",
      fig: "powell-pion",
    },
  ],
  stories: [
    {
      title: "11歳で奨学金",
      body: "地元の小学校から、11歳のときに奨学金を得て、トンブリッジのジャッド・スクールに進んだ。",
    },
    {
      title: "火山の調査にも参加",
      body: "1936年、火山の活動を調べる調査隊に地震の担当として加わり、西インド諸島へ行った。1937年にブリストルにもどった。",
    },
    {
      title: "気球で空高くへ",
      body: "1952年には、イタリアのサルデーニャ島で、ヨーロッパの国々がいっしょに行う高空気球の調査をひきいた。楽しみはスカッシュとテニスだった。",
    },
  ],
  impact: {
    lead: "写真の乳剤で粒のすじを調べる方法で、湯川の予言した中間子を見つけました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "パイ中間子の発見",
        value: "1947年",
        note: "宇宙線の粒が乳剤の中の原子核とぶつかってできる、寿命の短い粒を見つけた。",
        source: {
          label: "NobelPrize.org「Cecil Powell – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1950/powell/facts/",
        },
      },
      {
        label: "乳剤で宇宙線を調べる",
        value: "1938年ごろから",
        note: "粒のすじを直接記録する方法で、宇宙線の実験を行った。",
        source: {
          label: "NobelPrize.org「Cecil Powell – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1950/powell/biographical/",
        },
      },
    ],
    moneyNote:
      "中間子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
    { label: "湯川秀樹（中間子を予言）", href: "/learn/nobel/yukawa" },
    {
      label: "C.T.R.ウィルソン（ケンブリッジでの先生・霧箱）",
      href: "/learn/nobel/ctrwilson",
    },
    {
      label: "ラザフォード（ケンブリッジでの先生）",
      href: "/learn/nobel/rutherford",
    },
    {
      label: "ブラケット（霧箱で宇宙線を調べた）",
      href: "/learn/nobel/blackett",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1950」",
      url: "https://www.nobelprize.org/prizes/physics/1950/summary/",
    },
    {
      label: "NobelPrize.org「Cecil Powell – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1950/powell/facts/",
    },
    {
      label: "NobelPrize.org「Cecil Powell – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1950/powell/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { NobelLaureate } from "../types";

// ヴィクトール・ヘス（1936年 物理学賞、アンダーソンと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1936年の summary）で確かめた（2026-12-05）。
// 気球の高さの数字は読んだページにないので書かない。亡くなった場所は facts だけなので書かない。

export const HESS: NobelLaureate = {
  id: "hess",
  group: "world",
  name: "ヴィクトール・ヘス",
  reading: "ゔぃくとーる・へす",
  nameEn: "Victor Franz Hess",
  year: 1936,
  field: "physics",
  share: 1 / 2,
  motivationEn: "for his discovery of cosmic radiation",
  motivationJa: "宇宙線の発見に対して（アンダーソンと半分ずつ）",
  living: false,
  hitokoto:
    "気球に乗って空高くまで上がり、空気の中の放射線を調べた人。高いところほど放射線が強くなることから、宇宙からやってくる放射線「宇宙線」を見つけた。",
  photo: {
    src: "/media/nobel/hess.jpg",
    width: 280,
    height: 396,
    alt: "めがねの男性の白黒の肖像写真",
    caption: "ヴィクトール・ヘス（1936年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "Atelier Fayer（ウィーン）",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Hess.jpg",
    },
  },
  data: [
    ["生まれ", "1883年6月24日、オーストリアのペッガウ近く"],
    ["亡くなった日", "1964年12月17日"],
    ["受賞", "1936年 ノーベル物理学賞（アンダーソンと半分ずつ）"],
    ["受賞のときの所属", "インスブルック大学"],
    ["学び", "グラーツ大学（1910年 博士）"],
    [
      "しごと",
      "1910〜1920年 ウィーンのラジウム研究所、1931年 インスブルック大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "放射線が原子にあたると、電気をおびた原子（イオン）ができることが多い。では、空の高いところでは、空気のイオンの量はどうなっているのだろうか。",
      fig: "hess-question",
    },
    {
      title: "どう考えたか",
      body: "ヘスは1912年、気球に乗って空に上がり、高さによって空気のイオンの量がどう変わるかをはかった。すると、イオンははじめ少なくなったが、もっと高く上がると、ふたたび多くなった。",
      fig: "hess-balloon",
    },
    {
      title: "どう確かめられたか",
      body: "ヘスは、空の高いところの空気は、宇宙からやってくる放射線でイオンになっていると考えた。夜や日食のときにも気球で調べ、この放射線が太陽から来るものではないことを示した。こうして「宇宙線」が見つかった。",
      fig: "hess-cosmic",
    },
  ],
  stories: [
    {
      title: "お城の近くで生まれる",
      body: "オーストリアのペッガウの近くにある、ヴァルトシュタイン城で生まれた。父は森を管理する仕事をしていた。",
    },
    {
      title: "山の上の観測所",
      body: "1931年、インスブルック大学で、高さ2,300メートルのハーフェレカー山に、宇宙線を観測する観測所をつくった。",
    },
    {
      title: "アメリカでも研究",
      body: "1921〜1923年にはアメリカで研究所の所長などをつとめた。のちにアメリカの市民になり、ニューヨークでくらした。",
    },
  ],
  impact: {
    lead: "宇宙線の発見は、宇宙からやってくる放射線の研究の始まりになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "気球での観測",
        value: "1911〜1913年",
        note: "高さによる空気のイオンの量の変化をはかった。",
        source: {
          label: "NobelPrize.org「Victor F. Hess – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1936/hess/biographical/",
        },
      },
      {
        label: "山の上の観測所",
        value: "高さ2,300メートル",
        note: "ハーフェレカー山につくった宇宙線の観測所。",
        source: {
          label: "NobelPrize.org「Victor F. Hess – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1936/hess/biographical/",
        },
      },
    ],
    moneyNote:
      "宇宙線の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（放射線）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と放射線）", href: "/learn/ko-rika" },
    { label: "C・T・R・ウィルソン（霧箱）", href: "/learn/nobel/ctrwilson" },
    { label: "ベクレル（放射線の発見）", href: "/learn/nobel/becquerel" },
    { label: "アンダーソン（同じ年の受賞）", href: "/learn/nobel/canderson" },
    {
      label: "ヴァルター・ヘス（同じ名字の別の受賞者・間脳）",
      href: "/learn/nobel/whess",
    },
    {
      label: "チェレンコフ（宇宙線の研究にも使われた光）",
      href: "/learn/nobel/cherenkov",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1936」",
      url: "https://www.nobelprize.org/prizes/physics/1936/summary/",
    },
    {
      label: "NobelPrize.org「Victor F. Hess – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1936/hess/facts/",
    },
    {
      label: "NobelPrize.org「Victor F. Hess – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1936/hess/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

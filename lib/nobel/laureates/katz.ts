import type { NobelLaureate } from "../types";

// バーナード・カッツ（1970年 生理学・医学賞、3分の1。フォン・オイラー、アクセルロッドとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-08）。1970年の summary は読めなかった。
// 神経・シナプス・アセチルコリンの説明は facts のことば。「量子」「小包」ということばは読んだページにないので書かない。
// 戦争中の仕事・生まれの話・家族のことは書かない。ドイツを出た年だけ短く書く。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const KATZ: NobelLaureate = {
  id: "katz",
  group: "world",
  name: "バーナード・カッツ",
  reading: "ばーなーど・かっつ",
  nameEn: "Bernard Katz",
  year: 1970,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the humoral transmitters in the nerve terminals and the mechanism for their storage, release and inactivation",
  motivationJa:
    "神経の末端で信号を伝える物質と、それがたくわえられ、出され、はたらきを止められるしくみについての発見に対して（フォン・オイラー、アクセルロッドとともに）",
  living: false,
  hitokoto:
    "神経から筋肉へ信号が伝わるところで、信号物質のアセチルコリンが決まった量ずつ出されることを示した、イギリスの科学者。",
  data: [
    ["生まれ", "1911年3月26日、ドイツのライプツィヒ"],
    ["亡くなった日", "2003年4月20日"],
    ["受賞", "1970年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "ユニバーシティ・カレッジ・ロンドン（イギリス）"],
    ["学び", "1929〜1934年 ライプツィヒ大学で医学、1938年 ロンドン大学で博士"],
    [
      "しごと",
      "1935年から ロンドンでヒルのもとで研究、1939年 オーストラリアのシドニー、1952年 ユニバーシティ・カレッジ・ロンドンの生物物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "人や動物の神経は、長くのびた神経細胞がたくさん集まってできている。細胞から細胞への信号は、小さな電流と、「信号物質」という特別な物質で伝えられる。そのつなぎ目をシナプスという。",
      fig: "katz-nerve",
    },
    {
      title: "どう考えたか",
      body: "1950年代、カッツは、運動神経の信号がどのように筋肉を動かすのかを、電気のわずかな変化をはかって調べた。",
      fig: "katz-measure",
    },
    {
      title: "どう確かめられたか",
      body: "たとえば、シナプスで信号物質のアセチルコリンが、決まった量ずつ出されることを示した。",
      fig: "katz-ach",
    },
  ],
  stories: [
    {
      title: "ライプツィヒで医学を",
      body: "ライプツィヒのアルベルト・ギムナジウムで学んだあと、ライプツィヒ大学で医学を学び、1933年には生理学の研究で賞を受けた。",
    },
    {
      title: "ロンドンのヒルのもとへ",
      body: "1935年2月にドイツを出て、ロンドンのユニバーシティ・カレッジで、ヒルのもとで博士をめざす学生になった。",
    },
    {
      title: "シドニーでエクルズと",
      body: "1939年、オーストラリアのシドニーでエクルズの研究室に入り、エクルズやカフラーと神経と筋肉の研究をした。",
    },
  ],
  impact: {
    lead: "神経から筋肉へ信号が伝わるしくみを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "アセチルコリン",
        value: "決まった量ずつ",
        note: "シナプスで信号物質のアセチルコリンが決まった量ずつ出されることを示した。",
        source: {
          label: "NobelPrize.org「Bernard Katz – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1970/katz/facts/",
        },
      },
      {
        label: "神経と筋肉のつなぎ目",
        value: "物理と化学のしくみ",
        note: "神経から筋肉へ信号が伝わる物理・化学のしくみを主に研究した。",
        source: {
          label: "NobelPrize.org「Bernard Katz – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1970/katz/biographical/",
        },
      },
    ],
    moneyNote:
      "神経の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ベルト・ザクマン（ロンドンの研究室で学んだ）", href: "/learn/nobel/sakmann" },
    { label: "中学理科（刺激と反応・神経）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・神経と筋肉）", href: "/learn/ko-rika" },
    { label: "ヒル（ロンドンでの先生）", href: "/learn/nobel/hill" },
    { label: "エクルズ（シドニーの研究室）", href: "/learn/nobel/eccles" },
    { label: "アクセルロッド（同じ年に受賞）", href: "/learn/nobel/axelrod" },
    {
      label: "フォン・オイラー（同じ年に受賞）",
      href: "/learn/nobel/voneuler",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Bernard Katz – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1970/katz/facts/",
    },
    {
      label: "NobelPrize.org「Bernard Katz – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1970/katz/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};

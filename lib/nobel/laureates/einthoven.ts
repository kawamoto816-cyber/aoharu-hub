import type { NobelLaureate } from "../types";

// ウィレム・アイントホーフェン（1924年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1924年の summary）で確かめた（2026-12-05）。
// 心電図の波の名前（P・Q・R・S・T）や、心電図を最初に記録した年は読んだページにないので書かない。
// 年が書かれているのは、facts の「弦線検流計を1903年につくった」だけ。

export const EINTHOVEN: NobelLaureate = {
  id: "einthoven",
  group: "world",
  name: "ウィレム・アイントホーフェン",
  reading: "うぃれむ・あいんとほーふぇん",
  nameEn: "Willem Einthoven",
  year: 1924,
  field: "medicine",
  share: 1,
  motivationEn: "for his discovery of the mechanism of the electrocardiogram",
  motivationJa: "心電図のしくみを発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "心臓が動くときに体の表面に流れる、とても弱い電気を正確にはかる装置「弦線検流計」をつくり、心電図を病気を調べる道具にした人。",
  photo: {
    src: "/media/nobel/einthoven.jpg",
    width: 400,
    height: 524,
    alt: "ひげの男性の白黒の肖像写真",
    caption: "ウィレム・アイントホーフェン（1906年、ライデン大学）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Willem_Einthoven.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1860年5月21日、オランダ領東インドのジャワ島スマラン（いまのインドネシア）",
    ],
    ["亡くなった日", "1927年9月29日、オランダのライデン"],
    ["受賞", "1924年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "ライデン大学"],
    ["学び", "ユトレヒト大学で医学を学ぶ（1885年 博士）"],
    ["しごと", "1886年からライデン大学の生理学の教授（一生ここで研究）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1800年代の終わり、心臓が動くと、体の表面にとても弱い電気が流れることがわかっていた。けれど、その電気はあまりに弱く、正確にはかる方法がなかった。",
      fig: "einthoven-weak",
    },
    {
      title: "どう考えたか",
      body: "アイントホーフェンは、むずかしい計算で直さなくても、とても弱い電気を正確にはかれる装置「弦線検流計」を考えた。完成までに3年かかり、1903年にできあがった。",
      fig: "einthoven-string",
    },
    {
      title: "どう確かめられたか",
      body: "弦線検流計で、心臓の電気の変化を正確に記録できるようになった。これが心電図だ。アイントホーフェンは心電図をあらゆる面から調べ、この研究でノーベル賞を受けた。",
      fig: "einthoven-ecg",
    },
  ],
  stories: [
    {
      title: "ジャワ島で生まれる",
      body: "父はジャワ島の軍医で、のちにスマランで町の医者になった。6歳のときに父がなくなり、4年後、母と6人の子どもでオランダのユトレヒトにうつった。",
    },
    {
      title: "ボート部をつくる",
      body: "学生のころはスポーツが大好きで、ユトレヒトの学生ボートクラブをつくった1人だった。体操とフェンシングの会の会長もつとめた。",
    },
    {
      title: "物理学者のような医者",
      body: "biographical によると、本人の才能は、生理学よりも物理学に向いていた。目のピントあわせや、目の錯覚、音の研究もした。",
    },
  ],
  impact: {
    lead: "心電図は、心臓の病気を調べる大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "弦線検流計",
        value: "1903年",
        note: "とても弱い電気を正確にはかる装置をつくった。",
        source: {
          label: "NobelPrize.org「Willem Einthoven – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1924/einthoven/facts/",
        },
      },
      {
        label: "完成までの年月",
        value: "3年",
        note: "弦線検流計の改良に、3年間の努力が必要だった。",
        source: {
          label: "NobelPrize.org「Willem Einthoven – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1924/einthoven/biographical/",
        },
      },
    ],
    moneyNote:
      "心電図の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（心臓と血液のじゅんかん）", href: "/learn/chu-rika" },
    { label: "クローグ（毛細血管と血液の流れ）", href: "/learn/nobel/krogh" },
    { label: "クルナン（心臓カテーテル法）", href: "/learn/nobel/cournand" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1924」",
      url: "https://www.nobelprize.org/prizes/medicine/1924/summary/",
    },
    {
      label: "NobelPrize.org「Willem Einthoven – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1924/einthoven/facts/",
    },
    {
      label: "NobelPrize.org「Willem Einthoven – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1924/einthoven/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

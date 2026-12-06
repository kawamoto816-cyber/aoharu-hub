import type { NobelLaureate } from "../types";

// アンドレ・ルヴォフ（1965年 生理学・医学賞、3分の1。ジャコブ、モノーとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1965年の summary）で確かめた（2026-12-06）。
// 「プロウイルス」「ビタミン」ということばは読んだページにないので使わない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const LWOFF: NobelLaureate = {
  id: "lwoff",
  group: "world",
  name: "アンドレ・ルヴォフ",
  reading: "あんどれ・るゔぉふ",
  nameEn: "André Lwoff",
  year: 1965,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning genetic control of enzyme and virus synthesis",
  motivationJa:
    "酵素とウイルスがつくられるときの、遺伝子による調節についての発見に対して（ジャコブ、モノーとともに）",
  living: false,
  hitokoto:
    "細菌にとりつくウイルス（バクテリオファージ）の遺伝子が、細菌の中で「ねむったまま」になり、紫外線などをきっかけに目をさますことを明らかにした、フランスの微生物学者。",
  data: [
    ["生まれ", "1902年5月8日、フランスのエネ＝ル＝シャトー"],
    ["亡くなった日", "1994年9月30日"],
    ["受賞", "1965年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "パスツール研究所（フランス、パリ）"],
    ["学び", "1927年 医学の博士、1932年 理学の博士"],
    [
      "しごと",
      "19歳から パスツール研究所、1938年 部長、1959年 パリ大学理学部の微生物学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "バクテリオファージは、細菌にとりつき、自分の遺伝子を細菌の中に入れるウイルスである。細菌の中で、その遺伝子はどうなるのか。",
      fig: "lwoff-phage",
    },
    {
      title: "どう考えたか",
      body: "1950年代のはじめ、ルヴォフは、ファージの遺伝子が細菌の遺伝子の中に入りこみ、ねむったままになっていることを説明した。このしくみを「溶原化」という。",
      fig: "lwoff-latent",
    },
    {
      title: "どう確かめられたか",
      body: "1950年、ルヴォフたちは、紫外線を当てると、ねむっていた遺伝子が目をさまし、新しいファージがつくられることを見つけた。",
      fig: "lwoff-uv",
    },
  ],
  stories: [
    {
      title: "19歳で研究所へ",
      body: "理学を学び、医学も1年学んだあと、19歳でパスツール研究所に入った。",
    },
    {
      title: "17年いっしょの先生",
      body: "1921年から、すぐれた微生物学者シャトンのもとで学び、17年間いっしょに研究した。",
    },
    {
      title: "ドイツとイギリスで",
      body: "1932〜1933年にはドイツのハイデルベルクのマイヤーホフの研究室で、1936年には妻とともにイギリスのケンブリッジのケイリンの研究室で研究した。",
    },
  ],
  impact: {
    lead: "ウイルスの遺伝子が、細菌の中でねむったり目をさましたりするしくみを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "紫外線のきっかけ",
        value: "1950年",
        note: "紫外線を当てると、新しいファージがつくられることを見つけた。",
        source: {
          label: "NobelPrize.org「André Lwoff – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1965/lwoff/biographical/",
        },
      },
      {
        label: "ポリオウイルスの研究",
        value: "1954年から",
        note: "ポリオウイルスの研究を始めた。",
        source: {
          label: "NobelPrize.org「André Lwoff – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1965/lwoff/biographical/",
        },
      },
    ],
    moneyNote:
      "ウイルスと細菌の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物のはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝子とウイルス）", href: "/learn/ko-rika" },
    { label: "ジャコブ（パスツール研究所の仲間）", href: "/learn/nobel/jacob" },
    { label: "モノー（同じ年に受賞）", href: "/learn/nobel/monod" },
    {
      label: "マイヤーホフ（ハイデルベルクの研究室）",
      href: "/learn/nobel/meyerhof",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1965」",
      url: "https://www.nobelprize.org/prizes/medicine/1965/summary/",
    },
    {
      label: "NobelPrize.org「André Lwoff – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1965/lwoff/facts/",
    },
    {
      label: "NobelPrize.org「André Lwoff – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1965/lwoff/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

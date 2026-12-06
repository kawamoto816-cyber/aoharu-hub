import type { NobelLaureate } from "../types";

// ニコライ・バソフ（1964年 物理学賞、4分の1。タウンズが2分の1、プロホロフが4分の1）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1964年の summary）で確かめた（2026-12-06）。
// 軍の学校・戦争のこと、政府や平和委員会などの役目は書かない。亡くなった場所は facts だけなので書かない。
// 図の1枚目はタウンズのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const BASOV: NobelLaureate = {
  id: "basov",
  group: "world",
  name: "ニコライ・バソフ",
  reading: "にこらい・ばそふ",
  nameEn: "Nicolay Gennadiyevich Basov",
  year: 1964,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for fundamental work in the field of quantum electronics, which has led to the construction of oscillators and amplifiers based on the maser-laser principle",
  motivationJa:
    "量子エレクトロニクスの分野での基本的な研究で、メーザー・レーザーの原理による発振器と増幅器をつくることにつながったことに対して（プロホロフ、タウンズとともに）",
  living: false,
  hitokoto:
    "アンモニアの分子を使った「分子発振器」や、半導体のレーザーをつくった、ソ連（今のロシア）の物理学者。",
  data: [
    ["生まれ", "1922年12月14日、ウスマニ（ヴォロネジの近く、今のロシア）"],
    ["亡くなった日", "2001年7月1日"],
    ["受賞", "1964年 ノーベル物理学賞（4分の1）"],
    ["受賞のときの所属", "レベデフ物理学研究所（モスクワ）"],
    [
      "学び",
      "モスクワ工学物理大学で物理学を学ぶ、1956年 博士論文「分子発振器」",
    ],
    [
      "しごと",
      "1950年から レベデフ物理学研究所、のちに副所長・量子無線物理学の研究室長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光のつぶ（光子）が原子に当たると、電子が低いエネルギーの段に下り、同じエネルギーの光子がもう1つ出ることがある。これを「誘導放出」という。これを実際に役立てられないか。",
      fig: "townes-stimulated",
    },
    {
      title: "どう考えたか",
      body: "1952年から、バソフはプロホロフとともに、まず理論で、つぎに実験で、発振器をつくろうとした。1956年の博士論文では、アンモニアの分子の流れを使った「分子発振器」をまとめた。",
      fig: "basov-ammonia",
    },
    {
      title: "どう確かめられたか",
      body: "1963年のはじめには、ガリウムヒ素の結晶を使った、半導体のレーザーをつくった。メーザーはそろったマイクロ波を、レーザーはそろった光を出す。",
      fig: "basov-semiconductor",
    },
  ],
  stories: [
    {
      title: "森を調べた父",
      body: "父はヴォロネジの森林研究所の教授で、森の帯が地下水や地面の水の流れにあたえる影響を、一生をかけて調べた。",
    },
    {
      title: "物理学者の夫婦",
      body: "1950年に結婚した。妻のクセニヤも物理学者だった。",
    },
    {
      title: "雑誌の編集長",
      body: "科学の雑誌「プリローダ（自然）」と「量子エレクトロニクス」の編集長をつとめた。",
    },
  ],
  impact: {
    lead: "メーザーとレーザーの原理を、実際の発振器や増幅器にすることにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "分子発振器",
        value: "1956年",
        note: "アンモニアの分子の流れを使った分子発振器を、博士論文にまとめた。",
        source: {
          label: "NobelPrize.org「Nicolay G. Basov – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1964/basov/biographical/",
        },
      },
      {
        label: "半導体レーザー",
        value: "1963年のはじめ",
        note: "ガリウムヒ素の結晶を使った半導体のレーザーをつくった。",
        source: {
          label: "NobelPrize.org「Nicolay G. Basov – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1964/basov/biographical/",
        },
      },
    ],
    moneyNote:
      "メーザー・レーザーの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
    { label: "タウンズ（同じ年に受賞）", href: "/learn/nobel/townes" },
    { label: "アインシュタイン（光のつぶ）", href: "/learn/nobel/einstein" },
    { label: "プロホロフ（いっしょに研究）", href: "/learn/nobel/prokhorov" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1964」",
      url: "https://www.nobelprize.org/prizes/physics/1964/summary/",
    },
    {
      label: "NobelPrize.org「Nicolay G. Basov – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1964/basov/facts/",
    },
    {
      label: "NobelPrize.org「Nicolay G. Basov – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1964/basov/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

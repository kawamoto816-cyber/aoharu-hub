import type { NobelLaureate } from "../types";

// アレクサンドル・プロホロフ（1964年 物理学賞、4分の1。タウンズが2分の1、バソフが4分の1）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1964年の summary）で確かめた（2026-12-06）。
// 戦争とけがのことは書かない。オーストラリアからソ連にうつったことは短い事実だけにする。
// 「常磁性増幅器」「開放共振器」ということばは読んだページにないので、ページのことば（開いた形の空洞）にする。
// 亡くなった場所は facts だけなので書かない。図の1枚目はタウンズのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const PROKHOROV: NobelLaureate = {
  id: "prokhorov",
  group: "world",
  name: "アレクサンドル・プロホロフ",
  reading: "あれくさんどる・ぷろほろふ",
  nameEn: "Aleksandr Mikhailovich Prokhorov",
  year: 1964,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for fundamental work in the field of quantum electronics, which has led to the construction of oscillators and amplifiers based on the maser-laser principle",
  motivationJa:
    "量子エレクトロニクスの分野での基本的な研究で、メーザー・レーザーの原理による発振器と増幅器をつくることにつながったことに対して（バソフ、タウンズとともに）",
  living: false,
  hitokoto:
    "ルビーをレーザーの材料にすることや、レーザーのための「開いた形の空洞」を考えた、オーストラリア生まれのソ連（今のロシア）の物理学者。",
  data: [
    ["生まれ", "1916年7月11日、オーストラリアのアサートン"],
    ["亡くなった日", "2002年1月8日"],
    ["受賞", "1964年 ノーベル物理学賞（4分の1）"],
    ["受賞のときの所属", "レベデフ物理学研究所（モスクワ）"],
    [
      "学び",
      "1934年 レニングラード大学の物理学部に入り、1939年 卒業、1951年 博士",
    ],
    [
      "しごと",
      "1954年から レベデフ物理学研究所の振動研究室の室長、モスクワ大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光のつぶ（光子）が原子に当たると、電子が低いエネルギーの段に下り、同じエネルギーの光子がもう1つ出ることがある（誘導放出）。これを実際に役立てられないか。",
      fig: "townes-stimulated",
    },
    {
      title: "どう考えたか",
      body: "バソフとともに、アンモニアで動く分子発振器をつくった。1955年には、ルビーの性質を調べ、1957年に、ルビーをレーザーの材料にすることを考えた。",
      fig: "prokhorov-ruby",
    },
    {
      title: "どう確かめられたか",
      body: "1958年、遠赤外線のレーザーのために、新しい形の空洞を考えた。これはのちに「開いた形の空洞」とよばれた。つくりは、ファブリ・ペロー干渉計という光の測定器と同じだった。",
      fig: "prokhorov-cavity",
    },
  ],
  stories: [
    {
      title: "オーストラリア生まれ",
      body: "オーストラリアで生まれ、1923年に両親とソ連にうつった。",
    },
    {
      title: "地理学者の妻",
      body: "1941年に結婚した。妻は地理学者だった。",
    },
    {
      title: "研究室から生まれた研究室",
      body: "プロホロフの振動研究室から、1959年に電波天文学の研究室、1962年にバソフが率いる量子無線物理学の研究室が分かれた。",
    },
  ],
  impact: {
    lead: "メーザーとレーザーの原理を、実際の発振器や増幅器にすることにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ルビーをレーザーの材料に",
        value: "1957年",
        note: "ルビーの性質を調べ、レーザーの材料にすることを考えた。",
        source: {
          label: "NobelPrize.org「Aleksandr M. Prokhorov – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1964/prokhorov/biographical/",
        },
      },
      {
        label: "開いた形の空洞",
        value: "1958年",
        note: "遠赤外線のレーザーのために、新しい形の空洞を考えた。",
        source: {
          label: "NobelPrize.org「Aleksandr M. Prokhorov – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1964/prokhorov/biographical/",
        },
      },
    ],
    moneyNote:
      "メーザー・レーザーの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
    { label: "バソフ（いっしょに研究）", href: "/learn/nobel/basov" },
    { label: "タウンズ（同じ年に受賞）", href: "/learn/nobel/townes" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1964」",
      url: "https://www.nobelprize.org/prizes/physics/1964/summary/",
    },
    {
      label: "NobelPrize.org「Aleksandr M. Prokhorov – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1964/prokhorov/facts/",
    },
    {
      label: "NobelPrize.org「Aleksandr M. Prokhorov – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1964/prokhorov/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

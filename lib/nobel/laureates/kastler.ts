import type { NobelLaureate } from "../types";

// アルフレッド・カストレル（1966年 物理学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1966年の summary）で確かめた（2026-12-06）。
// 「原子時計」は読んだページにないので書かない。レーザーとのつながりは facts のことばのとおりに書く。
// 占領の時代や、先生の消息のことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const KASTLER: NobelLaureate = {
  id: "kastler",
  group: "world",
  name: "アルフレッド・カストレル",
  reading: "あるふれっど・かすとれる",
  nameEn: "Alfred Kastler",
  year: 1966,
  field: "physics",
  share: 1,
  motivationEn:
    "for the discovery and development of optical methods for studying Hertzian resonances in atoms",
  motivationJa:
    "原子の中のヘルツ共鳴（電波の共鳴）を、光を使って調べる方法を見つけ、発展させたことに対して",
  living: false,
  hitokoto:
    "光を使って、原子の中の電子を高いエネルギーの段に「くみ上げる」方法（光ポンピング）を考えた、フランスの物理学者。",
  data: [
    [
      "生まれ",
      "1902年5月3日、ゲブヴィレール（アルザス、当時のドイツ、今のフランス）",
    ],
    ["亡くなった日", "1984年1月7日"],
    ["受賞", "1966年 ノーベル物理学賞（ひとりで受賞）"],
    [
      "受賞のときの所属",
      "高等師範学校（エコール・ノルマル・シュペリウール、パリ）",
    ],
    ["学び", "1921年 高等師範学校に入る"],
    [
      "しごと",
      "高校の先生、1938年 ボルドー大学の教授、1941年から パリの高等師範学校",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子や分子の中の電子は、決まったエネルギーの段にいる。段から段へうつるとき、決まった振動数の光を出したり、すいこんだりする。",
      fig: "kastler-levels",
    },
    {
      title: "どう考えたか",
      body: "1950年、カストレルは、光などの電磁波を使って、電子を決まった高い段へ「くみ上げ」、決まった低い段へもどすことができると考えた。この方法を「光ポンピング」という。",
      fig: "kastler-pump",
    },
    {
      title: "どう確かめられたか",
      body: "1951年からは、ブロッセルとともにパリでこの方法をみがいた。これで、エネルギーの段を正確にはかれるようになり、レーザーの発展にもとても大切なものになった。",
      fig: "kastler-precise",
    },
  ],
  stories: [
    {
      title: "数学の先生のおかげ",
      body: "コルマールの高校の数学の先生たちが、はじめて科学への興味を目ざめさせてくれた。",
    },
    {
      title: "妻のささえ",
      body: "1924年に結婚した妻のエリーズは、歴史の先生として働き、夫が空いた時間をすべて研究に使えるようにした。",
    },
    {
      title: "「光は国境をこえる」",
      body: "1962年、「光はすべての境界をこえる」ときざまれた、第1回のミーズ・メダルを受けた。",
    },
  ],
  impact: {
    lead: "原子のエネルギーの段を、光で正確に調べる方法をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "光ポンピングの考え",
        value: "1950年",
        note: "光などで電子を決まった高い段へくみ上げる考えを出した。",
        source: {
          label: "NobelPrize.org「Alfred Kastler – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1966/kastler/facts/",
        },
      },
      {
        label: "レーザーの発展",
        value: "とても大切",
        note: "エネルギーの段を正確にはかれるようになり、レーザーの発展にとても大切だった。",
        source: {
          label: "NobelPrize.org「Alfred Kastler – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1966/kastler/facts/",
        },
      },
    ],
    moneyNote:
      "光ポンピングの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "クロード・コーエン＝タヌージ（研究室の教え子）", href: "/learn/nobel/cohentannoudji" },
    { label: "中学理科（光の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
    { label: "タウンズ（メーザーとレーザー）", href: "/learn/nobel/townes" },
    { label: "ボーア（原子のエネルギーの段）", href: "/learn/nobel/bohr" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1966」",
      url: "https://www.nobelprize.org/prizes/physics/1966/summary/",
    },
    {
      label: "NobelPrize.org「Alfred Kastler – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1966/kastler/facts/",
    },
    {
      label: "NobelPrize.org「Alfred Kastler – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1966/kastler/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

import type { NobelLaureate } from "../types";

// ロバート・マリケン（1966年 化学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1966年の summary）で確かめた（2026-12-06）。
// 「分子全体に広がる電子」ということばは読んだページにないので、facts のことば（分子の中の電子の動き）にする。
// 戦争中のプルトニウムの計画の仕事と、大使館での仕事は書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const MULLIKEN: NobelLaureate = {
  id: "mulliken",
  group: "world",
  name: "ロバート・マリケン",
  reading: "ろばーと・まりけん",
  nameEn: "Robert S. Mulliken",
  year: 1966,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his fundamental work concerning chemical bonds and the electronic structure of molecules by the molecular orbital method",
  motivationJa:
    "分子軌道法によって、化学結合と分子の電子のつくりについて基本的な研究をしたことに対して",
  living: false,
  hitokoto:
    "量子力学を使って、分子の中で電子がどう動くかを表す「分子軌道」の考えを育てた、アメリカの化学者・物理学者。",
  data: [
    ["生まれ", "1896年6月7日、アメリカのニューベリーポート"],
    ["亡くなった日", "1986年10月31日"],
    ["受賞", "1966年 ノーベル化学賞（ひとりで受賞）"],
    ["受賞のときの所属", "シカゴ大学（アメリカ）"],
    ["学び", "1917年 マサチューセッツ工科大学を卒業、1921年 シカゴ大学で博士"],
    [
      "しごと",
      "1926〜1928年 ニューヨーク大学、1928年から シカゴ大学（1931年 物理学の教授）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ボーアの原子のモデルでは、電子は原子核のまわりの、決まった数だけ入る「殻」を回っている。原子どうしは、電子を分け合って殻をうめることで結びつくと考えられていた。",
      fig: "mulliken-shells",
    },
    {
      title: "どう考えたか",
      body: "分子の中で、電子はどのように動いているのか。マリケンは、原子どうしが電子を分け合うようすを、もっとくわしく表そうとした。",
      fig: "mulliken-share",
    },
    {
      title: "どう確かめられたか",
      body: "1920年代の半ばから、量子力学を使って、分子の中の電子の動きを表すくわしいモデル「分子軌道」をつくった。これで、分子の電子のいろいろな状態を整理した。",
      fig: "mulliken-orbital",
    },
  ],
  stories: [
    {
      title: "化学の教授の子",
      body: "父は有機化学の教授だった。",
    },
    {
      title: "物理学の教授として",
      body: "化学賞を受けたが、シカゴ大学では長く物理学の教授をつとめ、1961年からは物理学と化学の教授になった。",
    },
    {
      title: "車とじゅうたんと美術",
      body: "楽しみは、車の運転、東洋のじゅうたん、美術だった。",
    },
  ],
  impact: {
    lead: "分子の中の電子の動きを表す方法を育て、化学結合の理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "分子軌道",
        value: "1920年代の半ばから",
        note: "量子力学で、分子の中の電子の動きを表すモデルをつくった。",
        source: {
          label: "NobelPrize.org「Robert S. Mulliken – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1966/mulliken/facts/",
        },
      },
      {
        label: "電子の状態の整理",
        value: "分子のいろいろな状態",
        note: "分子の電子の状態を、主に分子軌道の考えで整理した。",
        source: {
          label: "NobelPrize.org「Robert S. Mulliken – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1966/mulliken/biographical/",
        },
      },
    ],
    moneyNote:
      "分子軌道の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・化学結合）", href: "/learn/ko-rika" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
    { label: "ポーリング（化学結合）", href: "/learn/nobel/pauling" },
    { label: "福井謙一（電子の軌道と反応）", href: "/learn/nobel/fukui" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1966」",
      url: "https://www.nobelprize.org/prizes/chemistry/1966/summary/",
    },
    {
      label: "NobelPrize.org「Robert S. Mulliken – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1966/mulliken/facts/",
    },
    {
      label: "NobelPrize.org「Robert S. Mulliken – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1966/mulliken/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

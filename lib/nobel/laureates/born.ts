import type { NobelLaureate } from "../types";

// マックス・ボルン（1954年 物理学賞、半分。のこり半分はボーテ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1954年の summary）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。1933年にドイツを離れたことは短い事実だけにする。戦争のことは書かない。
// ノーベル財団の肖像は撮影者（Lotte Meitner-Graf）の著作権が残るおそれがあるので使わない。
// 写真は1936年にインドのバンガロールの写真館でとられた肖像（インドの法律で保護期間が切れたパブリックドメイン）。

export const BORN: NobelLaureate = {
  id: "born",
  group: "world",
  name: "マックス・ボルン",
  reading: "まっくす・ぼるん",
  nameEn: "Max Born",
  year: 1954,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his fundamental research in quantum mechanics, especially for his statistical interpretation of the wavefunction",
  motivationJa:
    "量子力学の基本的な研究、とくに波動関数を統計的に（確率として）読みとく考え方を示したことに対して（ボーテと半分ずつ）",
  living: false,
  hitokoto:
    "原子の中の電子のふるまいを「確実にこうなる」ではなく「どれくらいの確率でそうなるか」で予測するという、量子力学の大切な読みとき方を示した人。",
  photo: {
    src: "/media/nobel/born.jpg",
    width: 400,
    height: 562,
    alt: "スーツにネクタイの男性の古い肖像写真と、右下のサイン",
    caption: "マックス・ボルン（1936年、インドのバンガロールで）",
    credit: {
      via: "Wikimedia Commons",
      author: "Cyril Studio（バンガロール）",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Max_Born_signed_portrait_Cyril_Studio_Bangalore_18_March_1936.png",
    },
  },
  data: [
    [
      "生まれ",
      "1882年12月11日、ドイツのブレスラウ（今はポーランドのヴロツワフ）",
    ],
    ["亡くなった日", "1970年1月5日"],
    ["受賞", "1954年 ノーベル物理学賞（ボーテとともに。半分）"],
    ["受賞のときの所属", "エディンバラ大学（イギリス）"],
    [
      "学び",
      "ブレスラウ、ハイデルベルク、チューリッヒ、ゲッティンゲンの大学。1907年 ゲッティンゲン大学を卒業",
    ],
    [
      "しごと",
      "1919年 フランクフルト大学の教授、1921年 ゲッティンゲン大学の教授、1933年 ドイツを離れてケンブリッジ大学へ、1936年 エディンバラ大学の教授（1953年まで）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ボーアの原子の理論では、電子は原子核のまわりの決まった軌道のあいだをとびうつり、決まった波長の光を出したり吸ったりする。水素の原子はうまく説明できたが、もっと複雑な原子や分子にはそのままでは使えなかった。",
      fig: "born-question",
    },
    {
      title: "どう考えたか",
      body: "1925年ごろのハイゼンベルクの研究をきっかけに、ボルンは1925年から1926年にかけて、ハイゼンベルク、ヨルダンとともに、量子力学の土台となる考え（行列力学）をまとめて発表した。",
      fig: "born-matrix",
    },
    {
      title: "どう確かめられたか",
      body: "そのすぐあと、シュレーディンガーの波の方程式は、ものの値を「確実に」ではなく「統計的に（確率として）」予測するものだと読みとけることを示した。この考え方が、量子力学の大切な土台になった。",
      fig: "born-probability",
    },
  ],
  stories: [
    {
      title: "シュテルンが実験を始めた場所",
      body: "1919年、フランクフルト大学の教授になったとき、シュテルンが助手になった。シュテルンのよく知られた実験は、ここで始まった。",
    },
    {
      title: "ゲッティンゲンの仲間たち",
      body: "ゲッティンゲン大学では、パウリ、ハイゼンベルク、ディラック、ゲッパート＝メイヤーなど、のちに名を知られる多くの研究者がボルンといっしょに研究した。",
    },
    {
      title: "インドで半年",
      body: "1935年から1936年の冬、インドのバンガロールにあるインド理科大学で、ラマンのもとで6か月をすごした。上の写真は、1936年3月にバンガロールの写真館でとられたもの。",
    },
  ],
  impact: {
    lead: "電子などの小さな粒のふるまいを「確率」で考える、量子力学の読みとき方を示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "行列力学",
        value: "1925〜1926年",
        note: "ハイゼンベルク、ヨルダンとともに、量子力学の土台となる研究を発表した。",
        source: {
          label: "NobelPrize.org「Max Born – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1954/born/biographical/",
        },
      },
      {
        label: "確率で読みとく",
        value: "波の方程式",
        note: "シュレーディンガーの方程式が、確実な値ではなく統計的な予測をあたえると示した。",
        source: {
          label: "NobelPrize.org「Max Born – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1954/born/facts/",
        },
      },
    ],
    moneyNote:
      "量子力学の基本的な研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子と電子）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と量子）", href: "/learn/ko-rika" },
    {
      label: "ハイゼンベルク（いっしょに行列力学を発表）",
      href: "/learn/nobel/heisenberg",
    },
    {
      label: "シュレーディンガー（波の方程式）",
      href: "/learn/nobel/schrodinger",
    },
    { label: "ボーア（原子の理論）", href: "/learn/nobel/bohr" },
    {
      label: "シュテルン（フランクフルトでの助手）",
      href: "/learn/nobel/stern",
    },
    {
      label: "ラマン（バンガロールでともにすごした）",
      href: "/learn/nobel/raman",
    },
    {
      label: "ボーテ（いっしょに受賞・同時計数法）",
      href: "/learn/nobel/bothe",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1954」",
      url: "https://www.nobelprize.org/prizes/physics/1954/summary/",
    },
    {
      label: "NobelPrize.org「Max Born – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1954/born/facts/",
    },
    {
      label: "NobelPrize.org「Max Born – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1954/born/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

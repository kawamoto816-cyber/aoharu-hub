import type { NobelLaureate } from "../types";

// ウィリス・ラム（1955年 物理学賞、半分。のこり半分はクッシュ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1955年の summary）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。ずれの大きさ（数値）は読んだページにないので書かない。
// 写真は1955年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団）。

export const LAMB: NobelLaureate = {
  id: "lamb",
  group: "world",
  name: "ウィリス・ラム",
  reading: "うぃりす・らむ",
  nameEn: "Willis Eugene Lamb",
  year: 1955,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his discoveries concerning the fine structure of the hydrogen spectrum",
  motivationJa:
    "水素のスペクトルの細かい構造（微細構造）についての発見に対して（クッシュと半分ずつ）",
  living: false,
  hitokoto:
    "とても正確な測定で、水素の原子の中で「1つ」のはずのエネルギーの段が、実はほんの少しずれた「2つ」だと見つけた人。このずれは「ラムシフト」とよばれる。",
  photo: {
    src: "/media/nobel/lamb.jpg",
    width: 280,
    height: 396,
    alt: "スーツにネクタイの男性の白黒の肖像写真",
    caption: "ウィリス・ラム（1955年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Willis_Lamb_1955.jpg",
    },
  },
  data: [
    ["生まれ", "1913年7月12日、アメリカのロサンゼルス"],
    ["亡くなった日", "2008年5月15日"],
    ["受賞", "1955年 ノーベル物理学賞（クッシュとともに。半分）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    [
      "学び",
      "カリフォルニア大学バークレー校（1934年 化学で卒業、1938年 理論物理学で博士）",
    ],
    [
      "しごと",
      "1938年 コロンビア大学、1951年 スタンフォード大学の教授、1956〜1962年 オックスフォード大学、1962年 イェール大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ボーアの原子のモデルでは、電子が低いエネルギーの段に下りるとき光を出し、原子ごとに決まった線（スペクトル）ができる。その線をよく見ると、近くにならんだ何本かの線に分かれていた。ディラックはこれを理論で説明しようとした。",
      fig: "lamb-question",
    },
    {
      title: "どう考えたか",
      body: "ディラックの理論では、水素の原子のある2つのエネルギーの段は、ぴったり同じ高さで「1つ」になるはずだった。ラムは、それを正確な測定で確かめようとした。",
      fig: "lamb-levels",
    },
    {
      title: "どう確かめられたか",
      body: "1947年、ラムは正確な測定で、「1つ」のはずの段が、実はエネルギーがほんの少しちがう「2つ」の段だと示した。このずれは「ラムシフト」とよばれるようになった。",
      fig: "lamb-shift",
    },
  ],
  stories: [
    {
      title: "化学から物理へ",
      body: "大学では化学を学んで卒業し、そのあと大学院で理論物理学を学んで博士になった。",
    },
    {
      title: "コロンビア大学の研究室で",
      body: "受賞につながる研究は、1943年から1951年まで関わったコロンビア大学の放射線研究所で行われた。",
    },
    {
      title: "いろいろな大学へ",
      body: "スタンフォード大学のあと、イギリスのオックスフォード大学（1956〜1962年）、アメリカのイェール大学（1962年から）で教えた。",
    },
  ],
  impact: {
    lead: "理論が「同じ」としていたエネルギーの段に、小さなずれがあることを測定で示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ラムシフト",
        value: "1947年",
        note: "水素の原子の、1つのはずのエネルギーの段が2つに分かれていることを示した。",
        source: {
          label: "NobelPrize.org「Willis E. Lamb – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1955/lamb/facts/",
        },
      },
      {
        label: "調べた原子",
        value: "水素・重水素・ヘリウム",
        note: "これらの原子の細かい構造（微細構造）を研究した。",
        source: {
          label: "NobelPrize.org「Willis E. Lamb – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1955/lamb/biographical/",
        },
      },
    ],
    moneyNote:
      "ラムシフトの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光と原子）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子のエネルギー準位）", href: "/learn/ko-rika" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
    {
      label: "ディラック（理論で説明しようとした）",
      href: "/learn/nobel/dirac",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1955」",
      url: "https://www.nobelprize.org/prizes/physics/1955/summary/",
    },
    {
      label: "NobelPrize.org「Willis E. Lamb – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1955/lamb/facts/",
    },
    {
      label: "NobelPrize.org「Willis E. Lamb – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1955/lamb/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

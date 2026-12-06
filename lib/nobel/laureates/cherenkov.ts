import type { NobelLaureate } from "../types";

// パーヴェル・チェレンコフ（1958年 物理学賞、3分の1。フランク、タムとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1958年の summary）で確かめた（2026-12-06）。
// nobelprize.org のページのアドレスは「cerenkov」とつづる。
// 生まれた場所は「ノヴァヤ・チグラ」（facts）と「ヴォロネジ州」（biographical）で書き方がちがうので、出典名をつけて書く。
// 亡くなった場所は書かない。
// 写真は1958年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団）。

export const CHERENKOV: NobelLaureate = {
  id: "cherenkov",
  group: "world",
  name: "パーヴェル・チェレンコフ",
  reading: "ぱーゔぇる・ちぇれんこふ",
  nameEn: "Pavel Alekseyevich Cherenkov",
  year: 1958,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the discovery and the interpretation of the Cherenkov effect",
  motivationJa:
    "チェレンコフ効果の発見とその説明に対して（フランク、タムとともに）",
  living: false,
  hitokoto:
    "水の中で、放射線を出す物質のまわりに青い光が出ることを見つけた人。粒子が、水の中の光よりも速く進むときに出る光で、「チェレンコフ効果」とよばれる。",
  photo: {
    src: "/media/nobel/cherenkov.jpg",
    width: 280,
    height: 396,
    alt: "ネクタイをしめた男性の白黒の肖像写真",
    caption: "パーヴェル・チェレンコフ（1958年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Cerenkov.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1904年7月28日、ロシア（facts ではノヴァヤ・チグラ、biographical ではヴォロネジ州）",
    ],
    ["亡くなった日", "1990年1月6日"],
    ["受賞", "1958年 ノーベル物理学賞（フランク、タムとともに。3分の1）"],
    ["受賞のときの所属", "レベデフ物理学研究所（モスクワ）"],
    ["学び", "1928年 ヴォロネジ大学の物理数学部を卒業"],
    [
      "しごと",
      "1930年 レベデフ物理学研究所、1940年 博士、1953年 実験物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光の速さは、水などの中では、真空の中よりもおそくなる。そのため、水の中では、光よりも速く進む粒子がありうる。",
      fig: "cherenkov-question",
    },
    {
      title: "どう考えたか",
      body: "1934年、ヴァヴィロフのもとで研究していたチェレンコフは、水の中に入れた放射線を出す物質のまわりに、青っぽい光が出ているのを見つけた。",
      fig: "cherenkov-blue",
    },
    {
      title: "どう確かめられたか",
      body: "1937年、タムとフランクがこの光を説明した。電気をもった粒子が水の中を進むと、まわりの電子をみだす。ふつうは目に見える光にならないが、粒子が水の中の光よりも速いと、船が進んだあとの引き波のような光があらわれる。",
      fig: "cherenkov-wave",
    },
  ],
  stories: [
    {
      title: "農家の子から教授へ",
      body: "両親は農民だった。ヴォロネジの大学を出て研究者になり、1953年に実験物理学の教授になった。",
    },
    {
      title: "人工衛星にものった",
      body: "この効果を使った「チェレンコフ検出器」は、速い粒子があるかどうかや、その速さを調べる道具として広く使われるようになり、人工衛星スプートニク3号にものせられた。",
    },
    {
      title: "宇宙線の研究にも",
      body: "チェレンコフ効果は、その後の原子核の実験や、宇宙線の研究にとって、とても大切なものになった。",
    },
  ],
  impact: {
    lead: "速い粒子を見つけて、その速さを調べる道具のもとになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "青い光の発見",
        value: "1934年",
        note: "水の中の放射線を出す物質のまわりに、青っぽい光を見つけた。",
        source: {
          label: "NobelPrize.org「Pavel A. Cherenkov – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1958/cerenkov/facts/",
        },
      },
      {
        label: "チェレンコフ検出器",
        value: "スプートニク3号にも",
        note: "速い粒子の存在と速さを調べる、原子の研究の標準的な道具になった。",
        source: {
          label: "NobelPrize.org「Pavel A. Cherenkov – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1958/cerenkov/biographical/",
        },
      },
    ],
    moneyNote:
      "チェレンコフ効果の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光の進み方）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・光と原子核）", href: "/learn/ko-rika" },
    { label: "ヘス（宇宙線の発見）", href: "/learn/nobel/hess" },
    { label: "ボーテ（同時計数法・宇宙線）", href: "/learn/nobel/bothe" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1958」",
      url: "https://www.nobelprize.org/prizes/physics/1958/summary/",
    },
    {
      label: "NobelPrize.org「Pavel A. Cherenkov – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1958/cerenkov/facts/",
    },
    {
      label: "NobelPrize.org「Pavel A. Cherenkov – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1958/cerenkov/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

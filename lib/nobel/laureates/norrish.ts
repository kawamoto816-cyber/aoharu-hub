import type { NobelLaureate } from "../types";

// ロナルド・ノーリッシュ（1967年 化学賞、4分の1。アイゲンが半分、ポーターが4分の1）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1967年の summary）で確かめた（2026-12-06）。
// 戦争・捕虜・政府の委員会のことは書かない。亡くなった場所は facts だけなので書かない。
// 図の1枚目はアイゲンのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const NORRISH: NobelLaureate = {
  id: "norrish",
  group: "world",
  name: "ロナルド・ノーリッシュ",
  reading: "ろなるど・のーりっしゅ",
  nameEn: "Ronald G.W. Norrish",
  year: 1967,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for their studies of extremely fast chemical reactions, effected by disturbing the equilibrium by means of very short pulses of energy",
  motivationJa:
    "とても短いエネルギーのパルスで、つり合いの状態をみだすことによる、とても速い化学反応の研究に対して（アイゲン、ポーターとともに）",
  living: false,
  hitokoto:
    "教え子のポーターとともに、とても短い光を当てて速い化学反応を起こし、そのようすを光のスペクトルで追う方法をつくった、イギリスの化学者。",
  data: [
    ["生まれ", "1897年11月9日、イギリスのケンブリッジ"],
    ["亡くなった日", "1978年6月7日"],
    ["受賞", "1967年 ノーベル化学賞（4分の1）"],
    ["受賞のときの所属", "物理化学研究所（イギリス、ケンブリッジ）"],
    ["学び", "1915年 ケンブリッジ大学エマニュエル・カレッジの奨学生"],
    ["しごと", "1930年 ケンブリッジ大学の講師、1937〜1965年 物理化学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応では、原子や分子が組みかわって新しい形になる。反応は熱や光の影響を受け、とても速く進むことがある。",
      fig: "eigen-fast",
    },
    {
      title: "どう考えたか",
      body: "1945年から、ノーリッシュは、化学反応のとちゅうで一瞬だけあらわれるものを見る研究を始めた。1940年代の終わりに、教え子のポーターとともに、とても短い光を出す強いランプをつくった。",
      fig: "norrish-flash",
    },
    {
      title: "どう確かめられたか",
      body: "光のエネルギーで分子の反応を起こしたり、分子を反応しやすい部分に分けたりした。物質ごとに決まった光のスペクトルを記録して、反応の進み方を追うことができた。",
      fig: "norrish-spectrum",
    },
  ],
  stories: [
    {
      title: "薬局の父",
      body: "父は若い薬剤師としてケンブリッジに来て、薬局を開き、長い一生をそこですごした。",
    },
    {
      title: "先生たちへの感謝",
      body: "子どものころの先生たちが、見こみのある子に一人ひとり心をこめて教えてくれたことに、深く感謝していた。",
    },
    {
      title: "ずっとケンブリッジ",
      body: "ケンブリッジで生まれ、ケンブリッジ大学で学び、教え、研究を続けた。",
    },
  ],
  impact: {
    lead: "とても速い化学反応を、光を使って見る方法をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "とても短い光のランプ",
        value: "1940年代の終わり",
        note: "ポーターとともに、とても短い光を出す強いランプをつくった。",
        source: {
          label: "NobelPrize.org「Ronald G.W. Norrish – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1967/norrish/facts/",
        },
      },
      {
        label: "反応を調べる方法",
        value: "発展しつづける",
        note: "化学反応のあらゆる面を調べる、強力な方法として発展を続けている。",
        source: {
          label: "NobelPrize.org「Ronald G.W. Norrish – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1967/norrish/biographical/",
        },
      },
    ],
    moneyNote:
      "速い化学反応の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（化学変化と光）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・反応の速さ）", href: "/learn/ko-rika" },
    { label: "アイゲン（同じ年に受賞）", href: "/learn/nobel/eigen" },
    {
      label: "ヒンシェルウッド（反応の速さ）",
      href: "/learn/nobel/hinshelwood",
    },
    {
      label: "ポーター（教え子・いっしょに研究）",
      href: "/learn/nobel/porter",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1967」",
      url: "https://www.nobelprize.org/prizes/chemistry/1967/summary/",
    },
    {
      label: "NobelPrize.org「Ronald G.W. Norrish – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1967/norrish/facts/",
    },
    {
      label: "NobelPrize.org「Ronald G.W. Norrish – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1967/norrish/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

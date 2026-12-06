import type { NobelLaureate } from "../types";

// ジョージ・ポーター（1967年 化学賞、4分の1。アイゲンが半分、ノーリッシュが4分の1）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1967年の summary）で確かめた（2026-12-06）。
// 海軍・レーダーのことは書かない。亡くなった場所は facts だけなので書かない。
// 図はアイゲン・ノーリッシュのページと同じものを使う（同じ研究のため）。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const PORTER: NobelLaureate = {
  id: "porter",
  group: "world",
  name: "ジョージ・ポーター",
  reading: "じょーじ・ぽーたー",
  nameEn: "George Porter",
  year: 1967,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for their studies of extremely fast chemical reactions, effected by disturbing the equilibrium by means of very short pulses of energy",
  motivationJa:
    "とても短いエネルギーのパルスで、つり合いの状態をみだすことによる、とても速い化学反応の研究に対して（アイゲン、ノーリッシュとともに）",
  living: false,
  hitokoto:
    "先生のノーリッシュとともに、とても短い光（フラッシュ）で一瞬だけあらわれる物質を見る「閃光光分解」をつくった、イギリスの化学者。",
  data: [
    ["生まれ", "1920年12月6日、イギリスのスティンフォース（ヨークシャー）"],
    ["亡くなった日", "2002年8月31日"],
    ["受賞", "1967年 ノーベル化学賞（4分の1）"],
    ["受賞のときの所属", "王立研究所（イギリス、ロンドン）"],
    [
      "学び",
      "1938年 リーズ大学の奨学生、1945年 ケンブリッジ大学でノーリッシュのもとで研究",
    ],
    ["しごと", "1955年 シェフィールド大学の教授、1966年 王立研究所の所長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応のとちゅうでは、ほんの一瞬だけあらわれて消える物質がある。それを見るにはどうすればよいか。",
      fig: "eigen-fast",
    },
    {
      title: "どう考えたか",
      body: "1945年からケンブリッジでノーリッシュのもとで研究し、その約1年後、その物質があらわれている時間より短い光を当てる考えを思いついた。1947年の初夏に装置をつくりはじめた。",
      fig: "norrish-flash",
    },
    {
      title: "どう確かめられたか",
      body: "光で反応を起こし、物質ごとに決まった光のスペクトルを記録して、反応の進み方を追った。1949年には、いろいろな気体に使われた。この方法は「閃光光分解」とよばれる。",
      fig: "norrish-spectrum",
    },
  ],
  stories: [
    {
      title: "暗室で見た新しい物質",
      body: "暗室の明かりの下で、新しい、一瞬だけの物質のスペクトルが順にあらわれてきたのを見たことは、一生でいちばんうれしい体験の1つだった。",
    },
    {
      title: "科学を伝える",
      body: "ちがう分野の科学者どうし、科学者とそうでない人とのあいだのコミュニケーションに関心をもち、映画やテレビ番組に多くかかわった。",
    },
    {
      title: "ヨットが趣味",
      body: "いちばんの楽しみは、ヨットだった。",
    },
  ],
  impact: {
    lead: "一瞬だけあらわれる物質を見る方法をつくり、物理・化学・生物の多くの問題に広げました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "とても短い光のランプ",
        value: "1940年代の終わり",
        note: "ノーリッシュとともに、とても短い光を出す強いランプをつくった。",
        source: {
          label: "NobelPrize.org「George Porter – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1967/porter/facts/",
        },
      },
      {
        label: "光合成の研究へ",
        value: "ナノ秒より短く",
        note: "閃光光分解を光合成の問題に使い、ナノ秒より短い時間へ広げていった。",
        source: {
          label: "NobelPrize.org「George Porter – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1967/porter/biographical/",
        },
      },
    ],
    moneyNote:
      "速い化学反応の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（化学変化と光）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・反応の速さ）", href: "/learn/ko-rika" },
    {
      label: "ノーリッシュ（先生・いっしょに研究）",
      href: "/learn/nobel/norrish",
    },
    { label: "アイゲン（同じ年に受賞）", href: "/learn/nobel/eigen" },
    { label: "カルヴィン（光合成のしくみ）", href: "/learn/nobel/calvin" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1967」",
      url: "https://www.nobelprize.org/prizes/chemistry/1967/summary/",
    },
    {
      label: "NobelPrize.org「George Porter – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1967/porter/facts/",
    },
    {
      label: "NobelPrize.org「George Porter – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1967/porter/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

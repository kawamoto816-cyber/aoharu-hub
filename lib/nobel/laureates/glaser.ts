import type { NobelLaureate } from "../types";

// ドナルド・グレーザー（1960年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical と2005年の追記、1960年の summary）で確かめた（2026-12-06）。
// 泡箱に使った液体の名前は読んだページにないので書かない。
// 生物学に移った年は「1960年代から」（facts）と「1962年」（biographical）で書き方がちがうので、出典名をつけて書く。
// 亡くなった場所は facts だけなので書かない。サルの実験のことは書かない。
// 写真は、出どころと権利がはっきりした、すかしの入っていない肖像が見つからなかったので、のせない。

export const GLASER: NobelLaureate = {
  id: "glaser",
  group: "world",
  name: "ドナルド・グレーザー",
  reading: "どなるど・ぐれーざー",
  nameEn: "Donald Arthur Glaser",
  year: 1960,
  field: "physics",
  share: 1,
  motivationEn: "for the invention of the bubble chamber",
  motivationJa: "泡箱の発明に対して（単独受賞）",
  living: false,
  hitokoto:
    "ふっとう寸前の液体の中に、目に見えない粒子の通り道を「泡の列」としてうかび上がらせる「泡箱」を発明した人。",
  data: [
    ["生まれ", "1926年9月21日、アメリカのクリーブランド（オハイオ州）"],
    ["亡くなった日", "2013年2月28日"],
    ["受賞", "1960年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "カリフォルニア大学バークレー校（アメリカ）"],
    [
      "学び",
      "1946年 ケース工科大学（物理学と数学）、カリフォルニア工科大学で博士（facts では1949年）",
    ],
    [
      "しごと",
      "1949年 ミシガン大学、1957年 同じ大学の教授、1959年 カリフォルニア大学バークレー校の物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ウィルソンが発明した霧箱では、電気をもった粒子の通り道を見ることができた。けれども、もっとエネルギーの大きな粒子を調べるには、新しい道具が必要だった。",
      fig: "glaser-cloud",
    },
    {
      title: "どう考えたか",
      body: "1952年、グレーザーは「泡箱」を発明した。箱の中に、ふっとうする寸前の液体を入れておく。電気をもった粒子がその中を走ると、通り道にある原子をイオンにする。",
      fig: "glaser-liquid",
    },
    {
      title: "どう確かめられたか",
      body: "そのあと箱の中の圧力を下げると、イオンのまわりに泡ができる。この泡の列を写真にとって調べれば、粒子の通り道がわかる。こうして、エネルギーの大きな粒子を調べられるようになった。",
      fig: "glaser-bubbles",
    },
  ],
  stories: [
    {
      title: "数学の先生も",
      body: "1946年の春、ケース工科大学で数学を教えた。卒業論文では、うすい金属の膜を電子で調べた。",
    },
    {
      title: "物理学から生物学へ",
      body: "biographical によると1962年、facts によると1960年代から、物理学をはなれて分子生物学の研究に移った。分子生物学には、大学院生のころから心をひかれていた。",
    },
    {
      title: "人の「見る」しくみも研究",
      body: "その後は脳と神経の研究に進み、人がものを見るしくみをコンピューターの模型で調べた。",
    },
  ],
  impact: {
    lead: "目に見えない、エネルギーの大きな粒子の通り道を、写真で調べられるようにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "泡箱の発明",
        value: "1952年",
        note: "ふっとう寸前の液体の中に、粒子の通り道を泡の列として見せる。",
        source: {
          label: "NobelPrize.org「Donald A. Glaser – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1960/glaser/facts/",
        },
      },
      {
        label: "泡箱を使った実験",
        value: "加速器で",
        note: "アメリカの大きな加速器（コスモトロン、ベバトロン）で、粒子の寿命やこわれ方などを調べた。",
        source: {
          label: "NobelPrize.org「Donald A. Glaser – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1960/glaser/biographical/",
        },
      },
    ],
    moneyNote:
      "泡箱の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（物質のすがたと状態変化）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
    {
      label: "C・T・R・ウィルソン（霧箱を発明）",
      href: "/learn/nobel/ctrwilson",
    },
    { label: "アルバレ（液体水素の泡箱）", href: "/learn/nobel/alvarez" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1960」",
      url: "https://www.nobelprize.org/prizes/physics/1960/summary/",
    },
    {
      label: "NobelPrize.org「Donald A. Glaser – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1960/glaser/facts/",
    },
    {
      label: "NobelPrize.org「Donald A. Glaser – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1960/glaser/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

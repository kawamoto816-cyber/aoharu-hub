import type { NobelLaureate } from "../types";

// ウルフ・フォン・オイラー（1970年 生理学・医学賞、3分の1。カッツ、アクセルロッドとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-08）。1970年の summary は読めなかった。
// ノルアドレナリンを見つけた年は、facts が1947年、biographical が1946年と書いているので、両方を出典つきで書く。
// 家族は、父と名づけ親がノーベル賞受賞者であることだけ書く。亡くなった場所は facts だけなので書かない。
// 図の1・2枚目はカッツ・アクセルロッドのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const VONEULER: NobelLaureate = {
  id: "voneuler",
  group: "world",
  name: "ウルフ・フォン・オイラー",
  reading: "うるふ・ふぉん・おいらー",
  nameEn: "Ulf von Euler",
  year: 1970,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the humoral transmitters in the nerve terminals and the mechanism for their storage, release and inactivation",
  motivationJa:
    "神経の末端で信号を伝える物質と、それがたくわえられ、出され、はたらきを止められるしくみについての発見に対して（カッツ、アクセルロッドとともに）",
  living: false,
  hitokoto:
    "神経の信号物質ノルアドレナリンを見つけ、それが小さなふくろにたくわえられていることを示した、スウェーデンの科学者。",
  data: [
    ["生まれ", "1905年2月7日、スウェーデンのストックホルム"],
    ["亡くなった日", "1983年3月9日"],
    ["受賞", "1970年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "カロリンスカ研究所（スウェーデン）"],
    ["学び", "1922年 カロリンスカ研究所の医学生、1930年 博士論文"],
    [
      "しごと",
      "1930〜1939年 カロリンスカ研究所の薬理学の助教授、のちに生理学の教授（1971年まで）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "人や動物の神経は、長くのびた神経線維をもつ、たくさんの細胞でできている。細胞と細胞のあいだは、つなぎ目（シナプス）で、小さな電流と特別な化学物質（神経伝達物質）によって信号がわたされる。",
      fig: "katz-nerve",
    },
    {
      title: "どう考えたか",
      body: "フォン・オイラーは、神経伝達物質のノルアドレナリンを見つけた。危険なときに「たたかうか、にげるか」の信号を出すのに大切な物質である。見つけた年は、ノーベル財団の facts のページでは1947年、略歴のページでは1946年と書かれている。",
      fig: "axelrod-nor",
    },
    {
      title: "どう確かめられたか",
      body: "そのあと、ノルアドレナリンが小さなふくろ（小胞）の中でつくられ、たくわえられていることを示した。1958年からは、神経の中のつぶにたくわえられ、出され、とりこまれるしくみを主に研究した。",
      fig: "voneuler-vesicle",
    },
  ],
  stories: [
    {
      title: "ノーベル賞の家族",
      body: "父のハンス・フォン・オイラー＝ケルピンは1929年のノーベル化学賞を受けた。名づけ親は、1903年にノーベル化学賞を受けたアレニウスだった。",
    },
    {
      title: "世界の研究室をめぐる",
      body: "1930〜1931年、ロンドンのデールの研究室などヨーロッパの研究室で学んだ。1934年にはロンドンのヒルの研究室でも研究した。",
    },
    {
      title: "いくつもの物質を発見",
      body: "ノルアドレナリンのほかにも、腸から取り出した「サブスタンスP」や、1935年のプロスタグランジンなどを見つけた。",
    },
  ],
  impact: {
    lead: "神経の信号物質と、それがたくわえられるしくみを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ノルアドレナリン",
        value: "1946年または1947年",
        note: "神経伝達物質のノルアドレナリンを見つけた（年は資料によってちがう）。",
        source: {
          label: "NobelPrize.org「Ulf von Euler – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1970/euler/facts/",
        },
      },
      {
        label: "プロスタグランジン",
        value: "1935年",
        note: "プロスタグランジンなどの物質を見つけた。",
        source: {
          label: "NobelPrize.org「Ulf von Euler – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1970/euler/biographical/",
        },
      },
    ],
    moneyNote:
      "神経の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ベリストローム、サムエルソン、ベイン（プロスタグランジン）", href: "/learn/nobel/bergstrom" },
    { label: "中学理科（刺激と反応・神経）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・神経とホルモン）", href: "/learn/ko-rika" },
    { label: "カッツ（同じ年に受賞）", href: "/learn/nobel/katz" },
    { label: "アクセルロッド（同じ年に受賞）", href: "/learn/nobel/axelrod" },
    { label: "アレニウス（名づけ親）", href: "/learn/nobel/arrhenius" },
    {
      label: "ヘンリー・デール（ロンドンの研究室）",
      href: "/learn/nobel/dale",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Ulf von Euler – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1970/euler/facts/",
    },
    {
      label: "NobelPrize.org「Ulf von Euler – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1970/euler/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};

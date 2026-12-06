import type { NobelLaureate } from "../types";

// ヴィンセント・デュ・ヴィニョー（1955年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。オキシトシンの体の中でのはたらきの細かいことは書かない。
// アミノ酸の数、人工でつくった年は、読んだページにないので書かない。
// 写真は、使える肖像がたばこを手にしたものだけだったので、のせない。

export const VIGNEAUD: NobelLaureate = {
  id: "vigneaud",
  group: "world",
  name: "ヴィンセント・デュ・ヴィニョー",
  reading: "ゔぃんせんと・でゅ・ゔぃにょー",
  nameEn: "Vincent du Vigneaud",
  year: 1955,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his work on biochemically important sulphur compounds, especially for the first synthesis of a polypeptide hormone",
  motivationJa:
    "生き物にとって大切な硫黄をふくむ物質の研究、とくに、ポリペプチドのホルモンをはじめて人工でつくったことに対して（単独受賞）",
  living: false,
  hitokoto:
    "硫黄をふくむホルモン「オキシトシン」のアミノ酸のならび方を明らかにし、さらに人工でつくることに成功した人。",
  data: [
    ["生まれ", "1901年5月18日、アメリカのシカゴ"],
    ["亡くなった日", "1978年12月11日"],
    ["受賞", "1955年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "コーネル大学（アメリカ）"],
    [
      "学び",
      "イリノイ大学（1923年 卒業、1924年 修士）、1927年 ロチェスター大学で博士",
    ],
    [
      "しごと",
      "1932年 ジョージ・ワシントン大学の生化学部長、1938年 コーネル大学医学部の生化学部長・教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "硫黄という元素は、生き物の体をつくる物質や、体の中の化学の変化の中で大切な役わりをしている。デュ・ヴィニョーは、はじめはインスリンにふくまれる硫黄を研究していた。",
      fig: "vigneaud-question",
    },
    {
      title: "どう考えたか",
      body: "そのあと、脳の下にある下垂体から出る2つのホルモン、オキシトシンとバソプレシンを研究した。オキシトシンは硫黄をふくむホルモンで、人やほ乳類の体ではたらいている。",
      fig: "vigneaud-chain",
    },
    {
      title: "どう確かめられたか",
      body: "1953年、オキシトシンをとり出して、その化学的な組み立てを明らかにした。アミノ酸のならび方がわかった、はじめてのペプチドホルモンになった。さらに、オキシトシンを人工でつくることにも成功した。",
      fig: "vigneaud-synth",
    },
  ],
  stories: [
    {
      title: "病院の研究室から",
      body: "大学を出たあと、1924年から1925年まで、フィラデルフィアの病院で生化学の助手として働いた。",
    },
    {
      title: "海外の研究室をめぐって",
      body: "研究員として、アメリカのジョンズ・ホプキンス大学、イギリスのエディンバラ大学やロンドンの病院で、それぞれの先生のもとで学んだ。",
    },
    {
      title: "硫黄の研究の道を本に",
      body: "1950年にコーネル大学で行った連続講義は、1952年に本『A Trail of Research in Sulphur Chemistry and Metabolism and Related Fields』（硫黄の化学と代謝の研究の道）になった。",
    },
  ],
  impact: {
    lead: "ホルモンの組み立てを明らかにし、人工でつくる道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "オキシトシン",
        value: "1953年",
        note: "とり出して化学的な組み立てを明らかにした。アミノ酸のならび方がわかった、はじめてのペプチドホルモン。",
        source: {
          label: "NobelPrize.org「Vincent du Vigneaud – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1955/vigneaud/facts/",
        },
      },
      {
        label: "人工でつくる",
        value: "ポリペプチドのホルモンで、はじめて",
        note: "オキシトシンを人工でつくることに成功した。",
        source: {
          label: "NobelPrize.org「Vincent du Vigneaud – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1955/vigneaud/facts/",
        },
      },
    ],
    moneyNote:
      "ホルモンの合成の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（からだのしくみ）", href: "/learn/chu-rika" },
    {
      label: "高校理科（生物・ホルモン、化学・アミノ酸）",
      href: "/learn/ko-rika",
    },
    { label: "ケンダル（ホルモンの研究）", href: "/learn/nobel/kendall" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Vincent du Vigneaud – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1955/vigneaud/facts/",
    },
    {
      label: "NobelPrize.org「Vincent du Vigneaud – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1955/vigneaud/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

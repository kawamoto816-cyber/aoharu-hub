import type { NobelLaureate } from "../types";

// アンリ・モアッサン（1906年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1906年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 電気分解の器（白金・ほたる石など）は読んだページにないので書かない。電気炉をつくった年もページにないので書かない。
// 3,500度は biographical だけ。ダイヤモンドは、ページの言い方どおり「小さなダイヤモンド」とし、出典名をつける。
// 亡くなった事情は「授賞式からもどってまもなく、パリで急に亡くなった」（biographical）とだけ書く。

export const MOISSAN: NobelLaureate = {
  id: "moissan",
  group: "world",
  name: "アンリ・モアッサン",
  reading: "あんり・もあっさん",
  nameEn: "Henri Moissan",
  year: 1906,
  field: "chemistry",
  share: 1,
  motivationEn:
    "in recognition of the great services rendered by him in his investigation and isolation of the element fluorine, and for the adoption in the service of science of the electric furnace called after him",
  motivationJa:
    "フッ素という元素を研究し、初めて取り出した大きな功績と、彼の名がついた電気炉を科学に役立てたことをたたえて（単独受賞）",
  living: false,
  hitokoto:
    "とても激しく反応するため、だれも取り出せなかった元素「フッ素」を、1886年に初めて取り出した人。電気の火花の熱を使う電気炉もつくり、高い温度の化学を切りひらいた。",
  photo: {
    src: "/media/nobel/moissan.jpg",
    width: 400,
    height: 589,
    alt: "白髪まじりのあごひげの男性の白黒の肖像",
    caption: "アンリ・モアッサン（1906年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Henri_Moissan_portrait.jpg",
    },
  },
  data: [
    ["生まれ", "1852年9月28日、フランスのパリ"],
    ["亡くなった日", "1907年2月20日、パリ"],
    ["受賞", "1906年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ソルボンヌ（パリ大学）"],
    ["学び", "自然史博物館のフレミーの研究室などで学ぶ。1880年 博士"],
    [
      "しごと",
      "1886年 薬学校の教授。1900年 パリ大学の無機化学の教授。論文は300以上",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "フッ素は、ほかの物とすぐに激しく反応する元素。冷たい水とも反応してしまう。そのうえ、水をふくまないフッ化水素は電気を通さないので、電気分解で取り出すこともできなかった。",
      fig: "moissan-hard",
    },
    {
      title: "どう考えたか",
      body: "モアッサンは1884年からフッ素の研究を始めた。1885年、フッ化水素にフッ化カリウムをとかした液なら、0度より低い温度でも液体のまま電気分解できることを見つけた。",
      fig: "moissan-electrolysis",
    },
    {
      title: "どう確かめられたか",
      body: "1886年、この方法で、初めてフッ素を取り出した。授賞式のスピーチによると、装置をくふうして、フッ素の気体を何時間もつづけて取り出せるようになった。フッ素は、ふつうの温度で炭素やケイ素と反応して気体をつくることなども調べられた。",
      fig: "moissan-gas",
    },
  ],
  stories: [
    {
      title: "3,500度の電気炉",
      body: "電気の火花（アーク）の熱を使う炉をつくった。biographical によると、最高3,500度に達した。この炉で、熱に強い炭化物（炭素との化合物）をたくさんつくった。",
    },
    {
      title: "小さなダイヤモンド",
      body: "授賞式のスピーチによると、炭素をとかしこんだ鉄を電気炉でとかし、急に冷やして、とても小さなダイヤモンドをつくった。",
    },
    {
      title: "炉でとり出した金属",
      body: "授賞式のスピーチによると、炭化物を分解して、タングステン、モリブデン、チタンの純粋なかたまりを取り出した。",
    },
    {
      title: "授賞式のあとに",
      body: "biographical によると、ストックホルムの授賞式からもどってまもない1907年2月、パリで急に亡くなった。",
    },
  ],
  impact: {
    lead: "フッ素を取り出したことと電気炉は、高い温度や激しい反応をあつかう化学の道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "フッ素を取り出す",
        value: "1886年",
        note: "だれも取り出せなかったフッ素を、初めて取り出した。",
        source: {
          label: "NobelPrize.org「Henri Moissan – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1906/moissan/facts/",
        },
      },
      {
        label: "電気炉の温度",
        value: "最高3,500度",
        note: "電気の火花の熱を使う炉。",
        source: {
          label: "NobelPrize.org「Henri Moissan – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1906/moissan/biographical/",
        },
      },
    ],
    moneyNote:
      "フッ素の発見や電気炉の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（化学変化と電気分解）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・ハロゲン）", href: "/learn/ko-rika" },
    { label: "ラムゼー（新しい元素を見つけた）", href: "/learn/nobel/ramsay" },
    {
      label: "グリニャール（モアッサンが発表した発見）",
      href: "/learn/nobel/grignard",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1906」",
      url: "https://www.nobelprize.org/prizes/chemistry/1906/summary/",
    },
    {
      label: "NobelPrize.org「Henri Moissan – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1906/moissan/facts/",
    },
    {
      label: "NobelPrize.org「Henri Moissan – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1906/moissan/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1906年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1906/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

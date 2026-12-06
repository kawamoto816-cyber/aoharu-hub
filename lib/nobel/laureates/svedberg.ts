import type { NobelLaureate } from "../types";

// テオドール・スヴェドベリ（1926年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1926年の summary）で確かめた（2026-12-05）。
// 超遠心機の回転数や、はかった分子の重さの数値、ヘモグロビンの話は読んだページにないので書かない。
// 超遠心機の力の大きさ（重力の何倍か）は取得した文がはっきりしなかったので書かない。

export const SVEDBERG: NobelLaureate = {
  id: "svedberg",
  group: "world",
  name: "テオドール・スヴェドベリ",
  reading: "ておどーる・すゔぇどべり",
  nameEn: "The (Theodor) Svedberg",
  year: 1926,
  field: "chemistry",
  share: 1,
  motivationEn: "for his work on disperse systems",
  motivationJa:
    "小さなつぶが散らばった物質（分散系）の研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "ものすごい速さで回して、重い分子を外がわへ集める装置「超遠心機」をつくった人。たんぱく質などの大きな分子の重さや大きさを調べられるようにした。",
  photo: {
    src: "/media/nobel/svedberg.jpg",
    width: 399,
    height: 600,
    alt: "ネクタイをした男性の白黒の肖像写真",
    caption: "テオドール・スヴェドベリ（1920年）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Portret_van_Theodor_Svedberg_1920_barcode_910000105452.jpg",
    },
  },
  data: [
    ["生まれ", "1884年8月30日、スウェーデンのフレレング"],
    ["亡くなった日", "1971年2月25日、スウェーデンのエーレブルー"],
    ["受賞", "1926年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ウプサラ大学"],
    ["学び", "ウプサラ大学（1908年 博士）"],
    [
      "しごと",
      "1912年 ウプサラ大学の物理化学の教授、1949年から核化学の研究所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "コロイドのつぶや、たんぱく質のような大きな分子は、どれくらいの重さや大きさなのか。小さすぎて、ふつうの方法でははかれなかった。",
      fig: "svedberg-question",
    },
    {
      title: "どう考えたか",
      body: "スヴェドベリは、1925年、ものすごい速さで液を回す「超遠心機」をつくった。回すと、重い分子ほど外がわへ引っぱられて、しずんでいく。",
      fig: "svedberg-spin",
    },
    {
      title: "どう確かめられたか",
      body: "しずみ方をはかることで、分子の重さや大きさ、形がわかった。そして、ある純粋なたんぱく質の分子は、どれも同じ大きさであることを示した。まじりものがあるかどうかも、超遠心機でわかるようになった。",
      fig: "svedberg-sediment",
    },
  ],
  stories: [
    {
      title: "分子が本当にあることを示す",
      body: "博士論文では、コロイドのつぶをつくる新しい方法を示し、ブラウン運動の理論を実験でささえた。これは、分子が本当にあることのはっきりした証拠になった。",
    },
    {
      title: "合成ゴムと古い写本",
      body: "第二次世界大戦中には、合成ゴムをつくる方法を考えた。また、ゴート語という古い言葉で書かれた写本『コーデックス・アルゲンテウス』をカラー写真にとり、研究に役立てた。",
    },
    {
      title: "絵と植物が好き",
      body: "趣味は、絵をかくことと植物を調べることだった。",
    },
  ],
  impact: {
    lead: "超遠心機は、たんぱく質などの大きな分子を調べる大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "超遠心機",
        value: "1925年",
        note: "とても速く回して、分子の重さを調べる装置。",
        source: {
          label: "NobelPrize.org「The Svedberg – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1926/svedberg/facts/",
        },
      },
      {
        label: "本『超遠心機』",
        value: "1940年",
        note: "なかまのペーダーセンと書いた。",
        source: {
          label: "NobelPrize.org「The Svedberg – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1926/svedberg/biographical/",
        },
      },
    ],
    moneyNote:
      "超遠心機の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・コロイド）", href: "/learn/ko-rika" },
    { label: "ペラン（原子の実在）", href: "/learn/nobel/perrin" },
    { label: "ジグモンディ（コロイドのつぶ）", href: "/learn/nobel/zsigmondy" },
    { label: "サムナー（ウプサラで研究した）", href: "/learn/nobel/sumner" },
    {
      label: "ティセリウス（電気泳動・研究室の助手だった）",
      href: "/learn/nobel/tiselius",
    },
    {
      label: "テオレル（超遠心分離機でミオグロビンを調べた）",
      href: "/learn/nobel/theorell",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1926」",
      url: "https://www.nobelprize.org/prizes/chemistry/1926/summary/",
    },
    {
      label: "NobelPrize.org「The Svedberg – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1926/svedberg/facts/",
    },
    {
      label: "NobelPrize.org「The Svedberg – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1926/svedberg/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

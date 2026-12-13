import type { NobelLaureate } from "../types";

// メルヴィン・カルヴィン（1961年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1961年の summary）で確かめた（2026-12-06）。
// 藻の名前、「カルビン回路」ということば、「ペーパークロマトグラフィー」は読んだページにないので使わない。
// 亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const CALVIN: NobelLaureate = {
  id: "calvin",
  group: "world",
  name: "メルヴィン・カルヴィン",
  reading: "めるゔぃん・かるゔぃん",
  nameEn: "Melvin Calvin",
  year: 1961,
  field: "chemistry",
  share: 1,
  motivationEn: "for his research on the carbon dioxide assimilation in plants",
  motivationJa: "植物の二酸化炭素の同化（とりこみ）の研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "放射性の炭素を目じるしにして、光合成のとき、炭素が植物の中でどんな道すじを通って炭水化物になるかを追いかけた人。",
  data: [
    ["生まれ", "1911年4月8日、アメリカのセントポール（ミネソタ州）"],
    ["亡くなった日", "1997年1月8日"],
    ["受賞", "1961年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "カリフォルニア大学バークレー校（アメリカ）"],
    ["学び", "1931年 ミシガン鉱山工科大学（化学）、1935年 ミネソタ大学で博士"],
    [
      "しごと",
      "1935〜1937年 イギリスのマンチェスター大学、1937年 カリフォルニア大学バークレー校、1947年 同じ大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光合成は、生き物のいちばん大切なはたらきの一つだ。緑の植物は、太陽の光のエネルギーを使って、水と空気中の二酸化炭素から炭水化物をつくる。けれども、そのとちゅうで炭素がどう変わっていくのかは、わかっていなかった。",
      fig: "calvin-question",
    },
    {
      title: "どう考えたか",
      body: "1945年から、放射性の炭素（炭素14）が手に入りやすくなった。カルヴィンたちは、1950年代のはじめに、1つの細胞でできた緑の藻を使い、放射性の炭素を目じるしにして、クロマトグラフィーという分ける方法で炭素の行き先を追いかけた。",
      fig: "calvin-tracer",
    },
    {
      title: "どう確かめられたか",
      body: "光合成のいくつもの段階で、炭素が通る道すじを明らかにした。その中で、炭水化物ができるとちゅうで、リンをふくむ物質が大切なはたらきをしていることがわかった。",
      fig: "calvin-phosphorus",
    },
  ],
  stories: [
    {
      title: "ロシアから来た両親",
      body: "ロシアから移り住んだ両親のもとに、アメリカのセントポールで生まれた。",
    },
    {
      title: "ルイスにまねかれて",
      body: "イギリスのマンチェスター大学でポラニーのもとで研究したあと、化学者ルイスにまねかれて、1937年にカリフォルニア大学バークレー校に来た。",
    },
    {
      title: "いろいろな分野の仲間",
      body: "研究室には、化学のまわりのいろいろな分野から研究者が集まっていた。「Following the Trail of Light」という本がある。",
    },
  ],
  impact: {
    lead: "光合成で炭素が通る道すじを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "光合成の炭素の道すじ",
        value: "1950年代のはじめ",
        note: "緑の藻を使い、放射性の炭素とクロマトグラフィーで追いかけた。",
        source: {
          label: "NobelPrize.org「Melvin Calvin – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1961/calvin/facts/",
        },
      },
      {
        label: "炭素14",
        value: "1945年から",
        note: "放射性の炭素が手に入りやすくなり、研究に使えるようになった。",
        source: {
          label: "NobelPrize.org「Melvin Calvin – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1961/calvin/biographical/",
        },
      },
    ],
    moneyNote:
      "光合成の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ミヒェル、ダイゼンホーファー、フーバー（光合成の反応中心の形）", href: "/learn/nobel/hmichel" },
    { label: "中学理科（植物のはたらき・光合成）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・光合成）", href: "/learn/ko-rika" },
    {
      label: "ヘヴェシー（放射性の目じるしを使う方法）",
      href: "/learn/nobel/hevesy",
    },
    {
      label: "ヴィルシュテッター（葉緑素の研究）",
      href: "/learn/nobel/willstatter",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1961」",
      url: "https://www.nobelprize.org/prizes/chemistry/1961/summary/",
    },
    {
      label: "NobelPrize.org「Melvin Calvin – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1961/calvin/facts/",
    },
    {
      label: "NobelPrize.org「Melvin Calvin – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1961/calvin/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

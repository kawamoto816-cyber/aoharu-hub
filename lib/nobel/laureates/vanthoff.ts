import type { NobelLaureate } from "../types";

// ファント・ホッフ（ヴァント・ホッフとも。1901年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1901年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 「最初のノーベル化学賞」は biographical の「キャリアの頂点としての第1回のノーベル化学賞」の言い方で書く。
// 「正四面体」という言葉は読んだページにないので使わず、「非対称炭素原子」「原子のつながる向きが空間の中で決まっている」と書く。
// 亡くなった場所は biographical の「ベルリン近くのシュテークリッツ」。授賞式に出たかは書かない。

export const VANTHOFF: NobelLaureate = {
  id: "vanthoff",
  group: "world",
  name: "ファント・ホッフ",
  reading: "ふぁんと・ほっふ",
  nameEn: "Jacobus Henricus van 't Hoff",
  year: 1901,
  field: "chemistry",
  share: 1,
  motivationEn:
    "in recognition of the extraordinary services he has rendered by the discovery of the laws of chemical dynamics and osmotic pressure in solutions",
  motivationJa:
    "化学反応の進み方の法則と、溶液の浸透圧の法則を見つけたことをたたえて（単独受賞）",
  living: false,
  hitokoto:
    "分子を平らな図ではなく「立体」で考える道を開き、うすい溶液の浸透圧が気体の圧力と同じ形の式で表せることを示した人。第1回のノーベル化学賞を受けた（ヴァント・ホッフとも書く）。",
  photo: {
    src: "/media/nobel/vanthoff.jpg",
    width: 671,
    height: 782,
    alt: "ほおづえをついて座る男性の、セピア色の写真",
    caption: "ファント・ホッフ（1904年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Nicola Perscheid",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Jacobus_van_%27t_Hoff_by_Perscheid_1904.jpg",
    },
  },
  data: [
    ["生まれ", "1852年8月30日、オランダのロッテルダム"],
    ["亡くなった日", "1911年3月1日、ベルリン近くのシュテークリッツ"],
    ["受賞", "1901年 第1回ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ベルリン大学"],
    [
      "学び",
      "デルフト工科学校、ボン（ケクレ）、パリ（ヴュルツ）。1874年 ユトレヒトで博士",
    ],
    [
      "しごと",
      "1878年 アムステルダム大学の教授（18年間）、1896年 ベルリンへ（プロイセン科学アカデミー）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学の構造式は、紙の上に平らにかかれていた。でも、同じ原子でできているのに性質がちがう物質があり、平らな図では、そのちがいを説明しきれなかった。",
      fig: "vanthoff-flat",
    },
    {
      title: "どう考えたか",
      body: "1874年、博士論文の数か月前に、ファント・ホッフは構造式を空間（立体）に広げる考えを小さな本で発表した。炭素原子が手をのばす向きは空間の中で決まっている、と考え、「非対称炭素原子」という考えを示した。これが立体化学の始まりになった。",
      fig: "vanthoff-3d",
    },
    {
      title: "どう確かめられたか",
      body: "1884年には化学反応の進み方（化学動力学）の本を出した。1885年には、十分にうすい溶液の浸透圧が、濃さと温度に比例し、気体の圧力と同じ形の式で表せることを示した。授賞式のスピーチは、アボガドロの法則が溶液にもあてはまることを示したとたたえている。",
      fig: "vanthoff-osmotic",
    },
  ],
  stories: [
    {
      title: "はじめは受け入れられなかった",
      body: "立体で考えるという新しい考えは、1875年のフランス語の本、とくにその2年後のドイツ語訳が出てから、ようやく受け入れられた。同じころ、フランスのル・ベルも、別々に同じ考えにたどりついていた。",
    },
    {
      title: "自分の国では",
      body: "ノーベル財団の経歴ページによると、1880年、オランダの王立科学アカデミーの会員にえらばれかけたが、票がたりずに見送られた。会員になったのは1885年だった。",
    },
    {
      title: "研究の時間がほしくて",
      body: "1896年、アムステルダムでの講義がいそがしすぎて研究の時間がとれないことが大きな理由で、ベルリンへ移った。ベルリンでは、海の塩がつもってできた地層のでき方も研究した。",
    },
  ],
  impact: {
    lead: "立体化学と物理化学は、いまの化学の大切な土台です。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "立体化学",
        value: "1874年の小さな本",
        note: "構造式を空間に広げ、非対称炭素原子の考えを示した。立体化学が発展するきっかけになった。",
        source: {
          label: "NobelPrize.org「Jacobus H. van 't Hoff – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1901/hoff/biographical/",
        },
      },
      {
        label: "浸透圧",
        value: "気体と同じ形の式",
        note: "うすい溶液の浸透圧は濃さと温度に比例し、気体の圧力と同じ形の式で表せる（1885年）。",
        source: {
          label: "NobelPrize.org「Jacobus H. van 't Hoff – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1901/hoff/biographical/",
        },
      },
    ],
    moneyNote:
      "立体化学や物理化学の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（水溶液）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・有機化合物と溶液）", href: "/learn/ko-rika" },
    { label: "アレニウス（電離説）", href: "/learn/nobel/arrhenius" },
    { label: "オストワルト（触媒）", href: "/learn/nobel/ostwald" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1901」",
      url: "https://www.nobelprize.org/prizes/chemistry/1901/summary/",
    },
    {
      label: "NobelPrize.org「Jacobus H. van 't Hoff – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1901/hoff/facts/",
    },
    {
      label: "NobelPrize.org「Jacobus H. van 't Hoff – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1901/hoff/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1901年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1901/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

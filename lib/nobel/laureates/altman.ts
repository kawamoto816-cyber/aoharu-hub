import type { NobelLaureate } from "../types";

// シドニー・アルトマン（1989年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1989年 化学賞の press release、シドニー・アルトマンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const ALTMAN: NobelLaureate = {
  id: "altman",
  group: "world",
  name: "シドニー・アルトマン",
  reading: "しどにー・あるとまん",
  nameEn: "Sidney Altman",
  year: 1989,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their discovery of catalytic properties of RNA",
  motivationJa:
    "RNA が酵素のはたらきをすることを発見したことに対して（トーマス・チェックと2分の1ずつ）",
  living: false,
  hitokoto:
    "酵素のはたらきをしていたのが、たんぱく質ではなく RNA だったことを見つけた人。13歳で元素の周期表の本に感動した。",
  data: [
    ["生まれ", "1939年5月7日、カナダのモントリオール"],
    ["亡くなった日", "2022年4月5日、アメリカのニュージャージー州ロックリー"],
    ["受賞", "1989年 ノーベル化学賞（チェックと2分の1ずつ）"],
    ["受賞のときの所属", "イェール大学（アメリカ）"],
    ["学び", "マサチューセッツ工科大学（物理学）、コロラド大学の大学院（生物物理学）"],
    ["しごと", "ハーバード大学、イギリスのケンブリッジのMRC分子生物学研究所をへて、1971年からイェール大学（1980年 教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物の体の中の化学反応は、「酵素」が助けている。酵素は長いあいだ、すべてたんぱく質だと考えられていた。RNA は、遺伝の情報を運ぶものだと思われていた。",
      fig: "rna-question",
    },
    {
      title: "どう考えたか",
      body: "1978年、アルトマンは、大腸菌の中で RNA を切る酵素を調べた。この酵素はたんぱく質と RNA でできていて、RNA をとりのぞくとはたらかなくなった。のちに、RNA だけでも切るはたらきをすることを示した。",
      fig: "rna-altman",
    },
    {
      title: "どう確かめられたか",
      body: "RNA が酵素のはたらきもすることは、おどろきの発見だった。このような RNA は「リボザイム」とよばれる。ノーベル財団の発表は、悪い RNA を切る「遺伝子のはさみ」として病気の治療に使えるかもしれないことや、生命のはじまりを考える手がかりになることを書いている。",
      fig: "rna-use",
    },
  ],
  stories: [
    {
      title: "周期表の本",
      body: "13歳ごろ、元素の周期表の本をもらい、科学の理論の美しさと、先を予測する力に初めて気づいた。",
    },
    {
      title: "最後の学期の授業",
      body: "マサチューセッツ工科大学の最後の学期に分子生物学の短い授業を受け、遺伝のしくみに出会った。",
    },
    {
      title: "生物物理学へ",
      body: "コロラドで、物理学者ガモフのすすめで生物物理学の研究室に入った。",
    },
  ],
  impact: {
    lead: "RNA が酵素のはたらきもすることがわかり、生命のしくみの考え方がかわりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "RNA の酵素",
        value: "1978年から",
        note: "大腸菌の酵素で、RNA の部分が切るはたらきをしていることを示した。",
        source: {
          label: "NobelPrize.org「Sidney Altman – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1989/altman/facts/",
        },
      },
      {
        label: "リボザイム",
        value: "約100種類",
        note: "ノーベル財団の発表は、受賞のころまでに100近い RNA の酵素が知られるようになったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1989年10月12日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1989/press-release/",
        },
      },
    ],
    moneyNote:
      "生化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "トーマス・チェック（同じ年に受賞）", href: "/learn/nobel/cech" },
    { label: "ワトソン、クリック、ウィルキンス（DNA の形）", href: "/learn/nobel/dna" },
    { label: "高校理科（生物・遺伝子とそのはたらき）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1989年10月12日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1989/press-release/",
    },
    {
      label: "NobelPrize.org「Sidney Altman – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1989/altman/facts/",
    },
    {
      label: "NobelPrize.org「Sidney Altman – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1989/altman/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

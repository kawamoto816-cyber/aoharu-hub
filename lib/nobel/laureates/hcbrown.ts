import type { NobelLaureate } from "../types";

// ハーバート・ブラウン（1979年 化学賞）。「世界の受賞者」。id は hcbrown。
// 事実は nobelprize.org（1979年 化学賞のブラウンの facts、biographical）で確かめた（2026-12-11）。研究の説明は facts のことばだけ。家族のことは書かない。

export const HCBROWN: NobelLaureate = {
  id: "hcbrown",
  group: "world",
  name: "ハーバート・ブラウン",
  reading: "はーばーと・ぶらうん",
  nameEn: "Herbert C. Brown",
  year: 1979,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their development of the use of boron- and phosphorus-containing compounds, respectively, into important reagents in organic synthesis",
  motivationJa:
    "ホウ素をふくむ化合物を、有機化合物をつくるための大切な試薬にしたことに対して（ゲオルク・ウィッティヒと2分の1ずつ。ウィッティヒはリンをふくむ化合物）",
  living: false,
  hitokoto:
    "ホウ素をふくむ化合物を使って、いろいろな炭素の化合物をつくる方法を生み出した化学者。くすりづくりなどに使われている。",
  data: [
    [
      "生まれ",
      "1912年5月22日、イギリスのロンドン（のちにアメリカのシカゴで育つ）",
    ],
    ["亡くなった日", "2004年12月19日、アメリカのインディアナ州ラファイエット"],
    ["受賞", "1979年 ノーベル化学賞（ウィッティヒと2分の1ずつ）"],
    ["受賞のときの所属", "パデュー大学（アメリカ）"],
    [
      "学び",
      "1935年 ライト短期大学 卒業、1936年 シカゴ大学 卒業、1938年 シカゴ大学で博士",
    ],
    [
      "しごと",
      "1939年 シカゴ大学でシュレジンガーの研究の助手、ウェイン大学をへて、1947年からパデュー大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応で、分子は新しい化合物になる。だから、自然にはない化合物も、実験室でつくることができる。では、ほしい炭素の化合物を、うまくつくるにはどうすればよいのだろうか。",
      fig: "synth-question",
    },
    {
      title: "どう考えたか",
      body: "1950年代の終わりに、ブラウンは、ホウ素をふくむ化合物を炭素の化合物と反応させて、ほかの炭素の化合物をつくる方法を生み出した。",
      fig: "hcbrown-boron",
    },
    {
      title: "どう確かめられたか",
      body: "この方法で、いろいろな種類の炭素の化合物をつくれるようになった。この反応は、くすりなどをつくるのに使われている。",
      fig: "hcbrown-use",
    },
  ],
  stories: [
    {
      title: "本が好きな子",
      body: "学校でよくでき、何度も学年をとびこえた。本を読むのが大好きだった。",
    },
    {
      title: "高校新聞のユーモア欄",
      body: "高校では、新聞のユーモアの欄を担当し、全国の賞をとった。",
    },
    {
      title: "電気工学から化学へ",
      body: "はじめは電気工学を考えていたが、短期大学で化学に夢中になった。ホウ素への興味は、ホウ素と水素の化合物についての本がきっかけだった。",
    },
  ],
  impact: {
    lead: "ホウ素をつかう反応は、くすりなどをつくる有機合成を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ホウ素をつかう反応",
        value: "1950年代の終わり",
        note: "ホウ素をふくむ化合物で、いろいろな炭素の化合物をつくる方法を生み出した。",
        source: {
          label: "NobelPrize.org「Herbert C. Brown – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1979/brown/facts/",
        },
      },
      {
        label: "パデュー大学",
        value: "1947年から",
        note: "パデュー大学で無機化学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Herbert C. Brown – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1979/brown/biographical/",
        },
      },
    ],
    moneyNote:
      "有機合成の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ゲオルク・ウィッティヒ（同じ年に受賞）",
      href: "/learn/nobel/wittig",
    },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1979」",
      url: "https://www.nobelprize.org/prizes/chemistry/1979/summary/",
    },
    {
      label: "NobelPrize.org「Herbert C. Brown – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1979/brown/facts/",
    },
    {
      label: "NobelPrize.org「Herbert C. Brown – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1979/brown/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

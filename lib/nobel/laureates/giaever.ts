import type { NobelLaureate } from "../types";

// アイヴァー・ジェーバー（1973年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1973年 物理学賞の summary、facts、biographical）で確かめた（2026-12-09）。
// 研究の説明は facts のことばだけ。実験のくわしい手順は資料にないので書かない。
// 亡くなった日は biographical による（facts にはなく、場所はどちらにもないので書かない）。
// 兵役と軍需工場でのしごと、家族のことは書かない。
// 写真は、このとき Commons の画像の権利を確かめていないので、のせない。

export const GIAEVER: NobelLaureate = {
  id: "giaever",
  group: "world",
  name: "アイヴァー・ジェーバー",
  reading: "あいゔぁー・じぇーばー",
  nameEn: "Ivar Giaever",
  year: 1973,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for their experimental discoveries regarding tunneling phenomena in semiconductors and superconductors, respectively",
  motivationJa:
    "半導体と超伝導体でのトンネル現象を、それぞれ実験で発見したことに対して（江崎玲於奈と賞の半分を分け合う。残りの半分はジョセフソン）",
  living: false,
  hitokoto:
    "金属のあいだにはさんだ、うすい酸化物の層を、電子が通りぬける「トンネル効果」を実験で示した人。超伝導の状態の金属でも確かめた。",
  data: [
    ["生まれ", "1929年4月5日、ノルウェーのベルゲン"],
    ["亡くなった日", "2025年6月20日"],
    [
      "受賞",
      "1973年 ノーベル物理学賞（江崎玲於奈と4分の1ずつ。残りの半分はブライアン・ジョセフソン）",
    ],
    [
      "受賞のときの所属",
      "ゼネラル・エレクトリック社（アメリカのニューヨーク州スケネクタディ）",
    ],
    [
      "学び",
      "1948年 ノルウェー工科大学に入学、1952年 卒業（機械工学）。1964年 レンセラー工科大学で博士",
    ],
    [
      "しごと",
      "1953年 ノルウェー政府の特許の審査官、1954年 カナダへ、1956年 アメリカへ、1958年から ゼネラル・エレクトリックの研究開発センター、1988年から レンセラー工科大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "量子の物理では、物質は波でもあり、粒でもある。そのため、古い物理学では通りぬけられないはずのかべを、粒が通りぬけることがある。これを「トンネル効果」という。",
      fig: "giaever-wall",
    },
    {
      title: "どう考えたか",
      body: "ジェーバーは、1958年からゼネラル・エレクトリックの研究開発センターで、うすい膜、トンネル効果、超伝導を研究した。超伝導とは、ある物質を低い温度にすると、電気抵抗がまったくなくなることだ。",
      fig: "giaever-layer",
    },
    {
      title: "どう確かめられたか",
      body: "1960年、ジェーバーは、金属のあいだにはさんだうすい酸化物の層で、トンネル効果を示した。金属がふつうの状態のときも、超伝導の状態のときも調べた。この発見は、超伝導についての知識をいくつもの面で広げた。",
      fig: "giaever-super",
    },
  ],
  stories: [
    {
      title: "機械工学から物理へ",
      body: "ノルウェー工科大学では機械工学を学んだ。物理を学びはじめたのは1958年、アメリカのレンセラー工科大学で、研究開発センターで働きながらのことだった。博士になったのは1964年。",
    },
    {
      title: "ノルウェーからカナダ、アメリカへ",
      body: "1954年にカナダへうつり、建築家の助手を少ししたあと、カナダのゼネラル・エレクトリックの技術者の研修に入った。1956年にアメリカへうつり、応用数学のしごとをしながら、会社の工学の課程を終えた。",
    },
    {
      title: "生物物理へ",
      body: "1969年、イギリスのケンブリッジで1年間、生物物理を学んだ。1970年に研究開発センターへもどってからは、固体の表面でのタンパク質の分子のふるまいを研究した。",
    },
    {
      title: "同じ年に江崎玲於奈も",
      body: "1973年の物理学賞は、半導体でトンネル現象を発見した江崎玲於奈と、超伝導体で発見したジェーバーが、賞の半分を分け合った。",
    },
  ],
  impact: {
    lead: "トンネル効果と超伝導を結びつけた実験は、超伝導の理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "トンネル効果の実験",
        value: "1960年",
        note: "金属のあいだのうすい酸化物の層で、トンネル効果を示した。",
        source: {
          label: "NobelPrize.org「Ivar Giaever – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1973/giaever/facts/",
        },
      },
      {
        label: "バックリー賞",
        value: "1965年",
        note: "トンネル効果と超伝導を結びつけた先がけの研究で受けた。",
        source: {
          label: "NobelPrize.org「Ivar Giaever – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1973/giaever/biographical/",
        },
      },
    ],
    moneyNote:
      "トンネル効果の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "江崎玲於奈（1973年に一緒に受賞。半導体のトンネル現象）",
      href: "/learn/nobel/esaki",
    },
    {
      label: "ブライアン・ジョセフソン（1973年に一緒に受賞。ジョセフソン効果の予言）",
      href: "/learn/nobel/josephson",
    },
    {
      label: "カメルリング・オネス（超伝導の発見）",
      href: "/learn/nobel/onnes",
    },
    {
      label: "レオン・クーパー（超伝導の理論）",
      href: "/learn/nobel/cooper",
    },
    { label: "中学理科（電流と回路）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電子と原子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1973」",
      url: "https://www.nobelprize.org/prizes/physics/1973/summary/",
    },
    {
      label: "NobelPrize.org「Ivar Giaever – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1973/giaever/facts/",
    },
    {
      label: "NobelPrize.org「Ivar Giaever – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1973/giaever/biographical/",
    },
  ],
  checkedAt: "2026-12-09",
};

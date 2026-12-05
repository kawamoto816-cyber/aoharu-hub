import type { NobelLaureate } from "../types";

// ウィリアム・ジオーク（1949年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1949年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。到達した温度の数字はページにないので「絶対温度1度よりかなり低い」とだけ書く。
// 写真は、自由に使えるものが見つからなかったのでのせない。

export const GIAUQUE: NobelLaureate = {
  id: "giauque",
  group: "world",
  name: "ウィリアム・ジオーク",
  reading: "うぃりあむ・じおーく",
  nameEn: "William Francis Giauque",
  year: 1949,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his contributions in the field of chemical thermodynamics, particularly concerning the behaviour of substances at extremely low temperatures",
  motivationJa:
    "化学熱力学の分野、とくにとても低い温度での物質のふるまいについての貢献に対して（単独受賞）",
  living: false,
  hitokoto:
    "磁石の力を使って、絶対温度1度よりずっと低い温度をつくる方法を考えた人。熱力学の第三法則が自然の基本のきまりであることを、たくさんの実験で示した。",
  data: [
    ["生まれ", "1895年5月12日、カナダのナイアガラフォールズ"],
    ["亡くなった日", "1982年3月28日"],
    ["受賞", "1949年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "カリフォルニア大学バークレー校（アメリカ）"],
    ["学び", "カリフォルニア大学（1920年 卒業、1922年 化学の博士）"],
    ["しごと", "1922年 カリフォルニア大学の講師、1934年 化学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "熱力学には「エントロピー」という、物のばらばらさの度合いを表す考え方がある。熱力学の第三法則は「完全な結晶のエントロピーは、絶対温度0度で0になる」というきまりだ。これは本当に自然の基本のきまりなのだろうか。",
      fig: "giauque-question",
    },
    {
      title: "どう考えたか",
      body: "ジオークは、磁石にひきつけられる性質の物質に磁場をかけると、エントロピーが変わることに目をつけた。そこから、磁場を使って温度を下げる方法（断熱消磁）を考え出した。",
      fig: "giauque-magnet",
    },
    {
      title: "どう確かめられたか",
      body: "1933年、磁場を使ってとても低い温度をつくり、第三法則が正しいことを示す証拠を得た。絶対温度1度よりかなり低い温度をつくれるようになり、たくさんの物質のエントロピーを正確に測った。",
      fig: "giauque-cold",
    },
  ],
  stories: [
    {
      title: "新聞の広告から化学へ",
      body: "高校を出たあと、新聞の広告を見て、化学工場の研究室で働きはじめた。そこで化学の技術者になろうと決め、のちに基本の研究が好きになった。",
    },
    {
      title: "酸素の仲間を見つけた",
      body: "ジョンストンといっしょに酸素のエントロピーを調べるうちに、空気の中に重さのちがう酸素（酸素17と酸素18）があることを見つけた。そのため、化学者と物理学者が、知らないうちにちがう原子の重さのものさしを使っていたこともわかった。",
    },
    {
      title: "ずっとカリフォルニア大学で",
      body: "カリフォルニア大学で学び、1922年からそこで教えた。科学の論文は75ほどになる。",
    },
  ],
  impact: {
    lead: "とても低い温度の世界を調べる道をひらき、熱力学の第三法則をたしかめました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "磁場で低い温度へ",
        value: "1933年",
        note: "磁場を使ってとても低い温度をつくり、第三法則の証拠を得た。",
        source: {
          label: "NobelPrize.org「William F. Giauque – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1949/giauque/facts/",
        },
      },
      {
        label: "つくれた温度",
        value: "絶対温度1度よりかなり低い",
        note: "断熱消磁という方法で、マクドゥーガルとともにはじめて示した。",
        source: {
          label: "NobelPrize.org「William F. Giauque – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1949/giauque/biographical/",
        },
      },
    ],
    moneyNote:
      "低い温度の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・熱とエネルギー）", href: "/learn/ko-rika" },
    {
      label: "ネルンスト（熱力学の第三法則）",
      href: "/learn/nobel/nernst",
    },
    {
      label: "カメルリング・オネス（とても低い温度の研究）",
      href: "/learn/nobel/onnes",
    },
    { label: "ユーリー（重さのちがう水素）", href: "/learn/nobel/urey" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1949」",
      url: "https://www.nobelprize.org/prizes/chemistry/1949/summary/",
    },
    {
      label: "NobelPrize.org「William F. Giauque – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1949/giauque/facts/",
    },
    {
      label: "NobelPrize.org「William F. Giauque – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1949/giauque/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

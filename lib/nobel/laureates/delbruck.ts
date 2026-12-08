import type { NobelLaureate } from "../types";

// マックス・デルブリュック（1969年 生理学・医学賞、3分の1。ハーシー、ルリアとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1969年の summary）で確かめた（2026-12-06）。
// ファージの説明と1943年の結果は facts のことば。ボーア・1935年の論文・シュレーディンガーの本は biographical のことば。
// 戦争・政治のことは書かない。アメリカへうつったことは短く書く。家族のことは書かない。
// 学位の名前と年は資料にないので書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const DELBRUCK: NobelLaureate = {
  id: "delbruck",
  group: "world",
  name: "マックス・デルブリュック",
  reading: "まっくす・でるぶりゅっく",
  nameEn: "Max Delbrück",
  year: 1969,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the replication mechanism and the genetic structure of viruses",
  motivationJa:
    "ウイルスがふえるしくみと、ウイルスの遺伝のつくりについての発見に対して（ハーシー、ルリアとともに）",
  living: false,
  hitokoto:
    "物理学から生物学にうつり、細菌にとりつくウイルス（ファージ）を使って、遺伝の問題を統計の方法で調べた、ドイツ生まれの科学者。",
  data: [
    ["生まれ", "1906年9月4日、ドイツのベルリン"],
    ["亡くなった日", "1981年3月9日"],
    ["受賞", "1969年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    ["学び", "ドイツのゲッティンゲンで、天文学から理論物理学へ"],
    [
      "しごと",
      "1929〜1932年 イギリス・スイス・デンマークで研究、1937年 アメリカのカリフォルニア工科大学へ",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "バクテリオファージ（ファージ）は、細菌にとりついて自分の遺伝物質を細菌の中に入れるウイルスである。すると細菌の中で、新しいファージがどんどんつくられる。遺伝には、まだ答えの出ていない問題がたくさんあった。",
      fig: "delbruck-phage",
    },
    {
      title: "どう考えたか",
      body: "デルブリュック、ルリア、ハーシーは、ファージの研究に、遺伝の考え方と統計の方法をもちこんだ。",
      fig: "delbruck-stats",
    },
    {
      title: "どう確かめられたか",
      body: "1943年、デルブリュックとルリアは統計の調べ方で、細菌も、もっと複雑な生き物と同じように、突然変異によって変わっていくことを示した。",
      fig: "delbruck-mutation",
    },
  ],
  stories: [
    {
      title: "7人きょうだいの末っ子",
      body: "ベルリンで、7人きょうだいの末っ子として生まれた。子どものころは天文学に興味をもっていた。",
    },
    {
      title: "ボーアがきっかけ",
      body: "生物学への興味は、物理学者ボーアの考えがきっかけで生まれた。",
    },
    {
      title: "『生命とは何か』",
      body: "1935年に仲間と書いた論文は、シュレーディンガーの小さな本『生命とは何か』（1945年）で広く紹介され、1940年代の終わりの分子生物学に強い影響をあたえた。",
    },
  ],
  impact: {
    lead: "ファージと統計の方法で、遺伝の研究に新しい光をあてました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "細菌の突然変異",
        value: "1943年",
        note: "細菌も突然変異で変わっていくことを、ルリアと統計で示した。",
        source: {
          label: "NobelPrize.org「Max Delbrück – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1969/delbruck/facts/",
        },
      },
      {
        label: "分子生物学への影響",
        value: "1940年代の終わり",
        note: "1935年の論文が本で紹介され、分子生物学の発展に影響した。",
        source: {
          label: "NobelPrize.org「Max Delbrück – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1969/delbruck/biographical/",
        },
      },
    ],
    moneyNote:
      "ウイルスの遺伝の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（遺伝のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝情報とウイルス）", href: "/learn/ko-rika" },
    { label: "ボーア（生物学への興味のきっかけ）", href: "/learn/nobel/bohr" },
    {
      label: "シュレーディンガー（『生命とは何か』）",
      href: "/learn/nobel/schrodinger",
    },
    { label: "ハーシー（同じ年に受賞）", href: "/learn/nobel/hershey" },
    { label: "ルリア（同じ年に受賞）", href: "/learn/nobel/luria" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1969」",
      url: "https://www.nobelprize.org/prizes/medicine/1969/summary/",
    },
    {
      label: "NobelPrize.org「Max Delbrück – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1969/delbruck/facts/",
    },
    {
      label: "NobelPrize.org「Max Delbrück – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1969/delbruck/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

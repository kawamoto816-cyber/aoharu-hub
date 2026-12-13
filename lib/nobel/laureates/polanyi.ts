import type { NobelLaureate } from "../types";

// ジョン・ポラニー（1986年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1986年 化学賞の press release、ポラニーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。biographical に子どものころの話が少ないので、「こぼれ話」は学びとしごとの話を中心にした。

export const POLANYI: NobelLaureate = {
  id: "polanyi",
  group: "world",
  name: "ジョン・ポラニー",
  reading: "じょん・ぽらにー",
  nameEn: "John C. Polanyi",
  year: 1986,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their contributions concerning the dynamics of chemical elementary processes",
  motivationJa:
    "化学反応の一瞬におこる、基本的なできごとのしくみの研究に対して（ダドリー・ハーシュバック、李遠哲と3人で受賞）",
  living: true,
  hitokoto:
    "反応でできたばかりの分子が出す、ごく弱い赤外線をはかって、反応の一瞬を調べた化学者。",
  data: [
    ["生まれ", "1929年1月23日、ドイツのベルリン"],
    ["受賞", "1986年 ノーベル化学賞（ハーシュバック、李遠哲と3分の1ずつ）"],
    ["受賞のときの所属", "トロント大学（カナダ）"],
    ["学び", "イギリスで学ぶ。1949年 マンチェスター大学 卒業、1952年 同じ大学で博士"],
    ["しごと", "1952〜54年 カナダのオタワの国立研究所、1954〜56年 プリンストン大学、1956年からトロント大学（1962年 教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応では、分子どうしがぶつかって、新しい分子ができる。でも、ぶつかったその瞬間に何がおきているのか、くわしいことはわかっていなかった。",
      fig: "rd-question",
    },
    {
      title: "どう考えたか",
      body: "1950年代の終わり、ポラニーは、反応でできたばかりの分子が、よぶんなエネルギーをごく弱い赤外線として出すことに目をつけた。この光をはかると、分子がどんなエネルギーの状態にあるかがわかり、反応の進み方を調べられる。",
      fig: "rd-glow",
    },
    {
      title: "どう確かめられたか",
      body: "反応がおきる一瞬を調べる「反応動力学」という新しい分野が生まれた。ノーベル財団の発表は、ものが燃えるときの化学や、大気の化学の理解に役立つと書いている。",
      fig: "rd-use",
    },
  ],
  stories: [
    {
      title: "イギリスで学ぶ",
      body: "1933年からイギリスで教育を受け、マンチェスター大学で1949年に卒業、1952年に博士になった。",
    },
    {
      title: "カナダとアメリカで研究",
      body: "オタワの国立研究所（1952〜54年）と、アメリカのプリンストン大学（1954〜56年）で研究した。",
    },
    {
      title: "反応の映画",
      body: "1970年に、反応のしくみを説明する映画をつくった。",
    },
  ],
  impact: {
    lead: "反応の一瞬を調べる方法は、化学反応の理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "赤外線の光をはかる方法",
        value: "1950年代の終わり",
        note: "反応でできた分子が出す弱い赤外線をはかり、反応を調べた。",
        source: {
          label: "NobelPrize.org「John C. Polanyi – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1986/polanyi/facts/",
        },
      },
      {
        label: "トロント大学",
        value: "1956年から",
        note: "トロント大学で研究し、1974年に大学のいちばん上の教授の称号を受けた。",
        source: {
          label: "NobelPrize.org「John C. Polanyi – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1986/polanyi/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ダドリー・ハーシュバック（同じ年に受賞）", href: "/learn/nobel/herschbach" },
    { label: "李遠哲（同じ年に受賞）", href: "/learn/nobel/ytlee" },
    { label: "高校理科（化学・反応の速さ）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1986年10月15日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1986/press-release/",
    },
    {
      label: "NobelPrize.org「John C. Polanyi – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1986/polanyi/facts/",
    },
    {
      label: "NobelPrize.org「John C. Polanyi – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1986/polanyi/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

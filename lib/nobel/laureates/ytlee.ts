import type { NobelLaureate } from "../types";

// 李遠哲（1986年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1986年 化学賞の press release、李遠哲の facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const YTLEE: NobelLaureate = {
  id: "ytlee",
  group: "world",
  name: "李遠哲",
  reading: "り・えんてつ",
  nameEn: "Yuan T. Lee",
  year: 1986,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their contributions concerning the dynamics of chemical elementary processes",
  motivationJa:
    "化学反応の一瞬におこる、基本的なできごとのしくみの研究に対して（ダドリー・ハーシュバック、ジョン・ポラニーと3人で受賞）",
  living: true,
  hitokoto:
    "ハーシュバックのもとで学んだ分子線の方法を大きく広げ、燃焼や大気の反応も調べられるようにした台湾生まれの化学者。",
  data: [
    ["生まれ", "1936年11月19日、台湾の新竹"],
    ["受賞", "1986年 ノーベル化学賞（ハーシュバック、ポラニーと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学バークレー校（アメリカ）"],
    ["学び", "1959年 台湾大学 卒業、清華大学で修士、1965年 カリフォルニア大学バークレー校で博士"],
    ["しごと", "1967年 ハーバード大学（ハーシュバックのもと）、1968年 シカゴ大学、1974年からカリフォルニア大学バークレー校、1994〜2006年 台湾の中央研究院の院長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応では、分子どうしがぶつかって、新しい分子ができる。でも、ぶつかったその瞬間に何がおきているのか、くわしいことはわかっていなかった。",
      fig: "rd-question",
    },
    {
      title: "どう考えたか",
      body: "1967年からハーシュバックのもとで研究し、そのあと分子線の装置を大きく改良した。決まったエネルギーをもつ分子の流れ（分子線）を2本つくり、ななめに交わらせると、交わったところで反応がおこる。できた分子の動き、重さ、エネルギーをはかることで、反応の進み方を地図のように調べた。李遠哲は、より大きな分子の反応も調べられるようにした。",
      fig: "rd-beams",
    },
    {
      title: "どう確かめられたか",
      body: "反応がおきる一瞬を調べる「反応動力学」という新しい分野が生まれた。ノーベル財団の発表は、ものが燃えるときの化学や、大気の化学の理解に役立つと書いている。",
      fig: "rd-use",
    },
  ],
  stories: [
    {
      title: "キュリー夫人の伝記",
      body: "子どものころ、キュリー夫人の伝記を読み、科学にうちこむすがたにあこがれて、科学者になろうと決めた。",
    },
    {
      title: "卓球とトロンボーン",
      body: "小学校では野球や卓球をし、卓球のチームは台湾の大会で優勝した。高校ではテニスをし、マーチングバンドでトロンボーンをふいた。",
    },
    {
      title: "1年生で化学を選ぶ",
      body: "1955年に台湾大学に入り、1年生の終わりまでに化学を学ぶと決めた。",
    },
  ],
  impact: {
    lead: "反応の一瞬を調べる方法は、化学反応の理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "分子線の方法を広げる",
        value: "1960年代の終わりから",
        note: "分子線の方法を大きな分子の反応にも広げ、燃焼や大気の化学の反応を調べた。",
        source: {
          label: "NobelPrize.org「Press release（1986年10月15日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1986/press-release/",
        },
      },
      {
        label: "台湾の中央研究院",
        value: "1994〜2006年",
        note: "台湾の研究機関、中央研究院の院長をつとめた。",
        source: {
          label: "NobelPrize.org「Yuan T. Lee – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1986/lee/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ダドリー・ハーシュバック（同じ年に受賞・研究の先生）", href: "/learn/nobel/herschbach" },
    { label: "ジョン・ポラニー（同じ年に受賞）", href: "/learn/nobel/polanyi" },
    { label: "マリー・キュリー（あこがれた科学者）", href: "/learn/nobel/curie" },
    { label: "高校理科（化学・反応の速さ）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1986年10月15日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1986/press-release/",
    },
    {
      label: "NobelPrize.org「Yuan T. Lee – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1986/lee/facts/",
    },
    {
      label: "NobelPrize.org「Yuan T. Lee – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1986/lee/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

import type { NobelLaureate } from "../types";

// ハーマン・マラー（1946年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1946年の summary）で確かめた（2026-12-05）。
// 政治や思想にかかわること（国をうつった理由、優生学についての記述など）は書かない。亡くなった場所は facts だけなので書かない。
// 写真は1952年、講演するマラー（アルフレッド・デ・バット撮影。アメリカで著作権が更新されなかったパブリックドメイン）。

export const MULLER: NobelLaureate = {
  id: "muller",
  group: "world",
  name: "ハーマン・マラー",
  reading: "はーまん・まらー",
  nameEn: "Hermann Joseph Muller",
  year: 1946,
  field: "medicine",
  share: 1,
  motivationEn:
    "for the discovery of the production of mutations by means of X-ray irradiation",
  motivationJa:
    "X線をあてると突然変異が起こることを発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "ショウジョウバエにX線をあてると、遺伝子の変化（突然変異）がたくさん起こることを見つけた人。X線の量が多いほど、突然変異も多くなった。",
  photo: {
    src: "/media/nobel/muller.jpg",
    width: 330,
    height: 462,
    alt: "マイクの前に立って話す、めがねの男性の白黒の写真",
    caption: "講演するハーマン・マラー（1952年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Alfred De Bat",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:HJ_Muller_1952.jpg",
    },
  },
  data: [
    ["生まれ", "1890年12月21日、アメリカのニューヨーク"],
    ["亡くなった日", "1967年4月5日"],
    ["受賞", "1946年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "インディアナ大学（アメリカ）"],
    ["学び", "コロンビア大学（生物学と遺伝学）"],
    [
      "しごと",
      "テキサス大学（1925年 教授）、ベルリン、レニングラードとモスクワ、エディンバラで研究、1945年 インディアナ大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1880年代の終わりに、「突然変異」という言葉が生まれた。生きものの遺伝のしくみが、とつぜん変わることだ。では、突然変異は、何によって起こるのだろうか。",
      fig: "muller-question",
    },
    {
      title: "どう考えたか",
      body: "マラーは、ショウジョウバエの遺伝する性質を調べていた。そして、ハエにX線をあてて、突然変異がどうなるかを調べた。",
      fig: "muller-xray",
    },
    {
      title: "どう確かめられたか",
      body: "1926年の終わりに証拠をつかみ、1927年に発表した。X線をあてたハエでは突然変異がたくさん起こり、X線の量が多いほど、突然変異の数も多くなった。",
      fig: "muller-dose",
    },
  ],
  stories: [
    {
      title: "高校で科学クラブ",
      body: "ニューヨークの高校で、同級生といっしょに科学クラブをつくった。大学に入ってからも、生物学のクラブをつくった。",
    },
    {
      title: "働きながら大学へ",
      body: "大学のころ、銀行の使い走りやホテルの受付係として働いた。ホテルの仕事は、1日14時間はたらいて、月に25ドルと食事だった。",
    },
    {
      title: "300をこえる論文",
      body: "生物学について300をこえる論文を書いた。アメリカだけでなく、ドイツ、ソ連、イギリスでも研究した。",
    },
  ],
  impact: {
    lead: "X線で突然変異を起こせるとわかったことで、遺伝子のしくみや、放射線が生きものにあたえるはたらきの研究が進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "発見を発表した年",
        value: "1927年",
        note: "X線をあてたショウジョウバエで、突然変異がふえることを示した。",
        source: {
          label: "NobelPrize.org「Hermann J. Muller – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1946/muller/facts/",
        },
      },
      {
        label: "書いた論文",
        value: "300以上",
        note: "生物学について書いた。",
        source: {
          label: "NobelPrize.org「Hermann J. Muller – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1946/muller/biographical/",
        },
      },
    ],
    moneyNote:
      "突然変異の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
    {
      label: "モーガン（ショウジョウバエの遺伝）",
      href: "/learn/nobel/morgan",
    },
    { label: "レントゲン（X線を見つけた）", href: "/learn/nobel/rontgen" },
    { label: "高校理科（生物・遺伝子と突然変異）", href: "/learn/ko-rika" },
    {
      label: "ビードル（X 線でカビの遺伝子を変えた）",
      href: "/learn/nobel/beadle",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1946」",
      url: "https://www.nobelprize.org/prizes/medicine/1946/summary/",
    },
    {
      label: "NobelPrize.org「Hermann J. Muller – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1946/muller/facts/",
    },
    {
      label: "NobelPrize.org「Hermann J. Muller – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1946/muller/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

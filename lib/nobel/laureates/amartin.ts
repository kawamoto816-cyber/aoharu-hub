import type { NobelLaureate } from "../types";

// アーチャー・マーティン（1952年 化学賞、半分。のこり半分はシング）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1952年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。分配クロマトグラフィーの年はページにないので「1940年代」とだけ書く。
// 写真は1958年にアムステルダムで撮られたもの（Anefo、CC BY-SA 3.0 NL）。うしろの人が写る部分は切りとった。

export const AMARTIN: NobelLaureate = {
  id: "amartin",
  group: "world",
  name: "アーチャー・マーティン",
  reading: "あーちゃー・まーてぃん",
  nameEn: "Archer John Porter Martin",
  year: 1952,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for their invention of partition chromatography",
  motivationJa:
    "分配クロマトグラフィーを発明したことに対して（シングと半分ずつ）",
  living: false,
  hitokoto:
    "まざった物質を、進む速さのちがいで分ける「クロマトグラフィー」の方法を、シングとともに生み出した人。のちに気体を使う方法も開発した。",
  photo: {
    src: "/media/nobel/amartin.jpg",
    width: 330,
    height: 528,
    alt: "めがねと口ひげの男性の白黒の写真",
    caption: "アーチャー・マーティン（1958年）",
    credit: {
      via: "Wikimedia Commons（オランダ国立公文書館）",
      author: "J.D. Noske（Anefo）",
      license: "CC BY-SA 3.0 NL",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/nl/",
      source:
        "https://commons.wikimedia.org/wiki/File:Archer_John_Porter_Martin_1958.jpg",
    },
  },
  data: [
    ["生まれ", "1910年3月1日、イギリスのロンドン"],
    ["亡くなった日", "2002年7月28日"],
    ["受賞", "1952年 ノーベル化学賞（シングとともに。半分）"],
    ["受賞のときの所属", "イギリスの国立医学研究所（ロンドン）"],
    ["学び", "ケンブリッジ大学（1932年 卒業）"],
    [
      "しごと",
      "1938年 リーズの羊毛工業研究所、1948年 医学研究会議、1952年 国立医学研究所の物理化学部門の長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "いろいろな物質がまざった液体のしずくを紙に落とすと、しみが広がる。このとき、物質によって広がる速さがちがうため、色のちがう模様ができる。このちがいを使って、まざったものをきちんと分けられないだろうか。",
      fig: "amartin-question",
    },
    {
      title: "どう考えたか",
      body: "1938年からリーズの羊毛工業研究所で、マーティンはシングとともに研究した。そこで、物質ごとの進む速さのちがいで分ける「分配クロマトグラフィー」の方法を生み出した。",
      fig: "amartin-separate",
    },
    {
      title: "どう確かめられたか",
      body: "1940年代、マーティンとシングは、この方法でまざった物質を分け、その中身を調べられるようにした。アミノ酸を調べる研究などにも使われ、のちにジェームズとともに気体を使う方法も開発した。",
      fig: "amartin-gas",
    },
  ],
  stories: [
    {
      title: "化学の技術者になるつもりが",
      body: "はじめは化学の技術者になるつもりだったが、ホールデンの影響で生化学を専門にした。",
    },
    {
      title: "最初の研究",
      body: "学生のころの最初の研究は、液体空気にひたした結晶に金属の板が引きつけられるようすから、結晶の電気の性質を調べるものだった。",
    },
    {
      title: "羊毛の研究から",
      body: "リーズの研究所では、はじめシングとともに、羊毛のフェルトのなりかたを研究していた。",
    },
  ],
  impact: {
    lead: "まざった物質を分けて調べる方法をつくり、化学や生物の研究に広く使われました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "クロマトグラフィー",
        value: "1940年代",
        note: "シングとともに、まざった物質を分け、その中身を調べる方法をつくった。",
        source: {
          label: "NobelPrize.org「Archer J.P. Martin – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1952/martin/facts/",
        },
      },
      {
        label: "気体を使う方法",
        value: "気液クロマトグラフィー",
        note: "のちにジェームズとともに開発した。",
        source: {
          label: "NobelPrize.org「Archer J.P. Martin – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1952/martin/biographical/",
        },
      },
    ],
    moneyNote:
      "クロマトグラフィーの経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（物質の分け方）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・物質の分離）", href: "/learn/ko-rika" },
    {
      label: "ティセリウス（電気で物質を分ける）",
      href: "/learn/nobel/tiselius",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1952」",
      url: "https://www.nobelprize.org/prizes/chemistry/1952/summary/",
    },
    {
      label: "NobelPrize.org「Archer J.P. Martin – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1952/martin/facts/",
    },
    {
      label: "NobelPrize.org「Archer J.P. Martin – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1952/martin/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

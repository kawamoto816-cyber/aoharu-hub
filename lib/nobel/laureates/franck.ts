import type { NobelLaureate } from "../types";

// ジェイムス・フランク（1925年 物理学賞、グスタフ・ヘルツと2人で受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1925年の summary）で確かめた（2026-12-05）。
// summary によると、1925年の物理学賞は1年あとにまわされ、1926年にさずけられた。
// 実験に使った気体（水銀）やエネルギーの数値（4.9eV）は読んだページにないので書かない。
// フランク・レポートは biographical の書き方（原爆を予告なしに使うのではなく、人のいない場所で公開して見せることを求めた）にそって短く書く。

export const FRANCK: NobelLaureate = {
  id: "franck",
  group: "world",
  name: "ジェイムス・フランク",
  reading: "じぇいむす・ふらんく",
  nameEn: "James Franck",
  year: 1925,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their discovery of the laws governing the impact of an electron upon an atom",
  motivationJa:
    "電子が原子にぶつかるときのきまりを発見したことに対して（グスタフ・ヘルツと2人で受賞）",
  living: false,
  hitokoto:
    "ヘルツといっしょに、電子を気体の原子にぶつける実験をして、原子が決まった量のエネルギーだけを受けとることを示した人。ボーアの原子のモデルを実験でささえた。",
  photo: {
    src: "/media/nobel/franck.jpg",
    width: 280,
    height: 396,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "ジェイムス・フランク（1925年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:James_Franck_1925.jpg",
    },
  },
  data: [
    ["生まれ", "1882年8月26日、ドイツのハンブルク"],
    ["亡くなった日", "1964年5月21日、ドイツのゲッティンゲン（訪問中に）"],
    [
      "受賞",
      "1925年 ノーベル物理学賞（ヘルツと2人で受賞。実際にさずけられたのは1926年）",
    ],
    ["受賞のときの所属", "ゲッティンゲン大学"],
    ["学び", "ハイデルベルク、ベルリン大学（1906年 博士）"],
    [
      "しごと",
      "1920年 ゲッティンゲン大学の教授、1933年 アメリカへ、1938年 シカゴ大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ボーアは、原子の中の電子は、決まったエネルギーしかもてないという考えを出した。この考えは、実験でたしかめられるだろうか。",
      fig: "franck-bohr",
    },
    {
      title: "どう考えたか",
      body: "1914年、フランクとヘルツは、うすい気体を入れた管に電圧をかけ、電子を走らせて気体の原子にぶつけた。そして、電圧を上げていくと、流れる電流がどう変わるかを調べた。",
      fig: "franck-tube",
    },
    {
      title: "どう確かめられたか",
      body: "電流は、ある電圧までふえていき、そこで急にへった。これは、電子が原子にぶつかって、決まった量のエネルギーだけをわたしたからだ。原子のエネルギーはとびとびの値しかとらないという、ボーアの考えが実験でささえられた。",
      fig: "franck-drop",
    },
  ],
  stories: [
    {
      title: "ゲッティンゲンの先生",
      body: "1920年から1933年まで、ゲッティンゲン大学で、マックス・ボルンとともに研究した。ブラケットやオッペンハイマーなど、のちに活やくする多くの学生を育てた。",
    },
    {
      title: "抗議して大学をやめる",
      body: "1933年、ナチス政権への抗議として、ゲッティンゲン大学をやめた。人種差別の法律に、はっきり反対した最初の人たちの1人だった。そのあとアメリカにうつった。",
    },
    {
      title: "フランク・レポート",
      body: "1945年、広島に原爆が落とされる2か月前、フランクは政府への報告書づくりにくわわった。予告なしに使うのではなく、人のいない場所で公開して見せるよう求めたが、その願いはかなわなかった。のちには光合成の研究にとりくんだ。",
    },
  ],
  impact: {
    lead: "電子と原子の衝突の実験は、原子のエネルギーがとびとびであることを示す、大切な証拠になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "実験",
        value: "1914年",
        note: "ヘルツとともに、気体の入った管で電子と原子の衝突を調べた。",
        source: {
          label: "NobelPrize.org「James Franck – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1925/franck/facts/",
        },
      },
      {
        label: "光合成の研究",
        value: "1956年まで",
        note: "シカゴ大学で光合成の研究グループをひきいた。",
        source: {
          label: "NobelPrize.org「James Franck – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1925/franck/biographical/",
        },
      },
    ],
    moneyNote:
      "この実験の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子）", href: "/learn/ko-rika" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
    {
      label: "グスタフ・ヘルツ（いっしょに実験した）",
      href: "/learn/nobel/ghertz",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1925」",
      url: "https://www.nobelprize.org/prizes/physics/1925/summary/",
    },
    {
      label: "NobelPrize.org「James Franck – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1925/franck/facts/",
    },
    {
      label: "NobelPrize.org「James Franck – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1925/franck/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

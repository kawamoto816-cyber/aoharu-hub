import type { NobelLaureate } from "../types";

// オッド・ハッセル（1969年 化学賞、2分の1。バートンとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1969年の summary）で確かめた（2026-12-06）。
// 6つの炭素の環の研究は facts、シクロヘキサン・双極子モーメント・電子線回折・1943年は biographical のことば。
// 「いす形」は読んだページにないので書かない。戦争中のことは書かない。
// 亡くなった場所は facts だけなので書かない。図の1枚目はバートンのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const HASSEL: NobelLaureate = {
  id: "hassel",
  group: "world",
  name: "オッド・ハッセル",
  reading: "おっど・はっせる",
  nameEn: "Odd Hassel",
  year: 1969,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their contributions to the development of the concept of conformation and its application in chemistry",
  motivationJa:
    "「立体配座」という考え方を育て、化学に使えるようにしたことへの貢献に対して（バートンとともに）",
  living: false,
  hitokoto:
    "6つの炭素が輪になった分子（シクロヘキサンなど）がとる、いくつかの「かたち」を実験で調べた、ノルウェーの化学者。",
  data: [
    ["生まれ", "1897年5月17日、ノルウェーのクリスチャニア（今のオスロ）"],
    ["亡くなった日", "1981年5月11日"],
    ["受賞", "1969年 ノーベル化学賞（2分の1）"],
    ["受賞のときの所属", "オスロ大学（ノルウェー）"],
    ["学び", "1920年 クリスチャニアの大学を卒業、1924年 ベルリン大学で博士"],
    [
      "しごと",
      "1926〜1934年 オスロ大学の講師、1934〜1964年 オスロ大学の物理化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "炭素の化合物のつくりは、原子どうしの結びつきで決まるが、完全にかたいわけではない。そのため、分子はいくつかのちがう「かたち（立体配座）」をとり、それによって反応のしかたが変わる。",
      fig: "barton-flexible",
    },
    {
      title: "どう考えたか",
      body: "1930年から、ハッセルは、6つの炭素が輪になったシクロヘキサンや、それに近い物質のつくりを調べた。",
      fig: "hassel-ring",
    },
    {
      title: "どう確かめられたか",
      body: "電気のかたより（双極子モーメント）をはかる方法と、気体に電子線を当てる「電子線回折」を、ノルウェーではじめて使った。1943年までに、とりうるかたちと、そのあいだの移り変わりについてまとめられるほどの実験結果が集まった。1940年代の終わりに、その先がけとなる研究を発表した。",
      fig: "hassel-diffraction",
    },
  ],
  stories: [
    {
      title: "ノルウェーで最初の講座",
      body: "1934年、オスロ大学で物理化学の講座の教授になった。ノルウェーで最初の、この分野の講座だった。",
    },
    {
      title: "旅とドイツでの研究",
      body: "大学を出たあと、フランスとイタリアで1年をすごした。1922年からはドイツのミュンヘンとベルリンで研究した。",
    },
    {
      title: "「ハッセル講演」",
      body: "1967年から、オスロ大学では毎年、外国のすぐれた科学者をまねいて「ハッセル講演」がひらかれている。",
    },
  ],
  impact: {
    lead: "輪になった分子のかたちを、実験で明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "6つの炭素の輪",
        value: "1940年代の終わり",
        note: "6つの炭素が輪になった分子のいろいろなかたちについて、先がけとなる研究を発表した。",
        source: {
          label: "NobelPrize.org「Odd Hassel – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1969/hassel/facts/",
        },
      },
      {
        label: "新しい方法",
        value: "ノルウェーではじめて",
        note: "双極子モーメントの測定と、気体の電子線回折を使った。",
        source: {
          label: "NobelPrize.org「Odd Hassel – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1969/hassel/biographical/",
        },
      },
    ],
    moneyNote:
      "分子のかたちの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    { label: "バートン（同じ年に受賞）", href: "/learn/nobel/barton" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1969」",
      url: "https://www.nobelprize.org/prizes/chemistry/1969/summary/",
    },
    {
      label: "NobelPrize.org「Odd Hassel – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1969/hassel/facts/",
    },
    {
      label: "NobelPrize.org「Odd Hassel – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1969/hassel/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

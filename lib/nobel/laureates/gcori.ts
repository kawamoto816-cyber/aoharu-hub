import type { NobelLaureate } from "../types";

// ゲルティー・コリ（1947年 生理学・医学賞、4分の1。夫カール・コリと4分の1ずつ、のこり半分はウサイ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical〔カールと共通のページ〕、1947年の summary）で確かめた（2026-12-05）。
// 研究は夫婦の共同研究としてページに書かれているので、図はカール・コリのページと同じものを使う。
// 亡くなった場所は facts だけなので書かない。「女性で初めて」などの言い方は、読んだページにないので書かない。
// 写真は1947年の肖像（アメリカ国立医学図書館、アメリカ政府の作品でパブリックドメイン）。

export const GCORI: NobelLaureate = {
  id: "gcori",
  group: "world",
  name: "ゲルティー・コリ",
  reading: "げるてぃー・こり",
  nameEn: "Gerty Theresa Cori",
  year: 1947,
  field: "medicine",
  share: 1 / 4,
  motivationEn:
    "for their discovery of the course of the catalytic conversion of glycogen",
  motivationJa:
    "グリコーゲンが酵素のはたらきで変わっていく道すじを発見したことに対して（夫カール・コリと4分の1ずつ。のこり半分はウサイ）",
  living: false,
  hitokoto:
    "夫のカールと二人三脚で、体が糖をエネルギーとしてどう使い、たくわえるかを調べた人。学生のころから、ほとんどの研究を2人でいっしょにした。",
  photo: {
    src: "/media/nobel/gcori.jpg",
    width: 400,
    height: 600,
    alt: "ほほえむ女性の白黒の肖像写真",
    caption: "ゲルティー・コリ（1947年）",
    credit: {
      via: "Wikimedia Commons（アメリカ国立医学図書館）",
      author: "National Library of Medicine",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Gerty_Theresa_Cori.jpg",
    },
  },
  data: [
    ["生まれ", "1896年8月15日、プラハ（いまのチェコ）"],
    ["亡くなった日", "1957年10月26日"],
    ["受賞", "1947年 ノーベル生理学・医学賞（夫カール・コリと4分の1ずつ）"],
    ["受賞のときの所属", "ワシントン大学（アメリカ・セントルイス）"],
    ["学び", "プラハのドイツ大学の医学部（1920年 医学博士）"],
    [
      "しごと",
      "プラハの子ども病院、1922年 アメリカ・バッファロー、1931年 ワシントン大学の研究員、1947年 生化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体は、食べ物からとった糖をエネルギーとして使ったり、「グリコーゲン」という形でたくわえたりする。その変化は、どんな道すじで進むのだろうか。",
      fig: "ccori-question",
    },
    {
      title: "どう考えたか",
      body: "1929年、ゲルティーとカールは「コリ回路」を示した。筋肉を使うとできる乳酸が、肝臓でグリコーゲンにかわり、そこからできたブドウ糖が、ふたたび筋肉の細胞にとりこまれる。",
      fig: "ccori-cycle",
    },
    {
      title: "どう確かめられたか",
      body: "1936年、グリコーゲンが分解されるときにできる物質（「コリ・エステル」）をとり出した。1938〜1939年には、分解を始める酵素をつきとめ、試験管の中でグリコーゲンをつくることにも成功した。",
      fig: "ccori-testtube",
    },
  ],
  stories: [
    {
      title: "大学入学の試験に向けて",
      body: "女子のための学校を1912年に卒業したあと、大学に入るための試験の勉強をして、1914年に合格した。",
    },
    {
      title: "不利な条件でも研究",
      body: "女性であるため、夫よりずっと不利な条件でやとわれていた。それでも研究を続け、1947年に生化学の教授になった。",
    },
    {
      title: "同級生の夫と",
      body: "プラハの大学で同級生だったカール・コリと1920年に結婚した。ほとんどの研究を、学生のころから2人でいっしょに行った。",
    },
  ],
  impact: {
    lead: "糖が体の中でどう使われ、たくわえられるかがわかり、体のエネルギーのしくみの理解が進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "コリ回路",
        value: "1929年",
        note: "筋肉と肝臓のあいだで、乳酸・グリコーゲン・ブドウ糖がめぐるしくみを示した。",
        source: {
          label: "NobelPrize.org「Gerty Cori – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1947/cori-gt/facts/",
        },
      },
      {
        label: "名誉博士",
        value: "5つの大学",
        note: "ボストン大学、スミス大学、イェール大学、コロンビア大学、ロチェスター大学。",
        source: {
          label: "NobelPrize.org「Gerty Cori – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1947/cori-gt/biographical/",
        },
      },
    ],
    moneyNote:
      "グリコーゲンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "カール・コリ（夫・いっしょに受賞）",
      href: "/learn/nobel/ccori",
    },
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    { label: "キュリー（女性の受賞者）", href: "/learn/nobel/curie" },
    { label: "高校理科（生物・代謝とエネルギー）", href: "/learn/ko-rika" },
    { label: "ウサイ（同じ年の受賞）", href: "/learn/nobel/houssay" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1947」",
      url: "https://www.nobelprize.org/prizes/medicine/1947/summary/",
    },
    {
      label: "NobelPrize.org「Gerty Cori – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1947/cori-gt/facts/",
    },
    {
      label: "NobelPrize.org「Gerty Cori – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1947/cori-gt/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

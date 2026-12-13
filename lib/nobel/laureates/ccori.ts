import type { NobelLaureate } from "../types";

// カール・コリ（1947年 生理学・医学賞、4分の1。妻ゲルティー・コリと4分の1ずつ、のこり半分はウサイ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1947年の summary）で確かめた（2026-12-05）。
// 戦争のこと（第一次世界大戦での従軍）は書かない。亡くなった場所は facts だけなので書かない。
// 写真は1972年、リンダウの会議でのカール・コリ（ヴィリー・プラーガー撮影、CC BY 4.0）。

export const CCORI: NobelLaureate = {
  id: "ccori",
  group: "world",
  name: "カール・コリ",
  reading: "かーる・こり",
  nameEn: "Carl Ferdinand Cori",
  year: 1947,
  field: "medicine",
  share: 1 / 4,
  motivationEn:
    "for their discovery of the course of the catalytic conversion of glycogen",
  motivationJa:
    "グリコーゲンが酵素のはたらきで変わっていく道すじを発見したことに対して（妻ゲルティー・コリと4分の1ずつ。のこり半分はウサイ）",
  living: false,
  hitokoto:
    "妻のゲルティーと二人三脚で、体が糖をエネルギーとしてどう使い、たくわえるかを調べた人。筋肉と肝臓のあいだの糖のめぐりは「コリ回路」とよばれる。",
  photo: {
    src: "/media/nobel/ccori.jpg",
    width: 400,
    height: 607,
    alt: "白髪の男性がテーブルについている白黒の写真",
    caption: "カール・コリ（1972年）",
    credit: {
      via: "Wikimedia Commons（バーデン＝ヴュルテンベルク州立文書館）",
      author: "Willy Pragher",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:22._Tagung_1972_Mediziner%3B_Beim_Bayrischen_Fr%C3%BChst%C3%BCck-_Carl_F._Cori_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._097545.jpeg",
    },
  },
  data: [
    ["生まれ", "1896年12月5日、プラハ（いまのチェコ）"],
    ["亡くなった日", "1984年10月20日"],
    ["受賞", "1947年 ノーベル生理学・医学賞（妻ゲルティー・コリと4分の1ずつ）"],
    ["受賞のときの所属", "ワシントン大学（アメリカ・セントルイス）"],
    ["学び", "プラハのドイツ大学（医学、1920年 医学博士）"],
    [
      "しごと",
      "1922年 アメリカ・バッファローの研究所、1931年 ワシントン大学の薬理学の教授、のちに生化学の教授。最後はハーバード大学",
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
      body: "1929年、カールとゲルティーは「コリ回路」を示した。筋肉を使うとできる乳酸が、肝臓でグリコーゲンにかわり、そこからできたブドウ糖が、ふたたび筋肉の細胞にとりこまれる。",
      fig: "ccori-cycle",
    },
    {
      title: "どう確かめられたか",
      body: "1936年、グリコーゲンが分解されるときにできる物質（グルコース-1-リン酸、「コリ・エステル」）をとり出した。1938〜1939年には、分解を始める酵素をつきとめ、その反応を使って試験管の中でグリコーゲンをつくることにも成功した。",
      fig: "ccori-testtube",
    },
  ],
  stories: [
    {
      title: "大学の同級生と結婚",
      body: "プラハの大学で同級生だったゲルティー・ラドニッツと、卒業した1920年に結婚した。学生のころから、ほとんどの研究を2人でいっしょにした。",
    },
    {
      title: "海の研究所で育つ",
      body: "父はトリエステの海洋生物研究所の所長で、子どものころをトリエステですごした。祖父はプラハ大学の物理学の教授だった。",
    },
    {
      title: "アメリカへ",
      body: "1922年、夫婦でアメリカのバッファローに移り、1928年にアメリカの市民になった。",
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
          label: "NobelPrize.org「Carl Cori – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1947/cori-cf/facts/",
        },
      },
      {
        label: "試験管でグリコーゲンをつくる",
        value: "1938〜1939年",
        note: "分解を始める酵素をつきとめ、その反応でグリコーゲンをつくった。",
        source: {
          label: "NobelPrize.org「Carl Cori – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1947/cori-cf/facts/",
        },
      },
    ],
    moneyNote:
      "グリコーゲンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "エドウィン・クレブス（研究室で学んだ）", href: "/learn/nobel/egkrebs" },
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    { label: "マイヤーホフ（筋肉と乳酸）", href: "/learn/nobel/meyerhof" },
    { label: "高校理科（生物・代謝とエネルギー）", href: "/learn/ko-rika" },
    {
      label: "ゲルティー・コリ（妻・いっしょに受賞）",
      href: "/learn/nobel/gcori",
    },
    { label: "ウサイ（同じ年の受賞）", href: "/learn/nobel/houssay" },
    {
      label: "コーンバーグ（セントルイスで学んだ）",
      href: "/learn/nobel/kornberg",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1947」",
      url: "https://www.nobelprize.org/prizes/medicine/1947/summary/",
    },
    {
      label: "NobelPrize.org「Carl Cori – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1947/cori-cf/facts/",
    },
    {
      label: "NobelPrize.org「Carl Cori – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1947/cori-cf/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

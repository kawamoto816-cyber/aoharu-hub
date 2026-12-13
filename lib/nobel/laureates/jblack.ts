import type { NobelLaureate } from "../types";

// ジェームズ・ブラック（1988年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1988年 生理学・医学賞の press release、ブラックの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった場所の記載がないので、日だけを書く。シメチジンの年は facts（1970年代のはじめ）と press release（1975年）でちがうので、press release の年を書いた。

export const JBLACK: NobelLaureate = {
  id: "jblack",
  group: "world",
  name: "ジェームズ・ブラック",
  reading: "じぇーむず・ぶらっく",
  nameEn: "Sir James W. Black",
  year: 1988,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of important principles for drug treatment",
  motivationJa:
    "くすりによる治療の大切な考え方を発見したことに対して（ガートルード・エリオン、ジョージ・ヒッチングスと3人で受賞）",
  living: false,
  hitokoto:
    "心臓のくすり（ベータ遮断薬）と、胃かいようのくすりを、体の受容体のしくみから考えてつくった人。",
  data: [
    ["生まれ", "1924年6月14日、スコットランドのアディングストン"],
    ["亡くなった日", "2010年3月21日"],
    ["受賞", "1988年 ノーベル生理学・医学賞（エリオン、ヒッチングスと3分の1ずつ）"],
    ["受賞のときの所属", "ロンドン大学キングス・カレッジ病院医学校（イギリス）"],
    ["学び", "15歳でセント・アンドルーズ大学に入学（医学）、1946年 卒業"],
    ["しごと", "1958〜64年 ICI 製薬、1964年から別の製薬会社、1977〜84年 ウェルカム財団、1984年からキングス・カレッジ"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "それまでのくすりの多くは、自然にある物質を少しずつかえてつくられていた。体の細胞のはたらきや、病気の細胞とふつうの細胞のちがいを知って、そこからくすりを考えることはできないだろうか。",
      fig: "drug-receptor",
    },
    {
      title: "どう考えたか",
      body: "ホルモンのアドレナリンは、細胞の「受容体」にくっついて心臓をはげしく動かす。ブラックは、その受容体をふさぐくすりを考え、1964年にプロプラノロール（ベータ遮断薬）をつくった。",
      fig: "drug-beta",
    },
    {
      title: "どう確かめられたか",
      body: "1972年には胃のヒスタミンの受容体（H2受容体）を調べ、1975年に胃酸をへらすくすり（シメチジン）をつくった。ベータ遮断薬は心臓の病気に、シメチジンは胃かいように使われ、胃かいようの手術がへった。",
      fig: "drug-h2",
    },
  ],
  stories: [
    {
      title: "ぼんやりから大学へ",
      body: "学校ではぼんやりしがちだったが、数学の先生にすすめられて大学の試験を受け、15歳でセント・アンドルーズ大学に入った。",
    },
    {
      title: "音楽にうちこむ",
      body: "12歳から14歳のころ、音楽をけんめいに学んだ。",
    },
    {
      title: "大学の先生にあこがれる",
      body: "大学1年のとき、生物学者ダーシー・トムソンの授業に心を動かされた。",
    },
  ],
  impact: {
    lead: "体のしくみから考えてくすりをつくる方法は、たくさんの病気の治療を大きくかえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ベータ遮断薬",
        value: "1964年",
        note: "アドレナリンの受容体をふさぎ、心臓をおちつかせるくすり（プロプラノロール）をつくった。",
        source: {
          label: "NobelPrize.org「Press release（1988年）」",
          url: "https://www.nobelprize.org/prizes/medicine/1988/press-release/",
        },
      },
      {
        label: "胃かいようのくすり",
        value: "1975年",
        note: "胃酸をへらすくすり（シメチジン）をつくり、胃かいようの手術がへった。",
        source: {
          label: "NobelPrize.org「Press release（1988年）」",
          url: "https://www.nobelprize.org/prizes/medicine/1988/press-release/",
        },
      },
    ],
    moneyNote:
      "くすりの研究の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ガートルード・エリオン（同じ年に受賞）", href: "/learn/nobel/elion" },
    { label: "ジョージ・ヒッチングス（同じ年に受賞）", href: "/learn/nobel/hitchings" },
    { label: "ジョン・ベイン（アスピリンのしくみ）", href: "/learn/nobel/vane" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1988年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1988/press-release/",
    },
    {
      label: "NobelPrize.org「Sir James W. Black – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1988/black/facts/",
    },
    {
      label: "NobelPrize.org「Sir James W. Black – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1988/black/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

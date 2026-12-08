import type { NobelLaureate } from "../types";

// アール・サザーランド（1971年 生理学・医学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1971年の summary）で確かめた（2026-12-08）。
// 研究の説明は facts のことばだけ（ホルモン、とくにアドレナリン。細胞から細胞へはホルモン、細胞の中では別の伝え役。1960年ごろ cAMP）。
// 肝臓・グリコーゲンの話はページにないので書かない。亡くなった場所は facts だけなので書かない。家族のことは書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const SUTHERLAND: NobelLaureate = {
  id: "sutherland",
  group: "world",
  name: "アール・サザーランド",
  reading: "あーる・さざーらんど",
  nameEn: "Earl W. Sutherland, Jr.",
  year: 1971,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discoveries concerning the mechanisms of the action of hormones",
  motivationJa: "ホルモンがはたらくしくみについての発見に対して",
  living: false,
  hitokoto:
    "ホルモンの知らせが細胞の中でどう伝わるかを調べ、細胞の中で「2番目の伝え役」をする物質（cAMP）を見つけた医学者。",
  data: [
    ["生まれ", "1915年11月19日、アメリカのカンザス州バーリンゲーム"],
    ["亡くなった日", "1974年3月9日"],
    ["受賞", "1971年 ノーベル生理学・医学賞（ひとりで受賞）"],
    ["受賞のときの所属", "ヴァンダービルト大学（アメリカ・ナッシュビル）"],
    [
      "学び",
      "1937年 ウォッシュバーン大学を卒業、1942年 ワシントン大学（セントルイス）で医学博士",
    ],
    [
      "しごと",
      "ワシントン大学で薬理学・生化学、1953〜1963年 ウェスタン・リザーブ大学の薬理学の教授、1963年から ヴァンダービルト大学の生理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体の中では、電気の信号や、ホルモンなどの化学物質で知らせが伝わる。でも、ホルモンが細胞にとどいたあと、その知らせが細胞の中でどう伝わるのかは、わかっていなかった。",
      fig: "sutherland-signal",
    },
    {
      title: "どう考えたか",
      body: "サザーランドは、ホルモン、とくにアドレナリンのはたらき方を調べた。細胞から細胞へはホルモンが知らせを運び、細胞の中では、別の伝え役が知らせを受けつぐのではないかと考えた。",
      fig: "sutherland-relay",
    },
    {
      title: "どう確かめられたか",
      body: "1960年ごろ、サイクリックAMP（cAMP）という物質が、細胞の中で「2番目の伝え役」（セカンドメッセンジャー）としてはたらくことを示した。",
      fig: "sutherland-camp",
    },
  ],
  stories: [
    {
      title: "カンザス生まれ",
      body: "1915年、アメリカのカンザス州バーリンゲームで生まれた。ウォッシュバーン大学を出て、セントルイスのワシントン大学で医学を学んだ。",
    },
    {
      title: "薬理学・生化学・生理学",
      body: "ワシントン大学で薬理学と生化学を教え、ウェスタン・リザーブ大学では薬理学の教授、ヴァンダービルト大学では生理学の教授になった。いくつもの分野をわたり歩いて研究をつづけた。",
    },
  ],
  impact: {
    lead: "ホルモンの知らせが細胞の中でどう伝わるかを示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "2番目の伝え役",
        value: "1960年ごろ",
        note: "cAMP が細胞の中で知らせを受けつぐことを示した。",
        source: {
          label: "NobelPrize.org「Earl W. Sutherland, Jr. – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1971/sutherland/facts/",
        },
      },
    ],
    moneyNote:
      "ホルモンのしくみの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（刺激と反応・ホルモン）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・ホルモンと情報の伝達）", href: "/learn/ko-rika" },
    {
      label: "ベルナルド・ウサイ（ホルモンの研究）",
      href: "/learn/nobel/houssay",
    },
    {
      label: "ヘンリー・デール（化学物質で伝わる知らせ）",
      href: "/learn/nobel/dale",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1971」",
      url: "https://www.nobelprize.org/prizes/medicine/1971/summary/",
    },
    {
      label: "NobelPrize.org「Earl W. Sutherland, Jr. – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1971/sutherland/facts/",
    },
    {
      label: "NobelPrize.org「Earl W. Sutherland, Jr. – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1971/sutherland/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};

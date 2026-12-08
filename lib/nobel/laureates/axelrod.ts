import type { NobelLaureate } from "../types";

// ジュリアス・アクセルロッド（1970年 生理学・医学賞、3分の1。カッツ、フォン・オイラーとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-08）。1970年の summary は読めなかった。
// ノルアドレナリンの1957年の結果は facts のことば。「酵素」「再取りこみ」ということばは読んだページにないので書かない。
// 家族のことは書かない。亡くなった場所は facts だけなので書かない。図の1枚目はカッツのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const AXELROD: NobelLaureate = {
  id: "axelrod",
  group: "world",
  name: "ジュリアス・アクセルロッド",
  reading: "じゅりあす・あくせるろっど",
  nameEn: "Julius Axelrod",
  year: 1970,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the humoral transmitters in the nerve terminals and the mechanism for their storage, release and inactivation",
  motivationJa:
    "神経の末端で信号を伝える物質と、それがたくわえられ、出され、はたらきを止められるしくみについての発見に対して（カッツ、フォン・オイラーとともに）",
  living: false,
  hitokoto:
    "信号物質のノルアドレナリンが、神経の信号で出されたあと、たくわえられていた場所へもどることを示した、アメリカの科学者。",
  data: [
    ["生まれ", "1912年5月30日、アメリカのニューヨーク"],
    ["亡くなった日", "2004年12月29日"],
    ["受賞", "1970年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "アメリカ国立衛生研究所（ベセスダ）"],
    [
      "学び",
      "1933年 ニューヨーク市立大学を卒業、1941年 ニューヨーク大学で修士、1955年 ジョージ・ワシントン大学で博士",
    ],
    [
      "しごと",
      "1935〜1946年 工場の衛生を調べる研究所の化学者、1949年から 国立衛生研究所、1955年 国立精神衛生研究所の薬理学の部門長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "人や動物の神経は、長くのびた神経細胞がたくさん集まってできている。細胞から細胞への信号は、小さな電流と、「信号物質」という特別な物質で伝えられる。そのつなぎ目をシナプスという。",
      fig: "katz-nerve",
    },
    {
      title: "どう考えたか",
      body: "アクセルロッドは、信号物質のノルアドレナリンを調べた。ノルアドレナリンは、危険なときなどに体のはたらきを高める信号を送る物質である。",
      fig: "axelrod-nor",
    },
    {
      title: "どう確かめられたか",
      body: "1957年、ノルアドレナリンが神経の信号によって出され、信号が伝わったあと、たくわえられていた場所へもどることを示した。",
      fig: "axelrod-return",
    },
  ],
  stories: [
    {
      title: "ニューヨーク生まれ",
      body: "ニューヨークで生まれ、1933年にニューヨーク市立大学を卒業した。",
    },
    {
      title: "化学者として長く働く",
      body: "1935〜1946年、工場の衛生を調べる研究所で化学者として働いた。博士になったのは1955年だった。",
    },
    {
      title: "1967年の賞",
      body: "1967年、カナダのガードナー財団の賞を受けた。",
    },
  ],
  impact: {
    lead: "信号物質が出されたあと、もとの場所へもどるしくみを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ノルアドレナリン",
        value: "1957年",
        note: "神経の信号で出されたあと、たくわえられていた場所へもどることを示した。",
        source: {
          label: "NobelPrize.org「Julius Axelrod – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1970/axelrod/facts/",
        },
      },
      {
        label: "国立精神衛生研究所",
        value: "1955年から",
        note: "薬理学の部門長として研究をすすめた。",
        source: {
          label: "NobelPrize.org「Julius Axelrod – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1970/axelrod/biographical/",
        },
      },
    ],
    moneyNote:
      "神経の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（刺激と反応・神経）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・神経とホルモン）", href: "/learn/ko-rika" },
    { label: "カッツ（同じ年に受賞）", href: "/learn/nobel/katz" },
    {
      label: "フォン・オイラー（同じ年に受賞）",
      href: "/learn/nobel/voneuler",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Julius Axelrod – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1970/axelrod/facts/",
    },
    {
      label: "NobelPrize.org「Julius Axelrod – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1970/axelrod/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};

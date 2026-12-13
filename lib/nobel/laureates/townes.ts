import type { NobelLaureate } from "../types";

// チャールズ・タウンズ（1964年 物理学賞、半分。のこり半分はバソフとプロホロフ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1964年の summary）で確かめた（2026-12-06）。
// 戦争中のレーダーのしごと、国防・政府の委員会のことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const TOWNES: NobelLaureate = {
  id: "townes",
  group: "world",
  name: "チャールズ・タウンズ",
  reading: "ちゃーるず・たうんず",
  nameEn: "Charles Hard Townes",
  year: 1964,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for fundamental work in the field of quantum electronics, which has led to the construction of oscillators and amplifiers based on the maser-laser principle",
  motivationJa:
    "量子エレクトロニクスの基礎となる研究と、それによるメーザー・レーザーのしくみを使った発振器や増幅器づくりに対して（バソフ、プロホロフとともに）",
  living: false,
  hitokoto:
    "電波を強める「メーザー」をつくり、同じしくみで光を強める「レーザー」の考えを示した、アメリカの物理学者。",
  data: [
    ["生まれ", "1915年7月28日、アメリカのグリーンビル（サウスカロライナ州）"],
    ["亡くなった日", "2015年1月27日"],
    ["受賞", "1964年 ノーベル物理学賞（バソフ、プロホロフとともに。半分）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（アメリカ）"],
    [
      "学び",
      "1935年 19歳でファーマン大学を卒業（物理学と現代語）、1939年 カリフォルニア工科大学で博士",
    ],
    [
      "しごと",
      "ベル電話研究所、1948年 コロンビア大学、1961年 マサチューセッツ工科大学、1967年 カリフォルニア大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光のつぶ（光子）が原子に当たると、原子の中の電子が低いエネルギーの段に下がり、同じエネルギーの光子がもう1つ出ることがある。これを「誘導放出」という。このしくみを、どうすれば役に立てられるだろうか。",
      fig: "townes-stimulated",
    },
    {
      title: "どう考えたか",
      body: "1951年、タウンズはメーザーの考えを思いついた。数か月後、仲間とともに、アンモニアの気体を使った装置づくりを始め、1954年のはじめに、誘導放出で電磁波を強め、つくり出すことに成功した。",
      fig: "townes-maser",
    },
    {
      title: "どう確かめられたか",
      body: "1958年、タウンズとショーローは、メーザーが目に見える光や赤外線でもはたらくことを理論で示した。これが、光を強めるレーザーのもとになった。",
      fig: "townes-laser",
    },
  ],
  stories: [
    {
      title: "博物館の学芸員",
      body: "ファーマン大学では、自然の歴史にも興味をもち、大学の博物館の学芸員をつとめた。夏には生物学のキャンプで標本を集めた。",
    },
    {
      title: "物理学は「美しい論理」",
      body: "大学2年で物理学の授業を受けてから、その「美しく論理的なしくみ」にひかれた。水泳部や大学新聞、フットボールのバンドでも活動した。",
    },
    {
      title: "宇宙の研究も",
      body: "のちに電波や赤外線で宇宙を調べ、星と星のあいだの空間で、はじめて複雑な分子を見つけた。",
    },
  ],
  impact: {
    lead: "電波や光を、そろった強い波にして使う道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "メーザー",
        value: "1954年",
        note: "アンモニアの気体を使い、誘導放出で電磁波を強めることに成功した。",
        source: {
          label: "NobelPrize.org「Charles H. Townes – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1964/townes/biographical/",
        },
      },
      {
        label: "メーザーとレーザー",
        value: "1950年代",
        note: "マイクロ波や光の、集中したそろったビームをつくる道具につながった。",
        source: {
          label: "NobelPrize.org「Charles H. Townes – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1964/townes/facts/",
        },
      },
    ],
    moneyNote:
      "メーザー・レーザーの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ノーマン・ラムジー（水素メーザーと原子時計）", href: "/learn/nobel/ramsey" },
    { label: "中学理科（光の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
    { label: "アインシュタイン（光のつぶ）", href: "/learn/nobel/einstein" },
    { label: "バソフ（同じ年に受賞）", href: "/learn/nobel/basov" },
    { label: "ショーロー（いっしょにレーザーの考えを発表）", href: "/learn/nobel/schawlow" },
    { label: "プロホロフ（同じ年に受賞）", href: "/learn/nobel/prokhorov" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1964」",
      url: "https://www.nobelprize.org/prizes/physics/1964/summary/",
    },
    {
      label: "NobelPrize.org「Charles H. Townes – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1964/townes/facts/",
    },
    {
      label: "NobelPrize.org「Charles H. Townes – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1964/townes/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

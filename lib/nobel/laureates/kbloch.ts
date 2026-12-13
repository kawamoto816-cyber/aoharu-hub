import type { NobelLaureate } from "../types";

// コンラート・ブロッホ（1964年 生理学・医学賞、半分。のこり半分はリネン）。「世界の受賞者」。
// 1952年 物理学賞のフェリックス・ブロッホ（bloch）とは別の人なので、id は kbloch にする。
// 事実は nobelprize.org（facts、biographical、1964年の summary）で確かめた（2026-12-06）。
// 「同位体」「アセチルCoA」ということばは読んだページにないので使わない。ドイツをはなれたことは短い事実だけにする。
// 亡くなった場所は facts だけなので書かない。図はリネンのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const KBLOCH: NobelLaureate = {
  id: "kbloch",
  group: "world",
  name: "コンラート・ブロッホ",
  reading: "こんらーと・ぶろっほ",
  nameEn: "Konrad Bloch",
  year: 1964,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning the mechanism and regulation of the cholesterol and fatty acid metabolism",
  motivationJa:
    "コレステロールと脂肪酸が体の中でつくられ、変わっていくしくみと、その調節についての発見に対して（リネンと半分ずつ）",
  living: false,
  hitokoto:
    "体の中でコレステロールがどのようにつくられるのかを、20年近く調べつづけた、ドイツ生まれの生化学者。",
  data: [
    ["生まれ", "1912年1月21日、ナイセ（当時のドイツ、今のポーランドのニサ）"],
    ["亡くなった日", "2000年10月15日"],
    ["受賞", "1964年 ノーベル生理学・医学賞（リネンとともに。半分）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    [
      "学び",
      "1934年 ミュンヘン工科大学で化学の学位、1938年 コロンビア大学で博士の研究を終える",
    ],
    [
      "しごと",
      "1946年 シカゴ大学、1950年 同大学の教授、1954年 ハーバード大学の生化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "コレステロールは、体の細胞の大事な材料で、体の中のいろいろなはたらきにかかわっている。では、体の中でどのようにつくられるのか。",
      fig: "lynen-cell",
    },
    {
      title: "どう考えたか",
      body: "1942年、ブロッホはリッテンバーグとともに、生き物の体の中でコレステロールがつくられるしくみの研究を始めた。この研究は、20年近く続いた。",
      fig: "lynen-acetic",
    },
    {
      title: "どう確かめられたか",
      body: "ブロッホとリネンは、それぞれの仲間と、酢酸がコレステロールの大事な材料であることと、コレステロールがたくさんの段階の反応をへてつくられることを示した。",
      fig: "lynen-steps",
    },
  ],
  stories: [
    {
      title: "フィッシャーの授業",
      body: "ミュンヘンで化学を学び、有機化学への興味は、ハンス・フィッシャーの授業に大きく負っているという。",
    },
    {
      title: "アメリカへ",
      body: "1934年にミュンヘンでの学びを終え、1936年にアメリカにわたって、コロンビア大学で研究を始めた。",
    },
    {
      title: "チューリッヒの1年",
      body: "1953年、スイスのチューリッヒ工科大学で、とても実りの多い1年をすごした。",
    },
  ],
  impact: {
    lead: "コレステロールがつくられるしくみを知ることは、病気を理解する助けになります。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "心臓の病気などの理解",
        value: "コレステロールのしくみ",
        note: "コレステロールのでき方の変化がかかわる、心臓の病気などを理解するのに大事な知識になった。",
        source: {
          label: "NobelPrize.org「Konrad Bloch – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1964/bloch/facts/",
        },
      },
      {
        label: "コレステロールの研究",
        value: "1942年から約20年",
        note: "リッテンバーグとともに始め、20年近く続けた。",
        source: {
          label: "NobelPrize.org「Konrad Bloch – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1964/bloch/biographical/",
        },
      },
    ],
    moneyNote:
      "コレステロールの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ブラウン、ゴールドスタイン（コレステロールの量のととのえ方）", href: "/learn/nobel/mbrown" },
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・代謝）", href: "/learn/ko-rika" },
    { label: "リネン（いっしょに受賞）", href: "/learn/nobel/lynen" },
    {
      label: "ハンス・フィッシャー（ミュンヘンでの先生）",
      href: "/learn/nobel/hfischer",
    },
    { label: "ルジチカ（チューリッヒの化学者）", href: "/learn/nobel/ruzicka" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1964」",
      url: "https://www.nobelprize.org/prizes/medicine/1964/summary/",
    },
    {
      label: "NobelPrize.org「Konrad Bloch – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1964/bloch/facts/",
    },
    {
      label: "NobelPrize.org「Konrad Bloch – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1964/bloch/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

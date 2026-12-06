import type { NobelLaureate } from "../types";

// マリア・ゲッパート＝メイヤー（1963年 物理学賞、4分の1。イェンゼンが4分の1、ウィグナーが2分の1）。「世界の受賞者」。
// 事実は nobelprize.org（biographical、1963年の summary）で確かめた（2026-12-06）。facts のページは読めなかった。
// そのため亡くなった場所と受賞のときの所属は書かず、biographical にある「1960年からラホヤで教授」だけを書く。
// ウランの研究所でのしごとは書かない。図はイェンゼンのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const GOEPPERTMAYER: NobelLaureate = {
  id: "goeppertmayer",
  group: "world",
  name: "マリア・ゲッパート＝メイヤー",
  reading: "まりあ・げっぱーと＝めいやー",
  nameEn: "Maria Goeppert Mayer",
  year: 1963,
  field: "physics",
  share: 1 / 4,
  motivationEn: "for their discoveries concerning nuclear shell structure",
  motivationJa:
    "原子核の殻の構造についての発見に対して（イェンゼンとともに。ウィグナーも同じ年に受賞）",
  living: false,
  hitokoto:
    "原子核の中の陽子や中性子が「殻」に分かれて入っていることを明らかにした、ドイツ生まれの物理学者。",
  data: [
    ["生まれ", "1906年6月28日、カトヴィッツ（当時のドイツ、上シレジア）"],
    ["亡くなった日", "1972年2月20日"],
    ["受賞", "1963年 ノーベル物理学賞（イェンゼンとともに。4分の1）"],
    [
      "受賞のころ",
      "1960年から、アメリカのラホヤで物理学の教授（biographical）",
    ],
    ["学び", "1924年 ゲッティンゲン大学、1930年 理論物理学の博士"],
    [
      "しごと",
      "1930年 ジョンズ・ホプキンス大学、1939年 コロンビア大学、1946年 シカゴ大学の教授、1960年 ラホヤ",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子のまわりの電子は、決まった数だけ入る「殻」に分かれている。いっぽう原子核では、ある数の陽子や中性子をもつものがとくに安定な「魔法数」が知られていたが、そのわけはわかっていなかった。",
      fig: "jensen-electron",
    },
    {
      title: "どう考えたか",
      body: "1948年、ゲッパート＝メイヤーは魔法数のなぞに取りくみはじめた。そのわけを見つけるのに、さらに1年かかった。",
      fig: "jensen-stable",
    },
    {
      title: "どう確かめられたか",
      body: "会ったことのなかったドイツのイェンゼンたちが、同じ時期に同じ説明にたどりついたことが、自分の考えが正しいと信じる助けになった。1950年にイェンゼンと出会い、のちにいっしょに本を書いた。",
      fig: "jensen-shells",
    },
  ],
  stories: [
    {
      title: "7代つづく教授の家",
      body: "父方では、7代つづけて大学教授の家に生まれた。父は小児科の教授だった。",
    },
    {
      title: "物理が楽しくて",
      body: "不景気の時代、大学は教授の妻をやとおうとしなかった。それでも「物理をするのが楽しくて」研究を続けた。",
    },
    {
      title: "ボルンへの感謝",
      body: "ゲッティンゲン大学で、ボルン、フランク、ヴィンダウスに博士の審査を受けた。科学の教育を親切に導いてくれたボルンに、深く感謝していた。",
    },
  ],
  impact: {
    lead: "原子核の中の核子のならび方を「殻」の考えで説明しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "魔法数の説明",
        value: "1948〜1949年",
        note: "1948年に取りくみはじめ、さらに1年かけて説明を見つけた。",
        source: {
          label: "NobelPrize.org「Maria Goeppert Mayer – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1963/mayer/biographical/",
        },
      },
      {
        label: "イェンゼンとの本",
        value: "1950年に出会う",
        note: "大西洋をはさんだ「競争相手」どうしが、いっしょに本を書いた。",
        source: {
          label: "NobelPrize.org「Maria Goeppert Mayer – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1963/mayer/biographical/",
        },
      },
    ],
    moneyNote:
      "原子核の殻のモデルの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子のつくり）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
    { label: "イェンゼン（いっしょに受賞）", href: "/learn/nobel/jensen" },
    { label: "ボルン（ゲッティンゲンでの先生）", href: "/learn/nobel/born" },
    { label: "キュリー（放射能の研究）", href: "/learn/nobel/curie" },
    { label: "ウィグナー（同じ年に受賞）", href: "/learn/nobel/wigner" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1963」",
      url: "https://www.nobelprize.org/prizes/physics/1963/summary/",
    },
    {
      label: "NobelPrize.org「Maria Goeppert Mayer – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1963/mayer/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

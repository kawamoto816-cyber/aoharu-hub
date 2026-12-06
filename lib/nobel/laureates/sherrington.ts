import type { NobelLaureate } from "../types";

// チャールズ・シェリントン（1932年 生理学・医学賞、エイドリアンと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1932年の summary）で確かめた（2026-12-05）。
// 「シナプス」という言葉は読んだページにないので書かない。動物を使った実験のくわしいことは書かない。
// 戦争中のことは書かない。

export const SHERRINGTON: NobelLaureate = {
  id: "sherrington",
  group: "world",
  name: "チャールズ・シェリントン",
  reading: "ちゃーるず・しぇりんとん",
  nameEn: "Charles Scott Sherrington",
  year: 1932,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for their discoveries regarding the functions of neurons",
  motivationJa:
    "神経細胞（ニューロン）のはたらきについての発見に対して（エイドリアンと半分ずつ）",
  living: false,
  hitokoto:
    "考えなくても体が動く「反射」のしくみを調べた人。筋肉をゆるめる合図（抑制）が大切なことを示し、脳とせきずいが反射をまとめてはたらかせることを明らかにした。",
  photo: {
    src: "/media/nobel/sherrington.jpg",
    width: 400,
    height: 551,
    alt: "めがねの男性の白黒の肖像写真",
    caption: "チャールズ・シェリントン",
    credit: {
      via: "Wikimedia Commons（アメリカ議会図書館）",
      author: "Bain News Service",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Prof._Scott_Sherrington_LCCN2014715679.jpg",
    },
  },
  data: [
    ["生まれ", "1857年11月27日、イギリスのロンドン"],
    ["亡くなった日", "1952年3月4日、イギリスのイーストボーン"],
    ["受賞", "1932年 ノーベル生理学・医学賞（エイドリアンと半分ずつ）"],
    ["受賞のときの所属", "オックスフォード大学"],
    ["学び", "セント・トーマス病院、ケンブリッジ大学（1885年 医学士）"],
    [
      "しごと",
      "1895年 リバプール大学の教授、1913〜1936年 オックスフォード大学の生理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "神経細胞にあるしげきがくると、意識しないのに筋肉が動くことがある。これを「反射」という。反射は、体の中でどのようにおこっているのだろうか。",
      fig: "sherrington-question",
    },
    {
      title: "どう考えたか",
      body: "シェリントンは1890年代、筋肉がちぢんだあとにゆるむしくみを調べた。反対の向きにはたらく2つの筋肉の神経を調べなおし、筋肉をゆるめる合図（反射の抑制）が大切な役目をしていることを示した。",
      fig: "sherrington-pair",
    },
    {
      title: "どう確かめられたか",
      body: "いろいろな反射は、せきずいと脳が神経の信号を処理する、複雑な組み合わせの一部だとわかった。1906年、この研究を本『神経系の統合作用』にまとめた。",
      fig: "sherrington-integrate",
    },
  ],
  stories: [
    {
      title: "コッホのもとでも学ぶ",
      body: "若いころ、コレラを調べる調査団にくわわり、ベルリンではコッホのもとで細菌学を学んだ。",
    },
    {
      title: "詩集も出した",
      body: "1925年には詩集を出した。絵画にも生涯関心をもちつづけた。",
    },
    {
      title: "スポーツ選手",
      body: "若いころは運動選手として知られ、大学ではボートやラグビーで活躍した。スイスのグリンデルワルトで、ウィンタースポーツの先がけにもなった。",
    },
  ],
  impact: {
    lead: "神経と反射の研究は、脳とせきずいのはたらきを知る土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "本『神経系の統合作用』",
        value: "1906年",
        note: "アメリカのイェール大学での講義をもとにした本。",
        source: {
          label: "NobelPrize.org「Charles Scott Sherrington – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1932/sherrington/biographical/",
        },
      },
      {
        label: "筋肉への神経",
        value: "約3分の1",
        note: "筋肉につながる神経のせんいのうち、約3分の1が「遠心性」（脳やせきずいから外へ向かう）だと見つけた。",
        source: {
          label: "NobelPrize.org「Charles Scott Sherrington – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1932/sherrington/biographical/",
        },
      },
    ],
    moneyNote:
      "神経の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
    { label: "パブロフ（条件反射）", href: "/learn/nobel/pavlov" },
    { label: "カハール（神経のつくり）", href: "/learn/nobel/cajal" },
    { label: "エイドリアン（神経の信号）", href: "/learn/nobel/adrian" },
    { label: "デール（神経の化学伝達）", href: "/learn/nobel/dale" },
    { label: "ハイマンス（呼吸の反射）", href: "/learn/nobel/heymans" },
    {
      label: "ヴァルター・ヘス（間脳と内臓のはたらき）",
      href: "/learn/nobel/whess",
    },
    {
      label: "エクルズ（オックスフォードでの教え子）",
      href: "/learn/nobel/eccles",
    },
    {
      label: "グラニト（オックスフォードで研究）",
      href: "/learn/nobel/granit",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1932」",
      url: "https://www.nobelprize.org/prizes/medicine/1932/summary/",
    },
    {
      label: "NobelPrize.org「Charles Scott Sherrington – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1932/sherrington/facts/",
    },
    {
      label: "NobelPrize.org「Charles Scott Sherrington – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1932/sherrington/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

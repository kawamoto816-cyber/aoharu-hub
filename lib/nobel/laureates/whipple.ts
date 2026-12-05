import type { NobelLaureate } from "../types";

// ジョージ・ホイップル（1934年 生理学・医学賞、マイノット・マーフィーと3分の1ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1934年の summary）で確かめた（2026-12-05）。
// 動物を使った実験のくわしいことは書かない。マイノットとマーフィーの、それぞれの仕事は読んだページにないので書かない。
// 亡くなった場所は facts だけなので書かない。

export const WHIPPLE: NobelLaureate = {
  id: "whipple",
  group: "world",
  name: "ジョージ・ホイップル",
  reading: "じょーじ・ほいっぷる",
  nameEn: "George Hoyt Whipple",
  year: 1934,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning liver therapy in cases of anaemia",
  motivationJa:
    "貧血を肝臓で治す方法についての発見に対して（マイノット、マーフィーと3分の1ずつ）",
  living: false,
  hitokoto:
    "食べ物によって、血液の赤血球の作られ方が変わることを調べた人。肝臓を食べると赤血球がよく作られることを示し、重い貧血の治療への道を開いた。",
  photo: {
    src: "/media/nobel/whipple.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "ジョージ・ホイップル（1934年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:George_Whipple_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1878年8月28日、アメリカのニューハンプシャー州アッシュランド"],
    ["亡くなった日", "1976年2月1日"],
    [
      "受賞",
      "1934年 ノーベル生理学・医学賞（マイノット、マーフィーと3分の1ずつ）",
    ],
    ["受賞のときの所属", "ロチェスター大学"],
    [
      "学び",
      "イェール大学（1900年 卒業）、ジョンズ・ホプキンス大学（1905年 医学博士）",
    ],
    [
      "しごと",
      "1914年 カリフォルニア大学の教授、1921年 ロチェスター大学の病理学の教授・医学部長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "貧血とは、血液の中の赤血球が少なすぎることだ。どうすれば、体は新しい赤血球をたくさん作れるのだろうか。",
      fig: "whipple-question",
    },
    {
      title: "どう考えたか",
      body: "ホイップルたちは1920年代のはじめ、食べ物によって、新しい赤血球のでき方がどう変わるかを調べた。肝臓、腎臓、肉、杏（あんず）を多くふくむ食事で、赤血球がよく作られることがわかった。",
      fig: "whipple-food",
    },
    {
      title: "どう確かめられたか",
      body: "いちばん効き目があったのは、生の肝臓そのものだった。この結果から、重い貧血（悪性貧血）の人に、毎日たくさんの肝臓を食べてもらう治療への道が開かれた。",
      fig: "whipple-liver",
    },
  ],
  stories: [
    {
      title: "医者の家に生まれて",
      body: "父も、父方の祖父も医者だった。イェール大学を出たあと、ジョンズ・ホプキンス大学で医学を学んだ。",
    },
    {
      title: "パナマの病院で",
      body: "医学博士になったあと、1年間、パナマのアンコン病院で病理医（病気の原因を調べる医者）として働いた。",
    },
    {
      title: "医学部長として",
      body: "1921年、ロチェスター大学の医学・歯学部の学部長になった。のちには、ロックフェラー研究所の理事などもつとめた。",
    },
  ],
  impact: {
    lead: "肝臓による貧血の治療の発見は、重い貧血（悪性貧血）の治療につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "食べ物と赤血球の研究",
        value: "1920年代のはじめ",
        note: "肝臓などを多くふくむ食事で、赤血球がよく作られた。",
        source: {
          label: "NobelPrize.org「George H. Whipple – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1934/whipple/facts/",
        },
      },
      {
        label: "3人で受賞",
        value: "3分の1ずつ",
        note: "マイノット、マーフィーと同じ年に、肝臓による貧血の治療で受賞した。",
        source: {
          label:
            "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1934」",
          url: "https://www.nobelprize.org/prizes/medicine/1934/summary/",
        },
      },
    ],
    moneyNote:
      "貧血の治療の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（血液のはたらき）", href: "/learn/chu-rika" },
    { label: "ラントシュタイナー（血液型）", href: "/learn/nobel/landsteiner" },
    { label: "ホプキンス（ビタミン）", href: "/learn/nobel/hopkins" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1934」",
      url: "https://www.nobelprize.org/prizes/medicine/1934/summary/",
    },
    {
      label: "NobelPrize.org「George H. Whipple – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1934/whipple/facts/",
    },
    {
      label: "NobelPrize.org「George H. Whipple – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1934/whipple/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

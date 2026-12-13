import type { NobelLaureate } from "../types";

// ジョン・マザー（2006年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2006年 物理学賞の press release、ジョン・マザーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MATHER: NobelLaureate = {
  id: "mather",
  group: "world",
  name: "ジョン・マザー",
  reading: "じょん・まざー",
  nameEn: "John C. Mather",
  year: 2006,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their discovery of the blackbody form and anisotropy of the cosmic microwave background radiation",
  motivationJa:
    "宇宙マイクロ波背景放射が黒体放射の形をもつことと、そのわずかなむらを発見したことに対して（ジョージ・スムートと2分の1ずつ）",
  living: true,
  hitokoto:
    "人工衛星 COBE で、宇宙のはじめの光が理論どおりの形をしていることを示した NASA の物理学者。6歳で「いちばん大きな数はない」と気づいた。",
  data: [
    ["生まれ", "1946年8月7日、アメリカのバージニア州ロアノーク"],
    ["受賞", "2006年 ノーベル物理学賞（スムートと2分の1ずつ）"],
    ["受賞のときの所属", "NASA ゴダード宇宙飛行センター（アメリカ）"],
    ["学び", "スワースモア大学、1974年 カリフォルニア大学バークレー校で博士"],
    ["しごと", "1974年からニューヨークで研究、NASA ゴダード宇宙飛行センターで COBE の計画にとりくむ、のちにジェイムズ・ウェッブ宇宙望遠鏡の計画にも参加"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "宇宙のはじめに出た光は、いまも「宇宙マイクロ波背景放射」として、宇宙のあらゆる方向からとどいている。この光を正確に調べれば、宇宙のはじまりのようすがわかると考えられていた。",
      fig: "cmb-light",
    },
    {
      title: "どう考えたか",
      body: "1989年11月18日、人工衛星 COBE が打ち上げられた。マザーとスムートたちのチームは、この光が、理論どおりの「黒体放射」の形をしていること、そしてわずかな温度のむら（ゆらぎ）があることを示した。",
      fig: "cmb-cobe",
    },
    {
      title: "どう確かめられたか",
      body: "このわずかなむらが、物質が集まって銀河や星ができていく手がかりになる。ノーベル財団の発表は、この成果で宇宙論が精密な科学になり、その後の WMAP やプランクといった観測につながったと書いている。",
      fig: "cmb-galaxy",
    },
  ],
  stories: [
    {
      title: "いちばん大きな数",
      body: "6歳ごろ、数字はいつまでも書きつづけられるので、いちばん大きな数にはたどりつけないと気づいた。",
    },
    {
      title: "三葉虫の化石",
      body: "高校の理科の先生と日帰りの化石さがしに行き、三葉虫の化石をふくろいっぱい持ち帰った。",
    },
  ],
  impact: {
    lead: "COBE の観測は、宇宙のはじまりを調べる道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "COBE",
        value: "1989年11月18日",
        note: "宇宙マイクロ波背景放射を調べる人工衛星が打ち上げられた。",
        source: {
          label: "NobelPrize.org「Press release（2006年10月3日）」",
          url: "https://www.nobelprize.org/prizes/physics/2006/press-release/",
        },
      },
      {
        label: "黒体放射の形",
        value: "1990年代",
        note: "宇宙マイクロ波背景放射が黒体放射の形をしていることを示した。",
        source: {
          label: "NobelPrize.org「Press release（2006年10月3日）」",
          url: "https://www.nobelprize.org/prizes/physics/2006/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョージ・スムート（同じ年に受賞）", href: "/learn/nobel/smoot" },
    { label: "ペンジアスとウィルソン（宇宙背景放射の発見）", href: "/learn/nobel/penzias" },
    { label: "中学理科（地球と宇宙）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2006年10月3日）」",
      url: "https://www.nobelprize.org/prizes/physics/2006/press-release/",
    },
    {
      label: "NobelPrize.org「John C. Mather – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2006/mather/facts/",
    },
    {
      label: "NobelPrize.org「John C. Mather – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2006/mather/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

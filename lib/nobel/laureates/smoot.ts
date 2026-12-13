import type { NobelLaureate } from "../types";

// ジョージ・スムート（2006年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2006年 物理学賞の press release、ジョージ・スムートの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const SMOOT: NobelLaureate = {
  id: "smoot",
  group: "world",
  name: "ジョージ・スムート",
  reading: "じょーじ・すむーと",
  nameEn: "George F. Smoot",
  year: 2006,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their discovery of the blackbody form and anisotropy of the cosmic microwave background radiation",
  motivationJa:
    "宇宙マイクロ波背景放射が黒体放射の形をもつことと、そのわずかなむらを発見したことに対して（ジョン・マザーと2分の1ずつ）",
  living: false,
  hitokoto:
    "COBE の観測で、宇宙のはじめの光にわずかな温度のむらがあることを見つけた物理学者。子どものころ、月が車についてくるのをふしぎに思った。",
  data: [
    ["生まれ", "1945年2月20日、アメリカのフロリダ州ユーコン"],
    ["亡くなった日", "2025年9月18日、フランスのパリ"],
    ["受賞", "2006年 ノーベル物理学賞（マザーと2分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学バークレー校（アメリカ）"],
    ["学び", "マサチューセッツ工科大学（数学と物理学）、1970年 同大学で博士"],
    ["しごと", "1970年からローレンス・バークレー研究所とカリフォルニア大学バークレー校"],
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
      title: "ついてくる月",
      body: "夜のドライブで、月がどうして車についてくるのかふしぎに思った。月はとても遠いので、見える向きがほとんど変わらないと教わった。",
    },
    {
      title: "まちがいを見つけたら",
      body: "1991年、COBE のデータを確かめるとき、まちがいを証明できた人には世界のどこへでも行ける航空券2まいをあげると仲間に約束した。",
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
        label: "温度のむら",
        value: "1990年代",
        note: "宇宙マイクロ波背景放射にわずかな温度のむらがあることを示した。",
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
    { label: "ジョン・マザー（同じ年に受賞）", href: "/learn/nobel/mather" },
    { label: "ペンジアスとウィルソン（宇宙背景放射の発見）", href: "/learn/nobel/penzias" },
    { label: "中学理科（地球と宇宙）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2006年10月3日）」",
      url: "https://www.nobelprize.org/prizes/physics/2006/press-release/",
    },
    {
      label: "NobelPrize.org「George F. Smoot – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2006/smoot/facts/",
    },
    {
      label: "NobelPrize.org「George F. Smoot – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2006/smoot/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

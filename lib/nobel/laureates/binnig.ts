import type { NobelLaureate } from "../types";

// ゲルト・ビーニッヒ（1986年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1986年 物理学賞の press release、ビーニッヒの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const BINNIG: NobelLaureate = {
  id: "binnig",
  group: "world",
  name: "ゲルト・ビーニッヒ",
  reading: "げると・びーにっひ",
  nameEn: "Gerd Binnig",
  year: 1986,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for their design of the scanning tunneling microscope",
  motivationJa:
    "走査型トンネル顕微鏡を設計したことに対して（ハインリッヒ・ローラーと4分の1ずつ。エルンスト・ルスカが2分の1）",
  living: true,
  hitokoto:
    "ローラーといっしょに、とがった針で表面をなぞって、原子1つ1つを見られる顕微鏡をつくった人。音楽も大すき。",
  data: [
    ["生まれ", "1947年7月20日、西ドイツのフランクフルト（いまのドイツ）"],
    ["受賞", "1986年 ノーベル物理学賞（ローラーと4分の1ずつ）"],
    ["受賞のときの所属", "IBM チューリッヒ研究所（スイスのリュシュリコン）"],
    ["学び", "フランクフルトとオッフェンバッハの学校、フランクフルトの大学で物理学"],
    ["しごと", "1978年から IBM チューリッヒ研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光の顕微鏡では、光の波の長さ（約4000オングストローム）より小さいものは、はっきり見えない。もっと小さなもの、原子や分子のようなものを見るには、どうすればよいのだろうか。",
      fig: "em-limit",
    },
    {
      title: "どう考えたか",
      body: "1981年、ビーニッヒとローラーは、とてもとがった針を、ものの表面から原子2つ分ほどのところで動かす顕微鏡をつくった。針と表面のあいだには「トンネル効果」で小さな電流が流れ、その強さは、きょりによって大きくかわる。",
      fig: "stm-tip",
    },
    {
      title: "どう確かめられたか",
      body: "電流が一定になるように針を上下させながらなぞると、原子1つ1つのでこぼこが見える。ノーベル財団の発表は、目の見えない人が点字を読むのにたとえ、半導体や表面の化学、表面のDNAの研究などに使えると書いている。",
      fig: "stm-atoms",
    },
  ],
  stories: [
    {
      title: "10歳で物理学者に",
      body: "10歳ごろ、物理学者になろうと決めた。それがどんな仕事かは、よくわかっていなかったという。",
    },
    {
      title: "バイオリンとバンド",
      body: "15歳でバイオリンを始め、学校のオーケストラを楽しんだ。バンドでもひき、歌もつくった。",
    },
    {
      title: "学ぶより、やるほうが楽しい",
      body: "大学で実験を教わり、物理学は学ぶより、自分でやるほうがずっと楽しいと感じた。",
    },
  ],
  impact: {
    lead: "走査型トンネル顕微鏡で、原子1つ1つを見られるようになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "走査型トンネル顕微鏡",
        value: "1981年",
        note: "とがった針でトンネル電流をはかり、原子1つ1つを見られる顕微鏡をつくった。",
        source: {
          label: "NobelPrize.org「Gerd Binnig – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1986/binnig/facts/",
        },
      },
      {
        label: "見分けられる細かさ",
        value: "横に約2、高さ約0.1オングストローム",
        note: "ノーベル財団の発表は、原子1つ1つを見分けられるほど細かいと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1986年10月15日）」",
          url: "https://www.nobelprize.org/prizes/physics/1986/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ハインリッヒ・ローラー（同じ年に受賞・共同研究）", href: "/learn/nobel/rohrer" },
    { label: "エルンスト・ルスカ（同じ年に受賞）", href: "/learn/nobel/ruska" },
    { label: "江崎玲於奈（トンネル効果）", href: "/learn/nobel/esaki" },
    { label: "高校理科（物理・原子と電子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1986年10月15日）」",
      url: "https://www.nobelprize.org/prizes/physics/1986/press-release/",
    },
    {
      label: "NobelPrize.org「Gerd Binnig – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1986/binnig/facts/",
    },
    {
      label: "NobelPrize.org「Gerd Binnig – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1986/binnig/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

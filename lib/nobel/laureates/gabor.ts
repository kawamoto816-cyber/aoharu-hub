import type { NobelLaureate } from "../types";

// デニス・ガボール（1971年 物理学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1971年の summary）で確かめた（2026-12-08）。biographical は本人の一人称の文。
// ホログラフィーの年は、facts が1951年、biographical（本人の文）が1948年の実験と書いているので、両方を出典つきで書く。
// 「3D」ということばは読んだページにないので「奥行きのある像」と書く。ドイツを出た年だけ短く書く。家族のことは書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const GABOR: NobelLaureate = {
  id: "gabor",
  group: "world",
  name: "デニス・ガボール",
  reading: "でにす・がぼーる",
  nameEn: "Dennis Gabor",
  year: 1971,
  field: "physics",
  share: 1,
  motivationEn: "for his invention and development of the holographic method",
  motivationJa: "ホログラフィーの方法を発明し、発展させたことに対して",
  living: false,
  hitokoto:
    "光の波の重なり（干渉）を使って、奥行きのある像を記録する「ホログラフィー」を発明した、ハンガリー生まれの物理学者。",
  data: [
    ["生まれ", "1900年6月5日、ハンガリーのブダペスト"],
    ["亡くなった日", "1979年2月8日"],
    ["受賞", "1971年 ノーベル物理学賞（ひとりで受賞）"],
    ["受賞のときの所属", "インペリアル・カレッジ（イギリス・ロンドン）"],
    ["学び", "1924年 ベルリン工科大学を卒業、1927年 電気工学の博士"],
    [
      "しごと",
      "1927年 シーメンス、1934年 イギリスの電気会社の研究所、1949年から インペリアル・カレッジ（1967年まで）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "19世紀に写真の方法が生まれたが、写真にうつるのは平らな（2次元の）像だった。",
      fig: "gabor-photo",
    },
    {
      title: "どう考えたか",
      body: "ガボールは、光の波の重なり（干渉）と、波の山と谷がそろった光（コヒーレンス）を使う方法を考えた。物にあたった光を、物にあたっていない光（参照光）といっしょにフィルムに記録する。",
      fig: "gabor-record",
    },
    {
      title: "どう確かめられたか",
      body: "できたフィルムに参照光だけをあてると、光が曲がって、奥行きのある像があらわれる。ノーベル財団の facts のページはこの発見を1951年、本人の略歴は基本の実験を1948年と書いている。のちにレーザーが生まれて、ホログラフィーは世界に広まった。",
      fig: "gabor-replay",
    },
  ],
  stories: [
    {
      title: "家の中の実験室",
      body: "子どものころ、兄弟といっしょに家に小さな実験室をつくり、そのころ新しかった無線やX線、放射能の実験をくり返した。",
    },
    {
      title: "15さいで物理に夢中",
      body: "15さいのとき急に物理が好きになり、微分・積分を学んで、物理の教科書を自分で読みとおした。",
    },
    {
      title: "電子顕微鏡から生まれた",
      body: "ホログラフィーは、もともと電子顕微鏡をよくしようとして生まれた。本人は「思いがけない発見」だったと書いている。1933年にドイツを出て、イギリスへうつった。",
    },
  ],
  impact: {
    lead: "奥行きのある像を記録する方法をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ホログラフィー",
        value: "1948年の実験・1951年の発見",
        note: "光の干渉を使って、奥行きのある像をつくる方法を見つけた（年は資料によってちがう）。",
        source: {
          label: "NobelPrize.org「Dennis Gabor – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1971/gabor/facts/",
        },
      },
      {
        label: "レーザーで広まる",
        value: "世界中に",
        note: "レーザーが発明されてから、光のホログラフィーは世界に広まった。",
        source: {
          label: "NobelPrize.org「Dennis Gabor – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1971/gabor/biographical/",
        },
      },
    ],
    moneyNote:
      "ホログラフィーの経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・波と光の干渉）", href: "/learn/ko-rika" },
    { label: "リップマン（色の写真の方法）", href: "/learn/nobel/lippmann" },
    {
      label: "アインシュタイン（ベルリン大学で講義を聞いた）",
      href: "/learn/nobel/einstein",
    },
    {
      label: "マックス・プランク（ベルリン大学で講義を聞いた）",
      href: "/learn/nobel/planck",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1971」",
      url: "https://www.nobelprize.org/prizes/physics/1971/summary/",
    },
    {
      label: "NobelPrize.org「Dennis Gabor – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1971/gabor/facts/",
    },
    {
      label: "NobelPrize.org「Dennis Gabor – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1971/gabor/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};

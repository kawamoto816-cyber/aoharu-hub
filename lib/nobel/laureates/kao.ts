import type { NobelLaureate } from "../types";

// チャールズ・カオ（2009年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2009年 物理学賞の press release、チャールズ・カオの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const KAO: NobelLaureate = {
  id: "kao",
  group: "world",
  name: "チャールズ・カオ",
  reading: "ちゃーるず・かお",
  nameEn: "Charles K. Kao",
  year: 2009,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for groundbreaking achievements concerning the transmission of light in fibers for optical communication",
  motivationJa:
    "光通信のための、ファイバーの中を光が伝わることについての画期的な成果に対して（受賞の2分の1。残りはボイルとスミス）",
  living: false,
  hitokoto:
    "ガラスの繊維で光を遠くまで送れることを示し、「光ファイバーの父」とよばれる科学者。上海で生まれ、香港、イギリスで学んだ。",
  data: [
    ["生まれ", "1933年11月4日、中国の上海"],
    ["亡くなった日", "2018年9月23日、香港"],
    ["受賞", "2009年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "STC研究所（イギリス）、香港中文大学"],
    ["学び", "香港の学校、1957年 ロンドンのウリッジ・ポリテクニク（電気工学）、1965年 ロンドン大学で博士"],
    ["しごと", "1957年からSTC、通信会社で約30年、1987年から9年間 香港中文大学の学長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電話やインターネットの情報を、遠くまで速く送りたい。光は情報を運ぶのにすぐれているが、ガラスの中を進むうちに弱くなってしまった。",
      fig: "fiber-question",
    },
    {
      title: "どう考えたか",
      body: "1966年、カオは、ガラスの不純物をとりのぞけば、細いガラスの繊維（光ファイバー）で光を遠くまで送れることを示した。1970年には、とても純粋な光ファイバーがつくられた。1969年、ボイルとスミスは、光を電気の信号に変える CCD（電荷結合素子）を発明した。",
      fig: "fiber-ccd",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、光ファイバーが世界のインターネット通信をささえ、CCD がデジタルカメラの「電子の目」になり、医療の画像や、遠い宇宙や深い海の観測にも使われていると書いている。",
      fig: "fiber-use",
    },
  ],
  stories: [
    {
      title: "書道の赤い点",
      body: "上海の小学校で、書道の先生が、よい線とふるえた線に赤い点で印をつけてくれた。",
    },
    {
      title: "船の上の授業",
      body: "イギリスへ向かう船の上で、数学の先生から量子力学を教わった。",
    },
    {
      title: "フィッシュ・アンド・チップス",
      body: "イギリスの料理、フィッシュ・アンド・チップスがいまも大すきだという。",
    },
  ],
  impact: {
    lead: "光ファイバーと CCD は、いまの情報社会をささえる技術になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "光ファイバーの考え",
        value: "1966年",
        note: "ガラスの不純物をとりのぞけば、光を遠くまで送れることを示した。",
        source: {
          label: "NobelPrize.org「Press release（2009年10月6日）」",
          url: "https://www.nobelprize.org/prizes/physics/2009/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ウィラード・ボイル（同じ年に受賞）", href: "/learn/nobel/wsboyle" },
    { label: "ジョージ・スミス（同じ年に受賞）", href: "/learn/nobel/gesmith" },
    { label: "ジャック・キルビー（集積回路）", href: "/learn/nobel/kilby" },
    { label: "高校理科（物理・波と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2009年10月6日）」",
      url: "https://www.nobelprize.org/prizes/physics/2009/press-release/",
    },
    {
      label: "NobelPrize.org「Charles K. Kao – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2009/kao/facts/",
    },
    {
      label: "NobelPrize.org「Charles K. Kao – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2009/kao/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

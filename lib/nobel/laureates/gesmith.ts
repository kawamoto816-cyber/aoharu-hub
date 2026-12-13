import type { NobelLaureate } from "../types";

// ジョージ・スミス（2009年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2009年 物理学賞の press release、ジョージ・スミスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const GESMITH: NobelLaureate = {
  id: "gesmith",
  group: "world",
  name: "ジョージ・スミス",
  reading: "じょーじ・すみす",
  nameEn: "George E. Smith",
  year: 2009,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for the invention of an imaging semiconductor circuit - the CCD sensor",
  motivationJa:
    "画像をとらえる半導体の回路、CCD センサーの発明に対して（ウィラード・ボイルと4分の1ずつ。残りの2分の1はカオ）",
  living: false,
  hitokoto:
    "ボイルとともに CCD を発明したアメリカの物理学者。ずっと船で海に出るのが夢で、小さな船で長い航海をした。",
  data: [
    ["生まれ", "1930年5月10日、アメリカのニューヨーク州ホワイトプレーンズ"],
    ["亡くなった日", "2025年5月28日、アメリカのニュージャージー州バーニガット"],
    ["受賞", "2009年 ノーベル物理学賞（ボイルと4分の1ずつ）"],
    ["受賞のときの所属", "ベル研究所（アメリカ）"],
    ["学び", "1955年 ペンシルベニア大学（物理学）、1959年 シカゴ大学で物理学の博士"],
    ["しごと", "1959年からベル研究所、1986年に退職"],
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
      title: "最初の船",
      body: "ベル研究所に入ってすぐ最初の船を買い、近くの湾で走らせた。",
    },
    {
      title: "長い航海",
      body: "仲間と小さな船で、アメリカの東海岸を北から南まで航海した。",
    },
  ],
  impact: {
    lead: "光ファイバーと CCD は、いまの情報社会をささえる技術になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "CCD",
        value: "1969年",
        note: "光を電気の信号に変える CCD を発明した。",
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
    { label: "チャールズ・カオ（同じ年に受賞）", href: "/learn/nobel/kao" },
    { label: "ウィラード・ボイル（同じ年に受賞）", href: "/learn/nobel/wsboyle" },
    { label: "ジャック・キルビー（集積回路）", href: "/learn/nobel/kilby" },
    { label: "高校理科（物理・波と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2009年10月6日）」",
      url: "https://www.nobelprize.org/prizes/physics/2009/press-release/",
    },
    {
      label: "NobelPrize.org「George E. Smith – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2009/smith/facts/",
    },
    {
      label: "NobelPrize.org「George E. Smith – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2009/smith/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

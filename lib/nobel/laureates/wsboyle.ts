import type { NobelLaureate } from "../types";

// ウィラード・ボイル（2009年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2009年 物理学賞の press release、ウィラード・ボイルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const WSBOYLE: NobelLaureate = {
  id: "wsboyle",
  group: "world",
  name: "ウィラード・ボイル",
  reading: "うぃらーど・ぼいる",
  nameEn: "Willard S. Boyle",
  year: 2009,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for the invention of an imaging semiconductor circuit - the CCD sensor",
  motivationJa:
    "画像をとらえる半導体の回路、CCD センサーの発明に対して（ジョージ・スミスと4分の1ずつ。残りの2分の1はカオ）",
  living: false,
  hitokoto:
    "スミスとともに、デジタルカメラの「電子の目」になる CCD を発明したカナダ生まれの物理学者。引退後は船で長い航海をした。",
  data: [
    ["生まれ", "1924年8月19日、カナダのノバスコシア州アマースト"],
    ["亡くなった日", "2011年5月7日、カナダのノバスコシア州トルーロ"],
    ["受賞", "2009年 ノーベル物理学賞（スミスと4分の1ずつ）"],
    ["受賞のときの所属", "ベル研究所（アメリカ）"],
    ["学び", "マギル大学（1947年 学士、1948年 修士、1950年 物理学の博士）"],
    ["しごと", "カナダの大学で教える、1953年からベル研究所、1979年に退職"],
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
      title: "あだ名",
      body: "モントリオールの学校で、友だちから「ブッチ」というあだ名でよばれた。",
    },
    {
      title: "6週間の航海",
      body: "55歳で引退したあと、10メートルほどの船で、仲間とネコとイヌといっしょに6週間の航海をした。",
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
      label: "NobelPrize.org「Willard S. Boyle – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2009/boyle/facts/",
    },
    {
      label: "NobelPrize.org「Willard S. Boyle – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2009/boyle/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

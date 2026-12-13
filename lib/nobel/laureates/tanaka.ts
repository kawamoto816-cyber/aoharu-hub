import type { NobelLaureate } from "../types";

// 田中耕一（2002年 化学賞・4分の1の受賞）。存命：公表された業績と、会社が公表している仕事のことだけを書く。
// 事実は nobelprize.org と島津製作所の公式ページで確かめた（2026-12-03）。

export const TANAKA: NobelLaureate = {
  id: "tanaka",
  name: "田中耕一",
  reading: "たなか こういち",
  nameEn: "Koichi Tanaka",
  year: 2002,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for their development of soft desorption ionisation methods for mass spectrometric analyses of biological macromolecules",
  motivationJa:
    "生体の大きな分子（たんぱく質など）を、こわさずにイオンにして質量を測る方法を開発した功績（フェンと2人で、賞の半分）",
  living: true,
  hitokoto:
    "こわれやすいたんぱく質を、こわさずに「重さ」で測れるようにした、会社の技術者。研究所ではなく、計測機器メーカーの開発の現場から生まれたノーベル賞。",
  data: [
    ["生まれ", "1959年8月3日、富山市"],
    [
      "受賞",
      "2002年 ノーベル化学賞（賞の半分をフェンと分け、のこり半分はヴュートリッヒ）",
    ],
    ["受賞のときの所属", "島津製作所（京都）"],
    [
      "発見",
      "1985年2月、島津製作所の5人のチームで、たんぱく質をこわさずにイオンにすることに成功",
    ],
    ["発表", "1987年の学会で発表、翌1988年に論文"],
    [
      "装置",
      "質量分析計「LAMS-50K」（1988年発売）。のちに IEEE マイルストーンに認定",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質の重さ（質量）を分子1つずつ測る「質量分析」では、分子を電気をおびた粒（イオン）にして飛ばし、届くまでの時間で重さを調べる。ところが、たんぱく質のような大きな分子は、イオンにしようとするとこわれてしまい、そのままの形で測ることができなかった。",
      fig: "tanaka-problem",
    },
    {
      title: "どう考えたか",
      body: "田中たちは、試料に混ぜものをして、そこにレーザーを当てる方法を工夫した。島津製作所によると、コバルトの細かい粉とグリセリンを混ぜたものを使った。混ぜものがレーザーのエネルギーを受け止めるので、大きな分子がこわれずに、そのままイオンになって飛び出す（ソフトレーザー脱離イオン化法）。",
      fig: "tanaka-matrix",
    },
    {
      title: "どう確かめられたか",
      body: "1985年2月、たんぱく質をこわさずにイオンにすることに成功した。1987年の学会で発表し、1988年に論文にした。ノーベル財団は、この方法が今の MALDI という分析法のもとになり、薬の開発、マラリアの診断、がんの早期発見、食品の安全の検査などに使われていると紹介している。",
      fig: "tanaka-timeline",
    },
  ],
  stories: [
    {
      title: "会社の技術者のノーベル賞",
      body: "ノーベル財団は、田中を島津製作所の「若い日本人技術者」と紹介している。受賞のときの社内での立場は分析機器事業部の主任。大学の研究室ではなく、製品を作る開発の現場から生まれた発見だった。",
    },
    {
      title: "5人のチームで",
      body: "島津製作所によると、装置の開発は1984年10月にはじまり、田中をふくむ5人で取り組んだ。できた質量分析計 LAMS-50K は1988年に発売され、ソフトレーザー脱離を使った世界ではじめての製品とされる。",
    },
    {
      title: "4分の1の受賞",
      body: "2002年の化学賞は、半分が「生体の大きな分子の質量を測る方法」（田中とアメリカのフェン）、もう半分が「分子の立体の形を調べる方法」（スイスのヴュートリッヒ）に贈られた。フェンは別の方法（エレクトロスプレー）で、同じ1988年に発表している。",
    },
  ],
  impact: {
    lead: "田中たちの方法は、いまの MALDI という分析法のもとになりました。ノーベル財団は、薬の開発や病気の診断、食品の安全の検査などに使われていると説明しています。発見が生まれた島津製作所では、質量分析の装置がいまも重点の製品とされています。",
    items: [
      {
        label: "発見が生まれた会社の売上高",
        value: "5,390億円（2025年3月期、会社全体）",
        note: "島津製作所の連結の売上高は539,047百万円。有価証券報告書は、質量分析システムを計測機器事業の「重点機種」と位置づけている。質量分析の装置だけの売上高は、読めた範囲では見つからなかった。",
        source: {
          label: "島津製作所 有価証券報告書（第162期）",
          url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W5IM.pdf",
        },
      },
    ],
    moneyNote:
      "この金額は会社全体の売上高で、田中たちの発見だけが生んだ金額ではありません。発見そのものの経済効果を示した公的な資料は、今回さがした範囲では見つかりませんでした。存命の方なので、本人の写真や収入はのせていません。",
    image: {
      src: "/media/nobel/tanaka-shimadzu.jpg",
      width: 1280,
      height: 889,
      alt: "「島津製作所」の看板がある白い4階建ての建物と門",
      caption: "島津製作所の本社（京都市、2006年）",
      credit: {
        via: "Wikimedia Commons",
        author: "J o",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Shimadzu-Corp-01.jpg",
      },
    },
  },
  related: [
    { label: "ジョン・フェン（同じ年に受賞）", href: "/learn/nobel/fenn" },
    { label: "クルト・ヴュートリッヒ（同じ年に受賞）", href: "/learn/nobel/wuthrich" },
    { label: "中学理科（原子・分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・生体の物質）", href: "/learn/ko-rika" },
    { label: "アストン（質量分析器をつくった）", href: "/learn/nobel/aston" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Koichi Tanaka – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2002/tanaka/facts/",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Chemistry 2002 – Popular information」",
      url: "https://www.nobelprize.org/prizes/chemistry/2002/popular-information/",
    },
    {
      label: "島津製作所「ノーベル賞と質量分析 10の質問」",
      url: "https://www.shimadzu.co.jp/mass-research/qa.html",
    },
    {
      label:
        "島津製作所「IEEE Milestone認定『レーザーイオン化質量分析計』の解説」",
      url: "https://www.shimadzu.co.jp/mass-research/ldi-ms.html",
    },
    {
      label: "島津製作所「『LAMS-50K』が『IEEE マイルストーン』に認定」",
      url: "https://www.shimadzu.co.jp/today/20241209-1.html",
    },
    {
      label: "島津製作所 有価証券報告書（第162期、2025年6月提出）",
      url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W5IM.pdf",
    },
  ],
  checkedAt: "2026-12-04",
};

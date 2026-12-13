import type { NobelLaureate } from "../types";

// 白川英樹（2000年 化学賞・3人で共同受賞）。2026年8月24日に亡くなった（NHK・熊本日日新聞の報道）。
// 事実は nobelprize.org（facts・プレスリリース・日本語の記者発表）で確かめた（2026-12-04）。私生活にはふれない。
// ポリアセチレン・1977年・ヨウ素・何倍になったか、は今回読んだノーベル財団のページに書かれていないので書かない。
// 大学の在籍年も、今回のページにないので書かない。写真は日本学士院（CC BY 4.0、Wikimedia Commons）。

export const SHIRAKAWA: NobelLaureate = {
  id: "shirakawa",
  name: "白川英樹",
  reading: "しらかわ ひでき",
  nameEn: "Hideki Shirakawa",
  year: 2000,
  field: "chemistry",
  share: 1 / 3,
  motivationEn: "for the discovery and development of conductive polymers",
  motivationJa:
    "電気を通すポリマー（プラスチック）の発見と開発（3人の共同受賞）",
  living: false,
  hitokoto:
    "「プラスチックは電気を通さない」という常識をくつがえし、電気を通すプラスチックを作れることを示した人。",
  photo: {
    src: "/media/nobel/shirakawa.jpg",
    width: 320,
    height: 427,
    alt: "めがねをかけた白川英樹の肖像写真",
    caption: "白川英樹（日本学士院の写真）",
    credit: {
      via: "Wikimedia Commons",
      author: "日本学士院",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Hideki_Shirakawa.jpg",
    },
  },
  data: [
    ["生まれ", "1936年8月20日、東京"],
    ["亡くなった日", "2026年8月24日（90歳）"],
    [
      "受賞",
      "2000年 ノーベル化学賞（アメリカのヒーガー、マクダイアミッドと3人で共同受賞）",
    ],
    ["受賞のときの所属", "筑波大学"],
    ["発見", "1970年代の終わりに、電気を通すポリマーを作れることを示した"],
    ["賞金", "900万クローナを3人で等分"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "プラスチックは、同じつくりが規則正しくくり返されて長い鎖になった分子（ポリマー）でできている。金属とちがって電気を通さないと教えられてきた。じっさい、電線の銅線のまわりをおおう絶縁体に使われている。",
      fig: "shirakawa-common",
    },
    {
      title: "どう考えたか",
      body: "白川・ヒーガー・マクダイアミッドの3人は、1970年代の終わりに、電気を通すポリマーを作れることを示した。条件は2つ。炭素の原子のあいだの結合が、1本と2本で交互に並んでいること。そして「ドーピング」をすること。ドーピングとは、電子を取りのぞく（酸化）か、加える（還元）こと。",
      fig: "shirakawa-chain",
    },
    {
      title: "どう確かめられたか",
      body: "ドーピングでできた「穴」や余分な電子は、分子の鎖にそって動くことができる。そのため、ポリマーが電気を通すようになる。ノーベル財団は、この発見から、写真フィルムの帯電防止、コンピュータの画面を電磁波から守るシールド、日ざしをさえぎる「スマート」窓、発光ダイオード、太陽電池、携帯電話の表示画面などへの応用が生まれたと発表している。",
      fig: "shirakawa-move",
    },
  ],
  stories: [
    {
      title: "教科書の常識をくつがえす",
      body: "ノーベル財団の発表は、「プラスチックは金属とちがって電気を通さないと、わたしたちは教えられてきた」という文がある。その常識をくつがえしたことが、授賞の理由になった。",
    },
    {
      title: "3人で、3等分",
      body: "2000年の化学賞は、白川と、アメリカのアラン・ヒーガー、アラン・マクダイアミッドの3人に贈られた。賞金の900万クローナは3人で等分された。",
    },
    {
      title: "分子エレクトロニクスへ",
      body: "ノーベル財団は、この分野が、分子ひとつひとつを電子部品にする「分子エレクトロニクス」へ広がっていくと述べている。",
    },
  ],
  impact: {
    lead: "電気を通すポリマーは、軽くて曲げられる電子部品の材料として使われています。ノーベル財団の発表にあげられた使い道は、いまも身のまわりにあります。",
    items: [
      {
        label: "ノーベル財団があげた使い道",
        value:
          "帯電防止・電磁波シールド・スマート窓・発光ダイオード・太陽電池・表示画面",
        note: "2000年の発表の時点で、写真フィルムの帯電防止やコンピュータ画面のシールドにはすでに使われ、発光ダイオードや携帯電話の表示画面は開発が進んでいる、と説明されている。",
        source: {
          label: "ノーベル財団 2000年化学賞の記者発表（日本語）",
          url: "https://www.nobelprize.org/uploads/2018/06/chemja.pdf",
        },
      },
    ],
    moneyNote:
      "電気を通すポリマーの経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アラン・ヒーガー（同じ年に受賞）", href: "/learn/nobel/heeger" },
    { label: "アラン・マクダイアミッド（同じ年に受賞）", href: "/learn/nobel/macdiarmid" },
    { label: "中学理科（電流・原子とイオン）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・高分子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Hideki Shirakawa – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2000/shirakawa/facts/",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Chemistry 2000 – Press release」",
      url: "https://www.nobelprize.org/prizes/chemistry/2000/press-release/",
    },
    {
      label: "ノーベル財団 2000年化学賞の記者発表（日本語）",
      url: "https://www.nobelprize.org/uploads/2018/06/chemja.pdf",
    },
    {
      label: "NHK ニュース（2026年9月3日）白川英樹さんの訃報",
      url: "https://news.web.nhk/newsweb/na/nd-20260903de47974",
    },
    {
      label: "熊本日日新聞「白川英樹さん死去、90歳 2000年ノーベル化学賞」",
      url: "https://kumanichi.com/articles/2032229",
    },
  ],
  checkedAt: "2026-12-04",
};

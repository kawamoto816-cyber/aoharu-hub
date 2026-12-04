import type { NobelLaureate } from "../types";

// 坂口志文（2025年 生理学・医学賞。ブランコウ、ラムズデルと3人で受賞、取り分は3分の1）。
// 事実は nobelprize.org（facts、All Nobel Prizes 2025）、大阪大学の受賞者紹介ページ、大阪大学の研究紹介記事、Science Japan（JST、2025年11月25日）で確かめた（2026-12-04）。
// ノーベル財団の facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 1995年に使った目印の名前は資料によって書き方がちがうので、「目印になる分子」とだけ書く。
// 共同受賞者が遺伝子を見つけた年は、読んだ資料に年の数字がないので書かない。
// ノーベル財団の賞金の表（2021年の価値）に2025年がないので、「賞金の重み」は出ない。
// 医療の話なので、資料に書かれたことだけを書き、治療をすすめる書き方はしない。

export const SAKAGUCHI: NobelLaureate = {
  id: "sakaguchi",
  name: "坂口志文",
  reading: "さかぐち しもん",
  nameEn: "Shimon Sakaguchi",
  year: 2025,
  field: "medicine",
  share: 1 / 3,
  motivationEn: "for their discoveries concerning peripheral immune tolerance",
  motivationJa:
    "免疫が自分の体を攻撃しないようにするしくみ（末梢性免疫寛容）についての発見（3人の共同受賞）",
  living: true,
  hitokoto:
    "体を守る免疫が、まちがって自分の体を攻撃しないのはなぜか。免疫の行きすぎをおさえる細胞「制御性T細胞」を見つけた人。",
  data: [
    ["生まれ", "1951年1月19日、滋賀県長浜"],
    [
      "受賞",
      "2025年 ノーベル生理学・医学賞（ブランコウ、ラムズデルと3人で、3分の1ずつ）",
    ],
    ["受賞のときの所属", "大阪大学"],
    [
      "学校",
      "1969年 滋賀県立長浜北高等学校を卒業。1976年 京都大学医学部を卒業。1983年 京都大学で医学博士",
    ],
    [
      "研究の場所",
      "1977年 愛知県がんセンターの研究生。1983年からアメリカのジョンズ・ホプキンス大学、1987年からスタンフォード大学、1989年からスクリプス研究所。1995年 東京都老人総合研究所の部門長、1999年 京都大学の教授、2011年から大阪大学免疫学フロンティア研究センター",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "免疫は、ウイルスや細菌から体を守るしくみだ。けれども、免疫の細胞がまちがって自分の体を攻撃すると、病気（自己免疫疾患）になる。ふだん、そうならないのはなぜか。坂口が関心をもったのは、愛知県がんセンターの報告だった。免疫の細胞（T細胞）が育つ場所である「胸腺」をマウスから取りのぞくと、免疫が弱まるどころか、自分の組織を攻撃する炎症が起きたのである。",
      fig: "sakaguchi-puzzle",
    },
    {
      title: "どう考えたか",
      body: "胸腺を取ると、自分を攻撃する炎症が起きる。それなら、胸腺でつくられる細胞の中に、攻撃を「おさえる役」の細胞がいて、それがいなくなったのではないか。大阪大学の紹介によると、胸腺を取ったマウスに、正常なマウスのT細胞を入れると、炎症はおさまった。おさえる役の細胞がいることを示す結果だった。坂口は1979年から、この細胞の研究を続けた。",
      fig: "sakaguchi-treg",
    },
    {
      title: "どう確かめられたか",
      body: "1995年、坂口は、目印になる分子を使って、この「おさえる役」の細胞を世界で初めて見分けた。これが「制御性T細胞」である。そののち、いっしょに受賞したブランコウとラムズデルが、ある遺伝子に変化があると自己免疫疾患が起きることを見つけた。2003年、坂口は、その遺伝子「Foxp3」が、制御性T細胞の発生をつかさどっていることを示した。細胞と遺伝子が、ここで1つにつながった。",
      fig: "sakaguchi-timeline",
    },
  ],
  stories: [
    {
      title: "「そんな細胞はない」と言われた時代",
      body: "Science Japan（JST）によると、坂口が研究を始めたころ、免疫の世界では「免疫をおさえる細胞は存在しない」という考えが強く、論文がことわられることもあったという。受賞が決まったあと、坂口は「頑固に続けてきたことが今日につながった」という内容のことを語っている。",
      image: {
        src: "/media/nobel/sakaguchi-treg.jpg",
        width: 1200,
        height: 1200,
        alt: "灰色の背景に、赤くぬられた丸い細胞が2つ。青くぬられた平たい細胞にくっついている",
        caption:
          "電子顕微鏡で見た制御性T細胞（赤）。青は、抗原を見せる役の細胞。色はあとからつけたもの",
        credit: {
          via: "Wikimedia Commons",
          author: "NIAID",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0",
          source:
            "https://commons.wikimedia.org/wiki/File:T_Regulatory_Cells_(33031032718).jpg",
        },
      },
    },
    {
      title: "8年間の研究をささえた奨学金",
      body: "大阪大学の紹介によると、アメリカにいたころ、坂口はルシル・P・マーキー財団の奨学金にえらばれた。審査した人たちはこの研究を「とてもおもしろい」と評価し、8年間、研究費と給料が出たという。",
    },
    {
      title: "「自分を納得させること」",
      body: "大阪大学の紹介記事には、湯川秀樹のことばとして「学問の本質は、自分を納得させることだ」という内容の一文が引かれている。",
    },
    {
      title: "同じ論文の共著者",
      body: "Science Japan（JST）は、1995年の論文の共著者の1人が、坂口教子であることを紹介している。",
    },
  ],
  impact: {
    lead: "制御性T細胞の発見は、いくつもの病気の研究につながっています。資料に書かれている、公表された事実だけをのせます。",
    items: [
      {
        label: "ノーベル財団があげる応用",
        value: "がん・自己免疫疾患・移植",
        note: "ノーベル財団は、この発見が、がんや自己免疫疾患の治療法の開発と、移植をよりうまく行うことにつながりうると書いている。",
        source: {
          label: "NobelPrize.org「Shimon Sakaguchi – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2025/sakaguchi/facts/",
        },
      },
      {
        label: "研究が進む病気",
        value: "1型糖尿病、炎症性腸疾患、アレルギーなど",
        note: "大阪大学の紹介記事は、自己免疫疾患（1型糖尿病、炎症性腸疾患）やアレルギー、がんへの応用をあげ、安全性と効果をたしかめる臨床試験が行われていると書いている。",
        source: {
          label: "大阪大学 Research Highlights",
          url: "https://www.osaka-u.ac.jp/en/news/global_outlook/research_highlights/rh_01_202512",
        },
      },
      {
        label: "記事に出てくるスタートアップ企業",
        value: "レグセル（2016年設立）",
        note: "Science Japan（JST）は、スタートアップ企業「レグセル」が2016年に設立されたことを紹介している。",
        source: {
          label: "Science Japan（JST、2025年11月25日）",
          url: "https://sj.jst.go.jp/stories/2025/s1125-01p.html",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。また、ノーベル財団の賞金の表（2021年の価値に直したもの）に2025年がないため、「賞金の重み」も出していません。このページは学習のための説明で、治療についての案内ではありません。",
  },
  related: [
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
    {
      label: "本庶佑（免疫のブレーキで生理学・医学賞）",
      href: "/learn/nobel/honjo",
    },
    {
      label: "利根川進（免疫の研究で生理学・医学賞）",
      href: "/learn/nobel/tonegawa",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Shimon Sakaguchi – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2025/sakaguchi/facts/",
    },
    {
      label: "NobelPrize.org「All Nobel Prizes 2025」",
      url: "https://www.nobelprize.org/all-nobel-prizes-2025/",
    },
    {
      label: "大阪大学「SAKAGUCHI Shimon Nobel Prize Laureate」",
      url: "https://www.osaka-u.ac.jp/en/research/nobelprize/sakaguchi/top",
    },
    {
      label: "大阪大学 Research Highlights（坂口志文の研究紹介）",
      url: "https://www.osaka-u.ac.jp/en/news/global_outlook/research_highlights/rh_01_202512",
    },
    {
      label: "Science Japan（JST）の記事（2025年11月25日）",
      url: "https://sj.jst.go.jp/stories/2025/s1125-01p.html",
    },
  ],
  checkedAt: "2026-12-04",
};

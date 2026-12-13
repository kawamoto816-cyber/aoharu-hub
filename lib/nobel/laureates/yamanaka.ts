import type { NobelLaureate } from "../types";

// 山中伸弥（2012年 生理学・医学賞。取り分は2分の1）。
// 事実は nobelprize.org（facts）、京都大学の受賞発表（2012年10月8日）、科学技術振興機構（JST）の成果紹介「iPS細胞を樹立」で確かめた（2026-12-04）。
// ノーベル財団の facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// ノーベル財団のプレスリリースは読み込めなかった。いっしょに受賞した人の名前と業績は、今回読んだページにないので書かない。
// 生まれた場所は facts に「Osaka」と「Higashiosaka」の両方があるので「大阪（東大阪）」と書く。

export const YAMANAKA: NobelLaureate = {
  id: "yamanaka",
  name: "山中伸弥",
  reading: "やまなか しんや",
  nameEn: "Shinya Yamanaka",
  year: 2012,
  field: "medicine",
  share: 0.5,
  motivationEn:
    "for the discovery that mature cells can be reprogrammed to become pluripotent",
  motivationJa:
    "成熟した細胞を、いろいろな細胞になれる状態に初期化できることを発見したこと",
  living: true,
  hitokoto:
    "皮ふの細胞に4つの遺伝子を入れるだけで、体のいろいろな細胞になれる「iPS細胞」ができることを見つけた人。「いちど役わりが決まった細胞は、もとにもどらない」という常識をくつがえした。",
  data: [
    ["生まれ", "1962年9月4日、大阪（東大阪）"],
    ["受賞", "2012年 ノーベル生理学・医学賞（賞の半分）"],
    [
      "受賞のときの所属",
      "京都大学、グラッドストーン研究所（アメリカ・サンフランシスコ）",
    ],
    ["大学", "神戸大学で医学を学ぶ。1993年 大阪市立大学で博士号"],
    [
      "研究の場所",
      "グラッドストーン研究所で数年。大阪にもどり、そののち奈良先端科学技術大学院大学へ。2004年から京都大学",
    ],
    ["受賞のときの役職", "京都大学 iPS細胞研究所の所長・教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "私たちの体は、1個の受精卵から始まる。はじめはどの細胞も同じだが、成長するにつれて、皮ふ、神経、筋肉など、役わりのちがう細胞に分かれていく。いちど役わりが決まった細胞は、もとの「何にでもなれる」状態にはもどれない。長いあいだ、そう考えられていた。",
      fig: "yamanaka-clock",
    },
    {
      title: "どう考えたか",
      body: "山中は、奈良先端科学技術大学院大学でこの研究を始めた。そして、細胞をもとの状態にもどす「かぎ」になる少数の遺伝子を、マウスのゲノムの中からつきとめた。マウスの皮ふの細胞（線維芽細胞）に4つの遺伝子（Oct3/4、Sox2、Klf4、c-Myc）を入れると、いろいろな細胞になれる細胞ができることがわかった。この細胞が「人工多能性幹細胞（iPS細胞）」で、2006年8月に科学雑誌「Cell」で発表された。",
      fig: "yamanaka-four",
    },
    {
      title: "どう確かめられたか",
      body: "2007年11月には、同じ4つの遺伝子で、ヒトの皮ふの細胞からも iPS細胞をつくれることが発表された。同じ月には、c-Myc をのぞいた3つでもつくれることが報告されている。最初の発表から6年後の2012年、ノーベル生理学・医学賞がおくられた。",
      fig: "yamanaka-use",
    },
  ],
  stories: [
    {
      title: "時計の針をもどす",
      body: "科学技術振興機構は、この発見を、細胞の「時計の針をもどす」技術と紹介している。皮ふの細胞にわずか4つの遺伝子を入れるだけで、一見不可能に思えることが実現できた、と書いている。",
      image: {
        src: "/media/nobel/yamanaka-ips.jpg",
        width: 1200,
        height: 960,
        alt: "黒い背景に、紫と緑にそまった細胞がぎっしり集まった丸いかたまり",
        caption:
          "ヒトのiPS細胞のかたまり。多能性の目印になる分子を、色でそめて見えるようにしたもの",
        credit: {
          via: "Wikimedia Commons",
          author: "Daria Goliusova",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0",
          source:
            "https://commons.wikimedia.org/wiki/File:%D0%98%D0%BC%D0%BC%D1%83%D0%BD%D0%BE%D1%86%D0%B8%D1%82%D0%BE%D1%85%D0%B8%D0%BC%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B5_%D0%BE%D0%BA%D1%80%D0%B0%D1%88%D0%B8%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5_%D0%BA%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D1%8B_%D0%BA%D0%BB%D0%B5%D1%82%D0%BE%D0%BA_%D1%87%D0%B5%D0%BB%D0%BE%D0%B2%D0%B5%D0%BA%D0%B0.tif",
        },
      },
    },
    {
      title: "4つから、3つへ",
      body: "4つの遺伝子のうち c-Myc をのぞいた3つでも iPS細胞をつくれることが、2007年11月に発表された。そののちも、ウイルスを使わない方法（2008年）や、もっと効率よくつくる方法（2009〜2011年）が、次つぎに発表されている。",
    },
    {
      title: "研究を始めたのは奈良",
      body: "ノーベル財団によると、山中がノーベル賞につながる研究を始めたのは、奈良先端科学技術大学院大学だった。2004年からは京都大学に所属している。",
    },
  ],
  impact: {
    lead: "iPS細胞は、病気の治療と薬づくりの両方で使われはじめています。科学技術振興機構は、再生医療と創薬の発展が期待されると紹介しています。",
    items: [
      {
        label: "再生医療",
        value: "2014年9月、目の病気で臨床研究",
        note: "理化学研究所の髙橋政代らが、iPS細胞からつくった細胞を、目の病気（滲出型加齢黄斑変性症）の患者に移植する臨床研究を行った。",
        source: {
          label: "科学技術振興機構（JST）「iPS細胞を樹立」",
          url: "https://www.jst.go.jp/seika/bt19-20.html",
        },
      },
      {
        label: "薬づくり",
        value: "患者の iPS細胞で、病気の原因をさぐる",
        note: "原因のわからない難病の患者の細胞から iPS細胞をつくり、病気が起こるわけをさぐって薬を開発する。心臓の筋肉や神経の細胞をつくって調べることもできる。動物実験がいらなくなる可能性にもふれている。",
        source: {
          label: "科学技術振興機構（JST）「iPS細胞を樹立」",
          url: "https://www.jst.go.jp/seika/bt19-20.html",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョン・ガードン（同じ年に受賞）", href: "/learn/nobel/gurdon" },
    { label: "中学理科（生物の成長と細胞・遺伝）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝子と細胞の分化）", href: "/learn/ko-rika" },
    { label: "利根川進（生理学・医学賞）", href: "/learn/nobel/tonegawa" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Shinya Yamanaka – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2012/yamanaka/facts/",
    },
    {
      label:
        "京都大学「山中伸弥 iPS細胞研究所長・教授がノーベル生理学・医学賞を受賞」（2012年10月8日）",
      url: "https://www.kyoto-u.ac.jp/archive/prev/news_data/h/h1/news7/2012/121008_1_2",
    },
    {
      label: "科学技術振興機構（JST）「iPS細胞を樹立」",
      url: "https://www.jst.go.jp/seika/bt19-20.html",
    },
  ],
  checkedAt: "2026-12-04",
};

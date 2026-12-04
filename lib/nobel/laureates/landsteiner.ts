import type { NobelLaureate } from "../types";

// カール・ラントシュタイナー（1930年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1930年の summary、授賞式のスピーチ）で確かめた（2026-12-04）。
// AB型を見つけた年は、スピーチに「1年後」とだけあるので「その翌年」と書く。4つの分け方が広まった年は biographical の1909年。
// ロックフェラー研究所へうつった年は読めたページにないので書かない。
// ポリオの研究は、実験の中身（子どもの組織を使った）を書かず、研究したことだけにふれる。親子の判定の話も書かない。
// 授賞式に出たかどうか、ノーベル講演の日は、読めたページで確かめられないので書かない。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1930年を入れていないので、「賞金の重み」は出ない。

export const LANDSTEINER: NobelLaureate = {
  id: "landsteiner",
  group: "world",
  name: "カール・ラントシュタイナー",
  reading: "かーる・らんとしゅたいなー",
  nameEn: "Karl Landsteiner",
  year: 1930,
  field: "medicine",
  share: 1,
  motivationEn: "for his discovery of human blood groups",
  motivationJa: "人の血液型の発見（単独受賞）",
  living: false,
  hitokoto:
    "人の血液には「型」があることを見つけた人。型の合う人どうしなら、安全に輸血ができるようになった。A・B・AB・Oの血液型は、ここから始まった。",
  photo: {
    src: "/media/nobel/landsteiner.jpg",
    width: 280,
    height: 396,
    alt: "口ひげをたくわえた、年配の男性の白黒の肖像写真",
    caption: "カール・ラントシュタイナー（1930年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "Bachrach Studios",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Karl_Landsteiner_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1868年6月14日、オーストリアのウィーン"],
    ["亡くなった日", "1943年6月26日、アメリカのニューヨーク"],
    ["受賞", "1930年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "ロックフェラー医学研究所（ニューヨーク）"],
    [
      "学び",
      "ウィーン大学で医学を学び、1891年に卒業。そのあと、チューリッヒやドイツの研究室で化学も学んだ",
    ],
    [
      "しごと",
      "ウィーン大学の病理解剖学の助手、ウィーンの病院の病理医、1911年 ウィーン大学の教授。1919年 オランダのハーグの病院、のちにニューヨークのロックフェラー医学研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "けがや手術で血を失った人に、ほかの人の血を入れる「輸血」は、むかしから試されていた。けれども、うまくいく人もいれば、具合が急に悪くなる人もいて、なぜなのかわからなかった。1900年ごろには、治療としての輸血は、ほとんど行われなくなっていた。",
      fig: "landsteiner-clump",
    },
    {
      title: "どう考えたか",
      body: "1900年、ウィーンで血液を調べていたラントシュタイナーは、ある人の血清（血液の液体の部分）に、別の人の赤血球をまぜると、赤血球がかたまることがあると気づいた。かたまるかどうかは、組み合わせによって決まっていた。1901年、彼は、赤血球にある2種類の「目じるし」をもとに、人の血液を3つのグループに分けた。",
      fig: "landsteiner-groups",
    },
    {
      title: "どう確かめられたか",
      body: "その翌年、デカステロとシュトゥルリが、もう1つのグループ（いまのAB型）を見つけた。はじめ、この発見はあまり注目されなかったが、1909年に、A・B・AB・Oの4つに分ける方法が示された。Oは、AやBの目じるしをもたないことをあらわす。型の合う人どうしで輸血をすれば、赤血球はかたまらない。こうして、輸血は安全な治療になっていった。",
      fig: "landsteiner-timeline",
    },
  ],
  stories: [
    {
      title: "まずは化学から",
      body: "ラントシュタイナーは医学部を出たあと、5年ほど、チューリッヒやドイツの化学の研究室で学んだ。そのあと、ウィーンにもどって衛生学の研究所の助手になった。",
    },
    {
      title: "Rh因子も",
      body: "ラントシュタイナーは、のちにニューヨークで、ウィーナーといっしょに、血液の「Rh因子」も見つけた。Rhという名前は、アカゲザル（英語でrhesus monkey）の血液とのつながりから来ている。",
    },
    {
      title: "ほかにも多くの研究",
      body: "ラントシュタイナーは、血液型のほかにも、ポリオ（小児まひ）の原因や、梅毒の研究など、病気と免疫について多くの研究をのこした。ノーベル財団の経歴ページは、ポリオの原因と免疫を知るための土台をきずいた、と書いている。",
    },
    {
      title: "最後まで研究室で",
      body: "1939年に名誉教授になってからも、ラントシュタイナーは研究をつづけた。1943年6月24日、研究室で心臓の発作をおこし、2日後に亡くなった。",
    },
  ],
  impact: {
    lead: "血液型の発見は、医学のいろいろなところで役立っています。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "安全な輸血",
        value: "型の合う人どうしで",
        note: "ノーベル財団のページは、この発見によって、血液型の合う人どうしの安全な輸血ができるようになった、と書いている。",
        source: {
          label: "NobelPrize.org「Karl Landsteiner – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1930/landsteiner/facts/",
        },
      },
      {
        label: "事件の捜査にも",
        value: "血のあとを調べる",
        note: "授賞式のスピーチは、血液型を調べると、のこされた血のあとが、ある人のものではないと示せる場合があるとのべている（だれのものかを決めることはできない）。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1930年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1930/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "血液型の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（血液のはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・体液と免疫）", href: "/learn/ko-rika" },
    { label: "本庶佑（免疫のブレーキ）", href: "/learn/nobel/honjo" },
    {
      label: "坂口志文（免疫を落ちつかせる細胞）",
      href: "/learn/nobel/sakaguchi",
    },
    {
      label: "バンティングとマクラウド（インスリンの発見）",
      href: "/learn/nobel/insulin",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Karl Landsteiner – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1930/landsteiner/facts/",
    },
    {
      label: "NobelPrize.org「Karl Landsteiner – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1930/landsteiner/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1930」",
      url: "https://www.nobelprize.org/prizes/medicine/1930/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1930年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1930/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-04",
};

import type { NobelLaureate } from "../types";

// マックス・プランク（1918年 物理学賞、単独。受けたのは1919年）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1918年の summary、授賞式のスピーチ）で確かめた（2026-12-04）。
// 1900年の発表の日（12月14日とする本が多い）は、読めたページにないので書かない。
// 家族の不幸（若くして亡くなった子どもたち、1944年に処刑された息子）や、戦争で家を失ったことは、子ども向けのページなので書かない。
// マックス・プランク研究所の名前の由来、山登りは、読めたページにないので書かない。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1918年を入れていないので、「賞金の重み」は出ない。

export const PLANCK: NobelLaureate = {
  id: "planck",
  group: "world",
  name: "マックス・プランク",
  reading: "まっくす・ぷらんく",
  nameEn: "Max Karl Ernst Ludwig Planck",
  year: 1918,
  field: "physics",
  share: 1,
  motivationEn:
    "in recognition of the services he rendered to the advancement of Physics by his discovery of energy quanta",
  motivationJa:
    "エネルギー量子の発見によって、物理学の進歩にはたした働きをたたえて（単独受賞）",
  living: false,
  hitokoto:
    "エネルギーは、なめらかに変わるのではなく、決まった小さなかたまり（量子）ごとにしかやりとりされない。この考えで、20世紀の物理「量子論」の扉をひらいた人。",
  photo: {
    src: "/media/nobel/planck.jpg",
    width: 900,
    height: 1264,
    alt: "めがねをかけ、口ひげのある年配の男性の白黒の肖像写真",
    caption: "マックス・プランク（1930年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明（Transocean Berlin）",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Max_Planck_(1858-1947).jpg",
    },
  },
  data: [
    ["生まれ", "1858年4月23日、ドイツのキール"],
    ["亡くなった日", "1947年10月4日、ドイツのゲッティンゲン"],
    [
      "受賞",
      "1918年 ノーベル物理学賞（単独受賞）。1918年は該当者なしとして持ちこされ、1919年に受けた",
    ],
    ["受賞のときの所属", "ベルリン大学（ドイツ）"],
    [
      "学び",
      "ミュンヘンとベルリンで学ぶ（キルヒホフやヘルムホルツに教わる）。1879年 ミュンヘンで博士",
    ],
    [
      "しごと",
      "1880年 ミュンヘン大学の講師、キール大学の教授をへて、1889年 ベルリン大学の教授（キルヒホフのあとをつぐ。1926年まで）。のちにカイザー・ヴィルヘルム協会の会長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "鉄を熱すると、赤く、やがて白っぽく光る。熱い物が出す光（熱放射）の色ごとの強さは、実験でくわしく測られていた。ところが、それまでの物理で計算すると、波長の短い光ほど強くなり、どこまでも大きくなってしまう。ウィーンの式やレイリーの式は、実験の一部にしか合わなかった。",
      fig: "planck-curve",
    },
    {
      title: "どう考えたか",
      body: "プランクは、実験にぴったり合う式を見つけ、そのわけを考えた。そして、光を出したり吸ったりする小さな振動するもの（振動子）のエネルギーは、どんな値でもとれるのではなく、hν（エイチ・ニュー）という決まった大きさの、とびとびの値しかとれない、と考えた。νは振動数、hは新しい定数で、のちに「プランク定数」とよばれる。プランクは1900年に、この考えを論文で発表した。",
      fig: "planck-steps",
    },
    {
      title: "どう確かめられたか",
      body: "はじめ、この考えの大切さは、あまりわかってもらえなかった。けれども、アインシュタインが光電効果をこの考えで説明し、ボーアが原子の出す光の説明に使うと、量子の考えは、物理のあちこちでなりたつことがわかってきた。授賞式のスピーチは、プランクの理論を、新しい物理の研究の「いちばん大事な道しるべ」とよんでいる。",
      fig: "planck-timeline",
    },
  ],
  stories: [
    {
      title: "1年おくれのノーベル賞",
      body: "1918年の物理学賞は、その年にはえらばれず、きまりにしたがって1年持ちこされた。プランクは1918年のノーベル賞を、1919年に受けた。授賞式のスピーチは、1920年6月1日に行われている。",
    },
    {
      title: "ピアノの名手",
      body: "プランクはピアノがとても上手で、一時は音楽家になることも考えた、と伝えられる。",
    },
    {
      title: "もう1つの定数",
      body: "授賞式のスピーチによると、プランクの式には2つの定数があった。1つはプランク定数h、もう1つからは、物質の決まった量（1グラム分子）の中にある分子の数を求めることができた。",
    },
    {
      title: "科学をつなぐ人",
      body: "プランクは長くプロイセン科学アカデミーの事務局長をつとめ、退職後はカイザー・ヴィルヘルム協会（科学の研究をすすめる団体）の会長になった。第一次世界大戦のころには、国をこえた研究の協力をつづけようとつとめた。",
    },
  ],
  impact: {
    lead: "量子の考えは、20世紀の物理の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "物理の歴史の分かれ目",
        value: "量子論のはじまり",
        note: "ノーベル財団の経歴ページは、プランクの発見を「物理学の歴史の転換点」とよび、その応用の1つにアインシュタインの光電効果の説明をあげている。",
        source: {
          label: "NobelPrize.org「Max Planck – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1918/planck/biographical/",
        },
      },
      {
        label: "道しるべ",
        value: "新しい物理の研究へ",
        note: "授賞式のスピーチは、プランクの理論を、新しい物理の研究にとって、いちばん大事な道しるべとよんでいる。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1918年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1918/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "量子論の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光と熱）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と光の粒）", href: "/learn/ko-rika" },
    { label: "ヴィーン（熱放射の変位則）", href: "/learn/nobel/wien" },
    { label: "アインシュタイン（光の粒）", href: "/learn/nobel/einstein" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
    { label: "朝永振一郎（量子の物理）", href: "/learn/nobel/tomonaga" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Max Planck – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1918/planck/facts/",
    },
    {
      label: "NobelPrize.org「Max Planck – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1918/planck/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1918」",
      url: "https://www.nobelprize.org/prizes/physics/1918/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1918年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1918/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-04",
};

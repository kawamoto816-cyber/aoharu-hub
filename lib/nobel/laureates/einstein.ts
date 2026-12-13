import type { NobelLaureate } from "../types";

// アルベルト・アインシュタイン（1921年 物理学賞、単独。じっさいに授けられたのは1922年）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1921年の summary、授賞式のスピーチ、プランクとミリカンの facts）で確かめた（2026-12-04）。
// 光電効果の論文の年は、読めたページに年の数字がない（「1905年に始まる研究」とだけある）ので、論文の年は書かない。
// レーナルトの実験の年は、授賞式のスピーチのとおり1899年と書く。
// 相対性理論でなく光電効果で受賞した理由、日本への旅、賞金の行き先、E=hν の式は、読めたページにないので書かない。
// 使い道（太陽電池など）も読めたページにないので書かず、スピーチにある「光化学」だけを書く。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1921年を入れていないので、「賞金の重み」は出ない。

export const EINSTEIN: NobelLaureate = {
  id: "einstein",
  group: "world",
  name: "アルベルト・アインシュタイン",
  reading: "あるべると・あいんしゅたいん",
  nameEn: "Albert Einstein",
  year: 1921,
  field: "physics",
  share: 1,
  motivationEn:
    "for his services to Theoretical Physics, and especially for his discovery of the law of the photoelectric effect",
  motivationJa:
    "理論物理学への貢献、とくに光電効果の法則の発見（単独受賞。授けられたのは1922年）",
  living: false,
  hitokoto:
    "光は波であるだけでなく、エネルギーの「つぶ」でもある。そう考えて、光を当てると金属から電子が飛び出す「光電効果」のなぞを解いた人。",
  photo: {
    src: "/media/nobel/einstein.jpg",
    width: 900,
    height: 1182,
    alt: "黒板の前に立つ、口ひげのあるアインシュタインの白黒写真",
    caption: "1921年、ウィーンで講演するアインシュタイン",
    credit: {
      via: "Wikimedia Commons",
      author: "Ferdinand Schmutzer（修復：Adam Cuerden）",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Einstein_1921_by_F_Schmutzer_-_restoration.jpg",
    },
  },
  data: [
    ["生まれ", "1879年3月14日、ドイツのウルム"],
    ["亡くなった日", "1955年4月18日、アメリカのプリンストン"],
    [
      "受賞",
      "1921年 ノーベル物理学賞（単独受賞）。1921年は「該当なし」で保留になり、1年おくれの1922年に授けられた",
    ],
    ["受賞のときの所属", "カイザー・ヴィルヘルム物理学研究所（ベルリン）"],
    [
      "学び",
      "ミュンヘンの学校、スイスのアーラウの学校をへて、1896年にチューリヒのスイス連邦工科大学に入学。1901年に卒業、1905年に博士号",
    ],
    [
      "しごと",
      "教える仕事が見つからず、ベルンのスイス特許局の技術助手に。1909年 チューリヒ、1911年 プラハ、1914年 ベルリンの教授。1933年にアメリカへ移り、プリンストンで研究",
    ],
    ["国籍", "1901年 スイス、1914年 ドイツ、1940年 アメリカ"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "金属に光を当てると、電子が飛び出す。これを「光電効果」という。1887年にヘルツが、光が電気の火花に影響することに気づき、1899年にレーナルトが、その原因は電子が飛び出すことだとつきとめた。ところが、くわしく調べると、おかしなことがわかった。飛び出す電子のいきおい（速さ）は、光の強さには関係がない。強くすると、電子の「数」がふえるだけだ。いきおいを決めているのは、光の振動数（色）だった。しかも、ある振動数より低い光は、どんなに強くしても、電子を1つも飛び出させない。光を波と考えるそれまでの理論では、強さこそが大切なはずだった。",
      fig: "einstein-puzzle",
    },
    {
      title: "どう考えたか",
      body: "1900年、プランクは、光などの放射のエネルギーには決まった大きさのまとまり「量子」があるという考えを出していた。アインシュタインは、この考えをもっと先へ進めた。光そのものが、エネルギーのつぶ（光量子）でできている。つぶ1つのエネルギーは、光の振動数で決まる。電子は、つぶを1つまるごと受けとる。そのエネルギーの一部は金属の外へ出るために使われ、残りが電子の運動のエネルギーになる。だから、振動数の低い光のつぶでは、いくつ当たっても電子は外へ出られない。",
      fig: "einstein-quanta",
    },
    {
      title: "どう確かめられたか",
      body: "アインシュタインの法則は、数字で確かめられる予言だった。光の振動数を変えると、電子のエネルギーがどう変わるか。授賞式のスピーチは、アメリカのミリカンとその弟子たちが、この法則を「きわめてきびしく」ためし、法則がそのテストをみごとに通ったとのべている。ミリカンは、電気のいちばん小さな量の測定と光電効果の研究で、1923年のノーベル物理学賞を受けた。",
      fig: "einstein-timeline",
    },
  ],
  stories: [
    {
      title: "1年おくれのノーベル賞",
      body: "1921年、ノーベル委員会は、その年の候補のなかに基準に合うものがないと判断した。賞は翌年に持ちこされ、アインシュタインは1922年に「1921年の賞」を受けた。発表は1922年11月9日だった。",
    },
    {
      title: "式に来られなかった",
      body: "1922年12月10日の授賞式に、アインシュタインは出ていない。授賞式のスピーチの記録には、「スウェーデンから遠くはなれたところにいたため、出席できなかった」と書かれている。",
    },
    {
      title: "特許局ではたらきながら",
      body: "大学を出たあと、アインシュタインは教える仕事が見つからず、ベルンのスイス特許局の技術助手になった。ノーベル財団は、1905年に始まるいくつもの画期的な研究を、彼の仕事として挙げている。特殊相対性理論も1905年、博士号をとったのも1905年である。",
    },
    {
      title: "いちばん話題になったのは相対性理論",
      body: "授賞式のスピーチは、アインシュタインについての議論のほとんどが相対性理論にあつまっている、とのべている。けれども、賞の理由に書かれたのは光電効果の法則で、スピーチはこれを「量子論の分野」の仕事だと説明している。",
    },
    {
      title: "ドイツをはなれて",
      body: "1933年、アインシュタインは政治的な理由でドイツの国籍をすて、アメリカにわたった。プリンストンの高等研究所で研究を続け、1940年にアメリカの国籍をとった。",
    },
  ],
  impact: {
    lead: "光をつぶとして考えるこの法則は、量子論の土台の1つになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "光と化学反応",
        value: "光化学の土台",
        note: "授賞式のスピーチは、アインシュタインの法則が、光で起こる化学反応を数字であつかう「光化学」の土台になったとのべ、電気分解のファラデーの法則にたとえている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1921年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1921/ceremony-speech/",
        },
      },
      {
        label: "量子という考え",
        value: "プランク（1918年の賞）からアインシュタインへ",
        note: "プランクが1900年に出した「量子」の考えを、アインシュタインが光そのものに広げた。プランクも、1918年のノーベル物理学賞を1年おくれの1919年に受けている。",
        source: {
          label: "NobelPrize.org「Max Planck – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1918/planck/facts/",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "コーネル、ワイマン、ケターレ（1995年にボース＝アインシュタイン凝縮を実現）", href: "/learn/nobel/cornell" },
    { label: "中学理科（光・電流と電子）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・光電効果と原子）", href: "/learn/ko-rika" },
    { label: "マリー・キュリー（世界の受賞者）", href: "/learn/nobel/curie" },
    { label: "江崎玲於奈（量子のトンネル効果）", href: "/learn/nobel/esaki" },
    { label: "ボーア（光の粒と原子のモデル）", href: "/learn/nobel/bohr" },
    {
      label: "ペラン（ブラウン運動を実験でたしかめた）",
      href: "/learn/nobel/perrin",
    },
    { label: "コンプトン（コンプトン効果）", href: "/learn/nobel/compton" },
    { label: "ド・ブロイ（電子の波）", href: "/learn/nobel/broglie" },
    { label: "シュテルン（ともに研究）", href: "/learn/nobel/stern" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Albert Einstein – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1921/einstein/facts/",
    },
    {
      label: "NobelPrize.org「Albert Einstein – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1921/einstein/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1921」",
      url: "https://www.nobelprize.org/prizes/physics/1921/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1921年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1921/ceremony-speech/",
    },
    {
      label: "NobelPrize.org「Robert A. Millikan – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1923/millikan/facts/",
    },
    {
      label: "NobelPrize.org「Max Planck – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1918/planck/facts/",
    },
  ],
  checkedAt: "2026-12-04",
};

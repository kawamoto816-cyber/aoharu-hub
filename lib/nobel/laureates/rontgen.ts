import type { NobelLaureate } from "../types";

// ヴィルヘルム・コンラート・レントゲン（1901年 物理学賞、単独。最初のノーベル物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、授賞式のスピーチ、Perspectives）で確かめた（2026-12-04）。1901年の summary ページは読めなかった。
// ミュンヘンへ移った年は、facts と biographical が1900年、Perspectives が1899年（申し出を受けた年）。1900年と書く。
// 妻の手の写真をとった日、賞金の行き先、貴族の称号をことわった話、ラウエの実験の年は、読めたページにないので書かない。
// 12月28日は、論文が「受理された」日として書く（Perspectives の書き方）。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1901年を入れていないので、「賞金の重み」は出ない。

export const RONTGEN: NobelLaureate = {
  id: "rontgen",
  group: "world",
  name: "ヴィルヘルム・レントゲン",
  reading: "ゔぃるへるむ・れんとげん",
  nameEn: "Wilhelm Conrad Röntgen",
  year: 1901,
  field: "physics",
  share: 1,
  motivationEn:
    "in recognition of the extraordinary services he has rendered by the discovery of the remarkable rays subsequently named after him",
  motivationJa:
    "のちに彼の名でよばれることになる、おどろくべき線（X線）の発見（単独受賞。最初のノーベル物理学賞）",
  living: false,
  hitokoto:
    "黒い紙でつつんだ管から、目に見えない線が出て、はなれたところの板を光らせている。その正体不明の線に「X」と名をつけ、体の中の骨をうつし出した人。",
  photo: {
    src: "/media/nobel/rontgen.jpg",
    width: 854,
    height: 1200,
    alt: "ゆたかなあごひげをたくわえたレントゲンの白黒の肖像写真",
    caption: "レントゲン（1900年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Roentgen2.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1845年3月27日、プロイセンのレネップ（いまのドイツ・レムシャイト）",
    ],
    ["亡くなった日", "1923年2月10日、ドイツのミュンヘン"],
    ["受賞", "1901年 ノーベル物理学賞（単独受賞）。最初のノーベル物理学賞"],
    ["受賞のときの所属", "ミュンヘン大学"],
    [
      "学び",
      "3歳でオランダのアペルドールンへ。ユトレヒトの学校、ユトレヒト大学をへて、スイスのチューリヒ工科学校で機械工学を学ぶ。1869年 チューリヒ大学で博士号",
    ],
    [
      "しごと",
      "クントの助手としてヴュルツブルク、ストラスブールへ。1879年 ギーセン大学、1888年 ヴュルツブルク大学、1900年 ミュンヘン大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "空気をほとんどぬいたガラスの管に、高い電圧をかけると、管の中に「陰極線」とよばれる流れができる。プリュッカー、ヒットルフ、クルックス、ヘルツ、レーナルトたちの研究によって、陰極線の性質はよく知られるようになっていた。レントゲンも、ヴュルツブルク大学でこの実験をしていた。陰極線は、管のすぐ近くまでしかとどかない。そのはずだった。",
      fig: "rontgen-setup",
    },
    {
      title: "どう考えたか",
      body: "1895年11月8日の夕方。レントゲンは、光がもれないように管を厚い黒い紙でおおい、部屋を暗くして実験をしていた。すると、管から2メートルもはなれたところに置いてあった、蛍光の物質（白金シアン化バリウム）をぬった紙の板が光っていた。陰極線は、そんなに遠くまではとどかない。光ももれていない。それなら、管から、まだ知られていない別の線が出ているのではないか。正体がわからないので、彼はこの線を、数学で「わからないもの」をあらわす文字から「X線」とよんだ。",
      fig: "rontgen-through",
    },
    {
      title: "どう確かめられたか",
      body: "レントゲンは、いろいろなものを線の通り道に置いて、写真の乾板にうつした。厚紙、木、銅、アルミニウム。ものによって、線の通りやすさがちがう。妻の手を乾板の上に置いてうつすと、骨と指輪がくっきりと、肉はうすいかげになってうつった。これが、世界で最初の「レントゲン写真」である。クリスマスのあいだに10ページの論文「新しい種類の線について」を書き上げ、12月28日に、ヴュルツブルクの学会の雑誌に受理された。",
      fig: "rontgen-spread",
    },
  ],
  stories: [
    {
      title: "90通の手紙",
      body: "1896年1月1日、レントゲンは、論文の別刷りを入れた封筒90通を、ヨーロッパじゅうの物理学者にあてて出した。そのうち12通には、9枚の写真も入れた。1月6日にはドイツのおもな新聞が、そしてイギリスの新聞が記事にした。知らせは、数日のうちに世界に広がった。",
      image: {
        src: "/media/nobel/rontgen-hand.jpg",
        width: 295,
        height: 432,
        alt: "手の骨が黒くうつったX線写真。くすり指に大きな指輪のかげが見える",
        caption:
          "妻の手をうつした、最初のころのX線写真の1枚。1896年1月1日に、フライブルク大学のツェーンダー教授におくられたもの",
        credit: {
          via: "Wikimedia Commons",
          author: "Wilhelm Röntgen",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:First_medical_X-ray_by_Wilhelm_R%C3%B6ntgen_of_his_wife_Anna_Bertha_Ludwig%27s_hand_-_18951222.gif",
        },
      },
    },
    {
      title: "名前をまちがえられた",
      body: "最初に記事にしたのは、オーストリアのウィーンの新聞「ディ・プレッセ」だった。夕食会で写真を見た物理学者が、新聞の編集長だった父に話したのがきっかけである。ところが、いそいで出した記事では、名前が「ルートゲン教授」とまちがって書かれていた。",
    },
    {
      title: "特許をとらなかった",
      body: "ノーベル財団の解説によると、レントゲンは、この発見の特許をわざととらなかった。本人は「X線」というよび名をずっと好んだが、ほかの研究者たちは「レントゲン線」とよぶことをゆずらなかった。",
    },
    {
      title: "X線を出した管",
      body: "レントゲンの実験では、空気をほとんどぬいたガラスの管に、高い電圧をかけた。写真は、ヴュルツブルクにあるレントゲンの記念館の、初期のX線の管である。",
      image: {
        src: "/media/nobel/rontgen-tube.jpg",
        width: 1200,
        height: 497,
        alt: "まん中が丸くふくらんだガラスの管。両はしに黒い口金がつき、中に金属の板が見える",
        caption:
          "初期のX線の管（クルックス管）。ヴュルツブルクのレントゲンの記念館にあるもの",
        credit: {
          via: "Wikimedia Commons",
          author: "Aida",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
          source: "https://commons.wikimedia.org/wiki/File:X-ray_tube_3.jpg",
        },
      },
    },
    {
      title: "ぬれぎぬで退学に",
      body: "1862年、オランダのユトレヒトの学校にいたレントゲンは、先生の似顔絵（からかった絵）をかいたとうたがわれて、退学になった。じっさいにかいたのは、別の生徒だった。",
    },
    {
      title: "講演をしなかった受賞者",
      body: "レントゲンは、とてもひかえめで、口数の少ない人だったという。発見のあと、公開の講演をしたのはヴュルツブルクでの1回だけ。ノーベル賞を受けたあとの講演も、しなかった。さわぎについては「たいへんなことになった」という内容のことばをのこしている。",
    },
  ],
  impact: {
    lead: "X線は、発見から1年もたたないうちに、医療の現場で使われはじめました。資料に書かれている、公表された事実だけをのせます。",
    items: [
      {
        label: "1896年の本と論文",
        value: "1,000点以上",
        note: "ノーベル財団の解説によると、1896年の終わりまでに、X線についての本と論文が1,000点以上出た。レントゲン本人が、そのあとに出した論文は2本だけだった。",
        source: {
          label: "NobelPrize.org「Perspectives」（1901年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1901/perspectives/",
        },
      },
      {
        label: "体の中のものをさがす",
        value: "針・銃弾",
        note: "イギリスのマンチェスターの研究室には医者がおしよせ、バレエのおどり手の足にささった針をさがすのに1週間かかった。カナダのモントリオールでは、体の中の銃弾の場所をつきとめた。1896年の春には、イギリス軍のナイル遠征隊が、X線の装置を2台もっていった。",
        source: {
          label: "NobelPrize.org「Perspectives」（1901年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1901/perspectives/",
        },
      },
      {
        label: "授賞式のことば（1901年）",
        value: "診断と治療",
        note: "授賞式のスピーチは、X線が医療で、体の中の銃弾や針の場所をつきとめるのに使われ、皮ふの重い病気の治療にも成果をあげているとのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1901年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1901/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "この発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。このページは学習のための説明で、検査や治療についての案内ではありません。",
  },
  related: [
    { label: "中学理科（電流・放射線）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電子と原子）", href: "/learn/ko-rika" },
    { label: "マリー・キュリー（放射能の研究）", href: "/learn/nobel/curie" },
    { label: "アインシュタイン（光のつぶ）", href: "/learn/nobel/einstein" },
    { label: "バークラ（元素ごとの特性X線）", href: "/learn/nobel/barkla" },
    { label: "マラー（X線で突然変異を起こした）", href: "/learn/nobel/muller" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Wilhelm Conrad Röntgen – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1901/rontgen/facts/",
    },
    {
      label: "NobelPrize.org「Wilhelm Conrad Röntgen – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1901/rontgen/biographical/",
    },
    {
      label: "NobelPrize.org「Perspectives」（1901年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1901/perspectives/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1901年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1901/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-04",
};

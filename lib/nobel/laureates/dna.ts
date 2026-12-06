import type { NobelLaureate } from "../types";

// DNAの二重らせん：クリック、ワトソン、ウィルキンス（1962年 生理学・医学賞、3分の1ずつ）。「世界の受賞者」。3人を1ページにまとめる。
// 事実は nobelprize.org（3人の facts、1962年の summary、授賞式のスピーチ、Speed read、Perspectives）、
//   アメリカ国立ヒトゲノム研究所（NHGRI）の教材2点、Science History Institute の人物伝、yourgenome（ウェルカム・サンガー研究所）で確かめた（2026-12-04）。
// ワトソンは、ノーベル財団の facts に亡くなった日（2025年11月6日）があるので、3人とも故人としてあつかう。
// エイブリーの発表の年は、facts と Speed read が1944年、Perspectives が1943年5月。1944年と書く。
// ワトソンがウィルキンスの発表を聞いた学会の場所は、資料でちがう（コペンハーゲン／ナポリ）ので、場所は書かない。
// 「写真51」がとられた日、模型ができた日、2人の年齢、ヒトゲノム計画の数字は、読めた資料にないので書かない。
// フランクリンについては、資料の書き方にそって書く：X線の写真が決め手になったこと、写真が本人の知らないうちに見せられたと書く資料があること（本人が知っていたかは確かでないとも書かれている）、
//   1958年に亡くなり、ノーベル賞は亡くなった人には授けられないため受賞者にふくまれなかったこと。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1962年を入れていないので、「賞金の重み」は出ない。

export const DNA: NobelLaureate = {
  id: "dna",
  group: "world",
  name: "クリック、ワトソン、ウィルキンス",
  reading: "くりっく、わとそん、うぃるきんす",
  nameEn: "Francis Crick, James Watson, Maurice Wilkins",
  year: 1962,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the molecular structure of nucleic acids and its significance for information transfer in living material",
  motivationJa:
    "核酸（DNA）の分子の構造と、生きものの中で情報が伝わるうえでのその意味についての発見（3人の共同受賞）",
  living: false,
  hitokoto:
    "遺伝の情報をになう分子DNAは、2本のくさりがらせんにからみあった「二重らせん」だった。その形が、情報がコピーされるしくみまで教えてくれた。",
  photo: {
    src: "/media/nobel/dna-model.jpg",
    width: 1200,
    height: 1200,
    alt: "金属の棒と板を組んでつくった、背の高いらせん形の分子の模型",
    caption:
      "ワトソンとクリックの二重らせんの模型の複製（ベルリン医学史博物館）",
    credit: {
      via: "Wikimedia Commons",
      author: "Flocci Nivis",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:20251019_Replica_DNA_double_helix_model_Berlin_03.jpg",
    },
  },
  data: [
    [
      "フランシス・クリック",
      "1916年6月8日 イギリスのノーサンプトン生まれ、2004年7月28日没。受賞のときはケンブリッジの MRC 分子生物学研究所",
    ],
    [
      "ジェームズ・ワトソン",
      "1928年4月6日 アメリカのシカゴ生まれ、2025年11月6日没。受賞のときはハーバード大学",
    ],
    [
      "モーリス・ウィルキンス",
      "1916年12月15日 ニュージーランドのポンガロア生まれ、2004年10月5日没。受賞のときはロンドン大学（研究はキングス・カレッジ）",
    ],
    ["受賞", "1962年 ノーベル生理学・医学賞（3人で、3分の1ずつ）"],
    ["論文", "1953年4月25日、科学雑誌『ネイチャー』に発表"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "親から子へ、性質はどうやって伝わるのか。1944年、エイブリーは、遺伝の情報をになっているのがDNAという分子であることを示した。DNAは、糖と、リン酸と、4種類の「塩基」（A・T・G・C）からできている。1949年にはシャルガフが、どの生きもののDNAでも、AとTの量、GとCの量がほぼ同じであることを見つけていた。けれども、それらが立体としてどう組み合わさっているのか、そして、どうやって情報をコピーするのかは、わかっていなかった。",
      fig: "dna-parts",
    },
    {
      title: "どう考えたか",
      body: "ロンドンのキングス・カレッジでは、ウィルキンスとロザリンド・フランクリンが、DNAにX線を当てて、はね返り方から形をさぐっていた。その写真は、DNAが規則正しい「らせん」であることをしめしていた。いっぽうケンブリッジでは、1951年に出会ったワトソンとクリックが、模型を組み立てて形を考えていた。はじめにつくった3本ぐさりの模型は、まちがいだった。フランクリンのとった、とくにくっきりした写真が決め手になった。2本のくさりが逆向きにならび、たがいにからみあう。内がわでは、AはかならずTと、GはかならずCと向かい合って結びつく。そう考えると、シャルガフの見つけた量の関係も、きれいに説明できた。",
      fig: "dna-helix",
    },
    {
      title: "どう確かめられたか",
      body: "1953年4月25日、ワトソンとクリックの論文が『ネイチャー』にのった。同じ巻には、ウィルキンスたちの論文と、フランクリンたちの論文もならんでいる。X線の測定が、模型をささえる証拠だった。この形は、もう1つのなぞも解いた。2本のくさりがファスナーのように開くと、それぞれのくさりに、決まった相手の塩基がついていく。すると、もとと同じDNAが2つできる。論文には、「この対のつくり方は、遺伝物質のコピーのしくみを、ただちに思いつかせる」という内容の一文がある。",
      fig: "dna-copy",
    },
  ],
  stories: [
    {
      title: "ロザリンド・フランクリンの写真",
      body: "フランクリンは、学生のゴスリングといっしょに、DNAのX線写真をとった。なかでも「写真51」は、二重らせんの形をはっきりしめしていた。ウェルカム・サンガー研究所の解説は、1953年にウィルキンスがこの写真を、フランクリンの知らないうちにワトソンとクリックに見せたと書いている（本人が知っていたかどうかは、たしかではないとも書かれている）。フランクリンは1958年に、37歳で、がんのために亡くなった。ノーベル賞は亡くなった人には授けられないため、1962年の受賞者にフランクリンの名はなかった。ノーベル財団はいま、フランクリンのX線写真が、構造の解明にとって重要だったと説明している。",
      image: {
        src: "/media/nobel/dna-plaque.jpg",
        width: 1200,
        height: 1081,
        alt: "石の壁にはめこまれた丸い記念の板。「DNA X-RAY DIFFRACTION STUDIES 1953」の文字と、まわりにフランクリン、ゴスリング、ストークス、ウィルキンス、ウィルソンの名前",
        caption:
          "ロンドンのキングス・カレッジにある記念の板。DNAのX線の研究をした5人の名前がきざまれている",
        credit: {
          via: "Wikimedia Commons",
          author: "Ad Meskens",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          source:
            "https://commons.wikimedia.org/wiki/File:London_King%27s_College_DNA_Franklin_memorial_plaque.jpg",
        },
      },
    },
    {
      title: "出会って数分で",
      body: "ワトソンがケンブリッジに来たのは1951年9月。3週間後には、クリックと同じ部屋で仕事をしていた。ノーベル財団の解説によると、2人は出会って数分のうちに、DNAの形がどんなものかを言い合っていたという。その模型は、2年近くの仕事の結果だった。",
    },
    {
      title: "物理学者の1冊の本",
      body: "物理学者シュレーディンガーは、1943年の講義をもとに、1944年に『生命とは何か』という本を出した。本は10万部以上売れ、多くの物理学者を生物学にさそった。クリックは1953年8月、シュレーディンガーに手紙を書き、ワトソンも自分も、この本に影響を受けたと伝えている。クリックは戦争中、海軍のために機雷の研究をしていた。ウィルキンスも、もとは物理学者である。",
    },
    {
      title: "らせん階段のたとえ",
      body: "1962年の授賞式のスピーチは、DNAを「らせん階段」にたとえた。外がわの手すりが糖とリン酸、ふみ板が、対になった塩基。この階段には、一種のメッセージ、つまり遺伝の暗号が書きこまれている、とスピーチはのべている。",
    },
  ],
  impact: {
    lead: "二重らせんの発見は、生命科学のほとんどすべての分野に影響をあたえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "授賞式のことば（1962年）",
        value: "生命科学のほぼすべての分野に影響",
        note: "授賞式のスピーチは、生命科学のほとんどすべての分野がこの発見の大きな影響を受けたとのべ、病気に立ち向かう新しい可能性が見えてきた、と語っている。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1962年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1962/ceremony-speech/",
        },
      },
      {
        label: "ヒトゲノム計画へ",
        value: "1990年に始まる",
        note: "Science History Institute の人物伝によると、ワトソンは1988年から1992年までアメリカ国立衛生研究所のヒトゲノム研究センターをひきい、1990年に始まったヒトゲノム計画の最初の責任者をつとめた。",
        source: {
          label: "Science History Institute の人物伝",
          url: "https://www.sciencehistory.org/education/scientific-biographies/francis-crick-rosalind-franklin-james-watson-and-maurice-wilkins/",
        },
      },
    ],
    moneyNote:
      "この発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・DNAと遺伝情報）", href: "/learn/ko-rika" },
    {
      label: "利根川進（遺伝子が組みかわるしくみ）",
      href: "/learn/nobel/tonegawa",
    },
    { label: "山中伸弥（細胞の初期化）", href: "/learn/nobel/yamanaka" },
    { label: "レントゲン（X線を見つけた人）", href: "/learn/nobel/rontgen" },
    { label: "モーガン（遺伝子は染色体の上に）", href: "/learn/nobel/morgan" },
    {
      label: "トッド（DNA・RNAの部品ヌクレオチド）",
      href: "/learn/nobel/todd",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Francis Crick – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1962/crick/facts/",
    },
    {
      label: "NobelPrize.org「James Watson – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1962/watson/facts/",
    },
    {
      label: "NobelPrize.org「Maurice Wilkins – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1962/wilkins/facts/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1962年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1962/ceremony-speech/",
    },
    {
      label: "NobelPrize.org「Speed read」（1962年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1962/speedread/",
    },
    {
      label: "NobelPrize.org「Perspectives」（1962年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1962/perspectives/",
    },
    {
      label: "アメリカ国立ヒトゲノム研究所（NHGRI）「1953: DNA Double Helix」",
      url: "https://www.genome.gov/25520255/online-education-kit-1953-dna-double-helix",
    },
    {
      label:
        "NHGRI「2003: Fiftieth Anniversary of Watson and Crick's Description of the Double Helix」",
      url: "https://www.genome.gov/25520493/online-education-kit-2003-fiftieth-anniversary-of-watson-and-cricks-description-of-the-double-helix",
    },
    {
      label: "Science History Institute の人物伝",
      url: "https://www.sciencehistory.org/education/scientific-biographies/francis-crick-rosalind-franklin-james-watson-and-maurice-wilkins/",
    },
    {
      label: "yourgenome「Giants in genomics: Rosalind Franklin」",
      url: "https://yourgenome.org/theme/giants-in-genomics-rosalind-franklin",
    },
  ],
  checkedAt: "2026-12-04",
};

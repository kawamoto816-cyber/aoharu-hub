import type { NobelLaureate } from "../types";

// インスリンの発見：バンティングとマクラウド（1923年 生理学・医学賞、2分の1ずつ）。「世界の受賞者」。2人を1ページにまとめる。
// 事実は nobelprize.org（2人の facts と biographical、1923年の summary、授賞式のスピーチ）で確かめた（2026-12-04）。
// ベストは biographical のとおり「当時医学生で、バンティングの助手」、コリップは授賞式のスピーチのとおり「取り出し方を改良した」と書く。
//   コリップを「生化学者」とよぶこと、賞金を2人が分けたことは、読めたページにないので書かない。
// はじめて注射を受けた患者は、スピーチに「14歳の若者」とあるが、名前は出さず「若い患者」と書く。
// アイデアを思いついた日は読めたページにないので書かない。助かった人の数も書かない。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1923年を入れていないので、「賞金の重み」は出ない。

export const INSULIN: NobelLaureate = {
  id: "insulin",
  group: "world",
  name: "バンティングとマクラウド",
  reading: "ばんてぃんぐとまくらうど",
  nameEn: "Frederick G. Banting, John J.R. Macleod",
  year: 1923,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for the discovery of insulin",
  motivationJa: "インスリンの発見（2人の共同受賞）",
  living: false,
  hitokoto:
    "すい臓から、血液の中の糖をととのえる物質「インスリン」を取り出し、それまで助からなかった重い糖尿病の人たちに、薬として使えるようにした。",
  photo: {
    src: "/media/nobel/insulin.jpg",
    width: 1280,
    height: 991,
    alt: "部屋のいすにすわる、背広すがたの2人の男性の古い写真。右の人はめがねをかけている",
    caption: "ベスト（左）とバンティング（右）。1924年ごろ",
    credit: {
      via: "Wikimedia Commons（トロント大学のインスリン資料）",
      author: "作者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:C._H._Best_and_F._G._Banting_ca._1924_Insulin_P10103_0001.jpg",
    },
  },
  data: [
    [
      "フレデリック・バンティング",
      "1891年11月14日 カナダのアリストン生まれ、1941年2月21日 カナダのニューファンドランドで没。医師",
    ],
    [
      "ジョン・マクラウド",
      "1876年9月6日 イギリス・スコットランドのクルーニー生まれ、1935年3月16日 アバディーンで没。生理学の教授",
    ],
    ["受賞", "1923年 ノーベル生理学・医学賞（2人で、2分の1ずつ）"],
    ["受賞のときの所属", "2人ともカナダのトロント大学"],
    ["研究の始まり", "1921年5月、トロント大学のマクラウドの研究室で"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "糖尿病は、大昔から知られた病気で、尿に糖が出る。1889年、フォン・メーリングとミンコフスキーは、犬のすい臓をとると、糖尿病になることを示した。すい臓の中には、1869年にランゲルハンスが記した、細胞の小さなかたまり「ランゲルハンス島」がある。この島が、糖をととのえる物質を出しているのではないか、と考えられた。けれども、すい臓をすりつぶしてつくった液は、きき目がばらばらだったり、体に害があったりして、使えなかった。",
      fig: "insulin-sugar",
    },
    {
      title: "どう考えたか",
      body: "すい臓は、食べ物を消化する液（トリプシン）も出している。この消化液が、取り出そうとする物質をこわしてしまうのが問題だった。若い医師のバンティングは、ある論文を読んで考えた。すい臓の管をしばると、消化液をつくる細胞はこわれるが、島はのこる。そこから取り出せばよい。バンティングはこの考えを、トロント大学のマクラウド教授に話した。1921年5月、マクラウドの研究室で、当時医学生だったチャールズ・ベストを助手に、実験が始まった。",
      fig: "insulin-duct",
    },
    {
      title: "どう確かめられたか",
      body: "最初の、糖尿病の犬での実験は、うまくいった。コリップたちが取り出し方を改良し、1922年1月23日、トロントで、重い糖尿病の若い患者に、はじめてインスリンが注射された。1922年2月に発表されると、インスリンは世界中の国で使われるようになった。翌1923年、ノーベル賞が、バンティングとマクラウドの2人に授けられた。",
      fig: "insulin-timeline",
    },
  ],
  stories: [
    {
      title: "授賞式には来られなかった",
      body: "1923年12月10日の授賞式に、バンティングとマクラウドは出席できなかった。賞は、イギリスの公使にわたされ、2人に送られた。授賞式のスピーチは、とくにベストとコリップの名前をあげて、仲間たちの働きをたたえている。",
    },
    {
      title: "特許でお金をもうけなかった",
      body: "マクラウドの経歴ページによると、インスリンの取り出し方の特許は、イギリスの医学研究のための団体にゆずられ、発見した人たちは、まったくお金を受けとらなかった。",
    },
    {
      title: "インスリンは「なおす薬」ではない",
      body: "授賞式のスピーチは、「インスリンが糖尿病をなおせると思ってはいけない」とものべている。けれども、重い糖尿病を軽くし、ふたたび働けるようにする。とくに、それまでは助からなかった糖尿病による昏睡（意識がなくなること）から、多くの人をすくった。",
    },
    {
      title: "その後の2人",
      body: "バンティングは、トロント大学に新しくできた「バンティングとベスト」の名をつけた研究の席につき、1934年にナイトの称号を受けた。1941年、第二次世界大戦中の任務のとちゅう、ニューファンドランドで飛行機の事故にあい、亡くなった。マクラウドは、糖が体の中でどう使われるかを長く研究し、1928年にふるさとスコットランドのアバディーン大学へもどった。",
    },
  ],
  impact: {
    lead: "インスリンは、糖尿病の人たちの命と暮らしを大きく変えました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "世界中で使われた",
        value: "ほとんどすべての国で",
        note: "授賞式のスピーチ（1923年）は、インスリンがすでに、ほとんどすべての国で使われ、よい結果を出しているとのべている。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1923年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1923/ceremony-speech/",
        },
      },
      {
        label: "糖尿病による昏睡",
        value: "助かるようになった",
        note: "授賞式のスピーチは、インスリンのきき目がいちばんはっきりあらわれるのは、それまでかならず死にいたった糖尿病による昏睡だ、とのべている。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1923年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1923/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "インスリンの経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "中学理科（消化と吸収、血液のはたらき）",
      href: "/learn/chu-rika",
    },
    { label: "高校理科（生物・ホルモンと血糖）", href: "/learn/ko-rika" },
    { label: "フレミング（ペニシリンの発見）", href: "/learn/nobel/fleming" },
    { label: "パブロフ（消化のしくみ）", href: "/learn/nobel/pavlov" },
    {
      label: "ウサイ（下垂体のホルモンとインスリン）",
      href: "/learn/nobel/houssay",
    },
    { label: "ケンダル（副腎皮質のホルモン）", href: "/learn/nobel/kendall" },
    {
      label: "サンガー（インスリンの構造を明らかにした）",
      href: "/learn/nobel/sanger",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1923」",
      url: "https://www.nobelprize.org/prizes/medicine/1923/summary/",
    },
    {
      label: "NobelPrize.org「Frederick G. Banting – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1923/banting/facts/",
    },
    {
      label: "NobelPrize.org「Frederick G. Banting – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1923/banting/biographical/",
    },
    {
      label: "NobelPrize.org「John Macleod – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1923/macleod/facts/",
    },
    {
      label: "NobelPrize.org「John Macleod – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1923/macleod/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1923年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1923/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-04",
};

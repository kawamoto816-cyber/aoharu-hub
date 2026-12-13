import type { NobelLaureate } from "../types";

// 江崎玲於奈（1973年 物理学賞。ジェーバーと賞の半分を分け、取り分は4分の1。のこり半分はジョセフソン）。
// 事実は nobelprize.org（facts・プレスリリース）と国際科学技術財団（日本国際賞 1998年）の受賞者ページで確かめた（2026-12-04）。
// ノーベル財団の facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// トンネルダイオードの速さ・売上などの数字は今回読んだページにないので書かない。写真は Darklanlan（CC BY 4.0）。

export const ESAKI: NobelLaureate = {
  id: "esaki",
  name: "江崎玲於奈",
  reading: "えさき れおな",
  nameEn: "Leo Esaki",
  year: 1973,
  field: "physics",
  share: 0.25,
  motivationEn:
    "for their experimental discoveries regarding tunneling phenomena in semiconductors and superconductors, respectively",
  motivationJa:
    "半導体と超伝導体のトンネル効果についての実験による発見（江崎は半導体。ジェーバーと賞の半分を分けた）",
  living: true,
  hitokoto:
    "電子が「かべ」をすりぬけるトンネル効果を、半導体の中で実験で確かめた人。そこから、トンネルダイオード（エサキダイオード）という部品が生まれた。",
  data: [
    ["生まれ", "1925年3月12日、大阪"],
    [
      "受賞",
      "1973年 ノーベル物理学賞（賞の半分をジェーバーと分け、のこり半分はジョセフソン）",
    ],
    ["受賞のときの所属", "IBM トーマス・J・ワトソン研究所（アメリカ）"],
    ["大学", "1947年 東京大学理学部物理学科を卒業。1959年 東京大学で博士号"],
    [
      "研究の場所",
      "1947年 神戸工業、1956年 東京通信工業（いまのソニー）、1960年から IBM",
    ],
    ["受賞につながった論文", "1958年。ソニーの研究所での仕事"],
    ["そののち", "1992年から筑波大学の学長"],
    [
      "そのほかの賞",
      "1959年 仁科記念賞、1965年 日本学士院賞、1974年 文化勲章、1991年 IEEE 栄誉賞、1998年 日本国際賞",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ボールは、かべより高く上がる力がなければ、かべのむこうへ行けない。ところが、電子のようなとても小さな粒子は波としてもふるまい、こえられないはずのかべを、すりぬけることがある。これを「トンネル効果」という。1928年には、原子核から粒子がとび出す現象（アルファ崩壊）がこの考えで説明されていた。では、固体の中でも同じことが起きるのか。それが問いだった。",
      fig: "esaki-wall",
    },
    {
      title: "どう考えたか",
      body: "江崎は、ソニーの研究所で半導体を調べていた。半導体の中にごくうすい「かべ」ができるようにすると、電子がそこをすりぬけるはずだ。1958年の論文で、江崎は半導体の中の新しいトンネル効果を実験で示した。この現象を使った部品が、トンネルダイオード（エサキダイオード）である。",
      fig: "esaki-diode",
    },
    {
      title: "どう確かめられたか",
      body: "江崎の発見のあと、1960年にジェーバーが超伝導体でトンネル効果を実験で示し、1962年にジョセフソンが超伝導体のあいだを流れる電流を理論で予言した。1973年のノーベル物理学賞は、半分を江崎とジェーバーが分け、のこり半分をジョセフソンが受けた。",
      fig: "esaki-three",
    },
  ],
  stories: [
    {
      title: "会社の研究所から生まれた発見",
      body: "受賞につながった1958年の論文は、大学ではなく、会社（ソニー）の研究所での仕事だった。江崎は1947年に大学を出て神戸工業に入り、1956年に東京通信工業（いまのソニー）へ移っている。",
      image: {
        src: "/media/nobel/esaki-diode.jpg",
        width: 1000,
        height: 1000,
        alt: "白い台の上に、細い線のついた小さな部品がならぶ。「SONY ESAKI DIODE」と書かれた紙の入れものがある",
        caption:
          "ソニーのエサキダイオード（電気通信大学 UECコミュニケーションミュージアムの展示）",
        credit: {
          via: "Wikimedia Commons",
          author: "Darklanlan",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source: "https://commons.wikimedia.org/wiki/File:Esaki_Diodes.jpg",
        },
      },
    },
    {
      title: "博士号より先に発見",
      body: "ノーベル財団によると、江崎が東京大学で博士号をとったのは1959年。受賞につながった論文は、その前の年の1958年に出ている。",
    },
    {
      title: "もう1つの大きな仕事「超格子」",
      body: "1960年に IBM へ移ったあと、江崎は、ちがう半導体をうすく重ねて人工の結晶をつくる「超格子」を考えた。1998年の日本国際賞の受賞理由は「人工超格子結晶概念の創出と実現による新機能材料の発展への貢献」である。",
    },
  ],
  impact: {
    lead: "トンネル効果の研究は、電子部品の世界にひろがりました。ノーベル財団は、3人の発見から生まれたものとして、次の部品を挙げています。",
    items: [
      {
        label: "生まれた部品",
        value: "トンネルダイオードなど",
        note: "ノーベル財団のプレスリリースは、トンネルダイオード、トンネル効果を使った検出器やトランジスタ、ある種の半導体レーザーを挙げている。",
        source: {
          label: "NobelPrize.org 1973年物理学賞 Press release",
          url: "https://www.nobelprize.org/prizes/physics/1973/press-release/",
        },
      },
      {
        label: "次の研究へ",
        value: "人工超格子",
        note: "国際科学技術財団は、江崎の人工超格子が新しい機能をもつ材料の発展に貢献したとして、1998年の日本国際賞をおくった。",
        source: {
          label: "国際科学技術財団「日本国際賞 1998年 江崎玲於奈博士」",
          url: "https://www.japanprize.jp/prize_prof_1998_esaki.html",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アルフョーロフ、クレーマー、キルビー（半導体と集積回路）", href: "/learn/nobel/alferov" },
    { label: "ビーニッヒ、ローラー（トンネル効果で原子を見る顕微鏡）", href: "/learn/nobel/binnig" },
    { label: "中学理科（電流と電子）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電子と原子）", href: "/learn/ko-rika" },
    {
      label: "ショックレー（半導体とトランジスタ）",
      href: "/learn/nobel/shockley",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Leo Esaki – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1973/esaki/facts/",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Physics 1973 – Press release」",
      url: "https://www.nobelprize.org/prizes/physics/1973/press-release/",
    },
    {
      label: "国際科学技術財団「日本国際賞 1998年 江崎玲於奈博士」",
      url: "https://www.japanprize.jp/prize_prof_1998_esaki.html",
    },
  ],
  checkedAt: "2026-12-04",
};

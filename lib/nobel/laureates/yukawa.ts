import type { NobelLaureate } from "../types";

// 湯川秀樹（1949年 物理学賞）。事実は nobelprize.org・京都大学・大阪大学の公式ページで確かめた（2026-12-03）。
// 12/4：ビジュアル解説（自作の図3点、写真3点）と「世の中へのひろがり」を追加。J-PARC の事実は KEK のパンフレットとリーフレットで確かめた。
// 経済効果の金額は公表資料が見つからなかったので書かない（moneyNote）。写真は Wikimedia Commons（PD／CC BY-SA 4.0、クレジットつき）。

export const YUKAWA: NobelLaureate = {
  id: "yukawa",
  name: "湯川秀樹",
  reading: "ゆかわ ひでき",
  nameEn: "Hideki Yukawa",
  year: 1949,
  field: "physics",
  share: 1,
  motivationEn:
    "for his prediction of the existence of mesons on the basis of theoretical work on nuclear forces",
  motivationJa:
    "核力についての理論の研究から、中間子が存在することを予言した功績",
  living: false,
  hitokoto:
    "原子核をまとめている力の正体を考え、まだだれも見たことのない粒子があるはずだと、理論の上から予言した人。日本人ではじめてノーベル賞を受けた。",
  photo: {
    src: "/media/nobel/yukawa.jpg",
    width: 800,
    height: 1120,
    alt: "丸いめがねをかけた湯川秀樹の白黒の肖像写真",
    caption: "湯川秀樹（1949年、ノーベル財団の写真）",
    credit: {
      via: "Wikimedia Commons",
      author: "Nobel Foundation archive",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Yukawa.jpg",
    },
  },
  data: [
    ["生まれ", "1907年1月23日、東京"],
    ["亡くなった日", "1981年9月8日、京都"],
    ["受賞", "1949年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "コロンビア大学（ニューヨーク）、京都大学"],
    ["大学", "1929年 京都帝国大学を卒業"],
    [
      "研究の場所",
      "1932〜1939年 京都帝国大学の講師、大阪帝国大学の講師・助教授。1939年から京都帝国大学の教授",
    ],
    [
      "中間子論",
      "1934年に発表。論文「On the Interaction of Elementary Particles. I.」は1935年に日本数学物理学会の論文誌（Proc. Phys.-Math. Soc. Japan）に掲載",
    ],
    ["そのほかの賞", "1940年 帝国学士院恩賜賞、1943年 文化勲章"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子の中心にある原子核は、陽子と中性子がぎゅっと集まってできている。プラスの電気をもつ陽子どうしは反発するのに、なぜ原子核はばらばらにならないのか。それを引き止めている強い力（核力）が何なのかは、わかっていなかった。",
      fig: "yukawa-question",
    },
    {
      title: "どう考えたか",
      body: "湯川は、核力についての理論を組み立て、核力にかかわる新しい粒子があるはずだと考えた。その重さは電子の約200倍になると予言し、この粒子を「中間子（メソン）」とよんだ。",
      fig: "yukawa-meson",
    },
    {
      title: "どう確かめられたか",
      body: "1937年、宇宙から降ってくる粒子（宇宙線）の観測で、そのくらいの重さの粒子の手がかりが見つかった。その後の研究で中間子には2種類あることがわかり、ノーベル委員会は授賞の演説で、湯川の考えの見事な裏づけだと述べた。",
      fig: "yukawa-cosmic",
    },
  ],
  stories: [
    {
      title: "日本人ではじめてのノーベル賞",
      body: "1949年、日本人として初めてノーベル賞を受けた。京都大学は、湯川からはじまって、ゆかりの受賞者が13人になったと紹介している（2025年の時点）。",
      image: {
        src: "/media/nobel/yukawa-blackboard.jpg",
        width: 800,
        height: 602,
        alt: "黒板の前に立ち、チョークで書いた式を指さす湯川秀樹。黒板には英語で「wave equation for mesons」と書かれている",
        caption:
          "1949年、コロンビア大学の黒板の前で。黒板の字は「中間子の波動方程式」",
        credit: {
          via: "Wikimedia Commons",
          author: "撮影者不明",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:Hideki_Yukawa_1949c.jpg",
        },
      },
    },
    {
      title: "発表は1934年、論文の掲載は1935年",
      body: "中間子論の年は、資料によって1934年とも1935年とも書かれる。理論を発表したのが1934年、論文が学会誌にのったのが1935年。どちらも正しく、何の年かを言い分けると話が正確になる。",
    },
    {
      title: "大阪で考え、京都の教授へ",
      body: "中間子論を出したのは、大阪帝国大学にいたころ。1938年に大阪帝国大学で博士の学位を受け、1939年5月、前の年に急に亡くなった恩師の後任として、京都帝国大学に移った。大阪大学には今も湯川記念室がある。",
    },
    {
      title: "授賞の演説の「まだ」",
      body: "授賞の演説は、湯川の考えが原子核や宇宙線の研究を大きく進めたとほめる一方で、核力を数の上でぴったり説明するところまでは、まだ届いていないとも述べていた。ノーベル賞は「完成」ではなく「道を開いた」ことにも贈られる。",
    },
  ],
  impact: {
    lead: "中間子論は、すぐに商品になる発明ではなく、物質のしくみを知るための理論です。いまは、中間子そのものを大量に作って調べる研究施設が動いています。",
    items: [
      {
        label: "中間子を作る施設",
        value: "J-PARC ハドロン実験施設（茨城県東海村）",
        note: "加速した陽子のビームを金の標的にあて、π中間子やK中間子などのビームを作って実験している。施設のパンフレットは、核子を結びつける引力をπ中間子のやりとりで説明したのが湯川だと紹介している。",
        source: {
          label: "KEK「ハドロン実験施設」パンフレット",
          url: "https://www2.kek.jp/proffice/Pamphlets/IPNS/HD_brochure.pdf",
        },
      },
      {
        label: "使った人の数",
        value: "のべ21万人日（J-PARC 全体）",
        note: "J-PARC は日本原子力研究開発機構と高エネルギー加速器研究機構の共同の施設。利用者の約半数は海外から。ハドロン実験施設だけの数ではない。",
        source: {
          label: "J-PARC リーフレット（2023年改訂）",
          url: "https://www2.kek.jp/proffice/Pamphlets/J-PARC/J-PARCleaflet_20230810.pdf",
        },
      },
    ],
    moneyNote:
      "中間子論の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されている数字だけをのせています。",
    image: {
      src: "/media/nobel/yukawa-jparc.jpg",
      width: 1280,
      height: 960,
      alt: "大きな建物の中に、色のついたコンクリートのブロックが山のように積まれた実験ホール",
      caption: "J-PARC ハドロン実験施設のホール（2016年の施設公開）",
      credit: {
        via: "Wikimedia Commons",
        author: "Kestrel",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:J-PARC_Hadron_Experimental_Facility_1.jpg",
      },
    },
  },
  related: [
    { label: "中学理科（原子・イオン）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
    {
      label: "北川進（湯川の本で「無用の用」を知った化学者）",
      href: "/learn/nobel/kitagawa",
    },
    {
      label: "パウエル（予言した中間子を見つけた）",
      href: "/learn/nobel/powell",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Hideki Yukawa – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1949/yukawa/facts/",
    },
    {
      label: "NobelPrize.org「Hideki Yukawa – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1949/yukawa/biographical/",
    },
    {
      label:
        "NobelPrize.org「Nobel Prize in Physics 1949 – Presentation Speech」",
      url: "https://www.nobelprize.org/prizes/physics/1949/ceremony-speech/",
    },
    {
      label: "京都大学 広報誌『紅萠』巻頭特集「京都大学と量子力学」",
      url: "https://www.kyoto-u.ac.jp/kurenai/202509/tokushu/",
    },
    {
      label: "KyotoU Channel「Kyoto University's Nobel Prizes 1949-2025」",
      url: "https://www.channel.pr.kyoto-u.ac.jp/feature/40",
    },
    {
      label: "大阪大学 大学院理学研究科・理学部 湯川記念室「PHOTO GALLERY」",
      url: "https://www-yukawa.phys.sci.osaka-u.ac.jp/?p=91",
    },
    {
      label: "KEK「ハドロン実験施設」パンフレット（2019年）",
      url: "https://www2.kek.jp/proffice/Pamphlets/IPNS/HD_brochure.pdf",
    },
    {
      label: "J-PARC リーフレット（2023年改訂）",
      url: "https://www2.kek.jp/proffice/Pamphlets/J-PARC/J-PARCleaflet_20230810.pdf",
    },
  ],
  checkedAt: "2026-12-04",
};

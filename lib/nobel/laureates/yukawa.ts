import type { NobelLaureate } from "../types";

// 湯川秀樹（1949年 物理学賞）。事実は nobelprize.org・京都大学・大阪大学の公式ページで確かめた（2026-12-03）。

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
    },
    {
      title: "どう考えたか",
      body: "湯川は、核力についての理論を組み立て、核力にかかわる新しい粒子があるはずだと考えた。その重さは電子の約200倍になると予言し、この粒子を「中間子（メソン）」とよんだ。",
    },
    {
      title: "どう確かめられたか",
      body: "1937年、宇宙から降ってくる粒子（宇宙線）の観測で、そのくらいの重さの粒子の手がかりが見つかった。その後の研究で中間子には2種類あることがわかり、ノーベル委員会は授賞の演説で、湯川の考えの見事な裏づけだと述べた。",
    },
  ],
  stories: [
    {
      title: "日本人ではじめてのノーベル賞",
      body: "1949年、日本人として初めてノーベル賞を受けた。京都大学は、湯川からはじまって、ゆかりの受賞者が13人になったと紹介している（2025年の時点）。",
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
  related: [
    { label: "中学理科（原子・イオン）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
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
  ],
  checkedAt: "2026-12-03",
};

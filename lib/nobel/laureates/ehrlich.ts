import type { NobelLaureate } from "../types";

// エールリヒ（1908年 生理学・医学賞、メチニコフと2人で等分）。「世界の受賞者」。
// 事実は nobelprize.org（biographical、1908年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。facts のページは読めなかった。
// 受賞のときの所属・亡くなった場所は読めたページにないので書かない（1899年からフランクフルトの研究所の所長、とだけ書く）。
// 側鎖説は名前だけで説明がないので書かない。606号の薬を確かめた助手は、ページの表記どおり「北里の弟子の秦（Hata）」と書き、名（佐八郎）は書かない。
// 「魔法の弾丸」は biographical にある言い方。授賞式に出たかは書かない。

export const EHRLICH: NobelLaureate = {
  id: "ehrlich",
  group: "world",
  name: "エールリヒ",
  reading: "えーるりひ",
  nameEn: "Paul Ehrlich",
  year: 1908,
  field: "medicine",
  share: 0.5,
  motivationEn: "in recognition of their work on immunity",
  motivationJa:
    "免疫についての研究をたたえて（ロシア出身のメチニコフと2人で受賞）",
  living: false,
  hitokoto:
    "色素で細胞や細菌を染め分ける研究から出発し、血清の強さをはかる「ものさし」をつくり、病原体だけをねらう薬「魔法の弾丸」をめざした人。",
  photo: {
    src: "/media/nobel/ehrlich.jpg",
    width: 674,
    height: 900,
    alt: "丸いめがねをかけ、白いひげのある男性の白黒の肖像",
    caption: "エールリヒ（1915年の肖像）",
    credit: {
      via: "Wikimedia Commons",
      author: "Harris & Ewing",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Paul_Ehrlich_1915.jpg",
    },
  },
  data: [
    ["生まれ", "1854年3月14日、ドイツのシュトレーレン"],
    ["亡くなった日", "1915年8月20日"],
    ["受賞", "1908年 ノーベル生理学・医学賞（メチニコフと2人で受賞）"],
    [
      "学び",
      "ブレスラウ、シュトラスブルク、フライブルク、ライプツィヒの大学。1878年 医学博士（動物の組織を染める研究）",
    ],
    [
      "しごと",
      "1890年 コッホの伝染病研究所の助手、1896年 血清を調べる研究所の所長、1899年 フランクフルトの実験治療研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体はどうやって病気の原因とたたかうのか。そして、病気を治す血清（ベーリングの抗ジフテリア血清など）は、1本ごとに強さがちがうかもしれない。強さをくらべる「ものさし」がなかった。",
      fig: "ehrlich-stain",
    },
    {
      title: "どう考えたか",
      body: "エールリヒは、若いころから色素で細胞や細菌を染め分ける研究をしていた。1882年には、コッホが見つけた結核菌の染め方を発表した。コッホの研究所に入ると、抗ジフテリア血清がもつ抗毒素の量をはかる基準をつくり、「単位」でそろえた。この方法が、のちの血清の標準化のもとになった。",
      fig: "ehrlich-unit",
    },
    {
      title: "どう確かめられたか",
      body: "1908年、体の細胞が病原菌を食べるしくみを調べたメチニコフとともに、免疫の研究でノーベル賞を受けた。授賞式のスピーチは、細菌そのものをこわす免疫と、細菌が出す毒にはたらく免疫を分けて説明し、後者の例として抗ジフテリア血清をあげ、「抗体」ができると説明している。",
      fig: "ehrlich-two",
    },
  ],
  stories: [
    {
      title: "魔法の弾丸",
      body: "エールリヒは、病原体だけにまっすぐ向かう薬を「魔法の弾丸」とよんだ。体をこわさずに、病気の原因だけをたたく薬のことだ。",
    },
    {
      title: "606番目の薬",
      body: "梅毒の病原体が見つかると、エールリヒは、効き目がないとして1907年にいったん捨てられていたヒ素の薬（606番目の薬）に目をつけた。北里の弟子の秦（Hata）が、ウサギでこの薬がよく効くことを確かめた。エールリヒはこの薬を「サルバルサン」と名づけた。",
    },
    {
      title: "日本人の助手たち",
      body: "ノーベル財団の経歴ページには、トリパンレッドという色素の効き目を示した日本人の助手・志賀（Shiga）の名前も出てくる。",
    },
    {
      title: "グラム染色のもと",
      body: "経歴ページによると、エールリヒが発表した結核菌の染め方は、のちの染め方（チール・ネールゼン法）のもとになり、細菌を2つに分ける有名な「グラム染色」も、そこから生まれた。",
    },
  ],
  impact: {
    lead: "血清の「ものさし」と、病原体をねらう薬という考えは、いまの医療にもつながっています。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "血清の標準化",
        value: "抗毒素を「単位」でそろえる",
        note: "抗ジフテリア血清の抗毒素の量をはかる基準をつくり、この方法がのちの血清の標準化のもとになった。",
        source: {
          label: "NobelPrize.org「Paul Ehrlich – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1908/ehrlich/biographical/",
        },
      },
      {
        label: "病原体をねらう薬",
        value: "サルバルサン（606号）",
        note: "梅毒によく効くことがウサギの実験で確かめられ、のちに914番目の「ネオサルバルサン」も作られた。",
        source: {
          label: "NobelPrize.org「Paul Ehrlich – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1908/ehrlich/biographical/",
        },
      },
    ],
    moneyNote:
      "免疫学や化学療法の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物のはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
    { label: "コッホ（結核菌の発見）", href: "/learn/nobel/koch" },
    { label: "フレミング（ペニシリンの発見）", href: "/learn/nobel/fleming" },
    { label: "ボルデ（抗体と補体）", href: "/learn/nobel/bordet" },
    { label: "カラー（フランクフルトで）", href: "/learn/nobel/karrer" },
    { label: "ドーマク（サルファ剤）", href: "/learn/nobel/domagk" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1908」",
      url: "https://www.nobelprize.org/prizes/medicine/1908/summary/",
    },
    {
      label: "NobelPrize.org「Paul Ehrlich – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1908/ehrlich/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1908年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1908/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

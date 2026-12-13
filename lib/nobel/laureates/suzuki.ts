import type { NobelLaureate } from "../types";

// 鈴木章（2010年 化学賞。ヘック、根岸英一と3人で受賞、取り分は3分の1）。
// 事実は nobelprize.org（facts・図解「Illustrated information」）で確かめた（2026-12-04）。プレスリリースは読み込めなかった。
// ノーベル財団の facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 作物をカビから守る薬の名前は図解に書かれていないので書かない。図は根岸英一のページでも使えるように「coupling-」とした。

export const SUZUKI: NobelLaureate = {
  id: "suzuki",
  name: "鈴木章",
  reading: "すずき あきら",
  nameEn: "Akira Suzuki",
  year: 2010,
  field: "chemistry",
  share: 1 / 3,
  motivationEn: "for palladium-catalyzed cross couplings in organic synthesis",
  motivationJa:
    "有機合成におけるパラジウム触媒クロスカップリング（ヘック、根岸英一と3人で受賞）",
  living: true,
  hitokoto:
    "炭素と炭素をつなぐ反応に、ホウ素を使う方法を開発した人。薬や、作物を守る薬、うすい画面の材料づくりに広く使われている。",
  data: [
    ["生まれ", "1930年9月12日、むかわ"],
    ["受賞", "2010年 ノーベル化学賞（ヘック、根岸英一と3人で、3分の1ずつ）"],
    ["受賞のときの所属", "北海道大学（札幌）"],
    ["大学", "1959年 北海道大学で博士号"],
    ["受賞のときの肩書", "名誉教授"],
    ["開発した反応", "1979年、ホウ素を使う方法を始める（鈴木反応）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "薬やプラスチックなど、私たちのまわりの多くのものは、炭素原子がつながった骨組みをもっている。新しい分子をつくるには、炭素と炭素をねらったとおりにつなぎたい。ところが、炭素はもともと安定した元素で、炭素原子どうしはなかなか反応しない。",
      fig: "coupling-meet",
    },
    {
      title: "どう考えたか",
      body: "かぎは、パラジウムという金属だった。2つの炭素原子をパラジウム原子の上で出会わせると、たがいに近づいて反応が始まる。パラジウムは反応を速めるが、できあがったものの一部にはならない。ヘックが1960年代の末にパラジウムの研究を始め、1977年に根岸英一が亜鉛を使う方法を開発した。そして1979年、鈴木はホウ素を使いはじめた。ノーベル財団は、ホウ素を「いちばんおだやか」で、亜鉛よりも毒性が低いと説明している。",
      fig: "coupling-three",
    },
    {
      title: "どう確かめられたか",
      body: "この反応は、世界中の研究室と工場で使われるようになった。ノーベル財団によると、パラジウムを使ったクロスカップリングは、製薬会社で行われる反応のおよそ4分の1で使われている。鈴木の反応は、作物をカビから守る薬を、何千トンという量でつくるのにも使われている。",
      fig: "coupling-use",
    },
  ],
  stories: [
    {
      title: "炭素は出会いにくい",
      body: "ノーベル財団は、パラジウムのはたらきを「炭素原子がパラジウム原子の上で出会う」と説明している。近くに来ることで、ふだんは起きにくい反応がスタートする。",
    },
    {
      title: "うすい画面と太陽電池",
      body: "鈴木の反応は、研究の世界でも広く使われている。ノーベル財団は、ドイツの研究者が、とてもうすい有機ELディスプレイのための光る高分子をつくった例や、スウェーデンの研究者が、光をとらえる分子をつくって平らな太陽電池をめざしている例を挙げている。",
    },
    {
      title: "薬のきかない菌にむけて",
      body: "ノーベル財団は、抗生物質バンコマイシンをつくりかえて、薬のききにくい菌（MRSA）にもきくものをめざす研究にも、鈴木の反応が使われていると紹介している。",
    },
  ],
  impact: {
    lead: "この反応は、研究室だけでなく工場でも使われています。ノーベル財団は、使われている場面を具体的に挙げています。",
    items: [
      {
        label: "薬づくり",
        value: "製薬会社の反応の約4分の1",
        note: "パラジウムを使ったクロスカップリング（3人の反応をあわせたもの）は、製薬会社で行われる反応のおよそ4分の1で使われているとされる。",
        source: {
          label: "NobelPrize.org 2010年化学賞 Illustrated information",
          url: "https://nobelprize.org/prizes/chemistry/2010/illustrated-information",
        },
      },
      {
        label: "農業",
        value: "何千トンの規模",
        note: "鈴木の反応は、作物をカビから守る薬を、何千トンという量で工業的につくるのに使われている。",
        source: {
          label: "NobelPrize.org 2010年化学賞 Illustrated information",
          url: "https://nobelprize.org/prizes/chemistry/2010/illustrated-information",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "リチャード・ヘック（同じ年に受賞）", href: "/learn/nobel/heck" },
    { label: "中学理科（化学変化と原子・分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・有機化合物と触媒）", href: "/learn/ko-rika" },
    { label: "根岸英一（いっしょに受賞）", href: "/learn/nobel/negishi" },
    { label: "野依良治（触媒の研究で化学賞）", href: "/learn/nobel/noyori" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Akira Suzuki – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2010/suzuki/facts/",
    },
    {
      label: "NobelPrize.org「2010年化学賞 Illustrated information」",
      url: "https://nobelprize.org/prizes/chemistry/2010/illustrated-information",
    },
  ],
  checkedAt: "2026-12-04",
};

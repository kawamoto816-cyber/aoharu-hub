import type { NobelLaureate } from "../types";

// マリー・キュリー（1903年 物理学賞。ベクレルが2分の1、ピエールとマリーが4分の1ずつ。1911年には化学賞を単独で受賞）。
// 「世界の受賞者」の1人目。ページは1903年の物理学賞を主にして、1911年の化学賞は本文で書く。
// 事実は nobelprize.org（facts 1903・1911、1903年の summary、Women who changed science）、アメリカ物理学協会（AIP）の展示、PSL大学の展示、キュリー研究所のページで確かめた（2026-12-04）。
// 資料でくいちがうもの：車の台数（PSL は約20台、キュリー研究所は18台）→ 両方を書く。亡くなった病名（ノーベル財団は再生不良性貧血、キュリー研究所は悪性貧血）→ 病名は書かず「貧血」とする。
// 0.1グラムの塩化ラジウムをとり出した年、ピッチブレンドの全体の量、イレーヌの受賞の年は、読めた資料に数字がないので書かない。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1903年を入れていないので、「賞金の重み」は出ない。

export const CURIE: NobelLaureate = {
  id: "curie",
  group: "world",
  name: "マリー・キュリー",
  reading: "まりー・きゅりー",
  nameEn: "Marie Curie, née Skłodowska",
  year: 1903,
  field: "physics",
  share: 0.25,
  motivationEn:
    "in recognition of the extraordinary services they have rendered by their joint researches on the radiation phenomena discovered by Professor Henri Becquerel",
  motivationJa:
    "ベクレルが見つけた放射の現象についての、ピエールとの共同研究（ベクレルが半分、キュリー夫妻が4分の1ずつ）",
  living: false,
  hitokoto:
    "目に見えない「放射線」を出す力を、こつこつ測ってしらべ、新しい元素ポロニウムとラジウムを見つけた人。物理学賞と化学賞、2つの分野でノーベル賞を受けた。",
  photo: {
    src: "/media/nobel/curie.jpg",
    width: 1200,
    height: 888,
    alt: "実験室で、測定の装置の前にすわるマリー・キュリーと、そのとなりに立つピエール・キュリーの白黒写真",
    caption:
      "実験室のピエールとマリー・キュリー。放射線を測る装置を前にしている",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Pierre_and_Marie_Curie.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1867年11月7日、ワルシャワ（当時はロシア帝国、いまのポーランド）",
    ],
    ["亡くなった日", "1934年7月4日、フランスのサランシュ"],
    [
      "受賞",
      "1903年 ノーベル物理学賞（4分の1）、1911年 ノーベル化学賞（単独）",
    ],
    ["1911年の受賞のときの所属", "ソルボンヌ大学（パリ）"],
    [
      "学び",
      "1891年の秋、パリのソルボンヌ大学に入学。1893年に物理、1894年に数学の学位。1903年に博士号",
    ],
    [
      "そのあと",
      "1895年 ピエール・キュリーと結婚。1906年 ピエールが亡くなり、その講義を引きつぐ。1908年 ソルボンヌ大学で初めての女性の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1896年、フランスのベクレルは、ウランの塩が、ひとりでに目に見えない線を出していることを見つけた。引き出しにしまっておいただけで、写真の乾板に跡がつく。光も当てていないのに、なぜ線が出るのか。ほかの物質も出すのか。その強さは、何で決まるのか。まだだれにもわかっていなかった。",
      fig: "curie-rays",
    },
    {
      title: "どう考えたか",
      body: "マリーは、たくさんの物質や鉱石を1つずつ測って、線の強さをくらべていった。すると、おかしなことに気づく。ウランをふくむ鉱石「ピッチブレンド」が、ウランそのものより、ずっと強い線を出していたのだ。それなら、この鉱石の中には、まだ知られていない、もっと強い線を出す元素がかくれているのではないか。夫のピエールは、自分の結晶の研究をわきに置いて、マリーの研究にくわわった。マリーは、線を出すこの性質を「放射能」とよんだ。ノーベル財団は、線が分子のならび方ではなく原子そのものの中から出ている、という考えが重要だったと説明している。",
      fig: "curie-ore",
    },
    {
      title: "どう確かめられたか",
      body: "2人は、鉱石を何度も何度も分けていき、「キュリーの電位計」で、線がいちばん強い部分をさがした。1898年7月、新しい元素を見つけたと発表し、マリーの生まれた国ポーランドにちなんで「ポロニウム」と名づけた。同じ年の12月には、2つ目の元素「ラジウム」を発表した。けれども、元素があると認めてもらうには、じっさいに取り出して見せなければならない。マリーは大量の鉱石と3年あまり格闘し、10分の1グラムの純粋な塩化ラジウムを取り出した。1910年には金属のラジウムをつくり、新しい元素の存在を、うたがいのないものにした。",
      fig: "curie-timeline",
    },
  ],
  stories: [
    {
      title: "雨もりのする小屋で",
      body: "アメリカ物理学協会の展示によると、2人の実験室は、学校の中庭のむこうにある、使われなくなった小屋だった。設備も風通しも悪く、雨もふせげなかった。マリーはこの小屋を「みじめな古い小屋」とよんでいる。",
    },
    {
      title: "1トンの鉱石",
      body: "ラジウムは、鉱石の中にほんのわずかしかふくまれていない。取り出すには、とても大量のピッチブレンドが必要だった。アメリカ物理学協会の展示によると、そのうちの1トンは、オーストリア政府から2人におくられたものだった。",
      image: {
        src: "/media/nobel/curie-pitchblende.jpg",
        width: 1200,
        height: 900,
        alt: "黒っぽい小さなつぶが、ぶどうのふさのようにびっしり集まった鉱石の表面",
        caption:
          "ピッチブレンド（ウランをふくむ鉱石）。ドイツのザクセン地方でとれたもの",
        credit: {
          via: "Wikimedia Commons",
          author: "Geomartin",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
          source:
            "https://commons.wikimedia.org/wiki/File:Pitchblende_schlema-alberoda.JPG",
        },
      },
    },
    {
      title: "はじめは名前がなかった",
      body: "ノーベル財団によると、1903年の物理学賞について、フランスの学者たちがはじめに推薦したのは、ベクレルとピエールの2人だけだった。ピエールが、マリーもいっしょに受けるべきだと強く求めた。こうしてマリーは、ノーベル賞を受けた最初の女性になった。",
    },
    {
      title: "2つの分野でノーベル賞",
      body: "1911年、マリーは、ラジウムとポロニウムの発見などによって、こんどは化学賞を1人で受けた。ノーベル財団は、2つの科学の分野でノーベル賞を受けたのは、いまもマリーだけだと書いている。",
    },
    {
      title: "戦場を走ったX線の車",
      body: "第一次世界大戦のとき、マリーは、X線の装置をのせた車を用意して、前線の近くでけが人の体の中の破片をさがせるようにした。車は「プチ・キュリー（小さなキュリー）」とよばれた。台数は、PSL大学の展示では約20台、キュリー研究所のページでは18台と書かれている。",
    },
  ],
  impact: {
    lead: "放射能の研究は、原子の見方を変え、医療にも使われるようになりました。資料に書かれている、公表された事実だけをのせます。",
    items: [
      {
        label: "医療へ",
        value: "腫瘍の治療",
        note: "ノーベル財団は、放射性の化合物が、科学の実験と医療の両方で大切な放射線のもとになり、医療では腫瘍の治療に使われている、と書いている。",
        source: {
          label: "NobelPrize.org「Marie Curie – Facts」（1911年 化学賞）",
          url: "https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/facts/",
        },
      },
      {
        label: "戦場のX線",
        value: "100万人のけが人",
        note: "PSL大学の展示は、マリーたちの放射線の診断の活動によって、前線の近くで100万人のけがをした兵士の治療ができた、と書いている。",
        source: {
          label: "PSL大学 展示「Marie Curie 1867-1934」",
          url: "https://explore.psl.eu/en/discover/virtual-exhibits/marie-curie-1867-1934/trials-tribulations-and-consecration-1906-1919",
        },
      },
      {
        label: "ラジウムの「ものさし」",
        value: "1913年、1グラムの基準",
        note: "1913年1月、マリーは、自分で純粋にした塩化ラジウム1グラムを入れたガラスの管を、フランスのセーブルにある国際度量衡局におさめた。放射能をはかるときの基準になった。",
        source: {
          label: "PSL大学 展示「Marie Curie 1867-1934」",
          url: "https://explore.psl.eu/en/discover/virtual-exhibits/marie-curie-1867-1934/trials-tribulations-and-consecration-1906-1919",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。ノーベル財団は、マリーが1934年に貧血で亡くなったのは、おそらく放射線をあびたことが原因だと書いています。放射線の危険は、当時はまだよく知られていませんでした。",
  },
  related: [
    { label: "中学理科（原子・放射線）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核と放射線）", href: "/learn/ko-rika" },
    { label: "湯川秀樹（原子核の中の力）", href: "/learn/nobel/yukawa" },
    {
      label: "ラザフォード（放射性の元素がこわれて変わる）",
      href: "/learn/nobel/rutherford",
    },
    { label: "ベクレル（放射能の発見）", href: "/learn/nobel/becquerel" },
    {
      label: "イレーヌ・ジョリオ＝キュリー（娘）",
      href: "/learn/nobel/joliotcurie",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Marie Curie – Facts」（1903年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1903/marie-curie/facts/",
    },
    {
      label: "NobelPrize.org「Marie Curie – Facts」（1911年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/facts/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1903」",
      url: "https://www.nobelprize.org/prizes/physics/1903/summary/",
    },
    {
      label: "NobelPrize.org「Women who changed science: Marie Curie」",
      url: "https://nobelprize.org/womenwhochangedscience/stories/marie-curie",
    },
    {
      label:
        "アメリカ物理学協会（AIP）展示「Marie Curie and the Science of Radioactivity」",
      url: "https://history.aip.org/exhibits/curie/resbr2.htm",
    },
    {
      label: "PSL大学 展示「Marie Curie 1867-1934」",
      url: "https://explore.psl.eu/en/discover/virtual-exhibits/marie-curie-1867-1934/trials-tribulations-and-consecration-1906-1919",
    },
    {
      label: "キュリー研究所「The legacy of Marie Curie」",
      url: "https://institut-curie.org/legacy-marie-curie-perpetuating-spirit-pioneer",
    },
  ],
  checkedAt: "2026-12-04",
};

import type { NobelLaureate } from "../types";

// マイケル・スミス（1993年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1993年 化学賞の press release、マイケル・スミスの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const MSMITH: NobelLaureate = {
  id: "msmith",
  group: "world",
  name: "マイケル・スミス",
  reading: "まいける・すみす",
  nameEn: "Michael Smith",
  year: 1993,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for his fundamental contributions to the establishment of oligonucleotide-based, site-directed mutagenesis and its development for protein studies",
  motivationJa:
    "短い DNA を使って、遺伝子の決まった場所だけをかえる方法（部位特異的変異導入）を確立し、たんぱく質の研究に発展させたことに対して（キャリー・マリスと2分の1ずつ）",
  living: false,
  hitokoto:
    "遺伝子の決まった1か所だけをかえて、たんぱく質のはたらきを調べる方法をつくった化学者。ボーイスカウトで野外の楽しさを知った。",
  data: [
    ["生まれ", "1932年4月26日、イギリスのブラックプール"],
    ["亡くなった日", "2000年10月4日、カナダのバンクーバー"],
    ["受賞", "1993年 ノーベル化学賞（マリスと2分の1ずつ）"],
    ["受賞のときの所属", "ブリティッシュ・コロンビア大学（カナダのバンクーバー）"],
    ["学び", "1943年から奨学金でブラックプールのアーノルド・スクール、1953年 マンチェスター大学（化学）、1956年 博士"],
    ["しごと", "1956年からバンクーバーでコラナのもとで研究、1966年からブリティッシュ・コロンビア大学、1986年 同大学のバイオテクノロジー研究所をつくる"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "たんぱく質は、遺伝子の情報にしたがってアミノ酸がつながってできる。たんぱく質の1か所をかえたら、はたらきはどうかわるのだろうか。でも、遺伝子の決まった場所だけをかえる方法がなかった。",
      fig: "sdm-question",
    },
    {
      title: "どう考えたか",
      body: "1978年、スミスとなかまは、1か所だけちがう短い DNA を人工的につくり、それを遺伝子にくっつけて生き物の中でふやすと、決まった場所だけがかわった遺伝子ができることを示した。",
      fig: "sdm-change",
    },
    {
      title: "どう確かめられたか",
      body: "この方法で、決まったアミノ酸だけをかえたたんぱく質をつくれるようになった。ノーベル財団の発表は、洗剤の中でもはたらく酵素や、がん細胞をねらう抗体、二酸化炭素をよく使う作物の研究などに役立つと書いている。",
      fig: "sdm-use",
    },
  ],
  stories: [
    {
      title: "ボーイスカウト",
      body: "1943年から50年ごろまでボーイスカウトに入り、キャンプや野外の楽しさを知った。",
    },
    {
      title: "化学の先生",
      body: "高校の化学の先生が、化学への興味をはげましてくれた。",
    },
    {
      title: "コーヒータイムのアイデア",
      body: "1970年代のはじめ、ケンブリッジでのコーヒータイムの話し合いから、この方法のアイデアが生まれた。",
    },
  ],
  impact: {
    lead: "遺伝子の決まった場所をかえる方法は、たんぱく質の研究と産業を大きくかえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "部位特異的変異導入",
        value: "1978年",
        note: "遺伝子の決まった場所だけをかえる方法を、実際にうまくいかせた。",
        source: {
          label: "NobelPrize.org「Press release（1993年）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1993/press-release/",
        },
      },
      {
        label: "たんぱく質をつくりかえる",
        value: "研究と産業で",
        note: "決まったアミノ酸をかえたたんぱく質をつくれるようになった。",
        source: {
          label: "NobelPrize.org「Michael Smith – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1993/smith/facts/",
        },
      },
    ],
    moneyNote:
      "生化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "キャリー・マリス（同じ年に受賞）", href: "/learn/nobel/mullis" },
    { label: "ハー・ゴビンド・コラナ（バンクーバーでの先生）", href: "/learn/nobel/khorana" },
    { label: "高校理科（生物・遺伝子とそのはたらき）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1993年）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1993/press-release/",
    },
    {
      label: "NobelPrize.org「Michael Smith – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1993/smith/facts/",
    },
    {
      label: "NobelPrize.org「Michael Smith – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1993/smith/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

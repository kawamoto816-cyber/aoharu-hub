import type { NobelLaureate } from "../types";

// ニールス・イェルネ（1984年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1984年 生理学・医学賞の press release、イェルネの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const JERNE: NobelLaureate = {
  id: "jerne",
  group: "world",
  name: "ニールス・イェルネ",
  reading: "にーるす・いぇるね",
  nameEn: "Niels K. Jerne",
  year: 1984,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for theories concerning the specificity in development and control of the immune system and the discovery of the principle for production of monoclonal antibodies",
  motivationJa:
    "免疫のしくみができあがり、調節されるしくみについての理論と、モノクローナル抗体をつくる原理の発見に対して（ジョルジュ・ケーラー、セーサル・ミルスタインと3人で受賞）",
  living: false,
  hitokoto:
    "抗体はどのようにでき、免疫はどうはたらくのかについて、3つの大きな理論を出した免疫学者。",
  data: [
    ["生まれ", "1911年12月23日、イギリスのロンドン"],
    ["亡くなった日", "1994年10月7日、フランスのカスティヨン＝デュ＝ガール"],
    ["受賞", "1984年 ノーベル生理学・医学賞（ケーラー、ミルスタインと3分の1ずつ）"],
    ["受賞のときの所属", "バーゼル免疫学研究所（スイス）"],
    ["学び", "1928年 ロッテルダムでバカロレア、ライデン大学で物理学、コペンハーゲン大学で医学（1951年 博士論文）"],
    ["しごと", "1943〜56年 デンマーク国立血清研究所、1956〜62年 世界保健機関（WHO）、1969〜80年 バーゼル免疫学研究所の所長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体には、外から入ったもの（抗原）にくっついて、はたらきを止める「抗体」がある。体は何百万種類もの抗体をつくれるが、1つの細胞がつくるのは1種類だけだ。抗体はどのようにできて、免疫はどうはたらくのだろうか。",
      fig: "ab-what",
    },
    {
      title: "どう考えたか",
      body: "1955年、イェルネは、抗体は生まれる前からいろいろな種類ができていて、入ってきた抗原が、いちばん合う抗体を選ぶという考えを出した。1971年には、リンパ球が胸腺で、自分の体のものを見分けることを学ぶという考えを出した。",
      fig: "jerne-select",
    },
    {
      title: "どう確かめられたか",
      body: "1974年、イェルネは「ネットワーク説」を出した。抗体どうしもくっつき合ってつりあっていて、抗原が入るとそのつりあいがくずれて、免疫の反応がおこるという考えだ。",
      fig: "jerne-network",
    },
  ],
  stories: [
    {
      title: "ロッテルダムで学ぶ",
      body: "1928年に、オランダのロッテルダムでバカロレア（大学に入るための資格）をとった。",
    },
    {
      title: "物理学から医学へ",
      body: "ライデン大学で2年間物理学を学んだあと、コペンハーゲン大学で医学を学ぶことにした。",
    },
    {
      title: "1955年の論文",
      body: "1955年に出した、抗体ができるしくみの「自然選択説」の論文が、受賞につながる最初の研究になった。",
    },
  ],
  impact: {
    lead: "免疫のしくみの理論と、モノクローナル抗体をつくる方法は、医学の研究と診断を大きくかえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "3つの理論",
        value: "1955・1971・1974年",
        note: "抗体ができるしくみ、リンパ球が学ぶしくみ、抗体どうしのネットワークの理論を出した。",
        source: {
          label: "NobelPrize.org「Niels K. Jerne – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1984/jerne/facts/",
        },
      },
      {
        label: "バーゼル免疫学研究所",
        value: "1969〜1980年",
        note: "研究所の所長をつとめた。",
        source: {
          label: "NobelPrize.org「Niels K. Jerne – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1984/jerne/biographical/",
        },
      },
    ],
    moneyNote:
      "免疫の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョルジュ・ケーラー（同じ年に受賞）", href: "/learn/nobel/kohler" },
    { label: "セーサル・ミルスタイン（同じ年に受賞）", href: "/learn/nobel/milstein" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1984年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1984/press-release/",
    },
    {
      label: "NobelPrize.org「Niels K. Jerne – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1984/jerne/facts/",
    },
    {
      label: "NobelPrize.org「Niels K. Jerne – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1984/jerne/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

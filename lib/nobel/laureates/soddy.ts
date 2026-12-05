import type { NobelLaureate } from "../types";

// フレデリック・ソディ（1921年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1921年の summary）で確かめた（2026-12-05）。
// summary によると、1921年の化学賞は1年あとにまわされ、1922年にさずけられた。
// facts は「1913年に、このための言葉を作った」と書く（同位体＝isotope）。読んだページに isotope の語そのものは引用されていないので、「同位体という考え（言葉）」と書く。

export const SODDY: NobelLaureate = {
  id: "soddy",
  group: "world",
  name: "フレデリック・ソディ",
  reading: "ふれでりっく・そでぃ",
  nameEn: "Frederick Soddy",
  year: 1921,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his contributions to our knowledge of the chemistry of radioactive substances, and his investigations into the origin and nature of isotopes",
  motivationJa:
    "放射性物質の化学を明らかにし、同位体がどのように生まれ、どんな性質をもつかを調べたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "化学的な性質は同じなのに、重さがちがう原子がある。この「同位体」という考えを1913年に出した人。ラザフォードとともに、放射能は原子がこわれて別の物質に変わることだと示した。",
  photo: {
    src: "/media/nobel/soddy.jpg",
    width: 280,
    height: 396,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "フレデリック・ソディ（1921年）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Frederick_Soddy.jpg",
    },
  },
  data: [
    ["生まれ", "1877年9月2日、イギリスのイーストボーン"],
    ["亡くなった日", "1956年9月22日、イギリスのブライトン"],
    ["受賞", "1921年 ノーベル化学賞（単独受賞。実際にさずけられたのは1922年）"],
    ["受賞のときの所属", "オックスフォード大学"],
    ["学び", "オックスフォード大学（1898年 卒業）"],
    [
      "しごと",
      "1900〜1902年 カナダのマギル大学、1904〜1914年 グラスゴー大学、1914年 アバディーン大学、1919〜1937年 オックスフォード大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "放射能を出す物質を調べると、知られている元素とそっくりなのに、放射能のちがうものがたくさん見つかった。これは、すべて新しい元素なのだろうか。",
      fig: "soddy-puzzle",
    },
    {
      title: "どう考えたか",
      body: "ソディは、カナダでラザフォードと研究し、放射能は原子がこわれて、新しい種類の物質ができることだと結論した。グラスゴーでは、アルファ線を出すと、元素は周期表で2つ前の場所にうつることを示した（変位則）。",
      fig: "soddy-shift",
    },
    {
      title: "どう確かめられたか",
      body: "1913年、ソディは、化学的には区別できないのに、原子の重さがちがう形の元素があると考え、そのための言葉を作った。これが「同位体」だ。同じ元素の中に、重さのちがう仲間がいることがわかった。",
      fig: "soddy-isotope",
    },
  ],
  stories: [
    {
      title: "ラジウムからヘリウム",
      body: "ロンドンでラムゼーと研究し、ラジウムがこわれるとヘリウムが生まれることを、光のスペクトルで示した。",
    },
    {
      title: "経済学への関心",
      body: "放射能の研究をやめたあとは、経済や社会のしくみについての考えにひかれた。けれど、その考えは当時ほとんど受け入れられなかった。",
    },
    {
      title: "学生にはやさしく",
      body: "強い信念をもち、自分の考えをまげない人だった。学生とは親しかったが、同僚にはきびしかったと伝わる。",
    },
  ],
  impact: {
    lead: "同位体の考えは、原子のなりたちを理解する土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "同位体という言葉",
        value: "1913年",
        note: "化学的には同じで、重さがちがう原子のための言葉を作った。",
        source: {
          label: "NobelPrize.org「Frederick Soddy – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1921/soddy/facts/",
        },
      },
      {
        label: "本",
        value: "『原子力の物語』（1949年）など",
        note: "放射能や原子についての本を多く書いた。",
        source: {
          label: "NobelPrize.org「Frederick Soddy – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1921/soddy/biographical/",
        },
      },
    ],
    moneyNote:
      "同位体の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・原子の構造）", href: "/learn/ko-rika" },
    { label: "ラザフォード（放射能と原子）", href: "/learn/nobel/rutherford" },
    { label: "ラムゼー（新しい元素を見つけた）", href: "/learn/nobel/ramsay" },
    {
      label: "アストン（質量分析器で同位体を見つけた）",
      href: "/learn/nobel/aston",
    },
    { label: "ユーリー（重水素）", href: "/learn/nobel/urey" },
    { label: "ヘヴェシー（同位体のトレーサー）", href: "/learn/nobel/hevesy" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1921」",
      url: "https://www.nobelprize.org/prizes/chemistry/1921/summary/",
    },
    {
      label: "NobelPrize.org「Frederick Soddy – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1921/soddy/facts/",
    },
    {
      label: "NobelPrize.org「Frederick Soddy – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1921/soddy/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};

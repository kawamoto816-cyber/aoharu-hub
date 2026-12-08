import type { NobelLaureate } from "../types";

// ルイス・ルロワール（1970年 化学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1970年の summary）で確かめた（2026-12-08）。
// 1949年の発見と「炭水化物ができる道すじ」は facts、ガラクトース・グリコーゲン・でんぷんの話は biographical のことば。
// 「乳糖」は読んだページにないので書かない。家族のことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const LELOIR: NobelLaureate = {
  id: "leloir",
  group: "world",
  name: "ルイス・ルロワール",
  reading: "るいす・るろわーる",
  nameEn: "Luis F. Leloir",
  year: 1970,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his discovery of sugar nucleotides and their role in the biosynthesis of carbohydrates",
  motivationJa:
    "糖ヌクレオチドの発見と、生き物の体の中で炭水化物がつくられるときのそのはたらきについて",
  living: false,
  hitokoto:
    "ヌクレオチドと糖がくっついた分子（糖ヌクレオチド）が、糖をほかの糖に変えたり、グリコーゲンやでんぷんをつくったりするのに欠かせないことを見つけた、アルゼンチンの科学者。",
  data: [
    ["生まれ", "1906年9月6日、フランスのパリ（2さいからブエノスアイレス）"],
    ["亡くなった日", "1987年12月2日"],
    ["受賞", "1970年 ノーベル化学賞（ひとりで受賞）"],
    ["受賞のときの所属", "生化学研究所（アルゼンチン・ブエノスアイレス）"],
    ["学び", "1932年 ブエノスアイレス大学で医師に"],
    [
      "しごと",
      "1932年 生理学研究所、1936年 イギリスのケンブリッジ、1944年 アメリカのセントルイス、のちに生化学研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "炭水化物（糖やでんぷん）は、生き物が生きるためにとても大切である。生き物の体の中で、炭水化物がどうやってつくられ、別の形に変わるのかが問題だった。",
      fig: "leloir-carb",
    },
    {
      title: "どう考えたか",
      body: "1949年、ルロワールは、ある糖が別の糖に変わるときに、ヌクレオチド（DNA の材料にもなる分子）と糖がくっついた分子が必要なことを見つけた。これが「糖ヌクレオチド」である。",
      fig: "leloir-sugarnuc",
    },
    {
      title: "どう確かめられたか",
      body: "糖ヌクレオチドは、グリコーゲンやでんぷん、砂糖（ショ糖）をつくるときにも、糖をわたす役をする。炭水化物がつくられる道すじは、分解の道すじを逆にたどるのではなく、別の段階をふむことも示した。",
      fig: "leloir-build",
    },
  ],
  stories: [
    {
      title: "パリ生まれのアルゼンチン人",
      body: "アルゼンチン人の両親のもと、パリで生まれ、2さいからブエノスアイレスでくらした。",
    },
    {
      title: "医師から研究者へ",
      body: "1932年にブエノスアイレス大学で医師になり、同じ年からウサイのもとで研究を始めた。",
    },
    {
      title: "世界の研究室で学ぶ",
      body: "1936年にイギリスのケンブリッジでホプキンズの研究室、1944年にアメリカのセントルイスでコリの研究室で研究した。",
    },
  ],
  impact: {
    lead: "体の中で糖がつくられ、変わるしくみを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "糖ヌクレオチド",
        value: "1949年",
        note: "糖が別の糖に変わるのに、ヌクレオチドと糖がくっついた分子が必要なことを見つけた。",
        source: {
          label: "NobelPrize.org「Luis F. Leloir – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1970/leloir/facts/",
        },
      },
      {
        label: "グリコーゲン・でんぷん",
        value: "つくるときに糖をわたす",
        note: "糖ヌクレオチドが、グリコーゲンやでんぷんをつくるときにかかわることを示した。",
        source: {
          label: "NobelPrize.org「Luis F. Leloir – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1970/leloir/biographical/",
        },
      },
    ],
    moneyNote:
      "炭水化物の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と吸収・でんぷん）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・代謝）", href: "/learn/ko-rika" },
    {
      label: "ウサイ（ブエノスアイレスでの先生）",
      href: "/learn/nobel/houssay",
    },
    {
      label: "ホプキンズ（ケンブリッジの研究室）",
      href: "/learn/nobel/hopkins",
    },
    {
      label: "カール・コリ（セントルイスの研究室）",
      href: "/learn/nobel/ccori",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1970」",
      url: "https://www.nobelprize.org/prizes/chemistry/1970/summary/",
    },
    {
      label: "NobelPrize.org「Luis F. Leloir – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1970/leloir/facts/",
    },
    {
      label: "NobelPrize.org「Luis F. Leloir – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1970/leloir/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};

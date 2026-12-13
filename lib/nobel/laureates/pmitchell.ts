import type { NobelLaureate } from "../types";

// ピーター・ミッチェル（1978年 化学賞）。「世界の受賞者」。id は pmitchell。
// 事実は nobelprize.org（1978年 化学賞のミッチェルの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争、病気、家族のことは書かない。

export const PMITCHELL: NobelLaureate = {
  id: "pmitchell",
  group: "world",
  name: "ピーター・ミッチェル",
  reading: "ぴーたー・みっちぇる",
  nameEn: "Peter D. Mitchell",
  year: 1978,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his contribution to the understanding of biological energy transfer through the formulation of the chemiosmotic theory",
  motivationJa: "「化学浸透説」を打ち立てて、生き物の中でエネルギーが受けわたされるしくみの理解に貢献したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "生き物の細胞の中で、エネルギーのもと ATP がつくられるしくみを、膜をこえる水素イオンの流れで説明した人。自分で古い家を直して研究所にした。",
  data: [
    ["生まれ", "1920年9月29日、イギリスのミッチャム"],
    ["亡くなった日", "1992年4月10日、イギリスのボドミン"],
    ["受賞", "1978年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "グリン研究所（イギリスのボドミン）"],
    ["学び", "ケンブリッジ大学ジーザス・カレッジ、1951年 博士（ペニシリンのはたらき方の研究）"],
    [
      "しごと",
      "1950〜55年 ケンブリッジ大学、1955年 エディンバラ大学で化学生物学の研究室をつくる、1965年からグリン研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物はみな、エネルギーが必要だ。植物も動物も、ATP という分子でエネルギーをたくわえ、運ぶ。ATP がリン酸を1つはなして ADP になるとき、エネルギーが出る。でも、ATP がどうつくられ、どうこわれるのか、くわしいことはわかっていなかった。",
      fig: "pmitchell-atp",
    },
    {
      title: "どう考えたか",
      body: "1961年、ミッチェルは新しい考えを発表した。細胞の中のミトコンドリアの膜をこえて、電子と水素イオンが流れることが、そのもとになっているという考えだ。",
      fig: "pmitchell-membrane",
    },
    {
      title: "どう確かめられたか",
      body: "この流れは、膜の両がわの電気のちがいによっておこる。そして、そのはたらきは、酵素どうしの間接的なはたらき合いでおさめられている。これが「化学浸透説」だ。",
      fig: "pmitchell-flow",
    },
  ],
  stories: [
    {
      title: "ケンブリッジで研究を始める",
      body: "ケンブリッジ大学で生化学を学び、1942年から研究を始めた。博士論文は、ペニシリンがどうはたらくかの研究だった。",
    },
    {
      title: "古い家を研究所に",
      body: "1963年から65年にかけて、イギリスのコーンウォールにある古い家（グリン・ハウス）を直して、研究所にした。",
    },
    {
      title: "ジェニファー・モイルとともに",
      body: "前からの研究なかまのジェニファー・モイルといっしょにグリン研究所をつくり、1965年から化学浸透の研究を進めた。",
    },
  ],
  impact: {
    lead: "化学浸透説は、生き物がエネルギーを受けわたすしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "化学浸透説",
        value: "1961年",
        note: "ミトコンドリアの膜をこえる電子と水素イオンの流れで、ATP のしくみを説明した。",
        source: {
          label: "NobelPrize.org「Peter D. Mitchell – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1978/mitchell/facts/",
        },
      },
      {
        label: "グリン研究所",
        value: "1965年から",
        note: "自分で直した家を研究所にして、研究をつづけた。",
        source: {
          label: "NobelPrize.org「Peter D. Mitchell – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1978/mitchell/biographical/",
        },
      },
    ],
    moneyNote:
      "生体エネルギーの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ボイヤー、ウォーカー（ATP をつくる酵素のしくみ）", href: "/learn/nobel/pdboyer" },
    { label: "中学理科（生物の体のつくり・呼吸）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・呼吸とATP）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1978」",
      url: "https://www.nobelprize.org/prizes/chemistry/1978/summary/",
    },
    {
      label: "NobelPrize.org「Peter D. Mitchell – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1978/mitchell/facts/",
    },
    {
      label: "NobelPrize.org「Peter D. Mitchell – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1978/mitchell/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

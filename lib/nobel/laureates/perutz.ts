import type { NobelLaureate } from "../types";

// マックス・ペルーツ（1962年 化学賞、半分。のこり半分はケンドリュー）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1962年の summary）で確かめた（2026-12-06）。
// 「重原子」の方法や1953年のことは読んだページにないので書かない。
// 戦争・亡命・家の財産のことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const PERUTZ: NobelLaureate = {
  id: "perutz",
  group: "world",
  name: "マックス・ペルーツ",
  reading: "まっくす・ぺるーつ",
  nameEn: "Max Ferdinand Perutz",
  year: 1962,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for their studies of the structures of globular proteins",
  motivationJa:
    "球状のタンパク質の構造の研究に対して（ケンドリューと半分ずつ）",
  living: false,
  hitokoto:
    "X 線を使って、血の中で酸素を運ぶタンパク質「ヘモグロビン」の形をつきとめた人。",
  data: [
    ["生まれ", "1914年5月19日、オーストリアのウィーン"],
    ["亡くなった日", "2002年2月6日"],
    ["受賞", "1962年 ノーベル化学賞（ケンドリューとともに。半分）"],
    [
      "受賞のときの所属",
      "医学研究会議（MRC）分子生物学研究所（イギリスのケンブリッジ）",
    ],
    [
      "学び",
      "1932年 ウィーン大学、1936年 ケンブリッジ大学のキャヴェンディッシュ研究所でバナールのもとで研究",
    ],
    [
      "しごと",
      "1939年 ブラッグの研究助手、1947年 医学研究会議の分子生物学の研究所の長、1962年 分子生物学研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ヘモグロビンは、酸素を運ぶタンパク質だ。けれども、どんな形をしているのかはわかっていなかった。",
      fig: "perutz-question",
    },
    {
      title: "どう考えたか",
      body: "結晶に X 線を当てると、通りぬけた X 線が模様をつくる。その模様を写真にとって調べれば、結晶をつくっている分子の形がわかる。ペルーツは1937年から、この方法でヘモグロビンを調べはじめた。",
      fig: "perutz-xray",
    },
    {
      title: "どう確かめられたか",
      body: "長い研究のすえ、1959年にヘモグロビンの構造の研究をまとめた。そのあとも、ヘモグロビンの分子とそのはたらきの研究を続けた。",
      fig: "perutz-map",
    },
  ],
  stories: [
    {
      title: "化学の先生のおかげ",
      body: "家族は法律を学ぶようにすすめたが、学校の先生が化学への興味をめざめさせた。両親も、好きな化学を学ぶことをみとめてくれた。",
    },
    {
      title: "自転車で研究所をはしご",
      body: "タンパク質の化学は別の研究所で、X 線の実験はキャヴェンディッシュ研究所で行い、自転車で行き来しながら、生物学と物理学をつないだ。",
    },
    {
      title: "山が大好き",
      body: "氷河の結晶やその流れ方も研究したが、それは山で研究するための口実だったという。登山が大好きで、散歩やスキー、庭いじりも楽しんだ。",
    },
  ],
  impact: {
    lead: "タンパク質の形を X 線でつきとめる道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ヘモグロビンの構造",
        value: "1959年",
        note: "X 線の模様から、ヘモグロビンの形をつきとめた。",
        source: {
          label: "NobelPrize.org「Max F. Perutz – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1962/perutz/facts/",
        },
      },
      {
        label: "研究の始まり",
        value: "1937年",
        note: "プラハでのハウロヴィッツとの会話から、ヘモグロビンの研究が始まった。",
        source: {
          label: "NobelPrize.org「Max F. Perutz – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1962/perutz/biographical/",
        },
      },
    ],
    moneyNote:
      "タンパク質の構造の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（血液のはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・タンパク質）", href: "/learn/ko-rika" },
    { label: "ブラッグ父子（X 線で結晶を調べる）", href: "/learn/nobel/bragg" },
    { label: "サンガー（インスリンの構造）", href: "/learn/nobel/sanger" },
    {
      label: "ケンドリュー（いっしょに受賞・ミオグロビン）",
      href: "/learn/nobel/kendrew",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1962」",
      url: "https://www.nobelprize.org/prizes/chemistry/1962/summary/",
    },
    {
      label: "NobelPrize.org「Max F. Perutz – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1962/perutz/facts/",
    },
    {
      label: "NobelPrize.org「Max F. Perutz – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1962/perutz/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

import type { NobelLaureate } from "../types";

// ラヴラン（1907年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1907年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// マラリア原虫を見つけた年・町は、読んだページにはっきり書かれていないので書かない（「1879年にボーヌの軍の病院で調べ始めた」「1878〜1883年アルジェリア」まで）。
// 賞金の使い道は facts と biographical で書き方がちがうので、「半分をパスツール研究所に」だけ書く。
// 睡眠病のトリパノソーマを見つけたのはラヴランではない（スピーチ：1901年 Forde）ので、そう読めないように書く。授賞式に出たかは書かない。

export const LAVERAN: NobelLaureate = {
  id: "laveran",
  group: "world",
  name: "ラヴラン",
  reading: "らゔらん",
  nameEn: "Charles Louis Alphonse Laveran",
  year: 1907,
  field: "medicine",
  share: 1,
  motivationEn:
    "in recognition of his work on the role played by protozoa in causing diseases",
  motivationJa:
    "原虫（げんちゅう）という小さな生き物が病気を起こすはたらきを研究した功績をたたえて（単独受賞）",
  living: false,
  hitokoto:
    "マラリアの患者の血液を顕微鏡で見て、病気の原因が細菌ではなく「原虫」という単細胞の生き物だと示した人。原虫が起こす病気の学問を開いた。",
  photo: {
    src: "/media/nobel/laveran.jpg",
    width: 400,
    height: 607,
    alt: "あごひげの男性の白黒の肖像写真",
    caption: "ラヴラン（1901年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Eugène Pirou",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Laveran.jpg",
    },
  },
  data: [
    ["生まれ", "1845年6月18日、フランスのパリ"],
    ["亡くなった日", "1922年5月18日、パリ"],
    ["受賞", "1907年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "パスツール研究所（パリ）"],
    [
      "学び",
      "1863年 ストラスブールの公衆衛生学校。1867年 神経の再生の研究で学位",
    ],
    [
      "しごと",
      "陸軍の医者。1878〜1883年 アルジェリア。1884年 ヴァル・ド・グラース陸軍医学校の教授。1896年 パスツール研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "マラリアの患者の血液には、黒い色素のつぶが見られた。でも、病気の原因が何なのかは、わかっていなかった。",
      fig: "laveran-blood",
    },
    {
      title: "どう考えたか",
      body: "陸軍の医者としてアルジェリアにいたラヴランは、1879年、軍の病院で、この黒いつぶを調べ始めた。染めたりせず、とったばかりの血液をそのまま顕微鏡で見て、病気の原因となる小さな生き物を見つけた。それは細菌ではなく、赤血球をおそう単細胞の生き物、原虫だった。",
      fig: "laveran-protozoa",
    },
    {
      title: "どう確かめられたか",
      body: "1882年にはイタリアのローマ近くでも、患者の血液に同じ生き物を見つけた。1884年には480人の患者をもとに本を書いた。原虫は体の外では見つからなかったので、蚊の体の中で育ち、刺されて人に入るのではと考えた。のちにロスが、蚊が運ぶことを確かめた。",
      fig: "laveran-mosquito",
    },
  ],
  stories: [
    {
      title: "親子2代の陸軍の医者",
      body: "父も陸軍の医者で、ヴァル・ド・グラース陸軍医学校の教授だった。ラヴランは1874年、父と同じ講座の教授になった。",
    },
    {
      title: "ロスから届いた標本",
      body: "1898年5月、ロスはインドから標本をラヴランに送った。ラヴランは、それがマラリアの原虫だと確かめた。",
    },
    {
      title: "トリパノソーマの研究",
      body: "パスツール研究所では、トリパノソーマという原虫を研究した。授賞式のスピーチによると、ラヴランが記録した種類は約30種。たくさんの実験動物をパリの研究室で調べた。",
    },
    {
      title: "賞金を研究所に",
      body: "ノーベル賞の賞金の半分を、パスツール研究所に寄付した。1908年には熱帯の病気を研究する学会をつくり、12年間会長をつとめた。",
    },
  ],
  impact: {
    lead: "原虫が病気を起こすという発見は、マラリアや、ほかの原虫の病気の研究の出発点になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "1884年の本",
        value: "480人",
        note: "マラリアの患者480人をもとに書かれた。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1907年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1907/ceremony-speech/",
        },
      },
      {
        label: "トリパノソーマ",
        value: "約30種",
        note: "ラヴランが記録したトリパノソーマの種類。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1907年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1907/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "ラヴランの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（生物と環境）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・病気とからだ）", href: "/learn/ko-rika" },
    { label: "ロス（蚊がマラリアを運ぶ）", href: "/learn/nobel/ross" },
    { label: "大村智（寄生虫の病気の薬）", href: "/learn/nobel/omura" },
    { label: "ニコル（シラミと発疹チフス）", href: "/learn/nobel/nicolle" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1907」",
      url: "https://www.nobelprize.org/prizes/medicine/1907/summary/",
    },
    {
      label: "NobelPrize.org「Alphonse Laveran – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1907/laveran/facts/",
    },
    {
      label: "NobelPrize.org「Alphonse Laveran – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1907/laveran/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1907年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1907/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

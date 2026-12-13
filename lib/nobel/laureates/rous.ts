import type { NobelLaureate } from "../types";

// ペイトン・ラウス（1966年 生理学・医学賞、半分。のこり半分はハギンズ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1966年の summary）で確かめた（2026-12-06）。
// 動物の実験は、ニワトリのしゅようを調べたことだけを短く書く（注射などのくわしいことは書かない）。
// 病気のことは書かない。発見から受賞までの年数は資料にないので、年だけを書く。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const ROUS: NobelLaureate = {
  id: "rous",
  group: "world",
  name: "ペイトン・ラウス",
  reading: "ぺいとん・らうす",
  nameEn: "Peyton Rous",
  year: 1966,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for his discovery of tumour-inducing viruses",
  motivationJa:
    "しゅよう（がん）を起こすウイルスの発見に対して（ハギンズと半分ずつ）",
  living: false,
  hitokoto:
    "1910年、ニワトリのしゅようの中に、がんをうつすウイルスがあることを見つけた、アメリカの病理学者。",
  data: [
    ["生まれ", "1879年10月5日、アメリカのボルティモア"],
    ["亡くなった日", "1970年2月16日"],
    ["受賞", "1966年 ノーベル生理学・医学賞（ハギンズとともに。半分）"],
    ["受賞のときの所属", "ロックフェラー大学（アメリカ）"],
    [
      "学び",
      "1900年 ジョンズ・ホプキンス大学を卒業、1905年 同大学の医学部を卒業",
    ],
    [
      "しごと",
      "ミシガン大学の病理学の講師、1909年から ロックフェラー研究所のがんの研究室",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "がんでは、細胞がふつうの決まりをこえてふえていく。がんは、どのようにして起こるのか。",
      fig: "rous-cell",
    },
    {
      title: "どう考えたか",
      body: "1910年、ラウスはニワトリのしゅようを調べ、しゅようの細胞の中に、がんをうつすもの、つまりウイルスがあると考えた。",
      fig: "rous-virus",
    },
    {
      title: "どう確かめられたか",
      body: "この発見は、ほ乳類では同じ結果が出ず、長いあいだ注目されなかった。のちに、ウイルスがふつうの細胞の遺伝子にはたらきかけることがわかり、ラウスの発見がふたたび注目された。",
      fig: "rous-gene",
    },
  ],
  stories: [
    {
      title: "母のねがい",
      body: "母は、子どもたちにできるかぎりよい教育を受けさせようと心に決めていた。",
    },
    {
      title: "テキサスの牧場で",
      body: "医学生のころ、テキサスの牧場で、馬に乗って牛を集める仕事を手伝った。学校で学んでいない人も、物知りの人と同じように心が広く、愛すべき人たちだと知った。",
    },
    {
      title: "ふたたびしゅようの研究へ",
      body: "1915年にいったんしゅようの研究をはなれたが、1934年、ショープにさそわれて、ふたたびウイルスとしゅようの研究にもどった。",
    },
  ],
  impact: {
    lead: "がんを起こすウイルスがあることを示し、長い年月をへて注目されました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "しゅようのウイルス",
        value: "1910年",
        note: "ニワトリのしゅようの中に、がんをうつすウイルスがあると考えた。",
        source: {
          label: "NobelPrize.org「Peyton Rous – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1966/rous/facts/",
        },
      },
      {
        label: "ふたたびの注目",
        value: "遺伝子の研究から",
        note: "ウイルスが細胞の遺伝子にはたらきかけるとわかり、発見がふたたび注目された。",
        source: {
          label: "NobelPrize.org「Peyton Rous – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1966/rous/facts/",
        },
      },
    ],
    moneyNote:
      "がんのウイルスの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ビショップ、ヴァーマス（がん遺伝子のもと）", href: "/learn/nobel/bishop" },
    { label: "中学理科（細胞のつくり）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝子とウイルス）", href: "/learn/ko-rika" },
    { label: "ルヴォフ（ウイルスと遺伝子）", href: "/learn/nobel/lwoff" },
    { label: "本庶佑（がんと体のしくみ）", href: "/learn/nobel/honjo" },
    { label: "ハギンズ（同じ年に受賞）", href: "/learn/nobel/huggins" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1966」",
      url: "https://www.nobelprize.org/prizes/medicine/1966/summary/",
    },
    {
      label: "NobelPrize.org「Peyton Rous – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1966/rous/facts/",
    },
    {
      label: "NobelPrize.org「Peyton Rous – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1966/rous/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

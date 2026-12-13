import type { NobelLaureate } from "../types";

// ドナルド・クラム（1987年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1987年 化学賞の press release、クラムの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const CRAM: NobelLaureate = {
  id: "cram",
  group: "world",
  name: "ドナルド・クラム",
  reading: "どなるど・くらむ",
  nameEn: "Donald J. Cram",
  year: 1987,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their development and use of molecules with structure-specific interactions of high selectivity",
  motivationJa:
    "相手の形を見分けて、決まったものとだけむすびつく分子をつくり、使ったことに対して（チャールズ・ペダーセン、ジャン＝マリー・レーンと3人で受賞）",
  living: false,
  hitokoto:
    "決まった相手だけをつかまえる「ホスト」の分子を設計して、「ホスト・ゲスト化学」と名づけた化学者。ギターをひいて歌うのも大すき。",
  data: [
    ["生まれ", "1919年4月22日、アメリカのバーモント州チェスター"],
    ["亡くなった日", "2001年6月17日、アメリカのカリフォルニア州パームデザート"],
    ["受賞", "1987年 ノーベル化学賞（ペダーセン、レーンと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学ロサンゼルス校（アメリカ）"],
    ["学び", "フロリダ州のロリンズ大学、1942年 ネブラスカ大学で修士、1947年 ハーバード大学で博士"],
    ["しごと", "1947年8月からカリフォルニア大学ロサンゼルス校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "分子の中には、ほかの分子やイオンを「見分けて」、決まったものとだけむすびつくものがある。そのような分子を人の手でつくれれば、ほしいものだけをつかまえることができる。",
      fig: "hg-recognize",
    },
    {
      title: "どう考えたか",
      body: "ペダーセンのクラウンエーテルの発見のあと、クラムは、決まった原子や分子だけをつかまえる「ホスト」の分子を設計した。ナトリウムのイオンを、リチウムのイオンより42万倍も強くつかまえる分子もつくった。",
      fig: "hg-host",
    },
    {
      title: "どう確かめられたか",
      body: "このように相手を見分ける分子の化学は「ホスト・ゲスト化学」や「超分子化学」とよばれる。ノーベル財団の発表は、まじりものからカドミウムや鉛などをとりのぞくこと、イオンをはかるセンサー、酵素のはたらきをまねる分子づくりなどに役立つと書いている。",
      fig: "hg-use",
    },
  ],
  stories: [
    {
      title: "4歳半で本を読む",
      body: "4歳半には子どもの本を読んでいた。14歳になる前から、いろいろな仕事をしておこづかいをかせいだ。",
    },
    {
      title: "合唱と劇とラジオ",
      body: "ロリンズ大学では化学と哲学を学びながら、合唱団で歌い、劇に出て、ラジオ番組もつくった。",
    },
    {
      title: "先生の予想をこえて",
      body: "最初の化学の先生は、会社の研究者には向いているが、大学の研究者には向かないかもしれないと言った。それでもクラムは大学で研究する道を選んだ。",
    },
  ],
  impact: {
    lead: "相手を見分ける分子の化学は、新しい化学の分野をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ホスト・ゲスト化学",
        value: "受賞のころまでに",
        note: "決まった相手をつかまえるホストの分子を設計し、この分野に名前をつけた。",
        source: {
          label: "NobelPrize.org「Press release（1987年10月14日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1987/press-release/",
        },
      },
      {
        label: "42万倍のえらび方",
        value: "ナトリウムとリチウム",
        note: "ナトリウムのイオンを、リチウムのイオンより42万倍強くつかまえる分子をつくった。",
        source: {
          label: "NobelPrize.org「Press release（1987年10月14日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1987/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "チャールズ・ペダーセン（同じ年に受賞）", href: "/learn/nobel/pedersen" },
    { label: "ジャン＝マリー・レーン（同じ年に受賞）", href: "/learn/nobel/lehn" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1987年10月14日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1987/press-release/",
    },
    {
      label: "NobelPrize.org「Donald J. Cram – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1987/cram/facts/",
    },
    {
      label: "NobelPrize.org「Donald J. Cram – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1987/cram/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};

import type { NobelLaureate } from "../types";

// ダニエル・ボヴェ（1957年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。クラーレの研究のくわしいことは書かない。
// 写真は1957年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン）。

export const BOVET: NobelLaureate = {
  id: "bovet",
  group: "world",
  name: "ダニエル・ボヴェ",
  reading: "だにえる・ぼゔぇ",
  nameEn: "Daniel Bovet",
  year: 1957,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discoveries relating to synthetic compounds that inhibit the action of certain body substances, and especially their action on the vascular system and the skeletal muscles",
  motivationJa:
    "体の中のある物質のはたらきをおさえる、人工の化合物についての発見、とくに血管と骨格筋へのはたらきについての発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "アレルギーにかかわる物質「ヒスタミン」のはたらきをおさえる薬（抗ヒスタミン薬）を、1937年にはじめて見つけた人。",
  photo: {
    src: "/media/nobel/bovet.jpg",
    width: 280,
    height: 396,
    alt: "白衣に蝶ネクタイの男性の白黒の肖像写真",
    caption: "ダニエル・ボヴェ（1957年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Daniel_Bovet_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1907年3月23日、スイスのヌーシャテル"],
    ["亡くなった日", "1992年4月8日"],
    ["受賞", "1957年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "イタリア国立衛生研究所（ローマ）"],
    ["学び", "ジュネーブ大学（1927年 卒業、1929年 博士）"],
    [
      "しごと",
      "1929〜1947年 パリのパスツール研究所、1947年 ローマの国立衛生研究所で治療化学の研究室をつくる",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ホルモンなどの「信号を伝える物質」は、体のいろいろな部分に指令を送っている。その中のヒスタミンはアレルギーの反応にかかわっていて、そのはたらきをおさえるのはむずかしかった。",
      fig: "bovet-question",
    },
    {
      title: "どう考えたか",
      body: "ボヴェは、ヒスタミンのはたらきをふさぐ物質をさがした。1937年、はじめての抗ヒスタミン薬を見つけた。これが、のちにアレルギーをやわらげるほかの抗ヒスタミン薬につながった。",
      fig: "bovet-block",
    },
    {
      title: "どう確かめられたか",
      body: "そのほかにも、べつの方法で信号を伝える物質のはたらきをふさぐ物質をつくった。そのなかには、感覚をにぶくするはたらきをもつものもあった。",
      fig: "bovet-more",
    },
  ],
  stories: [
    {
      title: "パスツール研究所で18年",
      body: "1929年から1947年まで、パリのパスツール研究所で研究し、治療化学の研究室の主任になった。",
    },
    {
      title: "妻とともに研究",
      body: "妻のフィロメーナは、研究の近くの仲間だった。いっしょに本を書き、いっしょに賞を受けたこともあった。",
    },
    {
      title: "300をこえる論文",
      body: "生物学や薬の研究などについて、300をこえる論文を書いた。",
    },
  ],
  impact: {
    lead: "アレルギーをやわらげる抗ヒスタミン薬の始まりとなる物質を見つけました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "はじめての抗ヒスタミン薬",
        value: "1937年",
        note: "ヒスタミンのはたらきをふさぐ物質をはじめて見つけた。",
        source: {
          label: "NobelPrize.org「Daniel Bovet – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1957/bovet/facts/",
        },
      },
      {
        label: "論文",
        value: "300以上",
        note: "生物学、薬の研究などについて書いた論文の数。",
        source: {
          label: "NobelPrize.org「Daniel Bovet – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1957/bovet/biographical/",
        },
      },
    ],
    moneyNote:
      "抗ヒスタミン薬の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（からだのしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫とアレルギー）", href: "/learn/ko-rika" },
    { label: "ドーマク（サルファ剤）", href: "/learn/nobel/domagk" },
    { label: "デール（神経の信号を伝える物質）", href: "/learn/nobel/dale" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Daniel Bovet – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1957/bovet/facts/",
    },
    {
      label: "NobelPrize.org「Daniel Bovet – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1957/bovet/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};

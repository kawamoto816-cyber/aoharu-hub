import type { NobelLaureate } from "../types";

// ハミルトン・スミス（1978年 生理学・医学賞）。「世界の受賞者」。id は hsmith。
// 事実は nobelprize.org（1978年 生理学・医学賞のスミスの facts、biographical）で確かめた（2026-12-11）。
// 亡くなった日は biographical による（ジョンズ・ホプキンス大学のお知らせでも亡くなったことを確かめた）。研究の説明は facts のことばだけ。軍のつとめ、家族のことは書かない。

export const HSMITH: NobelLaureate = {
  id: "hsmith",
  group: "world",
  name: "ハミルトン・スミス",
  reading: "はみるとん・すみす",
  nameEn: "Hamilton O. Smith",
  year: 1978,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of restriction enzymes and their application to problems of molecular genetics",
  motivationJa:
    "制限酵素の発見と、それを分子遺伝学の問題に使ったことに対して（ヴェルナー・アーバー、ダニエル・ネイサンズと3人で受賞）",
  living: false,
  hitokoto:
    "細菌からとり出した制限酵素が、左右対称の並びのまん中で DNA を切ることを示した人。ピアノと音楽が大好きだった。",
  data: [
    ["生まれ", "1931年8月23日、アメリカのニューヨーク"],
    ["亡くなった日", "2025年10月25日"],
    [
      "受賞",
      "1978年 ノーベル生理学・医学賞（アーバー、ネイサンズと3分の1ずつ）",
    ],
    ["受賞のときの所属", "ジョンズ・ホプキンス大学 医学部（アメリカ）"],
    [
      "学び",
      "イリノイ大学（数学）、1950年 カリフォルニア大学バークレー校、1956年 ジョンズ・ホプキンス大学で医学の学位",
    ],
    [
      "しごと",
      "1962年からミシガン大学で研究、1967年からジョンズ・ホプキンス大学（微生物学）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "アーバーが見つけた制限酵素は、DNA のどこを、どのように切るのだろうか。",
      fig: "rz-long",
    },
    {
      title: "どう考えたか",
      body: "スミスは、ある細菌からとり出した制限酵素を、きれいにとり分けて調べた。",
      fig: "rz-cut",
    },
    {
      title: "どう確かめられたか",
      body: "1970年、スミスは、その酵素が、左右対称になった並びのまん中で DNA を切ることを示した。",
      fig: "rz-use",
    },
  ],
  stories: [
    {
      title: "ピアノと音楽",
      body: "8歳からピアノを習った。13歳ごろ、ルービンシュタインの演奏のレコードを聞いて、音楽が大好きになった。",
    },
    {
      title: "地下室の実験室",
      body: "子どものころは、フットボールやバスケットボールのほか、化学や電気、電子工作にも夢中で、地下室に実験室をつくっていた。",
    },
    {
      title: "高校を3年で",
      body: "大学のある町の高校を3年で卒業した。夏休みに化学や物理も学んだ。",
    },
  ],
  impact: {
    lead: "制限酵素は、DNA を決まった場所で切る道具として、遺伝子の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "DNA の切り方",
        value: "1970年",
        note: "制限酵素が、左右対称の並びのまん中で DNA を切ることを示した。",
        source: {
          label: "NobelPrize.org「Hamilton O. Smith – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1978/smith/facts/",
        },
      },
      {
        label: "ジョンズ・ホプキンス大学",
        value: "1967年から",
        note: "微生物学の研究をつづけた。",
        source: {
          label: "NobelPrize.org「Hamilton O. Smith – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1978/smith/biographical/",
        },
      },
    ],
    moneyNote:
      "遺伝子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ヴェルナー・アーバー（同じ年に受賞）",
      href: "/learn/nobel/arber",
    },
    {
      label: "ダニエル・ネイサンズ（同じ年に受賞・同じ大学）",
      href: "/learn/nobel/nathans",
    },
    { label: "高校理科（生物・遺伝子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1978」",
      url: "https://www.nobelprize.org/prizes/medicine/1978/summary/",
    },
    {
      label: "NobelPrize.org「Hamilton O. Smith – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1978/smith/facts/",
    },
    {
      label: "NobelPrize.org「Hamilton O. Smith – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1978/smith/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};

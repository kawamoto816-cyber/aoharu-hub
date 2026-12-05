import type { NobelLaureate } from "../types";

// シャルル・リシェ（1913年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1913年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 実験の場所（船など）や、毒をとった生き物（イソギンチャク・クラゲ）は読んだページにないので書かない。スピーチの「動物や植物のたんぱく質の毒」まで。
// 動物実験で動物が死ぬ話は、子どもも読むページなのでくわしく書かない。
// 受賞のときの所属は、facts「ソルボンヌ大学」、biographical・スピーチ「パリ大学医学部」なので「パリ大学医学部（ソルボンヌ）」と書く。

export const RICHET: NobelLaureate = {
  id: "richet",
  group: "world",
  name: "シャルル・リシェ",
  reading: "しゃるる・りしぇ",
  nameEn: "Charles Robert Richet",
  year: 1913,
  field: "medicine",
  share: 1,
  motivationEn: "in recognition of his work on anaphylaxis",
  motivationJa: "アナフィラキシーの研究をたたえて（単独受賞）",
  living: false,
  hitokoto:
    "1回目はなんともなかった少しの毒が、しばらくして2回目に入ると、はげしい反応を起こすことを見つけ、「アナフィラキシー」と名づけた人。アレルギーの理解に大きな意味をもった。",
  photo: {
    src: "/media/nobel/richet.jpg",
    width: 400,
    height: 536,
    alt: "口ひげの男性がうでを組んでいる白黒の肖像",
    caption: "シャルル・リシェ（1913年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明（Les Prix Nobel 1913）",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Charles_Robert_Richet_5.jpg",
    },
  },
  data: [
    ["生まれ", "1850年8月26日、フランスのパリ"],
    ["亡くなった日", "1935年12月4日、パリ"],
    ["受賞", "1913年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "パリ大学医学部（ソルボンヌ）"],
    ["学び", "1869年 医学博士、1878年 理学博士"],
    [
      "しごと",
      "1887年からパリ大学医学部の生理学の教授。1878〜1902年 科学雑誌の編集長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体は、一度入った病気のもとに対して、守る力（免疫）をつけることがある。では、同じものが2回入ると、いつも体は守られるのだろうか。",
      fig: "richet-question",
    },
    {
      title: "どう考えたか",
      body: "1902年、リシェはポルティエといっしょに、動物や植物のたんぱく質の毒を使って実験した。授賞式のスピーチによると、1回目に少しだけ注射しても、動物はほとんど反応しなかった。ところが2〜3週間後に、同じように少しだけ注射すると、はげしい反応が起きた。",
      fig: "richet-second",
    },
    {
      title: "どう確かめられたか",
      body: "守る（プロフィラキシー）のとは反対に、体が敏感になってしまうこの現象を、リシェは「アナフィラキシー」と名づけた。2回の注射を同時か数日以内にすると、反応は起きなかった。1912年には、これをまとめた本を書いた。",
      fig: "richet-allergy",
    },
  ],
  stories: [
    {
      title: "血清で免疫をうつす",
      body: "1888年、血清（血液の液体の部分）を使って、免疫をほかの動物にうつせることを実験で示した。1890年には、結核に対して、血清を人に注射する治療をおこなった。",
    },
    {
      title: "大きな辞典",
      body: "1895年から1912年まで、生理学の辞典の編集にあたり、9巻を出した。",
    },
    {
      title: "4,000をこえる論文",
      body: "biographical によると、アナフィラキシーについての論文は、1913年の時点で4,000をこえていた。",
    },
  ],
  impact: {
    lead: "アナフィラキシーの発見は、アレルギーを理解するうえで大切な意味をもちました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "アナフィラキシーの論文",
        value: "4,000以上",
        note: "1913年の時点で、アナフィラキシーについて書かれた論文の数。",
        source: {
          label: "NobelPrize.org「Charles Richet – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1913/richet/biographical/",
        },
      },
      {
        label: "反応が起きるまで",
        value: "2〜3週間後",
        note: "1回目の少しの注射から、2〜3週間後の2回目で、はげしい反応が起きた。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1913年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1913/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "アナフィラキシーの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（からだを守るしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
    { label: "ベーリング（血清療法）", href: "/learn/nobel/behring" },
    { label: "坂口志文（免疫のブレーキ）", href: "/learn/nobel/sakaguchi" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1913」",
      url: "https://www.nobelprize.org/prizes/medicine/1913/summary/",
    },
    {
      label: "NobelPrize.org「Charles Richet – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1913/richet/facts/",
    },
    {
      label: "NobelPrize.org「Charles Richet – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1913/richet/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1913年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1913/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};

import type { NijiExam } from "./types";

// 東北大学 令和8年度 (2026) 前期日程「英語のⅢと、Ⅳの問2・問3」。設問の並びと、アオハルが書いた解答例。
// 問題文は載せていない（大学の公開ページへリンクする）。設問の名前は、内容を短く言いかえたもの。
// Ⅰ・Ⅱの英文とⅣの日本文は公開されていないので、Ⅲと、選択肢だけで解けるⅣの問2・問3を載せた。
// 選択と並べかえの答えは、大学の「講評」にのっている答えと一致。英作文の例はアオハルが書いた（語数を数えて確かめた）。
// 配点は公表されている冊子に書かれていないので、目安。

export const TOHOKU_2026_EIGO: NijiExam = {
  id: "tohoku-2026-eigo",
  univ: "東北大学",
  year: "2026年度",
  kind: "一般選抜（前期日程）",
  subject: "英語（Ⅲ・Ⅳの一部）",
  minutes: 35,
  timeNote: "英語は大問4つで100分です（問題冊子の表紙）。のせている部分の目安として35分にしています。",
  style: "kijutsu",
  total: 35,
  page: "https://admissions.tohoku.ac.jp/ja/materials/ito/",
  qPage: "https://admissions.tohoku.ac.jp/ja/adcms/wp-content/uploads/2026/05/eq_2026english.pdf",
  pageLabel: "東北大学 令和8(2026)年度 前期日程 英語（Ⅲ・Ⅳの一部）（試験問題・出題意図）",
  pointsNote: "問題冊子に、大問ごとの配点は書かれていません。大問と設問の点は、アオハルの目安です。",
  checked: "選択と並べかえの答えは、東北大学が公表している「講評」の答えと一致しました。ここにある解答例と解説は東北大学が公表したものではなく、アオハルが書いたものです。Ⅰ・Ⅱの英文とⅣの日本文は、大学が著作権の都合で公開していないため、Ⅰ・ⅡとⅣの問1はのせていません。Ⅳの問2・問3は、日本文がなくても、選択肢と英文の形から解けます。",
  daimon: [
    {
      no: "Ⅲ",
      theme: "講義のあとの会話「21世紀の本の未来」",
      minutes: 25,
      blocks: [
        {
          title: "1)・2)",
          items: [
            { id: "1)(1)", name: "scenario に近い意味の語（選択）", pt: 2, unit: "h-eng-skill-chobun", ans: "(D) outcome", why: "「最悪の筋書き」とは、これから起こりうる結果のこと。すでに起きた fact ではない。" },
            { id: "1)(2)", name: "orality に近い意味の語（選択）", pt: 2, unit: "h-eng-skill-chobun", ans: "(C) speech", why: "直後に「話しことばの知識から書きことばの知識へ」という言いかえがある。oral（口の）と同じ仲間の語。" },
            { id: "1)(3)", name: "resurgence に近い意味の語（選択）", pt: 2, unit: "h-eng-skill-chobun", ans: "(A) revival", why: "re-（ふたたび）＋ surge（わき上がる）。いちど下がった人気がもどることで、ただの increase（増加）とはちがう。" },
            { id: "1)(4)", name: "archive に近い意味の語（選択）", pt: 2, unit: "h-eng-skill-chobun", ans: "(A) collection", why: "何千もの資料がおさめられたデータベースの話。集めて保管したもの。" },
            {
              id: "2)",
              name: "本の未来について、2人の学生のどちらに賛成かと、その理由2つ（60〜80語）",
              pt: 17,
              unit: "h-eng-skill-jiyu",
              lesson: "e5",
              steps: [
                ["どちらに賛成かを、はじめの文ではっきり書いた", 3],
                ["理由を2つ、First / Second などで分けて書き、それぞれに例や説明を1文そえた", 7],
                ["会話の中の2人の考え（紙の本のよさ／電子書籍やオーディオブックの便利さ）に合った内容にした", 2],
                ["文法・つづりが正しい", 3],
                ["60〜80語におさめた", 2],
              ],
              ex: [
                "I agree with Anita. First, digital books are easier to carry. Students often need many heavy textbooks, but a single tablet can hold all of them, so we can study on a train or in a park. Second, digital books are more useful for research. We can search for a word in seconds and open thousands of articles without going to the library. Paper books are beautiful, but I think most reading will be done on screens. (77 words)",
                "（解答例の1つです。Keisuke に賛成しても、点は変わりません。）",
              ],
            },
          ],
        },
      ],
    },
    {
      no: "Ⅳ",
      theme: "社会調査についての文章の英訳（問2・問3の並べかえ）",
      minutes: 10,
      blocks: [
        {
          title: "問2・問3",
          items: [
            { id: "問2", name: "社会調査の発達を説明する英文の並べかえ（空欄①②③の記号）", pt: 5, unit: "h-eng-gram-kandai", ans: "① (J)、② (H)、③ (I)", why: "which broadens our knowledge and sometimes becomes a force to (break …)。先行詞を説明する which のあとに、動詞が2つ and でならぶ。主語は The development なので、broadens・becomes と -s がつく。" },
            { id: "問3", name: "「どれほど…であっても」の英文の並べかえ（空欄①②③の記号）", pt: 5, unit: "h-eng-gram-setsuzokushi", ans: "① (D)、② (E)、③ (B)", why: "however important social surveys may be to modern (society)。however のすぐあとに形容詞を置き、そのあとは主語＋may be の順。how と are は使わない。" },
          ],
        },
      ],
    },
  ],
};

import type { GuideArticle } from "../types";

// 小学校の英語でよくあるまちがい（2026-12-17 戦略キュー S50 の12本目）。
// 小学生の保護者向け。アオハルラーンの単元データ（lec.mistakes）にあるまちがいの例だけで書き、新しい事実や数字は足さない。成績や効果の約束はしない。

export const article: GuideArticle = {
  slug: "eigo-machigai-shogakko",
  title: "小学校の英語でよくあるまちがい｜答え方、大文字、a と an、過去の形",
  description:
    "「Do you like 〜? — Yes, I like.」「i am from Japan.」「I want a apple.」「I goed」。小学校の英語でよく見られるまちがいの例と正しい言い方、保護者の方が家でかけられる声をまとめました。",
  segment: "highschool",
  topic: "katei",
  keywords: ["小学生 英語 まちがい", "小学校 英語 家庭学習", "Yes I do 答え方", "a an 使い分け 小学生", "英語 大文字 ルール 小学生"],
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  lead:
    "小学校の英語のまちがいには、「聞かれ方に合わない答え方」「大文字にするところ」「a と an」「すんだことの言い方」など、くり返し出てくる型があります。この記事では、アオハルラーンの単元ページにのせている、小学校の英語のよくあるまちがいの例を紹介します。",
  sections: [
    {
      heading: "聞かれ方に合わせて答える",
      blocks: [
        {
          type: "list",
          items: [
            "Do you like dogs? — Yes, I like. → Do you 〜? には do を使って Yes, I do.",
            "Can you jump high? — Yes, I do. → Can でたずねられたら can で答えて Yes, I can.",
            "How are you? に Yes. と答える → 様子を聞く言葉なので I'm fine. のように答える",
            "What sport do you like? — Yes, I do. → 「何のスポーツ？」なので I like baseball. のように名前で答える",
            "How's the weather? に It's Sunday. と答える → Sunday は日曜日、sunny は晴れ。It's sunny.",
            "Nice to meet you. に同じ言葉で返す → too をつけて Nice to meet you, too.",
          ],
        },
        { type: "p", text: "Do でたずねられたら do、Can でたずねられたら can で答えます。What や How でたずねられたら、Yes・No ではなく、聞かれたことを答えます。" },
      ],
    },
    {
      heading: "大文字で書くところ",
      blocks: [
        {
          type: "list",
          items: [
            "i am from Japan. → I は文のはじめでなくても、いつも大文字",
            "My name is ken. → 人の名前のはじめの文字は大文字で Ken",
            "I'm from osaka. → 町や国の名前も大文字で始めて Osaka",
            "monday、august → 曜日や月の名前も大文字で始めて Monday、August",
            "I like japanese. → Japanese（国語・日本語）は、ことばの名前なので大文字",
          ],
        },
      ],
    },
    {
      heading: "a と an、s をつけるところ",
      blocks: [
        {
          type: "list",
          items: [
            "I want a apple. → apple はアに近い音で始まるので an をつけて an apple",
            "I want to be a artist. → artist は母音の音で始まるので an artist",
            "I want to be teacher. → 仕事の言葉の前には a をつけて a teacher",
            "This is a my bag. → my や your をつけたら a はつけない",
            "Three apple, please. → 2つ以上のときは、物の名前の終わりに s をつけて apples",
          ],
        },
      ],
    },
    {
      heading: "すんだことを言うとき（5・6年）",
      blocks: [
        {
          type: "list",
          items: [
            "I goed to the park yesterday. → go は ed をつけず went に形が変わる",
            "We seed a big temple. → see も ed をつけず saw に形が変わる",
            "I enjoy fishing last Sunday. → この前の日曜日のことなので enjoyed",
            "（きのうの話で）It is fun. → すんだことの感想なので It was fun.",
          ],
        },
      ],
    },
    {
      heading: "保護者の方の声のかけ方",
      blocks: [
        {
          type: "list",
          items: [
            "答えにまよったら「何て聞かれた？ Do？ Can？ What？」と、聞かれ方を一緒に確かめる",
            "書いた英語は「大文字にするところは、どこかな？」と見直してもらう",
            "すんだことの話なら「それは、きのうのこと？」と聞いて、形を考えてもらう",
            "まちがえたら、しからずに「どう考えて、そう書いたの？」と考え方を聞く",
          ],
        },
        {
          type: "note",
          text: "ここで紹介したまちがいは、どれもアオハルラーンの単元ページにのせている例です。お子さんのまちがいが、どの型に近いかを見る手がかりにしてください。",
        },
      ],
    },
    {
      heading: "無料で使える教材",
      blocks: [
        {
          type: "p",
          text: "アオハルラーンでは、小学校の英語の単元ごとに、図でまとめた授業と確認の問題、よくあるまちがいの例を、登録なしの無料で使えます。小学生向けの単元には、ふりがながついています。",
        },
      ],
    },
  ],
  faq: [
    { q: "Do you like 〜? に Yes, I like. と答えてしまいます。", a: "Do you 〜? とたずねられたら、do を使って Yes, I do. か No, I don't. で答えます。Can でたずねられたら can で答えます。" },
    { q: "a と an は、どう使い分けますか？", a: "apple や artist のように、母音の音で始まる言葉の前は an を使います。my や your をつけたときは、a も an もつけません。" },
    { q: "アオハルラーンは無料ですか？", a: "単元ごとの授業と確認の問題は、登録なしの無料で使えます。" },
  ],
  sources: [],
  cta: {
    app: "learn",
    heading: "まちがえた単元から、見直す",
    text: "小学校の英語の単元ごとに、授業と確認の問題、よくあるまちがいの例を見られます。無料、登録なしで使えます。",
    button: "英語の単元を見る",
  },
  noSeasonPass: true,
};

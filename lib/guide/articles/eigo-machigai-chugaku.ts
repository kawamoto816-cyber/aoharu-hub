import type { GuideArticle } from "../types";

// 中学校の英語でよくあるまちがい（2026-12-19 自動制作 S57 の2本目。中学生の保護者向け）。
// アオハルラーンの単元データ（lec.mistakes）にあるまちがいの例だけで書き、新しい事実や数字は足さない。成績や効果の約束はしない。

export const article: GuideArticle = {
  slug: "eigo-machigai-chugaku",
  title: "中学校の英語でよくあるまちがい｜be動詞と一般動詞・過去形・比較・受け身・現在完了",
  description:
    "「I am play」「Did you went」「interestinger」「was write」「have visited ～ last year」。中学校の英語でよく見られるまちがいの例と正しい形、保護者の方が家でかけられる声をまとめました。",
  segment: "highschool",
  topic: "katei",
  keywords: ["中学 英語 まちがい", "be動詞 一般動詞 ちがい", "過去形 did 原形", "比較級 more まちがい", "現在完了 過去形 ちがい"],
  publishedAt: "2026-12-19",
  updatedAt: "2026-12-19",
  lead:
    "中学校の英語のまちがいには、「動詞の形」にまつわるものがくり返し出てきます。be動詞と一般動詞をいっしょに使う、did や will のあとを原形にしない、などです。この記事では、アオハルラーンの単元ページにのせている、中学校の英語のよくあるまちがいの例を、学年の順に紹介します。",
  sections: [
    {
      heading: "1年：be動詞と一般動詞・過去形",
      blocks: [
        {
          type: "list",
          items: [
            "I am play the piano. → be動詞と一般動詞は並べない。I play the piano.",
            "Ken and I am classmates. → 主語は2人なので are",
            "Is she a teacher? — Yes, she does. → be動詞でたずねられたら be動詞で答えて Yes, she is.",
            "She doesn't likes cats. → does を使ったら、あとの動詞は原形。doesn't like",
            "My brother studys English. → 「子音字＋y」で終わる語は y を i にかえて studies",
            "Did you went to the park? → did を使ったら、あとの動詞は原形。Did you go",
            "I didn't busy yesterday. → busy は形容詞で、動詞は be動詞。I wasn't busy",
          ],
        },
        { type: "p", text: "be動詞の文か、一般動詞の文か。これを先に決めると、否定や疑問の作り方（not の位置、do / does / did を使うか）が決まります。" },
      ],
    },
    {
      heading: "2年：未来・不定詞・比較・受け身",
      blocks: [
        {
          type: "list",
          items: [
            "She will plays the piano. → will のあとは主語に関係なく原形。will play",
            "I going to visit Kyoto. → be going to の be動詞を落とさない。I am going to",
            "She wants to plays the piano. → to のあとは必ず原形。to play",
            "This book is interestinger than that one. → 長い語は前に more。more interesting",
            "This is gooder than that. → good の比較級は better",
            "This letter was write by Ken. → be動詞のあとは過去分詞。was written",
            "Did this book written by him? → 受け身の疑問文は be動詞を前に出す。Was this book written",
          ],
        },
      ],
    },
    {
      heading: "3年：現在完了・不定詞・関係代名詞",
      blocks: [
        {
          type: "list",
          items: [
            "I have visited Kyoto last year. → last year のように過去をはっきり示すことばがあるときは過去形。I visited",
            "I have lived here since three years. → 期間は for。for three years",
            "Did you have finished it? → 現在完了の疑問文は have を前に出す。Have you finished it?",
            "I want that you come. → 「人に〜してほしい」は want＋人＋to＋原形。I want you to come.",
            "I don't know how cook it. → 「〜のしかた」は how to＋原形",
            "This is the book which I bought it yesterday. → which が目的語の役をしているので it は書かない",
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
            "まよったら「その文の動詞はどれ？ be動詞？」と聞く",
            "did・will・to・can のあとの動詞を指して「ここは、もとの形？」と確かめる",
            "まちがえたら、しからずに「どう考えて、その形にしたの？」と考え方を聞く",
            "同じまちがいが続くときは、ひとつ前の学年の単元にもどって確かめる",
          ],
        },
        {
          type: "note",
          text: "ここで紹介したまちがいは、どれもアオハルラーンの単元ページにのせている例です。お子さんのまちがいが、どの取りちがえに近いかを見る手がかりにしてください。",
        },
      ],
    },
    {
      heading: "無料で使える教材",
      blocks: [
        {
          type: "p",
          text: "アオハルラーンでは、中学校の英語の単元ごとに、図でまとめた授業と確認の問題、よくあるまちがいの例、前の学年へのさかのぼりを、登録なしの無料で使えます。",
        },
      ],
    },
  ],
  faq: [
    { q: "「I am play」と書いてしまいます。", a: "be動詞と一般動詞は並べません。「〜する」なら I play、「〜している」なら I am playing のように、文の形を先に決めます。" },
    { q: "現在完了と過去形は、どう使い分けますか？", a: "last year のように、はっきり過去を示すことばがあるときは過去形を使います。現在完了は、過去から今までのつながりを表します。" },
    { q: "アオハルラーンは無料ですか？", a: "単元ごとの授業・確認の問題・さかのぼりは、登録なしの無料で使えます。" },
  ],
  sources: [],
  cta: {
    app: "learn",
    heading: "まちがえた単元から、さかのぼる",
    text: "中学校の英語の単元ごとに、授業と確認の問題、よくあるまちがいの例を見られます。無料、登録なしで使えます。",
    button: "英語の単元を見る",
  },
  noSeasonPass: true,
};

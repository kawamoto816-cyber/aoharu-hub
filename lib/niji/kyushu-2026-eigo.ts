import type { NijiExam } from "./types";

// 九州大学 令和8年度 (2026) 一般選抜（前期日程）「英語の〔4〕」。設問の並びと、アオハルが書いた解答例。
// 問題文は載せていない（大学の公開ページへリンクする）。設問の名前は、内容を短く言いかえたもの。
// 大学が公表している「標準解答例」と内容を照らし合わせ、文章はアオハルが書いた。大問の配点は問題冊子のとおり。
// 〔1〕〜〔3〕の英文と〔5〕の図は公開されていないので載せていない。
// 試験時間の出典：令和8年度 一般選抜募集要項 https://www.kyushu-u.ac.jp/f/63981/R8_ippanboshuyoko.pdf

export const KYUSHU_2026_EIGO: NijiExam = {
  id: "kyushu-2026-eigo",
  univ: "九州大学",
  year: "2026年度",
  kind: "一般選抜（前期日程）",
  subject: "英語（英作文〔4〕）",
  style: "kijutsu",
  minutes: 25,
  timeNote: "英語は大問5つで120分です（令和8年度 一般選抜募集要項）。のせている1題ぶんの目安として25分にしています。",
  total: 40,
  page: "https://www.kyushu-u.ac.jp/ja/admission/faculty/exam_question",
  qPage: "https://www.kyushu-u.ac.jp/f/65329/2026_eigo_kyudai.pdf",
  pageLabel: "九州大学 令和8(2026)年度 一般選抜（前期日程） 英語（英作文〔4〕）（試験問題・標準解答例・出題意図）",
  pointsNote: "〔4〕の配点（40点）は問題冊子のとおりです。チェック表の点は、アオハルの目安です。",
  checked: "九州大学が公表している「標準解答例」と、答えの内容が合うことを確かめました。ここにある解答例と解説は九州大学が公表したものではなく、アオハルが書いたものです。〔1〕〜〔3〕の英文と〔5〕の図は、大学の公開ページでも公開されていないため、のせていません。",
  daimon: [
    {
      no: "4",
      theme: "（英作文）よい先生に欠かせない3つの力",
      minutes: 25,
      blocks: [
        {
          title: "約100語の英作文",
          items: [
            {
              id: "英作文",
              name: "よい先生に欠かせない力を3つ挙げて、約100語で説明する",
              pt: 40,
              unit: "h-eng-skill-jiyu",
              lesson: "e3",
              steps: [
                ["よい先生の力を、ちょうど3つ挙げている", 9],
                ["3つのそれぞれに、理由や具体例がある", 12],
                ["1つの段落で、First / Second / Finally などで順序がわかる", 7],
                ["文法・つづり・語の使い方が正しく、約100語にまとまっている", 12],
              ],
              ex: [
                "Good teachers need three essential abilities. First, they must be able to explain difficult ideas in simple words. If students do not understand the basics, they soon stop trying. Second, they need the ability to listen. By asking questions and paying attention to the answers, teachers can find out where each student is having trouble. Finally, good teachers can encourage people. Everyone makes mistakes while learning, and a kind comment at the right moment gives students the courage to try again. Knowledge is of course important, but without these three abilities, a teacher cannot help students to learn by themselves.",
                "（100語。3つの力＝やさしく説明する力・聞く力・はげます力。解答例の1つです。別の力を挙げてもかまいません。）",
              ],
            },
          ],
        },
      ],
    },
  ],
};

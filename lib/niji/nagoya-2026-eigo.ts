import type { NijiExam } from "./types";

// 名古屋大学 令和8年度 (2026) 一般選抜（前期日程）「英語」。設問の並びと、アオハルが解いて書いた解答例。
// 問題文は載せていない（大学の公開ページへリンクする）。設問の名前は、内容を短く言いかえたもの。
// 大問Ⅰ・Ⅱ（長文読解）は英文が著作権の都合で公開されていないので、Ⅲ（会話文）・Ⅳ（資料英作文）だけを載せた。
// 選択問題の答えは、大学が公表している「正解・解答例」と照らし合わせた。英作文の例はアオハルが書き、語数を数えて確かめた。
// 試験時間の出典：令和8年度 学生募集要項 https://www.nagoya-u.ac.jp/admissions/exam/upload/R8_application_guide.pdf

export const NAGOYA_2026_EIGO: NijiExam = {
  id: "nagoya-2026-eigo",
  univ: "名古屋大学",
  year: "2026年度",
  kind: "一般選抜（前期日程）",
  subject: "英語",
  minutes: 50,
  timeNote: "英語は全体で105分です（令和8年度 学生募集要項）。長文読解の2題は英文が公開されていないので、会話文と英作文だけを50分の目安で解きます。",
  style: "kijutsu",
  total: 60,
  page: "https://www.nagoya-u.ac.jp/admissions/exam/data/answer/sub/index.html",
  qPage: "https://www.nagoya-u.ac.jp/admissions/exam/upload/5_r8mondai_eng.pdf",
  pageLabel: "名古屋大学 令和8(2026)年度 一般選抜（前期日程） 英語（試験問題・出題の意図・正解、解答例）",
  pointsNote: "名古屋大学は大問ごとの配点を公表していません。2題を30点ずつの60点満点としたのは、アオハルの目安です。",
  checked: "選択問題の答えは、名古屋大学が公表している「正解・解答例」と合うことを確かめました。考え方・解説と英作文の例は名古屋大学が公表したものではなく、アオハルが書いたものです。大問Ⅰ・Ⅱ（長文読解）は、大学が著作権の都合で英文を公開していないため、のせていません。",
  daimon: [
    {
      no: "Ⅲ",
      theme: "会話文：英語の授業の発表練習（リモートワークの未来）",
      minutes: 25,
      blocks: [
        {
          title: "1〜5",
          items: [
            { id: "1", name: "5つの空欄に入る語", pt: 10, unit: "h-eng-skill-chobun", ans: "① G (transforming)、② A (beginning)、③ D (connecting)、④ F (running)、⑤ B (comparing)", why: "①「これまでの雇用のしくみを変えつつある」。②「具体的なイメージで始めてみて」（try ～ing）。③「オンラインでつながる働き手たち」。④ run short of time で「時間が足りなくなる」。⑤「長所と短所をくらべる図」。" },
            { id: "2", name: "straight out of the gate の意味として、会話に合わないもの", pt: 2, unit: "h-eng-skill-chobun", ans: "B (excessively)", why: "「始まってすぐに」という意味で、聞き手の準備ができる前に、という気持ちもふくむ。「度をこして」という量の意味は、同じ文の too many が表している。" },
            { id: "3", name: "会話の内容と合わないもの2つ", pt: 4, unit: "h-eng-skill-chobun", ans: "A、D", why: "A：抽象的な語をさけるのは出だしの話で、Mike はその後なら使ってよいと言っている。D：健康と法律の話は出るが、お金（financial）の話は出てこない。" },
            { id: "4", name: "発表の中で、答えを求めない問いかけになりやすいもの2つ", pt: 4, unit: "h-eng-skill-chobun", ans: "C、E", why: "「何が結論できるでしょうか」「なぜこれが重要なのでしょうか」は、聞き手に考えさせ、自分で答えを続けるための問い。A・B・D は、相手の答えが必要な質問。" },
            {
              id: "5",
              name: "リモートと職場のどちらで働きたいか（30〜40語）",
              pt: 10,
              unit: "h-eng-skill-jiyu",
              lesson: "e5",
              steps: [
                ["どちらがよいか、立場をはっきり書いた", 2],
                ["理由を具体的に書いた", 4],
                ["文法・つづりが正しい", 3],
                ["30〜40語で、最後に語数を書いた", 1],
              ],
              ex: [
                "I would rather work in an office. When I have a problem, I can ask someone sitting near me and solve it quickly. Also, going to a different place helps me separate my job from my private life. (38 words)",
                "（解答例の1つです。チェック表の項目ができていれば、内容や意見はちがってかまいません。）",
              ],
            },
          ],
        },
      ],
    },
    {
      no: "Ⅳ",
      theme: "資料つきの英作文：子どもが親といっしょに寝る割合の国際比較",
      minutes: 25,
      blocks: [
        {
          title: "1・2",
          items: [
            {
              id: "1",
              name: "グラフから読みとれる傾向と、考えられる理由（40〜50語）",
              pt: 16,
              unit: "h-eng-skill-jiyu",
              lesson: "e5",
              steps: [
                ["傾向を正しく書いた（例：アジアの国で高く、欧米やオーストラリアで低い）", 5],
                ["国名や数字など、グラフの具体的な情報を入れた", 3],
                ["考えられる理由を書いた（断定せず may などを使う）", 4],
                ["文法・つづりが正しい", 3],
                ["40〜50語で、最後に語数を書いた", 1],
              ],
              ex: [
                "In all five Asian countries shown, more than half of the children sleep with their parents, while the rate is below 15% in Australia, Germany, Italy, and the UK. This may be because many Asian families value physical closeness, whereas Western parents often give children their own rooms. (48 words)",
                "（解答例の1つです。チェック表の項目ができていれば、内容や意見はちがってかまいません。）",
              ],
            },
            {
              id: "2",
              name: "親といっしょに寝ることの、よい点または問題点を1つ（30〜40語）",
              pt: 14,
              unit: "h-eng-skill-jiyu",
              lesson: "e5",
              steps: [
                ["よい点か問題点を、1つにしぼって書いた", 4],
                ["そう考える理由や例を書いた", 6],
                ["文法・つづりが正しい", 3],
                ["30〜40語で、最後に語数を書いた", 1],
              ],
              ex: [
                "One drawback is that parents may not sleep well. Small children often move or wake up during the night, so parents sharing a bed with them can become tired and find it hard to concentrate at work. (37 words)",
                "（解答例の1つです。チェック表の項目ができていれば、内容や意見はちがってかまいません。）",
              ],
            },
          ],
        },
      ],
    },
  ],
};

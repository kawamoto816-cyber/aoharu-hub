import type { NijiExam } from "./types";

// 名古屋大学 令和7年度 (2025) 一般選抜（前期日程）「英語」。設問の並びと、アオハルが解いて書いた解答例。
// 問題文は載せていない（大学の公開ページへリンクする）。設問の名前は、内容を短く言いかえたもの。
// 大問Ⅰ・Ⅱ（長文読解）は英文が著作権の都合で公開されていないので、Ⅲ（会話文）・Ⅳ（英作文）だけを載せた。
// 選択問題の答えは、大学が公表している「正解・解答例」と照らし合わせた。英作文の例はアオハルが書き、語数を数えて確かめた。

export const NAGOYA_2025_EIGO: NijiExam = {
  id: "nagoya-2025-eigo",
  univ: "名古屋大学",
  year: "2025年度",
  kind: "一般選抜（前期日程）",
  subject: "英語",
  minutes: 50,
  timeNote: "長文読解の2題は英文が公開されていないので、会話文と英作文だけを50分の目安で解きます。令和8年度の学生募集要項では、英語は全体で105分です（令和7年度の時間は確かめられていません）。",
  style: "kijutsu",
  total: 60,
  page: "https://www.nagoya-u.ac.jp/admissions/exam/data/answer/sub/post_638.html",
  qPage: "https://www.nagoya-u.ac.jp/admissions/exam/upload/5_r7mondai_eng.pdf",
  pageLabel: "名古屋大学 令和7(2025)年度 一般選抜（前期日程） 英語（試験問題・出題の意図・正解、解答例）",
  pointsNote: "名古屋大学は大問ごとの配点を公表していません。2題を30点ずつの60点満点としたのは、アオハルの目安です。",
  checked: "選択問題の答えは、名古屋大学が公表している「正解・解答例」と合うことを確かめました。考え方・解説と英作文の例は名古屋大学が公表したものではなく、アオハルが書いたものです。大問Ⅰ・Ⅱ（長文読解）は、大学が著作権の都合で英文を公開していないため、のせていません。",
  daimon: [
    {
      no: "Ⅲ",
      theme: "会話文：50年後の世界についての記事（火星への移住）",
      minutes: 25,
      blocks: [
        {
          title: "1〜5",
          items: [
            { id: "1", name: "下線部（1）something like that が指す仕事", pt: 4, unit: "h-eng-skill-chobun", ans: "B", why: "直前の「畑や鉱山で働くかわりに」を受けている。「今の事務の仕事をやめて、そういう仕事をしたい？」とたずねている。" },
            { id: "2", name: "下線部（2）the Wild West の説明", pt: 4, unit: "h-eng-skill-chobun", ans: "E", why: "次の文で「法と秩序を守らせる人がいない」と説明している。西部開拓時代のような無法の状態、という意味。C は前の文にある「今のパソコンごしの争い」の話。" },
            { id: "3", name: "会話から、正しいと考えられるもの", pt: 4, unit: "h-eng-skill-chobun", ans: "C", why: "Robert は最初から「世界があるかどうかもわからない」と言い、戦争や食べ物の心配をならべている。E は always が言いすぎで、Sandra は2回、相手の意見をみとめている。" },
            { id: "4", name: "会話の内容と合わないもの2つ", pt: 6, unit: "h-eng-skill-chobun", ans: "B、D", why: "B：養殖に反対する理由として、川の汚れの話はしていない（魚のために川をきれいに、と言っている）。D：Sandra は「やがて独立して自分たちの政府をつくるかも」と言っている。A は、Sandra も「はじめのうちは」とみとめている。C の squeamish は「気持ち悪がる」。" },
            {
              id: "5",
              name: "50年たっても変わらないものを、例を1つあげて書く（30〜40語）",
              pt: 12,
              unit: "h-eng-skill-jiyu",
              lesson: "e5",
              steps: [
                ["変わらないものを1つ、はっきり書いた", 3],
                ["それを支える具体的な例を1つ書いた", 5],
                ["文法・つづりが正しい（未来のことを will などで書いた）", 3],
                ["30〜40語で、最後に語数を書いた", 1],
              ],
              ex: [
                "I believe people will still enjoy eating together in fifty years. For example, even if robots cook every meal, families will sit around the same table on birthdays, because sharing food is a simple way to feel close. (38 words)",
                "（解答例の1つです。チェック表の項目ができていれば、内容や意見はちがってかまいません。）",
              ],
            },
          ],
        },
      ],
    },
    {
      no: "Ⅳ",
      theme: "英作文：SNS が社会と自分にあたえる影響",
      minutes: 25,
      blocks: [
        {
          title: "1・2",
          items: [
            {
              id: "1",
              name: "SNS が社会のコミュニケーションにあたえた影響（三人称で、30〜40語）",
              pt: 14,
              unit: "h-eng-skill-jiyu",
              lesson: "e5",
              steps: [
                ["影響を具体的に書いた", 6],
                ["三人称で書き、自分の体験を例にしていない", 4],
                ["文法・つづりが正しい", 3],
                ["30〜40語で、最後に語数を書いた", 1],
              ],
              ex: [
                "Social media has made communication faster and wider. News of a disaster, for instance, can reach millions of people within minutes. However, because messages are short and spread quickly, misunderstandings and false information also travel easily. (36 words)",
                "（解答例の1つです。チェック表の項目ができていれば、内容や意見はちがってかまいません。）",
              ],
            },
            {
              id: "2",
              name: "SNS がなかったら自分の生活はどう変わるか（理由を2つ、40〜50語）",
              pt: 16,
              unit: "h-eng-skill-jiyu",
              lesson: "e5",
              steps: [
                ["自分の生活がどう変わるかを、仮定法（would など）で書いた", 4],
                ["理由を1つめ、2つめと分けて書いた", 8],
                ["文法・つづりが正しい", 3],
                ["40〜50語で、最後に語数を書いた", 1],
              ],
              ex: [
                "Without social media, my life would be quieter but less convenient. First, I would have more time to read and sleep, since I often look at my phone at night. Second, it would be harder to keep in touch with friends who moved to other cities after junior high school. (50 words)",
                "（解答例の1つです。チェック表の項目ができていれば、内容や意見はちがってかまいません。）",
              ],
            },
          ],
        },
      ],
    },
  ],
};

import type { NijiExam } from "./types";

// 九州大学 令和7年度 (2025) 一般選抜（前期日程）「英語」の〔4〕〔5〕。設問の並びと、アオハルが書いた解答例。
// 問題文は載せていない（大学の公開ページへリンクする）。設問の名前は、内容を短く言いかえたもの。
// 〔1〕〜〔3〕（長文読解）の英文と〔5〕の資料は、著作権の都合で公開されていないので、英作文の〔4〕〔5〕だけを載せた。〔5〕は、設問の文だけで書ける。
// 大学は「標準解答例」を公表している。ここの英作文の例は、それとは別に、アオハルが書いたもの（語数を数えて確かめた）。

export const KYUSHU_2025_EIGO: NijiExam = {
  id: "kyushu-2025-eigo",
  univ: "九州大学",
  year: "2025年度",
  kind: "一般選抜（前期日程）",
  subject: "英語（英作文〔4〕〔5〕）",
  minutes: 45,
  timeNote: "英語は大問5つで120分です（令和8年度の一般選抜募集要項。令和7年度の時間は確かめられていません）。のせている2題ぶんの目安として45分にしています。",
  style: "kijutsu",
  total: 70,
  page: "https://www.kyushu-u.ac.jp/ja/admission/faculty/exam_question",
  qPage: "https://www.kyushu-u.ac.jp/f/61067/2025_eigo_kyudai.pdf",
  pageLabel: "九州大学 令和7(2025)年度 一般選抜（前期日程） 英語（試験問題・標準解答例・出題意図）",
  pointsNote: "〔4〕40点・〔5〕30点は問題冊子のとおりです（英語全体は200点）。チェック表の点は、アオハルの目安です。",
  checked: "英作文の例とチェック表は、九州大学が公表したものではなく、アオハルが書いたものです。大学の「標準解答例」には、別の解答例がのっています。〔1〕〜〔3〕（長文読解）の英文と〔5〕の資料は、大学が著作権の都合で公開していないため、〔1〕〜〔3〕はのせていません。〔5〕は、資料がなくても設問の文だけで書けます。",
  daimon: [
    {
      no: "4",
      theme: "英作文：島への旅行の2つのプランから、1つをえらんで理由を書く",
      minutes: 25,
      blocks: [
        {
          title: "約100語",
          items: [
            {
              id: "4",
              name: "時刻表を見て、プラン A（フェリー）か B（飛行機）をえらび、理由を説明する（約100語）",
              pt: 40,
              unit: "h-eng-skill-jiyu",
              lesson: "e5",
              steps: [
                ["どちらのプランをえらぶかを、はじめにはっきり書いた", 6],
                ["時刻表の数字（出発や到着の時刻・料金・島にいられる時間）を、理由の根拠に使った", 12],
                ["えらばなかったプランの良い点や、えらんだプランの弱い点にもふれた", 8],
                ["文法・つづりが正しく、First / Second / However などで文をつないだ", 10],
                ["100語前後（90〜110語くらい）で、最後に語数を書いた", 4],
              ],
              ex: [
                "I would choose Plan A. First, the ferry costs only 15,000 yen, which is half the price of the flight. As a university student, I could spend the 15,000 yen I save on local seafood and the museum. Second, the trip itself would be part of the fun, because I could watch the sea and the islands from the deck for more than five hours. It is true that Plan B gives me much more free time on the island, and I would have to get up very early on the first day. However, I can sleep on the ferry, so this is not a serious problem for me. (109 words)",
                "（解答例の1つです。チェック表の項目ができていれば、えらぶプランや内容はちがってかまいません。）",
              ],
            },
          ],
        },
      ],
    },
    {
      no: "5",
      theme: "英作文：商店街がへることの影響を2つ説明する",
      minutes: 20,
      blocks: [
        {
          title: "約80語",
          items: [
            {
              id: "5",
              name: "日本の商店街の衰退がもたらす影響を2つ、商店街の特徴にふれて説明する（約80語）",
              pt: 30,
              unit: "h-eng-skill-jiyu",
              lesson: "e5",
              steps: [
                ["影響を2つ、First / Second などで分けて書いた", 8],
                ["それぞれを、商店街の特徴（個人の店がならぶ・店の人と客が顔見知り・祭りや行事の場になる など）と結びつけた", 10],
                ["「へったら、こうなるだろう」という形（would / may / will など）で書いた", 4],
                ["文法・つづりが正しい", 5],
                ["80語前後（70〜90語くらい）で、最後に語数を書いた", 3],
              ],
              ex: [
                "The decline of shopping streets may have two effects. First, elderly people will find daily shopping harder. These streets are lined with small shops within walking distance of homes, so without them, people who cannot drive must travel far to large stores. Second, neighborhoods may lose a place to meet. Shop owners know their customers by name and hold seasonal festivals together. If the shops close, residents will have fewer chances to talk with each other, and local ties will become weaker. (82 words)",
                "（解答例の1つです。チェック表の項目ができていれば、えらぶプランや内容はちがってかまいません。）",
              ],
            },
          ],
        },
      ],
    },
  ],
};

import type { GuideArticle } from "../types";

// 家庭学習が続かないとき（2026-12-16 戦略キュー S50 の5本目）。
// 研究は2本だけ（/learn/manabikata と同じ。書誌と要旨は 12/16 に PubMed と Stanford のページで確かめた）。効果の約束はしない。

export const article: GuideArticle = {
  slug: "kateigakushu-tsuzukanai",
  title: "家庭学習が続かないときに、見直したい3つのこと｜量より「1日1単元」と「思い出す練習」",
  description:
    "家庭学習が続かないとき、やる気より先に見直せることがあります。1日の量を1単元に小さくする、読み直すより思い出す練習にする、人に教える場面をつくる。学習の研究も紹介しながら、保護者の方の声のかけ方をまとめました。",
  segment: "highschool",
  topic: "katei",
  keywords: ["家庭学習 続かない", "勉強 続かない 中学生", "勉強 習慣 つける 方法", "家庭学習 声かけ", "勉強 やる気 出ない 子ども"],
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  lead:
    "「毎日勉強すると決めたのに、3日で止まってしまう」。家庭学習が続かないとき、まず疑いたくなるのは本人のやる気です。でも、その前に見直せることがあります。この記事では、量・やり方・人とのつながりの3つから、続けやすくする工夫を紹介します。",
  sections: [
    {
      heading: "量を「1日1単元」に小さくする",
      blocks: [
        { type: "p", text: "続かない理由のひとつは、1日の量が大きすぎることです。「きょうは数学を2時間」より、「きょうはこの1単元」のほうが、始めるのも終わるのも見えやすくなります。終わったことがはっきりすると、次の日も始めやすくなります。" },
      ],
    },
    {
      heading: "読み直すより、思い出す練習にする",
      blocks: [
        { type: "p", text: "教科書を何度も読み直すと「覚えた」という気持ちになりますが、本当に思い出せるかは別です。学習の研究では、文章を学んだあとに、テストで思い出す練習をした人と、読み直した人を比べたものがあります。5分後のテストでは読み直したほうが成績がよく、2日後と1週間後では、思い出す練習をしたほうがよく覚えていました。読み直した人のほうが「覚えた」という自信は高かった、とも報告されています。" },
        { type: "note", text: "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255." },
        { type: "p", text: "家では、読む前に問題を2〜3問ためし、読んだあとにもう一度同じ問題をためすだけでも、「思い出す」時間をつくれます。" },
      ],
    },
    {
      heading: "人に教える場面をつくる",
      blocks: [
        { type: "p", text: "自分のためより、だれかのためのほうが、がんばれることがあります。コンピューターの中の「教えられる生徒」に教える形で学んだ子どもたちが、自分のために学ぶときより学習に多くの時間をかけた、という研究があります。研究者はこれを「プロテジェ効果」とよんでいます。" },
        { type: "note", text: "Chase, C. C., Chin, D. B., Oppezzo, M. A., & Schwartz, D. L. (2009). Teachable agents and the protégé effect: Increasing the effort towards learning. Journal of Science Education and Technology, 18(4), 334–352." },
        { type: "p", text: "家では「きょう習ったことを、教えるつもりで説明して」と頼むだけでも、教える場面になります。" },
      ],
    },
    {
      heading: "保護者の方の声のかけ方",
      blocks: [
        {
          type: "list",
          items: [
            "「何時間やった？」ではなく「きょうの1単元はどれ？」と聞く",
            "点数より、読む前とあとで何が変わったかを聞く",
            "続かなかった日を責めず、次の1単元を一緒に決める",
          ],
        },
        { type: "p", text: "アオハルラーンでは、単元ごとに「読む前にためす → 読む → ハルに教える → もう一度ためす」の流れで進められます。授業と問題は登録なしの無料で使えます。" },
      ],
    },
  ],
  faq: [
    { q: "家庭学習は1日どれくらいすればいいですか？", a: "まずは時間より「1日1単元」のように、終わりが見える量から始めるのがおすすめです。" },
    { q: "読み直すだけではだめですか？", a: "読み直すと「覚えた」と感じやすいのですが、思い出せるかは別です。問題をためして思い出す時間をつくると、自分のわからない所が見えます。" },
  ],
  sources: [
    { label: "Roediger & Karpicke (2006) Psychological Science 17(3) 249–255（PubMed）", url: "https://pubmed.ncbi.nlm.nih.gov/16507066/" },
    { label: "Chase, Chin, Oppezzo & Schwartz (2009) Journal of Science Education and Technology 18(4) 334–352（Stanford Digital Repository）", url: "https://purl.stanford.edu/zm369yx3532" },
  ],
  cta: {
    app: "learn",
    heading: "きょうの1単元から",
    text: "まちがえた問題から、その前に必要な単元を見つけて、前の学年までさかのぼれます。授業と問題は無料、登録なしで使えます。",
    button: "つまずきの原因を見る",
  },
  noSeasonPass: true,
};

import { PLUS } from "@/lib/plus/config";
import type { GuideArticle } from "../types";

// 保護者むけ：家で勉強する日の「きょうやること」（2027-01-01。アオハル プラスルームを知ってもらう記事の2本目）。
// 研究は2本だけ（Roediger & Karpicke 2006・Chase ほか 2009。書誌は lib/guide/articles/kateigakushu-tsuzukanai.ts と同じで、2026-12-16 に確かめたもの）。
// 「日をあけて復習する」は、やり方の案として書く（効果の数字は書かない）。値段・日数は lib/plus/config.ts から。

export const article: GuideArticle = {
  slug: "kateigakushu-kyo-yaru-4tsu",
  title: "家で勉強する日の「きょうやること」は、4つでいい｜思い出す・新しい単元・たしかめ・教える",
  description:
    "塾に通わずに家で学ぶとき、まよいやすいのは「きょう、何をするか」です。思い出す・新しい単元・たしかめ・教えるの4つに分けると、1日の量が決めやすくなります。学習の研究も紹介しながら、保護者の方にできることをまとめました。",
  segment: "highschool",
  topic: "katei",
  keywords: ["家庭学習 何をする 中学生", "塾なし 家庭学習 やり方", "家庭学習 メニュー 1日", "復習 いつ 中学生", "家庭学習 計画 立て方"],
  publishedAt: "2027-01-01",
  updatedAt: "2027-01-01",
  lead:
    "家で勉強を始めるとき、いちばん時間がかかるのは「きょう、何をするか」を決めることかもしれません。この記事では、1日の学習を4つに分ける考え方を紹介します。4つとも、短くてかまいません。",
  sections: [
    {
      heading: "1. 思い出す（前にやった単元を、もう一度）",
      blocks: [
        { type: "p", text: "はじめに、前にやった単元の問題を、何も見ずに2〜3問ためします。学習の研究では、読み直すより、思い出す練習をしたほうが、2日後と1週間後によく覚えていた、という報告があります。" },
        { type: "note", text: "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255." },
        { type: "p", text: "やったその日より、何日かあけてからもう一度ためすと、「覚えたつもり」だった所が見つかります。" },
      ],
    },
    {
      heading: "2. 新しい単元（きょうは、1つだけ）",
      blocks: [{ type: "p", text: "新しく進めるのは、1日1単元にします。「数学を2時間」より「この1単元」のほうが、始めるのも終わるのも見えやすくなります。" }],
    },
    {
      heading: "3. たしかめ（読んだあとに、問題で）",
      blocks: [{ type: "p", text: "読んで「わかった」と感じても、解けるかどうかは別です。読んだあとに、その単元の問題を数問ためして、わからない所を見つけます。まちがえた問題は、次の日の「思い出す」に回します。" }],
    },
    {
      heading: "4. 教える（だれかに、説明する）",
      blocks: [
        { type: "p", text: "最後に、きょうの単元を、だれかに教えるつもりで説明します。コンピューターの中の「教えられる生徒」に教える形で学んだ子どもたちが、自分のために学ぶときより学習に多くの時間をかけた、という研究があります。" },
        { type: "note", text: "Chase, C. C., Chin, D. B., Oppezzo, M. A., & Schwartz, D. L. (2009). Teachable agents and the protégé effect: Increasing the effort towards learning. Journal of Science Education and Technology, 18(4), 334–352." },
        { type: "p", text: "家では「きょう習ったことを、教えるつもりで説明して」と頼むだけでも、教える場面になります。" },
      ],
    },
    {
      heading: "保護者の方にできること",
      blocks: [
        {
          type: "list",
          items: ["4つのうち、きょうはどれをやるかを、いっしょに決める", "ぜんぶできなかった日は、「思い出す」だけでもよいことにする", "週に一度、続いた日を言葉にする"],
        },
        { type: "p", text: `アオハルラーンの授業と問題は、登録なしの無料で使えます（一部の機能は有料）。学習の記録を残す「${PLUS.full}」では、この4つが「きょうのクエスト」として、きょうやる分だけ出ます（4つまで）。月${PLUS.price.monthly}円（税込）で、お試しの${PLUS.trialDays}日は0円・カードの登録は要りません。` },
        { type: "note", text: "学習の効果は、お子さんによってちがいます。成績の向上を約束するものではありません。" },
      ],
    },
  ],
  faq: [
    { q: "4つぜんぶで、どれくらいの時間がかかりますか？", a: "決まりはありません。それぞれ短くてかまいません。時間より、4つのうちどれをやったかが残るほうが、続けやすくなります。" },
    { q: "塾に通っていても、使える考え方ですか？", a: "はい。家で復習する日の組み立てとして、そのまま使えます。" },
  ],
  sources: [
    { label: "Roediger & Karpicke (2006) Psychological Science 17(3) 249–255（PubMed）", url: "https://pubmed.ncbi.nlm.nih.gov/16507066/" },
    { label: "Chase, Chin, Oppezzo & Schwartz (2009) Journal of Science Education and Technology 18(4) 334–352（Stanford Digital Repository）", url: "https://purl.stanford.edu/zm369yx3532" },
  ],
  cta: {
    app: "plus",
    heading: "きょうやることが、4つまで出る",
    text: `${PLUS.full}は、${PLUS.tagline}です。月${PLUS.price.monthly}円（税込）。お試しの${PLUS.trialDays}日は0円で、カードの登録は要りません。`,
    button: "保護者の方へのご案内を見る",
  },
  related: ["kateigakushu-kiroku-tsuzukeru", "kateigakushu-tsuzukanai"],
  noSeasonPass: true,
};

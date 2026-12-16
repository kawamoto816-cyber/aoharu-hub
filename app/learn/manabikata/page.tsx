import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";

// /learn/manabikata：アオハルラーンの学び方（2026-12-16 戦略キュー S42）。形・理由・無料の理由・有料の線。
// 研究は2本だけ。「こういう研究がある」とだけ書き、アオハルラーンの効果としては書かない（論文の書誌と要旨は 2026-12-16 に確認）。
// 新しいページなので、本番で目で確かめるまで検索には出さない（noindex・robots・リンクなし）。

export const metadata: Metadata = {
  title: "アオハルラーンの学び方（確認用）",
  robots: { index: false, follow: false },
};

const STEPS = [
  ["宣言", "何のために、いつまでに。目標を1つ決めます。定期テスト・入試・検定のように、締切のあるものから。"],
  ["ためす", "読む前に、確認の問いを3問。自分の「わからない」を、先に見つけます。"],
  ["わかる", "図と授業で、わからなかった所を読みます。1問もできなければ、その前に必要な単元へさかのぼります。"],
  ["教える", "まちがえているキャラクター「ハル」に、正しい内容とわけを教えます。"],
  ["報告", "もう一度ためして、きょうの記録を家の人に送ります。名前は入りません。"],
] as const;

const box = "rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 sm:p-5";

export default function ManabikataPage() {
  return (
    <LearnShell narrow crumbs={[{ href: "/learn", label: "まなぶ" }, { label: "学び方" }]}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">アオハルラーンの学び方</p>
      <h1 className="m-0 mt-1 text-[26px] font-black leading-tight">宣言 → ためす → わかる → 教える → 報告</h1>
      <p className="m-0 mt-2 text-[15px] leading-relaxed text-[#3A3D55]">まちがえたら、さかのぼる。1日1単元を、この順で進めます。</p>

      <ol className="m-0 mt-5 grid list-none gap-2 p-0">
        {STEPS.map(([h, t], i) => (
          <li key={h} className="flex gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white p-3.5">
            <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#1533B8] text-[13px] font-black text-white">{i + 1}</span>
            <span>
              <b className="block text-[15px]">{h}</b>
              <span className="text-[14px] leading-relaxed text-[#3A3D55]">{t}</span>
            </span>
          </li>
        ))}
      </ol>

      <section className={`${box} mt-8`}>
        <h2 className="m-0 text-[19px] font-black">なぜ「ためす」と「教える」なのか</h2>
        <p className="m-0 mt-3 text-[14.5px] leading-relaxed">読むだけでは、わかったかどうかが自分では見えにくいからです。学ぶときに「思い出す」「人に説明する」ことについては、たとえば次のような研究があります。</p>
        <div className="mt-3 grid gap-3">
          <div className="rounded-[12px] bg-[#F6F5EE] px-3.5 py-3 text-[14px] leading-relaxed">
            <p className="m-0 font-black">思い出すテストと、読み直し</p>
            <p className="m-0 mt-1">
              学生が文章を学んだあと、テストで思い出す練習をする人と、読み直す人に分けて比べた研究です。5分後のテストでは読み直したほうが成績がよく、2日後と1週間後では、テストで思い出す練習をしたほうがよく覚えていました。読み直した人のほうが「覚えた」という自信は高かった、とも報告されています。
            </p>
            <p className="m-0 mt-1.5 text-[12px] text-[#5A5D75]">
              Roediger, H. L., &amp; Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. <i>Psychological Science</i>, 17(3), 249–255.{" "}
              <a href="https://pubmed.ncbi.nlm.nih.gov/16507066/" target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline underline-offset-2">PubMed</a>
            </p>
          </div>
          <div className="rounded-[12px] bg-[#F6F5EE] px-3.5 py-3 text-[14px] leading-relaxed">
            <p className="m-0 font-black">コンピューターの中の生徒に教える</p>
            <p className="m-0 mt-1">
              中学生と小学生が、コンピューターの中の「教えられる生徒（Teachable Agent）」に教える形で学んだ研究です。自分のために学ぶときより学習に多くの時間をかけ、1つめの実験ではよく学んでいました。この差は、成績が下のほうの子どもでとくに大きかったと報告されています。研究者は、これを「プロテジェ効果」とよんでいます。
            </p>
            <p className="m-0 mt-1.5 text-[12px] text-[#5A5D75]">
              Chase, C. C., Chin, D. B., Oppezzo, M. A., &amp; Schwartz, D. L. (2009). Teachable agents and the protégé effect: Increasing the effort towards learning. <i>Journal of Science Education and Technology</i>, 18(4), 334–352.{" "}
              <a href="https://purl.stanford.edu/zm369yx3532" target="_blank" rel="noopener noreferrer" className="text-[#1533B8] underline underline-offset-2">Stanford Digital Repository</a>
            </p>
          </div>
        </div>
        <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#3A3D55]">これらはアオハルラーンを使って調べた研究ではありません。アオハルラーンの学び方は、こうした考え方をもとに組み立てています。</p>
      </section>

      <section className={`${box} mt-4`}>
        <h2 className="m-0 text-[19px] font-black">なぜ無料なのか</h2>
        <p className="m-0 mt-3 text-[14.5px] leading-relaxed">
          授業と問題は、住んでいる場所や家の事情に関係なく、だれでも使えるようにしたいからです。小学校から高校までの授業・確認の問い・単元模試・さかのぼり・計画づくりは、登録しなくても無料で使えます。
        </p>
      </section>

      <section className={`${box} mt-4`}>
        <h2 className="m-0 text-[19px] font-black">有料になるもの</h2>
        <p className="m-0 mt-3 text-[14.5px] leading-relaxed">
          人が見守る自習の時間や、入試の直前コース、志望理由書の添削のように、人の手や費用がかかるものだけを有料にしています。くわしくは保護者の方へのページにまとめています。
        </p>
        <Link href="/learn/hogosha" className="mt-3 inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline">
          保護者の方へ →
        </Link>
      </section>

      <Link href="/learn/hajime" className="mt-6 flex min-h-[52px] items-center justify-between rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[15px] font-black text-[#15172B] no-underline">
        <span>60秒で、この学び方をためす</span>
        <span aria-hidden="true">→</span>
      </Link>
    </LearnShell>
  );
}

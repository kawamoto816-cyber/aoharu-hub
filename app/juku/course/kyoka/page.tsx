import type { Metadata } from "next";
import Link from "next/link";
import { JukuNav } from "@/components/juku/JukuNav";
import { KYOKA_LESSON, KYOKA_RULES, KYOKA_STEPS } from "@/lib/juku/course";

// /juku/course/kyoka：塾・教室がそのまま使える「教科の個別指導コース」のしおり（2026-12-25）。
// 一斉の授業をしない教室（生徒がその場で解き、先生は質問を受ける形）に合わせた進め方。
// 中身は lib/juku/course.ts。料金は書かない（/juku）。成績・合格は約束しない。回数・時間・基準は目安。

export const metadata: Metadata = {
  title: "教科の個別指導コースのしおり｜塾・教室向け｜アオハルOS",
  description: "小学校から高校までの5教科の単元を使い、生徒ひとりずつの計画で進めるコースの進め方。6つのステップ、60分の授業の例、先生が声をかける目安、学習計画表をまとめています。",
  robots: { index: false, follow: false },
};

const h2 = "m-0 text-[20px] font-black leading-snug";
const label = "m-0 text-[11.5px] font-black text-[#1533B8]";

export default function KyokaCoursePage() {
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-8">
        <JukuNav here="course" />
        <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku/course" className="text-[#1533B8]">
            アオハルOS ／ 塾・教室のコースのしおり
          </Link>
        </p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[32px]">教科の個別指導コース</h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[#3A3D55]">
          小学校から高校までの5教科の単元を使い、生徒ひとりずつの計画で進めるコースです。1つの単元を「授業 → 練習 →
          単元模試」で仕上げ、先生は、単元を決めることと、先生用のページで進み具合を見ることに時間を使います。学年のちがう生徒が同じ教室にいても、同じ進め方で回せます。回数・時間・基準は目安です。
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="/docs/aoharu-os-course-kyoka.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline"
          >
            印刷用（PDF・学習計画表つき）
          </a>
          <a
            href="/docs/aoharu-os-tutorial-kyoka.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline"
          >
            先生向けチュートリアル（PDF・1枚）
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <p className="m-0 mb-5 rounded-xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-3 text-[13.5px] leading-relaxed">
          生徒さんが単元をえらぶ場所は、{" "}
          <Link href="/juku/home#kyoka" className="font-black text-[#1533B8] underline underline-offset-2">
            生徒のページ
          </Link>{" "}
          の「教科の学習」です。学年・教科・単元をえらぶと、その単元の授業が開きます。
        </p>
        <h2 className={h2}>6つのステップ</h2>
        <ol className="m-0 mt-3 grid list-none gap-2.5 p-0">
          {KYOKA_STEPS.map((s) => (
            <li key={s.no} className="rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4">
              <p className={label}>{s.when}</p>
              <p className="m-0 flex items-start gap-2 text-[17px] font-black leading-snug">
                <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-[#1533B8] text-[13px] text-white">{s.no}</span>
                {s.title}
              </p>
              <dl className="m-0 mt-2 grid gap-1.5 text-[13.5px] leading-relaxed sm:grid-cols-[3em_1fr]">
                <dt className="font-black">生徒</dt>
                <dd className="m-0 text-[#3A3D55]">{s.student}</dd>
                <dt className="font-black">先生</dt>
                <dd className="m-0 text-[#3A3D55]">{s.teacher}</dd>
              </dl>
              {s.tools.length > 0 && (
                <p className="m-0 mt-1 flex flex-wrap gap-x-4">
                  {s.tools.map((t) => (
                    <Link key={t.href} href={t.href} className="inline-flex min-h-[44px] items-center text-[13.5px] font-bold text-[#1533B8] underline underline-offset-2">
                      {t.label} →
                    </Link>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>毎回の授業（60分の例）</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">先生が教える時間を、質問と声かけに回す形です。</p>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-4">
          {KYOKA_LESSON.map((x) => (
            <li key={x.title} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className={label}>{x.time}</p>
              <p className="m-0 text-[14.5px] font-black">{x.title}</p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>先生が声をかける目安</h2>
        <div className="mt-3 overflow-x-auto rounded-2xl border-[1.5px] border-[#15172B] bg-white">
          <table className="w-full min-w-[520px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b-[1.5px] border-[#15172B] text-[12px]">
                <th className="px-3 py-2">先生用のページに出ること</th>
                <th className="px-3 py-2">すること</th>
              </tr>
            </thead>
            <tbody>
              {KYOKA_RULES.map((r) => (
                <tr key={r.sign} className="border-b border-[#E4E2D8] last:border-0">
                  <td className="px-3 py-2 font-black">{r.sign}</td>
                  <td className="px-3 py-2 text-[#3A3D55]">{r.act}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-14">
        <h2 className={h2}>始める前に</h2>
        <ul className="m-0 mt-3 grid list-disc gap-1.5 pl-5 text-[13.5px] leading-relaxed text-[#3A3D55]">
          <li>登録にはメールアドレスがいります。未成年の生徒さんは、保護者の方の同意を得てからお使いください。</li>
          <li>学校のタブレットは、学校の設定でサイトが開けない・登録できないことがあります。最初に1台で確かめてください。</li>
          <li>先生用のページに届くのは、ログインして使った分の記録です。</li>
          <li>成績や合格を約束するものではありません。</li>
        </ul>
        <a
          href="/docs/aoharu-os-otameshi-30.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] underline underline-offset-2"
        >
          お試しの30日：週ごとの進め方（PDF・1枚）
        </a>
        <br />
        <Link href="/juku/course" className="mt-2 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← コースのしおりの一覧へ
        </Link>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { CourseCheck, CourseCount } from "@/components/juku/CourseCheck";
import { JukuNav } from "@/components/juku/JukuNav";
import { AIS, chapterHref, DECKS, SOGO_DATES, SOGO_LESSON, SOGO_NOT, SOGO_PACES, SOGO_STAGES, SOGO_TELL, SOGO_TOTAL } from "@/lib/juku/course";
import { chapterTitle, sessionHref } from "@/lib/juku/course-topics";

// /juku/course/sogo：塾・教室がそのまま使える「総合型選抜コース」のしおり（2026-12-25）。
// 11のAIとカード（各20枚）を、4つの段階・全25回にならべたもの。先生用（全部の回と、先生が見ることを1ページで読める・印刷できる）。
// 生徒が開くのは、回ごとのページ（/juku/home/sogo/[no]。2026-12-26）。ここからは、回ごとに「生徒の画面」へのリンクを出す。
// 中身は lib/juku/course.ts。回の題は、カードの章の題をそのまま出す。料金は書かない（/juku）。合格・成績は約束しない。

export const metadata: Metadata = {
  title: "総合型選抜コースのしおり｜塾・教室向け｜アオハルOS",
  description: "志望理由書・小論文・面接の準備を、4つの段階・全25回に分けたコースの進め方。回ごとに、学ぶカード・使うAI・できあがるもの・先生が見ることをまとめています。",
  robots: { index: false, follow: false },
};

const h2 = "m-0 text-[20px] font-black leading-snug";
const card = "rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4";
const label = "m-0 text-[11.5px] font-black text-[#1533B8]";

export default function SogoCoursePage() {
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-8">
        <JukuNav here="course" />
        <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku/course" className="text-[#1533B8]">
            アオハルOS ／ 塾・教室のコースのしおり
          </Link>
        </p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[32px]">総合型選抜コース　全{SOGO_TOTAL}回</h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[#3A3D55]">
          志望理由書・小論文・面接の準備を、4つの段階・全{SOGO_TOTAL}回に分けたコースです。毎回「カードで学ぶ → AIで試す →
          先生と確かめる」の順に進み、回ごとに、書類や面接に使えるものが1つずつ残ります。白紙の生徒も、第1回から始められます。回数と時間は目安です。
        </p>
        <div className="mt-4 flex flex-wrap gap-2 print:hidden">
          <a
            href="/docs/aoharu-os-course-sogo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FFE45C] px-4 text-[14px] font-black text-[#15172B] no-underline"
          >
            印刷用（PDF・5ページ）
          </a>
          <a
            href="/docs/aoharu-os-tutorial-sogo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline"
          >
            先生向けチュートリアル（PDF・1枚）
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>4つの段階</h2>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-2">
          {SOGO_STAGES.map((st) => (
            <li key={st.no} className="overflow-hidden rounded-2xl border-[1.5px] border-[#15172B] bg-white">
              <a href={`#dankai-${st.no}`} className="flex min-h-[44px] items-center gap-2 px-3 text-[15px] font-black text-white no-underline" style={{ background: st.color }}>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[13px] text-[#15172B]">{st.no}</span>
                {st.name}
                <span className="ml-auto text-[12px] font-bold">
                  第{st.sessions[0].no}〜{st.sessions[st.sessions.length - 1].no}回
                </span>
              </a>
              <p className="m-0 px-3 py-2.5 text-[13px] leading-relaxed text-[#3A3D55]">{st.aim}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>1回の進め方（60分の例）</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">一斉の授業はしません。生徒が自分で進め、先生は確かめる役です。</p>
        <ol className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-4">
          {SOGO_LESSON.map((x) => (
            <li key={x.title} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className={label}>{x.time}</p>
              <p className="m-0 text-[14.5px] font-black">{x.title}</p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>回ごとの進め方</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">
          AIは、招待コードを入れたアカウントで開きます（キャリキャラだけは登録なしで使えます）。回の順番は、生徒に合わせて入れかえてかまいません。
        </p>
        <p className="mt-2 rounded-xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-3 text-[13.5px] leading-relaxed print:hidden">
          生徒さんには、回ごとのページ（1回分が1ページ。前の回・次の回へ進めます）を開いてもらいます。入口は{" "}
          <Link href="/juku/home" className="font-black text-[#1533B8] underline underline-offset-2">
            生徒のページ
          </Link>{" "}
          です。下の「生徒の画面」から、その回のページを開けます。
        </p>
        <div className="mt-3">
          <CourseCount total={SOGO_TOTAL} />
        </div>
        {SOGO_STAGES.map((st) => (
          <div key={st.no} id={`dankai-${st.no}`} className="mt-6 scroll-mt-4">
            <h3 className="m-0 flex items-center gap-2 text-[17px] font-black">
              <span className="grid h-7 w-7 place-items-center rounded-full text-[14px] text-white" style={{ background: st.color }}>
                {st.no}
              </span>
              {st.name}
            </h3>
            <ol className="m-0 mt-2 grid list-none gap-2.5 p-0">
              {st.sessions.map((s) => (
                <li key={s.no} className={`${card} break-inside-avoid`}>
                  <p className="m-0 text-[12px] font-black" style={{ color: st.color }}>
                    第{s.no}回
                  </p>
                  <p className="m-0 text-[17px] font-black leading-snug">{chapterTitle(s.deck, s.chapter)}</p>
                  <dl className="m-0 mt-2 grid gap-2 text-[13.5px] leading-relaxed sm:grid-cols-[7.5em_1fr]">
                    <dt className="font-black">カードで学ぶ</dt>
                    <dd className="m-0">
                      <Link href={chapterHref(s.deck, s.chapter)} className="inline-flex min-h-[44px] items-center font-bold text-[#1533B8] underline underline-offset-2">
                        「{DECKS[s.deck].label}」第{s.chapter}章（4枚）を開く
                      </Link>
                    </dd>
                    <dt className="font-black">AIで試す</dt>
                    <dd className="m-0">
                      {s.ai.length > 0 && (
                        <span className="flex flex-wrap gap-x-4">
                          {s.ai.map((k) => (
                            <a
                              key={k}
                              href={AIS[k].url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center font-bold text-[#1533B8] underline underline-offset-2"
                            >
                              {AIS[k].name}を開く ↗
                            </a>
                          ))}
                        </span>
                      )}
                      <span className="block text-[#3A3D55]">{s.aiDo}</span>
                    </dd>
                    <dt className="font-black">できあがるもの</dt>
                    <dd className="m-0 text-[#3A3D55]">{s.make}</dd>
                    <dt className="font-black">先生が見ること</dt>
                    <dd className="m-0 text-[#3A3D55]">{s.teacher}</dd>
                  </dl>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 print:hidden">
                    <CourseCheck no={s.no} />
                    <Link href={sessionHref(s.no)} className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2">
                      生徒の画面（第{s.no}回）
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className={h2}>学年ごとの、進める速さの目安</h2>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0 sm:grid-cols-3">
          {SOGO_PACES.map((p) => (
            <li key={p.who} className="rounded-xl border-[1.5px] border-[#15172B] bg-white p-3">
              <p className="m-0 text-[15px] font-black">{p.who}</p>
              <p className={label}>{p.pace}</p>
              <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">{p.plan}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[12.5px] leading-relaxed text-[#5A5D73]">入試の日付：{SOGO_DATES}</p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-14">
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
            <h2 className="m-0 text-[16px] font-black">生徒に伝えること</h2>
            <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed">
              {SOGO_TELL.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-4">
            <h2 className="m-0 text-[16px] font-black">このコースが約束しないこと</h2>
            <ul className="m-0 mt-2 grid list-disc gap-1 pl-5 text-[13.5px] leading-relaxed">
              {SOGO_NOT.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <Link href="/juku/course" className="mt-6 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← コースのしおりの一覧へ
        </Link>
      </section>
    </main>
  );
}

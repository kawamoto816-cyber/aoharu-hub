import type { Metadata } from "next";
import Link from "next/link";
import { CourseCarry, CourseCount, CourseDoneMark, CourseMyOrder } from "@/components/juku/CourseCheck";
import { AIS, COURSE_NAME, COURSE_TOTAL, SOGO_BRANCHES, SOGO_STAGES, SOGO_TOTAL } from "@/lib/juku/course";
import { chapterTitle, courseTitles, sessionHref } from "@/lib/juku/course-topics";

// /juku/home/sogo：総合型選抜・推薦対策コースの一覧（生徒用。2026-12-26。2027-01-02 に枝の10回と「あなたの並び」を足した）。
// 回をえらぶと、回ごとのページ（/juku/home/sogo/[no]）が開く。
//   先生が方式を決めている人：上に「あなたの並び」（その型の回を、進める順に。目安の日つき）が出る。
//   決めていない人：下の、段階ごと（幹の25回）・枝ごと（10回）の一覧から開く。
// 先生用のしおり（/juku/course/sogo）とちがい、学年ごとの速さ・料金は書かない。

export const metadata: Metadata = {
  title: `${COURSE_NAME} 回の一覧｜塾・教室のホーム｜アオハルOS`,
  description: `${COURSE_NAME}の、回の一覧です。回をえらぶと、その回で学ぶ教材と、使うAIが開きます。`,
  robots: { index: false, follow: false },
};

const row = "flex min-h-[60px] items-center gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[#15172B] no-underline";

export default function JukuHomeSogoPage() {
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-6 pt-14">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku/home" className="text-[#1533B8]">
            塾・教室のホーム
          </Link>{" "}
          ／ {COURSE_NAME}
        </p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[32px]">{COURSE_NAME}</h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">
          毎回「学ぶ → AIで試す → 先生と確かめる」の順に進みます。回ごとに、書類や面接に使えるものが1つずつ残ります。幹の{SOGO_TOTAL}回と、入試方式に合わせて足す枝の{COURSE_TOTAL - SOGO_TOTAL}
          回があります。どの回をやるかは、先生と相談して決めます。
        </p>
        <div className="mt-3">
          <CourseCount total={SOGO_TOTAL} />
        </div>
        <CourseCarry />
      </section>

      <CourseMyOrder sessions={courseTitles()} base="/juku/home/sogo" />

      <section className="mx-auto max-w-3xl px-4 pb-14">
        <h2 className="m-0 text-[18px] font-black leading-snug">幹の{SOGO_TOTAL}回（4つの段階）</h2>
        {SOGO_STAGES.map((st) => (
          <div key={st.no} id={`dankai-${st.no}`} className="mb-6 mt-3 scroll-mt-4">
            <h3 className="m-0 flex items-center gap-2 text-[17px] font-black">
              <span className="grid h-7 w-7 flex-none place-items-center rounded-full text-[14px] text-white" style={{ background: st.color }}>
                {st.no}
              </span>
              {st.name}
              <span className="text-[12.5px] font-bold text-[#5A5D75]">
                第{st.sessions[0].no}〜{st.sessions[st.sessions.length - 1].no}回
              </span>
            </h3>
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{st.aim}</p>
            <ol className="m-0 mt-2 grid list-none gap-1.5 p-0">
              {st.sessions.map((s) => (
                <li key={s.no}>
                  <Link href={sessionHref(s.no)} className={row}>
                    <CourseDoneMark no={s.no} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11.5px] font-black" style={{ color: st.color }}>
                        第{s.no}回
                      </span>
                      <span className="block text-[15.5px] font-black leading-snug">{chapterTitle(s.deck, s.chapter)}</span>
                      <span className="block text-[12.5px] leading-snug text-[#3A3D55]">{s.ai.length > 0 ? `AI：${s.ai.map((k) => AIS[k].name).join("・")}` : "AIは使わず、まとめる回"}</span>
                    </span>
                    <span aria-hidden="true" className="flex-none font-black text-[#1533B8]">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}

        <h2 className="m-0 mt-8 text-[18px] font-black leading-snug">枝の{COURSE_TOTAL - SOGO_TOTAL}回（入試方式に合わせて足す）</h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">全部をやる必要はありません。自分の入試方式に合う枝を、先生と相談してえらびます。</p>
        {SOGO_BRANCHES.map((b) => (
          <div key={b.key} id={`eda-${b.key}`} className="mb-6 mt-3 scroll-mt-4">
            <h3 className="m-0 flex flex-wrap items-center gap-2 text-[17px] font-black">
              <span className="rounded-full px-2.5 py-0.5 text-[13px] text-white" style={{ background: b.color }}>
                {b.name}
              </span>
              <span className="text-[12.5px] font-bold text-[#5A5D75]">
                第{b.sessions[0].no}〜{b.sessions[b.sessions.length - 1].no}回・{b.who}
              </span>
            </h3>
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{b.aim}</p>
            <ol className="m-0 mt-2 grid list-none gap-1.5 p-0">
              {b.sessions.map((s) => (
                <li key={s.no}>
                  <Link href={sessionHref(s.no)} className={row}>
                    <CourseDoneMark no={s.no} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11.5px] font-black" style={{ color: b.color }}>
                        第{s.no}回
                      </span>
                      <span className="block text-[15.5px] font-black leading-snug">{s.title}</span>
                      <span className="block text-[12.5px] leading-snug text-[#3A3D55]">{s.ai.length > 0 ? `AI：${s.ai.map((k) => AIS[k].name).join("・")}` : "AIは使わず、まとめる回"}</span>
                    </span>
                    <span aria-hidden="true" className="flex-none font-black text-[#1533B8]">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
        <Link href="/juku/home" className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← 塾・教室のホームへ
        </Link>
      </section>
    </main>
  );
}

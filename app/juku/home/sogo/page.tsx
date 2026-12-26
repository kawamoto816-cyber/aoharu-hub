import type { Metadata } from "next";
import Link from "next/link";
import { CourseCount, CourseDoneMark } from "@/components/juku/CourseCheck";
import { AIS, SOGO_STAGES, SOGO_TOTAL } from "@/lib/juku/course";
import { chapterTitle, sessionHref } from "@/lib/juku/course-topics";

// /juku/home/sogo：総合型選抜コースの一覧（生徒用。2026-12-26）。回をえらぶと、回ごとのページ（/juku/home/sogo/[no]）が開く。
// 先生用のしおり（/juku/course/sogo）とちがい、先生が見ること・学年ごとの速さ・料金は書かない。

export const metadata: Metadata = {
  title: "総合型選抜コース 全25回｜塾・教室のホーム｜アオハルOS",
  description: "総合型選抜コースの、回の一覧です。回をえらぶと、その回で学ぶカードと、使うAIが開きます。",
  robots: { index: false, follow: false },
};

export default function JukuHomeSogoPage() {
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-6 pt-14">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku/home" className="text-[#1533B8]">
            塾・教室のホーム
          </Link>{" "}
          ／ 総合型選抜コース
        </p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[32px]">総合型選抜コース　全{SOGO_TOTAL}回</h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">
          毎回「カードで学ぶ → AIで試す → 先生と確かめる」の順に進みます。回ごとに、書類や面接に使えるものが1つずつ残ります。順番は、先生と相談して入れかえてかまいません。
        </p>
        <div className="mt-3">
          <CourseCount total={SOGO_TOTAL} />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-14">
        {SOGO_STAGES.map((st) => (
          <div key={st.no} id={`dankai-${st.no}`} className="mb-6 scroll-mt-4">
            <h2 className="m-0 flex items-center gap-2 text-[18px] font-black">
              <span className="grid h-7 w-7 flex-none place-items-center rounded-full text-[14px] text-white" style={{ background: st.color }}>
                {st.no}
              </span>
              {st.name}
              <span className="text-[12.5px] font-bold text-[#5A5D75]">
                第{st.sessions[0].no}〜{st.sessions[st.sessions.length - 1].no}回
              </span>
            </h2>
            <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">{st.aim}</p>
            <ol className="m-0 mt-2 grid list-none gap-1.5 p-0">
              {st.sessions.map((s) => (
                <li key={s.no}>
                  <Link
                    href={sessionHref(s.no)}
                    className="flex min-h-[60px] items-center gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[#15172B] no-underline"
                  >
                    <CourseDoneMark no={s.no} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11.5px] font-black" style={{ color: st.color }}>
                        第{s.no}回
                      </span>
                      <span className="block text-[15.5px] font-black leading-snug">{chapterTitle(s.deck, s.chapter)}</span>
                      <span className="block text-[12.5px] leading-snug text-[#3A3D55]">
                        {s.ai.length > 0 ? `AI：${s.ai.map((k) => AIS[k].name).join("・")}` : "AIは使わず、まとめる回"}
                      </span>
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

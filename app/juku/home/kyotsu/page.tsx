import type { Metadata } from "next";
import Link from "next/link";
import { CourseCarry, CourseCount, CourseDoneMark, CourseMyOrder } from "@/components/juku/CourseCheck";
import { KyotsuMine } from "@/components/juku/KyotsuMine";
import { KYOTSU_NAME, KYOTSU_SCORE_NOTE, KYOTSU_STAGES, KYOTSU_TOTAL, kyotsuHref, kyotsuTitles } from "@/lib/juku/kyotsu-course";
import { KYOTSU_DEFAULT_ORDER } from "@/lib/juku/kyotsu-plan";

// /juku/home/kyotsu：共通テスト対策コースの一覧（生徒用。2027-01-02。公立高校対策コースの一覧と同じ形）。
// 回をえらぶと、回ごとのページ（/juku/home/kyotsu/[no]）が開く。
//   先生が共通テストの日を入れている人：上に「あと何日」と「あなたの並び」（進める順に。目安の日つき）が出る。
//   入れていない人：下の、段階ごとの一覧から開く。
// 料金・席の名前は書かない。合格・成績は約束しない。試験の日にち・時間割・配点は、ここに書かない（大学入試センターの発表と、募集要項で確かめる）。

export const metadata: Metadata = {
  title: `${KYOTSU_NAME} 回の一覧｜塾・教室のホーム｜アオハルOS`,
  description: `${KYOTSU_NAME}の、回の一覧です。回をえらぶと、その回で読むもの・解くものが開きます。`,
  robots: { index: false, follow: false },
};

const row = "flex min-h-[60px] items-center gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[#15172B] no-underline";

export default function JukuHomeKyotsuPage() {
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-3xl px-4 pb-6 pt-14">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku/home" className="inline-flex min-h-[44px] items-center text-[#1533B8]">
            塾・教室のホーム
          </Link>{" "}
          ／ {KYOTSU_NAME}
        </p>
        <h1 className="mt-1 text-[26px] font-black leading-tight sm:text-[32px]">{KYOTSU_NAME}</h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">
          大学入学共通テストにむけて、「いまの点を知る → 落とした単元を直す → 本番の形で解く」の順に進みます。全部で{KYOTSU_TOTAL}回。どの回をやるかは、試験までの日数と、受ける科目に合わせて、先生と相談して決めます。
        </p>
        <KyotsuMine />
        <div className="mt-3">
          <CourseCount total={KYOTSU_DEFAULT_ORDER.length} course="kyotsu" />
        </div>
        <CourseCarry course="kyotsu" />
      </section>

      <CourseMyOrder sessions={kyotsuTitles()} base="/juku/home/kyotsu" course="kyotsu" />

      <section className="mx-auto max-w-3xl px-4 pb-14">
        <h2 className="m-0 text-[18px] font-black leading-snug">全{KYOTSU_TOTAL}回（5つの段階）</h2>
        {KYOTSU_STAGES.map((st) => (
          <div key={st.no} id={`dankai-${st.no}`} className="mb-6 mt-3 scroll-mt-4">
            <h3 className="m-0 flex flex-wrap items-center gap-2 text-[17px] font-black">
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
                  <Link href={kyotsuHref(s.no)} className={row}>
                    <CourseDoneMark no={s.no} course="kyotsu" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11.5px] font-black" style={{ color: st.color }}>
                        第{s.no}回
                      </span>
                      <span className="block text-[15.5px] font-black leading-snug">{s.title}</span>
                      <span className="block text-[12.5px] leading-snug text-[#3A3D55]">残るもの：{s.make}</span>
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
        <p className="m-0 text-[12.5px] leading-relaxed text-[#5A5D75]">{KYOTSU_SCORE_NOTE}</p>
        <Link href="/juku/home" className="mt-2 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← 塾・教室のホームへ
        </Link>
      </section>
    </main>
  );
}

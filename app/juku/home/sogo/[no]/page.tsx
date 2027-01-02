import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CourseCheck, CoursePager, CourseTeacherMarks } from "@/components/juku/CourseCheck";
import { CourseKou } from "@/components/juku/CourseKou";
import { AIS, chapterHref, COURSE_NAME, COURSE_TOTAL, DECKS, SOGO_LESSON } from "@/lib/juku/course";
import { teacherCard } from "@/lib/juku/course-teacher";
import { chapterCards, COURSE_SESSIONS, courseSession, courseTitles, warmupCard } from "@/lib/juku/course-topics";

// /juku/home/sogo/[no]：総合型選抜・推薦対策コースの回ごとのページ（生徒用。2026-12-26。2027-01-02 に枝の10回と先生カードを足した）。
// 1回分を1ページにして、「学ぶ → ためす → 先生と確かめる」を上から順に進める。
//   幹（第1〜25回）：カードの章（4枚）で学ぶ。枝（第26〜35回）：いまある教材（図解の教科書・カード・記事・教科の教材）を読む。
// 前の回・次の回は、その人の並び（先生が決めた方式）で出す。決まっていなければ、番号の順（components/juku/CourseCheck.tsx の CoursePager）。
// 先生が見ること（1行）は、たたんで出す（授業の中で、先生もこのページを開くため）。先生カードの全部は、先生用のコースの名簿にだけ出す（2027-01-02 案B）。
// 「書いたものを、先生に見せる」は、開いている生徒にだけ出る（lib/juku/kou.ts。全体のスイッチが入るまでは、だれにも出ない）。
// 料金は書かない。合格・成績は約束しない。

export function generateStaticParams() {
  return COURSE_SESSIONS.map((s) => ({ no: String(s.no) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ no: string }> }): Promise<Metadata> {
  const s = courseSession(Number((await params).no));
  return {
    title: s ? `第${s.no}回 ${s.title}｜${COURSE_NAME}｜アオハルOS` : `${COURSE_NAME}｜アオハルOS`,
    robots: { index: false, follow: false },
  };
}

function Step({ n, time, title, children }: { n: number; time: string; title: string; children: ReactNode }) {
  return (
    <li className="rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4">
      <p className="m-0 flex items-center gap-2">
        <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-[#1533B8] text-[14px] font-black text-white">{n}</span>
        <span className="text-[17px] font-black leading-snug">{title}</span>
        <span className="ml-auto flex-none text-[12px] font-bold text-[#5A5D75]">めやす {time}</span>
      </p>
      <div className="mt-2 text-[14px] leading-relaxed">{children}</div>
    </li>
  );
}

const btn = "inline-flex min-h-[48px] items-center rounded-[12px] bg-[#15172B] px-4 text-[14.5px] font-black text-white no-underline";
const inLink = "flex min-h-[44px] items-center gap-2 py-1 text-[14px] font-bold text-[#1533B8] no-underline";

export default async function JukuSogoSessionPage({ params }: { params: Promise<{ no: string }> }) {
  const no = Number((await params).no);
  const s = courseSession(no);
  if (!s) notFound();
  const trunk = s.kind === "trunk" && s.deck && s.chapter ? { deck: s.deck, chapter: s.chapter } : null;
  const cards = trunk ? chapterCards(trunk.deck, trunk.chapter) : [];
  const warm = warmupCard(no);
  const card = teacherCard(no);
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-2xl px-4 pb-14 pt-14">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku/home" className="text-[#1533B8]">
            塾・教室のホーム
          </Link>{" "}
          ／{" "}
          <Link href="/juku/home/sogo" className="text-[#1533B8]">
            {COURSE_NAME}
          </Link>
        </p>
        <p className="m-0 mt-3 inline-block rounded-full px-3 py-1 text-[12.5px] font-black text-white" style={{ background: s.group.color }}>
          {s.kind === "trunk" ? `${s.group.label}　${s.group.name}` : s.group.name}
        </p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[30px]">
          <span className="mr-2 text-[17px]">
            第{s.no}回
            <span className="text-[13px] font-bold text-[#5A5D75]"> / {COURSE_TOTAL}</span>
          </span>
          <br />
          {s.title}
        </h1>
        {s.summary && <p className="mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">{s.summary}</p>}

        <div className="mt-4 rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFE45C] p-4">
          <p className="m-0 text-[12px] font-black">この回でできあがるもの</p>
          <p className="m-0 mt-0.5 text-[17px] font-black leading-snug">{s.make}</p>
        </div>

        {warm && (
          <p className="m-0 mt-4 text-[13.5px] leading-relaxed">
            <b className="font-black">{SOGO_LESSON[0].time}：</b>
            教養・時事のカードを1枚。
            <Link href={warm.href} className="inline-flex min-h-[44px] items-center font-bold text-[#1533B8] underline underline-offset-2">
              「{warm.title}」を開く
            </Link>
          </p>
        )}

        <ol className="m-0 mt-2 grid list-none gap-3 p-0">
          {trunk ? (
            <Step n={1} time={SOGO_LESSON[1].time} title="カードで学ぶ">
              <p className="m-0 text-[#3A3D55]">
                「{DECKS[trunk.deck].label}」第{trunk.chapter}章の{cards.length}枚を、図解で読み、三択で確かめます。
              </p>
              <Link href={chapterHref(trunk.deck, trunk.chapter)} className={`${btn} mt-2`}>
                1枚目から始める →
              </Link>
              <ol className="m-0 mt-2 list-none p-0">
                {cards.map((c, i) => (
                  <li key={c.no} className="border-t border-[#E4E2D8]">
                    <Link href={c.href} className={inLink}>
                      <span className="flex-none text-[12px] font-black text-[#5A5D75]">{i + 1}枚目</span>
                      <span className="underline underline-offset-2">{c.title}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </Step>
          ) : (
            <Step n={1} time={SOGO_LESSON[1].time} title="読んで学ぶ">
              <p className="m-0 text-[#3A3D55]">この回は、下の教材を読みます。図と短い文でまとめてあります。</p>
              <ol className="m-0 mt-2 list-none p-0">
                {(s.read ?? []).map((r, i) => (
                  <li key={r.href} className="border-t border-[#E4E2D8]">
                    <Link href={r.href} className={inLink}>
                      <span className="flex-none text-[12px] font-black text-[#5A5D75]">{i + 1}</span>
                      <span className="underline underline-offset-2">{r.label}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </Step>
          )}

          <Step n={2} time={SOGO_LESSON[2].time} title={s.ai.length > 0 ? "AIで試す" : "まとめる"}>
            <p className="m-0 font-bold">{s.aiDo}</p>
            {s.ai.length > 0 ? (
              <ul className="m-0 mt-2 grid list-none gap-2 p-0">
                {s.ai.map((k) => (
                  <li key={k}>
                    <a href={AIS[k].url} target="_blank" rel="noopener noreferrer" className={btn}>
                      {AIS[k].name}を開く ↗
                    </a>
                    <span className="mt-1 block text-[12.5px] text-[#3A3D55]">
                      {AIS[k].name}：{AIS[k].does}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="m-0 mt-1 text-[13px] text-[#3A3D55]">この回は、AIを使いません。これまでの回で作ったメモや、募集要項・学校の資料を見ながら、まとめます。</p>
            )}
            {s.ai.length > 0 && <p className="m-0 mt-2 text-[12.5px] text-[#5A5D75]">AIは、招待コードを入れたアカウントで開きます。名前・住所・電話番号は入力しません。</p>}
          </Step>

          <Step n={3} time={SOGO_LESSON[3].time.replace("おわりの", "")} title="先生と確かめる">
            <p className="m-0 text-[#3A3D55]">できあがったもの（{s.make}）を、先生に見せます。次に直すところを、1つ決めます。</p>
            {card && (
              <>
                <p className="m-0 mt-2 text-[12.5px] font-black">先生が見るところ</p>
                <ul className="m-0 mt-1 grid list-disc gap-0.5 pl-5 text-[13.5px] leading-relaxed">
                  {card.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <CourseTeacherMarks no={s.no} checks={card.checks} next={card.next} />
              </>
            )}
            {/* 書いたものを、先生に見せる（えらべます）。全体のスイッチ・教室のスイッチ・保護者の方の同意がそろった生徒にだけ出る（components/juku/CourseKou.tsx） */}
            <CourseKou no={s.no} />
            <details className="mt-2 rounded-xl border border-[#15172B]/30 bg-[#FBF8EE] px-3">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center text-[13.5px] font-black text-[#1533B8]">先生へ：この回で見ること</summary>
              <div className="pb-3">
                <p className="m-0 text-[13.5px]">{s.teacher}</p>
                <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#5A5D75]">聞くこと・つまずきと声かけ・次に直す1点をまとめた先生カードは、先生用の「コースの名簿」で開けます。</p>
              </div>
            </details>
          </Step>
        </ol>

        <div className="mt-4">
          <CourseCheck no={s.no} />
        </div>

        <CoursePager no={s.no} sessions={courseTitles()} base="/juku/home/sogo" />
        <Link href="/juku/home/sogo" className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          回の一覧へ
        </Link>
      </section>
    </main>
  );
}

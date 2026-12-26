import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CourseCheck } from "@/components/juku/CourseCheck";
import { AIS, chapterHref, DECKS, SOGO_LESSON, SOGO_TOTAL } from "@/lib/juku/course";
import { chapterCards, chapterOf, sessionHref, sessionOf, SOGO_SESSIONS, warmupCard } from "@/lib/juku/course-topics";

// /juku/home/sogo/[no]：総合型選抜コースの回ごとのページ（生徒用。2026-12-26）。
// 1回分を1ページにして、「カードで学ぶ → AIで試す → 先生と確かめる」を上から順に進める。前の回・次の回へ行き来できる。
// 中身は lib/juku/course.ts。先生が見ることは、たたんで出す（授業の中で、先生もこのページを開くため）。料金は書かない。合格・成績は約束しない。

export function generateStaticParams() {
  return SOGO_SESSIONS.map((s) => ({ no: String(s.no) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ no: string }> }): Promise<Metadata> {
  const s = sessionOf(Number((await params).no));
  return {
    title: s ? `第${s.no}回 ${s.title}｜総合型選抜コース｜アオハルOS` : "総合型選抜コース｜アオハルOS",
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

export default async function JukuSogoSessionPage({ params }: { params: Promise<{ no: string }> }) {
  const no = Number((await params).no);
  const s = sessionOf(no);
  if (!s) notFound();
  const st = s.stage;
  const chapter = chapterOf(s.deck, s.chapter);
  const cards = chapterCards(s.deck, s.chapter);
  const warm = warmupCard(no);
  const prev = sessionOf(no - 1);
  const next = sessionOf(no + 1);
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-2xl px-4 pb-14 pt-14">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku/home" className="text-[#1533B8]">
            塾・教室のホーム
          </Link>{" "}
          ／{" "}
          <Link href="/juku/home/sogo" className="text-[#1533B8]">
            総合型選抜コース
          </Link>
        </p>
        <p className="m-0 mt-3 inline-block rounded-full px-3 py-1 text-[12.5px] font-black text-white" style={{ background: st.color }}>
          段階{st.no}　{st.name}
        </p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[30px]">
          <span className="mr-2 text-[17px]">
            第{s.no}回
            <span className="text-[13px] font-bold text-[#5A5D75]"> / {SOGO_TOTAL}</span>
          </span>
          <br />
          {s.title}
        </h1>
        {chapter?.summary && <p className="mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">{chapter.summary}</p>}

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
          <Step n={1} time={SOGO_LESSON[1].time} title="カードで学ぶ">
            <p className="m-0 text-[#3A3D55]">
              「{DECKS[s.deck].label}」第{s.chapter}章の{cards.length}枚を、図解で読み、三択で確かめます。
            </p>
            <Link href={chapterHref(s.deck, s.chapter)} className={`${btn} mt-2`}>
              1枚目から始める →
            </Link>
            <ol className="m-0 mt-2 list-none p-0">
              {cards.map((c, i) => (
                <li key={c.no} className="border-t border-[#E4E2D8]">
                  <Link href={c.href} className="flex min-h-[44px] items-center gap-2 py-1 text-[14px] font-bold text-[#1533B8] no-underline">
                    <span className="flex-none text-[12px] font-black text-[#5A5D75]">{i + 1}枚目</span>
                    <span className="underline underline-offset-2">{c.title}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </Step>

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
              <p className="m-0 mt-1 text-[13px] text-[#3A3D55]">この回は、AIを使いません。これまでの回で作ったメモを見ながら、まとめます。</p>
            )}
            {s.ai.length > 0 && (
              <p className="m-0 mt-2 text-[12.5px] text-[#5A5D75]">AIは、招待コードを入れたアカウントで開きます。名前・住所・電話番号は入力しません。</p>
            )}
          </Step>

          <Step n={3} time={SOGO_LESSON[3].time.replace("おわりの", "")} title="先生と確かめる">
            <p className="m-0 text-[#3A3D55]">できあがったもの（{s.make}）を、先生に見せます。次に直すところを、1つ決めます。</p>
            <details className="mt-2 rounded-xl border border-[#15172B]/30 bg-[#FBF8EE] px-3">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center text-[13.5px] font-black text-[#1533B8]">先生へ：この回で見ること・聞くこと</summary>
              <p className="m-0 pb-3 text-[13.5px]">{s.teacher}</p>
            </details>
          </Step>
        </ol>

        <div className="mt-4">
          <CourseCheck no={s.no} />
        </div>

        <nav aria-label="前の回・次の回" className="mt-6 grid gap-2 sm:grid-cols-2">
          {prev ? (
            <Link href={sessionHref(prev.no)} className="flex min-h-[60px] flex-col justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[#15172B] no-underline">
              <span className="text-[12px] font-black text-[#5A5D75]">← 前の回（第{prev.no}回）</span>
              <span className="text-[14.5px] font-black leading-snug">{prev.title}</span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next ? (
            <Link
              href={sessionHref(next.no)}
              className="flex min-h-[60px] flex-col justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-right text-[#15172B] no-underline shadow-[3px_3px_0_#1533B8]"
            >
              <span className="text-[12px] font-black text-[#1533B8]">次の回（第{next.no}回） →</span>
              <span className="text-[14.5px] font-black leading-snug">{next.title}</span>
            </Link>
          ) : (
            <p className="m-0 flex min-h-[60px] items-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#E7F6EC] px-3 py-2 text-[13.5px] font-bold leading-snug">
              これが最後の回です。直したい回は、一覧からもう一度開けます。
            </p>
          )}
        </nav>
        <Link href="/juku/home/sogo" className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          全{SOGO_TOTAL}回の一覧へ
        </Link>
      </section>
    </main>
  );
}

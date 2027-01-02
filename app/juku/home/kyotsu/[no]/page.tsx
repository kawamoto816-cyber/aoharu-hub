import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CourseCheck, CoursePager, CourseTeacherMarks } from "@/components/juku/CourseCheck";
import { KYOTSU_LESSON, KYOTSU_NAME, KYOTSU_SCORE_NOTE, KYOTSU_SESSIONS, KYOTSU_TOTAL, kyotsuSession, kyotsuTitles, type KyotsuLink } from "@/lib/juku/kyotsu-course";
import { kyotsuCard } from "@/lib/juku/kyotsu-teacher";
import { kyotsuGroup, type KyotsuGroup } from "@/lib/juku/kyotsu-units";

// /juku/home/kyotsu/[no]：共通テスト対策コースの回ごとのページ（生徒用。2027-01-02。公立高校対策コースの回のページと同じ形）。
// 1回分を1ページにして、「読む・知る → 解く → 先生と確かめる」を上から順に進める。
//   土台の回（第5〜13回）は、単元の一覧を出す（単元のページで、授業 → 練習 → 単元模試）。科目が多い回は、科目ごとにたたむ。
//   模試の回は、共通テスト模試の、その回の型へ（同じ回は、だれが解いても同じ問題）。理科と地理歴史・公民は、受ける科目だけをえらぶ。
// 前の回・次の回は、その人の並び（先生が入れた共通テストの日と進め方）で出す。決まっていなければ、番号の順。
// 先生が見ること（1行）は、たたんで出す。先生カードの全部は、先生用のコースの名簿にだけ出す。
// 料金・席の名前は書かない。合格・成績は約束しない。試験の日にち・時間割・配点は書かない。

export function generateStaticParams() {
  return KYOTSU_SESSIONS.map((s) => ({ no: String(s.no) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ no: string }> }): Promise<Metadata> {
  const s = kyotsuSession(Number((await params).no));
  return {
    title: s ? `第${s.no}回 ${s.title}｜${KYOTSU_NAME}｜アオハルOS` : `${KYOTSU_NAME}｜アオハルOS`,
    robots: { index: false, follow: false },
  };
}

function Step({ n, time, title, children }: { n: number; time: string; title: string; children: ReactNode }) {
  return (
    <li className="rounded-2xl border-[1.5px] border-[#15172B] bg-white p-4">
      <p className="m-0 flex items-center gap-2">
        <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-[#1533B8] text-[14px] font-black text-white">{n}</span>
        <span className="text-[17px] font-black leading-snug">{title}</span>
        {time && <span className="ml-auto flex-none text-[12px] font-bold text-[#5A5D75]">めやす {time}</span>}
      </p>
      <div className="mt-2 text-[14px] leading-relaxed">{children}</div>
    </li>
  );
}

const inLink = "flex min-h-[44px] items-center gap-2 py-1 text-[14px] font-bold text-[#1533B8] no-underline";
const btn = "inline-flex min-h-[48px] items-center rounded-[12px] bg-[#15172B] px-4 text-[14.5px] font-black text-white no-underline";
const fold = "mt-2 rounded-xl border border-[#15172B]/30 bg-[#FBF8EE] px-3";
const foldHead = "flex min-h-[44px] cursor-pointer list-none items-center text-[13.5px] font-black text-[#1533B8]";

function Links({ links }: { links: KyotsuLink[] }) {
  return (
    <ol className="m-0 mt-2 list-none p-0">
      {links.map((r, i) => (
        <li key={`${r.href}-${r.label}`} className="border-t border-[#E4E2D8]">
          <Link href={r.href} className={inLink}>
            <span className="flex-none text-[12px] font-black text-[#5A5D75]">{i + 1}</span>
            <span className="underline underline-offset-2">{r.label}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

function Units({ g }: { g: KyotsuGroup }) {
  return (
    <ul className="m-0 mt-1 grid list-none gap-x-3 p-0 sm:grid-cols-2">
      {g.units.map((u) => (
        <li key={u.id} className="border-t border-[#E4E2D8]">
          <Link href={u.href} className={inLink}>
            <span className="underline underline-offset-2">{u.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function JukuKyotsuSessionPage({ params }: { params: Promise<{ no: string }> }) {
  const no = Number((await params).no);
  const s = kyotsuSession(no);
  if (!s) notFound();
  const card = kyotsuCard(no);
  const groups = (s.groups ?? []).map(kyotsuGroup).filter((g): g is KyotsuGroup => !!g);
  // 科目が多い回（理科・地理歴史と公民）は、受ける科目だけを開けるように、たたんで出す
  const folded = groups.length > 3;
  return (
    <main className="flex-1 bg-[#FBF8EE] text-[#15172B]">
      <section className="mx-auto max-w-2xl px-4 pb-14 pt-14">
        <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
          <Link href="/juku/home" className="inline-flex min-h-[44px] items-center text-[#1533B8]">
            塾・教室のホーム
          </Link>{" "}
          ／{" "}
          <Link href="/juku/home/kyotsu" className="inline-flex min-h-[44px] items-center text-[#1533B8]">
            {KYOTSU_NAME}
          </Link>
        </p>
        <p className="m-0 mt-1 inline-block rounded-full px-3 py-1 text-[12.5px] font-black text-white" style={{ background: s.stage.color }}>
          段階{s.stage.no}　{s.stage.name}
        </p>
        <h1 className="mt-2 text-[26px] font-black leading-tight sm:text-[30px]">
          <span className="mr-2 text-[17px]">
            第{s.no}回
            <span className="text-[13px] font-bold text-[#5A5D75]"> / {KYOTSU_TOTAL}</span>
          </span>
          <br />
          {s.title}
        </h1>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">{s.summary}</p>

        <div className="mt-4 rounded-2xl border-[1.5px] border-[#15172B] bg-[#FFE45C] p-4">
          <p className="m-0 text-[12px] font-black">この回で残るもの</p>
          <p className="m-0 mt-0.5 text-[17px] font-black leading-snug">{s.make}</p>
        </div>

        <ol className="m-0 mt-4 grid list-none gap-3 p-0">
          <Step n={1} time="" title="読む・知る">
            <p className="m-0 text-[#3A3D55]">下のページを開いて、読みます。</p>
            <Links links={s.read} />
          </Step>

          <Step n={2} time={s.time ?? KYOTSU_LESSON[1].time} title="解く・やってみる">
            <p className="m-0 font-bold">{s.doText}</p>
            {s.doLinks.length > 0 && (
              <ul className="m-0 mt-2 grid list-none gap-2 p-0">
                {s.doLinks.map((l) => (
                  <li key={`${l.href}-${l.label}`}>
                    <Link href={l.href} className={btn}>
                      {l.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {(s.picks ?? []).map((p) => (
              <details key={p.label} className={fold}>
                <summary className={foldHead}>
                  {p.label}（{p.links.length}科目から、えらんで開く）
                </summary>
                <div className="pb-2">
                  <Links links={p.links} />
                </div>
              </details>
            ))}
            {folded
              ? groups.map((g) => (
                  <details key={g.key} className={fold}>
                    <summary className={foldHead}>
                      {g.label}（{g.units.length}単元）
                    </summary>
                    <div className="pb-2">
                      <Units g={g} />
                    </div>
                  </details>
                ))
              : groups.map((g) => (
                  <div key={g.key} className="mt-3">
                    <p className="m-0 text-[12.5px] font-black text-[#1533B8]">
                      {g.label}（{g.units.length}単元）
                    </p>
                    <Units g={g} />
                  </div>
                ))}
            {groups.length > 0 && <p className="m-0 mt-2 text-[12.5px] text-[#5A5D75]">単元のページで、授業を読み、練習を解き、単元模試を受けられます。{folded ? "受ける科目だけを、開いてください。" : ""}</p>}
          </Step>

          <Step n={3} time={KYOTSU_LESSON[2].time.replace("おわりの", "")} title="先生と確かめる">
            <p className="m-0 text-[#3A3D55]">この回で残ったもの（{s.make}）を、先生に見せます。次に直すところを、1つ決めます。</p>
            {card && (
              <>
                <p className="m-0 mt-2 text-[12.5px] font-black">先生が見るところ</p>
                <ul className="m-0 mt-1 grid list-disc gap-0.5 pl-5 text-[13.5px] leading-relaxed">
                  {card.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <CourseTeacherMarks no={s.no} checks={card.checks} next={card.next} course="kyotsu" />
              </>
            )}
            <details className={fold}>
              <summary className={foldHead}>先生へ：この回で見ること</summary>
              <div className="pb-3">
                <p className="m-0 text-[13.5px]">{s.teacher}</p>
                <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#5A5D75]">聞くこと・つまずきと声かけ・次に直す1点をまとめた先生カードは、先生用の「コースの名簿」で開けます。</p>
              </div>
            </details>
          </Step>
        </ol>

        <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-[#5A5D75]">{KYOTSU_SCORE_NOTE}</p>

        <div className="mt-3">
          <CourseCheck no={s.no} course="kyotsu" />
        </div>

        <CoursePager no={s.no} sessions={kyotsuTitles()} base="/juku/home/kyotsu" course="kyotsu" />
        <Link href="/juku/home/kyotsu" className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          回の一覧へ
        </Link>
      </section>
    </main>
  );
}

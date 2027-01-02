import type { Metadata } from "next";
import Link from "next/link";
import { JukuNav } from "@/components/juku/JukuNav";
import { EditLine, EditNote } from "@/components/juku/ReportEdit";
import { PrintButton } from "@/components/station/PrintButton";
import { ReportPrintFit } from "@/components/station/ReportPrintFit";
import { printCss } from "@/components/station/report-parts";
import { dayLabel, jstToday } from "@/lib/juku/course-plan";
import { loadCourseSheet, sheetZoom, type CourseSheet, type SheetRow } from "@/lib/juku/course-sheet";
import { courseKeyOf } from "@/lib/juku/courses";
import { getTeamAccess } from "@/lib/team-pass/access";

// /juku/course/sheet：コースの「進み表」（保護者の方にわたす1枚。先生用。2027-01-02）。
//   ?k=<先生用のページの鍵>&c=<コース。無ければ総合型>&s=<生徒の番号>
// コースの名簿の、生徒ごとのページから開く。3つのコース（総合型選抜・推薦対策／公立高校対策／共通テスト対策）で、同じ紙。
// 出すもの：回の並び・終わった日・その回でできあがるもの・先生が確かめた日。名前と「先生から」は、紙の上で直せる（保存しない）。
// 出さないもの：生徒が書いた文章・AIとの対話・模試の点・先生の印の中身（◯△ー）・値段・席の名前。合格・成績は約束しない。
// 中身は lib/juku/course-sheet.ts（新しい保存はしない）。印刷すると、A4 たて1枚（高さを測って縮める。月ごとのレポートと同じ部品 ReportPrintFit）。
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "コースの進み表（保護者の方にわたす1枚）｜先生用｜アオハルOS",
  robots: { index: false, follow: false },
};

const md = (d: string) => d.split("-").map(Number).slice(1).join("/");
const tool = "inline-flex min-h-[44px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[13.5px] font-black text-[#15172B] no-underline";

/** 紙の上で直せる所（名前・先生から）の見た目。打った文字は、どこにも送らない */
const editCss = `
.cs-sheet .mr-edit { outline: none; white-space: pre-wrap; overflow-wrap: anywhere; }
.cs-sheet .mr-edit:focus-visible { outline: 3px solid #FFB300; outline-offset: 2px; }
.cs-sheet .mr-edit:empty::before { content: attr(data-ph); font-weight: 700; color: #6B6E85; }
.cs-sheet .mr-line { display: inline-block; min-width: 1.5em; padding: 0 2px; border-bottom: 2px dotted #15172B; }
.cs-sheet .mr-note { min-height: 84px; padding: 2px 6px; border-radius: 6px; font-size: 14px; font-weight: 700; line-height: 28px; background-image: repeating-linear-gradient(to bottom, transparent 0, transparent 27px, #C9C7BC 27px, #C9C7BC 28px); }
.cs-sheet .mr-note:empty::before { font-size: 12.5px; }
/* 回の並びは、紙の幅が足りれば2段（画面の幅ではなく、紙の幅で決まる：印刷の高さを測る写しと、印刷の形が同じになる） */
.cs-sheet .cs-rows { columns: 320px 2; column-gap: 20px; }
@media print {
  .cs-sheet .mr-edit { outline: none !important; caret-color: transparent; }
  .cs-sheet .mr-edit:empty::before { content: ""; }
  .cs-sheet .mr-line { border-bottom-color: transparent; }
}`;

function Row({ r }: { r: SheetRow }) {
  return (
    <li className="flex break-inside-avoid gap-2 border-b border-[#E4E2D8] py-[5px]" style={{ opacity: r.doneAt ? 1 : 0.62 }}>
      <span className="w-[54px] flex-none pt-[1px] text-[12px] font-black tabular-nums" style={{ color: r.doneAt ? "#0F7B5F" : "#5A5D75" }}>
        {r.doneAt ? `✓ ${md(r.doneAt)}` : "□"}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-black leading-snug">
          <span className="mr-1 text-[11.5px]" style={{ color: r.color }}>
            第{r.no}回
          </span>
          {r.title}
        </span>
        <span className="block text-[11.5px] leading-snug text-[#3A3D55]">
          できあがるもの：{r.make}
          {r.checkedAt ? <span className="ml-1 font-black text-[#1533B8]">（先生と確かめた {md(r.checkedAt)}）</span> : null}
        </span>
      </span>
    </li>
  );
}

function Sheet({ s }: { s: CourseSheet }) {
  const pct = s.total ? Math.round((s.doneN / s.total) * 100) : 0;
  return (
    <div id="mm-report" className="cs-sheet mx-auto mt-4 max-w-[820px] rounded-[16px] border-2 border-[#15172B] bg-white p-5 text-[#15172B] sm:p-7">
      <p className="m-0 text-[12px] font-black text-[#1533B8]">
        {s.org ? `${s.org}　` : ""}保護者の方へ
      </p>
      <h2 className="m-0 mt-0.5 text-[22px] font-black leading-snug">{s.courseName}　進み表</h2>
      <p className="m-0 mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[14px] font-bold">
        <span>
          お名前：
          <EditLine text={s.name} label="紙に出す名前（ここで直せます。保存はされません）" placeholder="（お名前）" />
          <span className="ml-1">さん</span>
        </span>
        <span className="text-[12.5px] font-bold text-[#3A3D55]">{dayLabel(s.today)}のようす</span>
      </p>

      <div className="mt-3 rounded-[12px] border-[1.5px] border-[#15172B] bg-[#FBF8EE] p-3">
        <p className="m-0 text-[15px] font-black">
          {s.total}回のうち、{s.doneN}回が終わりました
          {s.checkedN > 0 && <span className="ml-2 text-[12.5px] font-bold text-[#3A3D55]">（先生と確かめた回 {s.checkedN}回）</span>}
        </p>
        <div className="mt-1.5 h-3 overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-white" aria-hidden="true">
          <div className="h-full bg-[#1533B8]" style={{ width: `${pct}%` }} />
        </div>
        <p className="m-0 mt-1.5 text-[12.5px] leading-relaxed text-[#3A3D55]">
          {[s.typeText ? `進め方：${s.typeText}` : null, s.dateText, s.next ? `つぎの回：第${s.next.no}回 ${s.next.title}` : "並びの回は、全部終わっています"].filter(Boolean).join("　／　")}
        </p>
      </div>

      <p className="m-0 mt-3 text-[12.5px] font-black text-[#1533B8]">回の並びと、できあがるもの（✓ と日付は、終わった回）</p>
      <ol className="cs-rows m-0 mt-1 list-none p-0">
        {s.rows.map((r) => (
          <Row key={r.no} r={r} />
        ))}
      </ol>
      {s.extra.length > 0 && (
        <>
          <p className="m-0 mt-3 text-[12.5px] font-black text-[#1533B8]">並びの外で、終わった回</p>
          <ol className="cs-rows m-0 mt-1 list-none p-0">
            {s.extra.map((r) => (
              <Row key={r.no} r={r} />
            ))}
          </ol>
        </>
      )}

      <div className="mt-4 break-inside-avoid rounded-[12px] border-[1.5px] border-[#15172B] p-3">
        <p className="m-0 text-[12.5px] font-black">先生から</p>
        <EditNote label="先生からのひとこと（ここに打てます。保存はされません）" placeholder="ここに、ひとことを打てます（保存はされません）。空のまま印刷すると、手で書ける線が出ます。" />
      </div>

      <p className="m-0 mt-3 text-[11px] leading-relaxed text-[#5A5D75]">
        この紙は、コースの記録（回の番号と日付、先生が確かめた日）から作りました。お子さんが書いた文章や、AIとの対話の中身、模試の点は、入っていません。回の数と順番は、お子さんに合わせて変えることがあります。合格や成績を約束するものではありません。
      </p>
    </div>
  );
}

export default async function JukuCourseSheetPage({ searchParams }: { searchParams: Promise<{ k?: string; s?: string; c?: string }> }) {
  const { k, s, c } = await searchParams;
  const course = courseKeyOf(c);
  const pass = typeof k === "string" ? ((await getTeamAccess(k).catch(() => null))?.pass ?? null) : null;
  if (!k || !pass)
    return (
      <main className="mx-auto max-w-xl flex-1 px-5 py-8 text-[#15172B]">
        <JukuNav here="meibo" />
        <h1 className="mt-8 text-2xl font-black">コースの進み表</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#3A3D55]">先生用ダッシュボードの「コースの名簿」から、生徒さんのページを開き、「保護者の方にわたす1枚」を押してください。</p>
      </main>
    );
  const no = Number(s);
  const back = `/juku/course/meibo?k=${encodeURIComponent(k)}${course === "sogo" ? "" : `&c=${course}`}`;
  let sheet: CourseSheet | null = null;
  let failed = false;
  try {
    sheet = Number.isInteger(no) && no >= 1 ? await loadCourseSheet(pass, no, course, jstToday()) : null;
  } catch (e) {
    failed = true;
    console.error(`[juku/course/sheet ${course}]`, e instanceof Error ? e.message : e);
  }
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 text-[#15172B] sm:px-6">
      <style dangerouslySetInnerHTML={{ __html: editCss + (sheet ? printCss(sheetZoom(sheet.rows.length + sheet.extra.length)) : "") }} />
      <div className="print:hidden">
        <JukuNav here="meibo" k={k} />
        <p className="m-0 mt-5 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 塾・教室の先生用{pass.org ? ` ／ ${pass.org}` : ""}</p>
        <h1 className="mt-1 text-[24px] font-black leading-snug">コースの進み表（保護者の方にわたす1枚）</h1>
        {sheet ? (
          <>
            <p className="m-0 mt-2 text-[13.5px] leading-relaxed text-[#3A3D55]">
              下の紙を、そのまま印刷できます（A4 たて1枚）。名前と「先生から」は、紙の上を押すと直せます。打った文字は、保存されません（印刷してから、ページを閉じてください）。
            </p>
            <p className="m-0 mt-3 flex flex-wrap gap-2">
              <PrintButton className="inline-flex min-h-[48px] items-center rounded-[12px] bg-[#15172B] px-4 text-[14px] font-black text-white" />
              <Link href={`${back}&s=${sheet.no}`} className={tool}>
                ← {sheet.name}さんのページへ
              </Link>
            </p>
          </>
        ) : (
          <>
            <p className="mt-3 text-[14.5px] font-bold">{failed ? "いま、記録を読みこめません。時間をおいて開き直してください。" : "この生徒さんは、コースの名簿に見つかりませんでした。"}</p>
            <Link href={back} className="inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8] underline underline-offset-2">
              ← 名簿にもどる
            </Link>
          </>
        )}
      </div>
      {sheet && <Sheet key={`${course}-${sheet.no}`} s={sheet} />}
      {/* 印刷のとき、A4 たて1枚に入るいちばん大きい割合を、画面で測って決める（#mm-report を測る） */}
      {sheet && <ReportPrintFit />}
    </main>
  );
}

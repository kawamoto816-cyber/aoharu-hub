import type { Metadata } from "next";
import Link from "next/link";
import { zen } from "@/components/landing/fonts";
import { MonthReport, monthEditCss } from "@/components/juku/MonthReport";
import { SheetList } from "@/components/juku/ReportSheets";
import { PrintButton } from "@/components/station/PrintButton";
import { sheetsPrintCss } from "@/components/station/report-parts";
import { SeasonLand } from "@/components/season/SeasonLand";
import { getTeamAccess } from "@/lib/team-pass/access";
import { getClassBook, type ClassBook } from "@/lib/team-pass/classes";
import { monthLabel, monthShort, pickMonth, reportMonths, sampleMonthReport, type MonthReport as Report } from "@/lib/team-pass/month-report";
import { loadMonthReport, loadMonthReports, SHEETS_MAX } from "@/lib/team-pass/month-report-store";
import { roleOf } from "@/lib/team-pass/store";

// /juku/report：教室版の「月ごとの学習レポート」（保護者の方にわたす1枚。2026-12-28 じゅんさんの指示）。
//   ・1人ぶん：先生用のページ（生徒ひとりのページ）から開く。?k=<先生用のページの鍵>&s=<生徒の番号>&m=<月 YYYY-MM>&lv=<地図の学校段階>
//   ・まとめて：?k=<鍵>&all=1&m=<月>&c=<クラスのID・none>&lv=…&from=<何人目から>。1人1枚で、何人ぶんもならべる（40人ずつ）。印刷に出す人をえらべる
//   ・?mihon=1 は見本（実在の生徒さんの記録ではない。だれでも開ける。導入のご案内から）
//   ・名前と「先生から」は、紙の上で直せる（保存しない）。印刷すると、1人 A4 たて1枚
// 中身は lib/team-pass/month-report.ts、読み出しは lib/team-pass/month-report-store.ts、絵は components/juku/MonthReport.tsx。新しい保存はしない。
// 紙（MonthReport）には、人・月・地図ごとの key をつける：ほかの人・月へ移ったときに作り直させて、前の人に打った文字を残さないため。
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "月ごとの学習レポート｜教室・学校の先生用｜アオハルOS",
  description: "生徒さんごとの1か月の学習を、1枚の図にまとめます。学習した日・解いた問題と正解・学んだ単元と理解度の目安・課題と確認テスト・学びの地図。",
  robots: { index: false, follow: false },
};

// いまの時刻は、部品の中では読まない（lint の決まり）。ここで、既定の引数として読む
const nowMs = (now: number = Date.now()) => now;

const tool = "inline-flex min-h-[44px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[13.5px] font-black text-[#15172B] no-underline";
const chip = (on: boolean) => `inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full border-[1.5px] border-[#15172B] px-3 text-[12.5px] font-black no-underline ${on ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`;
const LEVELS = [
  { key: "", label: "自動" },
  { key: "sho", label: "小学校" },
  { key: "chu", label: "中学校" },
  { key: "ko", label: "高校" },
] as const;
const EDIT_NOTE = "名前と「先生から」の欄は、紙の上をおすと、そのまま打って直せます。打った文字は、どこにも保存されません（ほかの生徒さん・月へ移る、ページを開き直す、で消えます）。印刷・PDFで保存してから、次へ進んでください。";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const sample = !!sp.mihon;
  const now = nowMs();
  const k = sample ? "" : (sp.k ?? "");
  const access = k ? await getTeamAccess(k).catch(() => null) : null;
  const pass = access?.pass ?? null;
  const all = !sample && sp.all === "1";
  const no = sp.s && /^\d{1,3}$/.test(sp.s) ? Number(sp.s) : 0;
  const level = sp.lv === "sho" || sp.lv === "chu" || sp.lv === "ko" ? sp.lv : undefined;
  const lvq = level ? `&lv=${level}` : "";
  const q = `k=${encodeURIComponent(k)}`;
  const months = pass ? reportMonths(now, pass.createdAt) : [];
  const month = pass ? pickMonth(sp.m, months) : "";

  // ---------- まとめて（何人ぶんも、1人1枚で） ----------
  if (pass && all) {
    const book: ClassBook = await getClassBook(pass.code).catch(() => ({ list: [], of: {} }));
    const cls = sp.c && (sp.c === "none" || book.list.some((x) => x.id === sp.c)) ? sp.c : "";
    const cq = cls ? `&c=${cls}` : "";
    // 先生の席の人は入れない（席の種類がないコードでは、先生ご自身の分も出る。印刷に出すかどうかは、画面でえらべる）
    const everyone = pass.users
      .slice(0, 200)
      .map((u, i) => ({ no: i + 1, userId: u, name: pass.names?.[u] || `${i + 1}人目`, role: roleOf(pass, u) }))
      .filter((x) => x.role !== "teacher" && (!cls || (cls === "none" ? !book.of[x.userId] : book.of[x.userId] === cls)));
    const wantFrom = sp.from && /^\d{1,3}$/.test(sp.from) ? Number(sp.from) : 0;
    const from = wantFrom < everyone.length ? Math.floor(wantFrom / SHEETS_MAX) * SHEETS_MAX : 0;
    const part = everyone.slice(from, from + SHEETS_MAX);
    const reports = part.length
      ? await loadMonthReports(pass, part.map((x) => x.no), month, now, { level }).catch((e) => {
          console.error("[juku/report all]", e instanceof Error ? e.message : e);
          return null;
        })
      : [];
    const href = (o: { m?: string; lv?: string; c?: string; from?: number }) => {
      const lv = o.lv ?? level ?? "";
      const c = o.c ?? cls;
      const f = o.from ?? 0;
      return `/juku/report?${q}&all=1&m=${o.m ?? month}${c ? `&c=${c}` : ""}${lv ? `&lv=${lv}` : ""}${f ? `&from=${f}` : ""}`;
    };
    const clsName = cls === "none" ? "クラスなし" : (book.list.find((x) => x.id === cls)?.name ?? "");
    const sheets = (reports ?? []).flatMap((r, i) => (r ? [{ r, who: part[i] }] : []));
    return (
      <main className={`${zen.className} min-h-screen flex-1 bg-[#F7F6F1] px-3 pb-12 pt-[68px] text-[#15172B] sm:px-5`}>
        <SeasonLand event="juku_report_view" id={reports ? "all" : "error"} />
        <style>{sheetsPrintCss + monthEditCss}</style>
        <div className="mx-auto w-full max-w-[760px]">
          <nav aria-label="レポートのメニュー" className="mb-3 flex flex-wrap items-center gap-2">
            <Link href={`/juku/dashboard?${q}${cq}`} className={tool}>
              ← 先生用ダッシュボード
            </Link>
            {sheets.length > 0 && <PrintButton event="juku_report_print" id="all" className={`${tool} ml-auto !bg-[#15172B] !text-white`} />}
          </nav>
          <h1 className="m-0 text-[22px] font-black leading-snug">
            {monthLabel(month)}の学習レポート<span className="whitespace-nowrap">（まとめて印刷）</span>
          </h1>
          <p className="m-0 mt-1 text-[13.5px] font-bold text-[#3A3D55]">
            {pass.org ? `${pass.org}・` : ""}
            {cls ? `「${clsName}」の` : ""}
            {everyone.length}人{everyone.length > SHEETS_MAX ? `（${SHEETS_MAX}人ずつ開きます。いまは ${from + 1}〜${from + part.length}人目）` : ""}
          </p>

          <div className="mb-3 mt-3 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-white px-3 py-2.5 text-[13px] font-bold leading-relaxed">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[12.5px] font-black">月</span>
              {months.map((m, i) => (
                <Link key={m} href={href({ m })} aria-current={m === month ? "page" : undefined} className={chip(m === month)}>
                  {monthShort(m)}
                  {i === 0 ? "（とちゅう）" : ""}
                </Link>
              ))}
            </div>
            {book.list.length > 0 && (
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[12.5px] font-black">クラス</span>
                {[{ id: "", name: "全員" }, ...book.list, { id: "none", name: "クラスなし" }].map((x) => (
                  <Link key={x.id || "all"} href={`/juku/report?${q}&all=1&m=${month}${x.id ? `&c=${x.id}` : ""}${lvq}`} aria-current={cls === x.id ? "page" : undefined} className={chip(cls === x.id)}>
                    {x.name}
                  </Link>
                ))}
              </div>
            )}
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[12.5px] font-black">学びの地図</span>
              {LEVELS.map((l) => (
                <Link key={l.key} href={href({ lv: l.key, from })} aria-current={(level ?? "") === l.key ? "page" : undefined} className={chip((level ?? "") === l.key)}>
                  {l.label}
                </Link>
              ))}
            </div>
            {everyone.length > SHEETS_MAX && (
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[12.5px] font-black">人</span>
                {Array.from({ length: Math.ceil(everyone.length / SHEETS_MAX) }, (_, i) => i * SHEETS_MAX).map((f) => (
                  <Link key={f} href={href({ from: f })} aria-current={f === from ? "page" : undefined} className={chip(f === from)}>
                    {f + 1}〜{Math.min(f + SHEETS_MAX, everyone.length)}人目
                  </Link>
                ))}
              </div>
            )}
            <p className="m-0 mt-1.5 text-[12.5px] text-[#3A3D55]">
              1人1枚（A4 たて）で、まとめて印刷できます。チェックをはずした人は、印刷に出ません。{EDIT_NOTE}
            </p>
          </div>

          {!reports ? (
            <div className="rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFF8D6] p-4">
              <h2 className="m-0 text-[18px] font-black">いま、レポートを作れませんでした</h2>
              <p className="m-0 mt-1.5 text-[14px] leading-relaxed">いま読みこめない記録があります。足りない数字をのせないように、レポートは作りませんでした。少し時間をおいて、もう一度ひらいてください。</p>
            </div>
          ) : sheets.length === 0 ? (
            <div className="rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFF8D6] p-4">
              <h2 className="m-0 text-[18px] font-black">{cls ? `「${clsName}」には、まだ人がいません` : "まだ、招待コードを入れた生徒さんがいません"}</h2>
              <p className="m-0 mt-1.5 text-[14px] leading-relaxed">生徒さんが招待コードを入れると、ここに1人1枚のレポートがならびます。</p>
            </div>
          ) : (
            <SheetList key={`${month}-${cls}-${level ?? ""}-${from}`} items={sheets.map(({ r, who }) => ({ no: who.no, name: who.name, href: `/juku/report?${q}&s=${who.no}&m=${month}${lvq}`, empty: r.sum.studyDays === 0 && r.tasks.total === 0 }))}>
              {sheets.map(({ r, who }) => (
                <MonthReport key={`${who.no}-${month}-${level ?? ""}`} r={r} sheet />
              ))}
            </SheetList>
          )}
        </div>
      </main>
    );
  }

  // ---------- 1人ぶん・見本 ----------
  let report: Report | null = null;
  let state: "ok" | "nokey" | "nobody" | "error" = "ok";
  if (sample) report = sampleMonthReport();
  else if (!pass) state = "nokey";
  else if (!no || !pass.users[no - 1]) state = "nobody";
  else {
    report = await loadMonthReport(pass, no, month, now, { level }).catch((e) => {
      console.error("[juku/report]", e instanceof Error ? e.message : e);
      return null;
    });
    if (!report) state = "error";
  }
  const href = (o: { s?: number; m?: string; lv?: string }) => {
    const lv = o.lv ?? level ?? "";
    return `/juku/report?${q}&s=${o.s ?? no}&m=${o.m ?? month}${lv ? `&lv=${lv}` : ""}`;
  };
  const total = pass ? Math.min(pass.users.length, 200) : 0;
  const who = pass && no ? pass.names?.[pass.users[no - 1]] || `${no}人目` : "";

  return (
    <main className={`${zen.className} min-h-screen flex-1 bg-[#F7F6F1] px-3 pb-12 pt-[68px] text-[#15172B] sm:px-5`}>
      <SeasonLand event="juku_report_view" id={sample ? "sample" : state} />
      <div className="mx-auto w-full max-w-[760px]">
        <nav aria-label="レポートのメニュー" className="mb-3 flex flex-wrap items-center gap-2">
          {sample ? (
            <Link href="/donyu" className={tool}>
              ← 導入のご案内
            </Link>
          ) : pass ? (
            <Link href={no && state !== "nobody" ? `/juku/dashboard?${q}&s=${no}` : `/juku/dashboard?${q}`} className={tool}>
              ← {no && state !== "nobody" ? `${who}さんのページ` : "先生用ダッシュボード"}
            </Link>
          ) : null}
          {report && !sample && no > 1 && (
            <Link href={href({ s: no - 1 })} className={tool}>
              ← 前の生徒
            </Link>
          )}
          {report && !sample && no < total && (
            <Link href={href({ s: no + 1 })} className={tool}>
              次の生徒 →
            </Link>
          )}
          {report && <PrintButton event="juku_report_print" id={sample ? "sample" : "real"} className={`${tool} ml-auto !bg-[#15172B] !text-white`} />}
        </nav>

        {report && (
          <div className="mb-3 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-white px-3 py-2.5 text-[13px] font-bold leading-relaxed">
            {sample ? (
              <p className="m-0">これは見本です（実在の生徒さんの記録ではありません）。教室版では、先生用のページから、生徒さんごと・月ごとに開けます。クラスや全員の分を、まとめて印刷することもできます。</p>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[12.5px] font-black">月</span>
                  {months.map((m, i) => (
                    <Link key={m} href={href({ m })} aria-current={m === month ? "page" : undefined} className={chip(m === month)}>
                      {monthShort(m)}
                      {i === 0 ? "（とちゅう）" : ""}
                    </Link>
                  ))}
                </div>
                {report.kyoka && (
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[12.5px] font-black">学びの地図</span>
                    {LEVELS.map((l) => (
                      <Link key={l.key} href={href({ lv: l.key })} aria-current={(level ?? "") === l.key ? "page" : undefined} className={chip((level ?? "") === l.key)}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
            <p className="m-0 mt-1.5 text-[12.5px] text-[#3A3D55]">
              {EDIT_NOTE}「印刷する・PDFで保存する」で、A4 たて1枚になります。
              {!sample && (
                <Link href={`/juku/report?${q}&all=1&m=${month}${lvq}`} className="ml-1 font-black text-[#1533B8] underline underline-offset-2">
                  全員の分を、まとめて開く
                </Link>
              )}
            </p>
          </div>
        )}

        {report ? (
          <MonthReport key={sample ? "sample" : `${no}-${month}-${level ?? ""}`} r={report} />
        ) : (
          <div className="rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFF8D6] p-4">
            <h1 className="m-0 text-[18px] font-black">{state === "error" ? "いま、レポートを作れませんでした" : state === "nobody" ? "生徒さんが見つかりませんでした" : "このページは、先生用のページから開いてください"}</h1>
            <p className="m-0 mt-1.5 text-[14px] leading-relaxed">
              {state === "error"
                ? "いま読みこめない記録があります。足りない数字をのせないように、レポートは作りませんでした。少し時間をおいて、もう一度ひらいてください。"
                : state === "nobody"
                  ? "先生用ダッシュボードの表から、生徒さんをえらび直してください。"
                  : "月ごとの学習レポートは、招待コードといっしょにお渡しした「先生用のページ」の、生徒さんごとのページから開けます。URLが分からないときは、pr@bluespring.co.jp までご連絡ください。"}
            </p>
            <p className="m-0 mt-3 flex flex-wrap gap-2">
              <Link href="/juku/report?mihon=1" className={tool}>
                見本のレポートを見る
              </Link>
              {pass ? (
                <Link href={`/juku/dashboard?${q}`} className={tool}>
                  先生用ダッシュボードへ
                </Link>
              ) : (
                <Link href="/donyu" className={tool}>
                  導入のご案内へ
                </Link>
              )}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

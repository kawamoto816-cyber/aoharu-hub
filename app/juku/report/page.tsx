import type { Metadata } from "next";
import Link from "next/link";
import { zen } from "@/components/landing/fonts";
import { MonthReport } from "@/components/juku/MonthReport";
import { PrintButton } from "@/components/station/PrintButton";
import { SeasonLand } from "@/components/season/SeasonLand";
import { getTeamAccess } from "@/lib/team-pass/access";
import { monthShort, pickMonth, reportMonths, sampleMonthReport, type MonthReport as Report } from "@/lib/team-pass/month-report";
import { loadMonthReport } from "@/lib/team-pass/month-report-store";

// /juku/report：教室版の「月ごとの学習レポート」（保護者の方にわたす1枚。2026-12-28 じゅんさんの指示）。
//   ・先生用のページ（生徒ひとりのページ）から開く。?k=<先生用のページの鍵>&s=<生徒の番号>&m=<月 YYYY-MM>&lv=<地図の学校段階>
//   ・?mihon=1 は見本（実在の生徒さんの記録ではない。だれでも開ける。導入のご案内から）
//   ・名前と「先生から」は、紙の上で直せる（保存しない）。印刷すると A4 たて1枚
// 中身は lib/team-pass/month-report.ts、読み出しは lib/team-pass/month-report-store.ts、絵は components/juku/MonthReport.tsx。新しい保存はしない。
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

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const sample = !!sp.mihon;
  const now = nowMs();
  const k = sample ? "" : (sp.k ?? "");
  const access = k ? await getTeamAccess(k).catch(() => null) : null;
  const pass = access?.pass ?? null;
  const no = sp.s && /^\d{1,3}$/.test(sp.s) ? Number(sp.s) : 0;
  const level = sp.lv === "sho" || sp.lv === "chu" || sp.lv === "ko" ? sp.lv : undefined;

  let report: Report | null = null;
  let months: string[] = [];
  let month = "";
  let state: "ok" | "nokey" | "nobody" | "error" = "ok";
  if (sample) report = sampleMonthReport();
  else if (!pass) state = "nokey";
  else if (!no || !pass.users[no - 1]) state = "nobody";
  else {
    months = reportMonths(now, pass.createdAt);
    month = pickMonth(sp.m, months);
    report = await loadMonthReport(pass, no, month, now, { level }).catch((e) => {
      console.error("[juku/report]", e instanceof Error ? e.message : e);
      return null;
    });
    if (!report) state = "error";
  }
  const q = `k=${encodeURIComponent(k)}`;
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
              <p className="m-0">これは見本です（実在の生徒さんの記録ではありません）。教室版では、先生用のページの、生徒さんごとのページから、月ごとに開けます。</p>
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
              名前と「先生から」の欄は、紙の上をおすと、そのまま打って直せます。打った文字は、どこにも保存されません（ページを開き直すと消えます）。「印刷する・PDFで保存する」で、A4 たて1枚になります。
            </p>
          </div>
        )}

        {report ? (
          <MonthReport r={report} />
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

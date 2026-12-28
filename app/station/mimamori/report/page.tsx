import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { zen } from "@/components/landing/fonts";
import { MimamoriReport } from "@/components/station/MimamoriReport";
import { PrintButton } from "@/components/station/PrintButton";
import { SeasonLand } from "@/components/season/SeasonLand";
import { JISHU } from "@/lib/station/brand";
import { MIMAMORI, subActive } from "@/lib/station/mimamori";
import { isSampleKind, pickWeek, reportWeeks, sampleReport, SAMPLE_KINDS, type Report } from "@/lib/station/mimamori-report";
import { getRecordByKey, loadReport } from "@/lib/station/mimamori-store";

// /station/mimamori/report：見守りコースの「図でみる1枚レポート」（保護者の方のページ。2026-12-28）。
//   ・週の報告のメールのリンク（/station/mimamori/k/<鍵>?r=<週の月曜>）から開く。鍵は、2時間だけクッキーに入る（URLには残さない）
//   ・?w=<週の月曜> で、週をえらぶ（この週から、申し込みの週まで。12週まで）
//   ・?mihon=1 は見本（実在のお子さんの記録ではない。だれでも開ける。ご案内のページとフライヤーから）。?mihon=sho・ko は、小学生・高校生の見本
// 中身は lib/station/mimamori-report.ts、絵は components/station/MimamoriReport.tsx。新しい保存はしない（いまある記録を読むだけ）。
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `図でみる1枚レポート｜${JISHU.paid}｜${JISHU.name}`,
  description: `${JISHU.paid}の保護者の方に、毎週お届けするレポートです。入室と集中の時間・学んだ単元と理解度の目安・学びの地図を、1枚の図にまとめます。`,
  robots: { index: false, follow: false },
};

// いまの時刻は、部品の中では読まない（lint の決まり）。ここで、既定の引数として読む
const nowMs = (now: number = Date.now()) => now;

const tool = "inline-flex min-h-[44px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[13.5px] font-black text-[#15172B] no-underline";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const sample = !!sp.mihon;
  const now = nowMs();

  let report: Report | null = null;
  let weeks: string[] = [];
  let week = "";
  let state: "ok" | "nokey" | "ended" | "error" = "ok";
  const kind = isSampleKind(sp.mihon) ? sp.mihon : "chu";
  if (sample) report = sampleReport(kind);
  else {
    const rec = await getRecordByKey((await cookies()).get(MIMAMORI.cookie)?.value).catch(() => null);
    if (!rec) state = "nokey";
    else if (!subActive(rec.sub, now)) state = "ended";
    else {
      weeks = reportWeeks(now, rec.createdAt);
      week = pickWeek(sp.w, weeks);
      report = await loadReport(rec, week, now).catch((e) => {
        console.error("[mimamori/report]", e instanceof Error ? e.message : e);
        return null;
      });
      if (!report) state = "error";
    }
  }
  const i = weeks.indexOf(week);
  const older = i >= 0 && i < weeks.length - 1 ? weeks[i + 1] : null;
  const newer = i > 0 ? weeks[i - 1] : null;

  return (
    <main className={`${zen.className} min-h-screen flex-1 bg-[#F7F6F1] px-3 pb-12 pt-[68px] text-[#15172B] sm:px-5`}>
      <SeasonLand event="mimamori_report_view" id={sample ? "sample" : state} />
      <div className="mx-auto w-full max-w-[760px]">
        <nav aria-label="レポートのメニュー" className="mb-3 flex flex-wrap items-center gap-2">
          <Link href={sample ? MIMAMORI.path : `${MIMAMORI.path}?m=1`} className={tool}>
            ← {sample ? `${JISHU.paid}のご案内` : "設定ページ"}
          </Link>
          {older && (
            <Link href={`${MIMAMORI.path}/report?w=${older}`} className={tool}>
              ← 前の週
            </Link>
          )}
          {newer && (
            <Link href={`${MIMAMORI.path}/report?w=${newer}`} className={tool}>
              次の週 →
            </Link>
          )}
          {report && <PrintButton event="mimamori_report_print" id={sample ? "sample" : "real"} className={`${tool} ml-auto !bg-[#15172B] !text-white`} />}
        </nav>

        {sample && (
          <div className="mb-3 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-white px-3 py-2 text-[13px] font-bold leading-relaxed">
            <p className="m-0">
              これは見本です（実在のお子さんの記録ではありません）。{JISHU.paid}では、毎週月曜の朝7時の「週の報告」のメールから、お子さんのレポートを開けます。
            </p>
            <p className="m-0 mt-1.5 flex flex-wrap gap-1.5">
              {SAMPLE_KINDS.map((k) => (
                <Link
                  key={k.key}
                  href={`${MIMAMORI.path}/report?mihon=${k.key === "chu" ? "1" : k.key}`}
                  aria-current={k.key === kind ? "page" : undefined}
                  className={`inline-flex min-h-[40px] items-center rounded-full border-[1.5px] border-[#15172B] px-3 text-[12.5px] font-black no-underline ${k.key === kind ? "bg-[#15172B] text-white" : "bg-white text-[#15172B]"}`}
                >
                  {k.label}
                </Link>
              ))}
            </p>
          </div>
        )}

        {report ? (
          <MimamoriReport r={report} />
        ) : (
          <div className="rounded-[16px] border-[1.5px] border-[#15172B] bg-[#FFF8D6] p-4">
            <h1 className="m-0 text-[18px] font-black">{state === "ended" ? "ご契約が終わっているため、レポートを開けません" : state === "error" ? "いま、レポートを作れませんでした" : "レポートを開けませんでした"}</h1>
            <p className="m-0 mt-1.5 text-[14px] leading-relaxed">
              {state === "ended"
                ? `${JISHU.paid}のご契約が終わっています。もう一度お申し込みいただくと、また届きます。`
                : state === "error"
                  ? "少し時間をおいて、もう一度ひらいてください。"
                  : "リンクが古くなっているか、時間が切れています。いちばん新しい「週の報告」のメールのリンクから、もう一度ひらいてください。"}
            </p>
            <p className="m-0 mt-3 flex flex-wrap gap-2">
              <Link href={`${MIMAMORI.path}/report?mihon=1`} className={tool}>
                見本のレポートを見る
              </Link>
              <Link href={MIMAMORI.path} className={tool}>
                {JISHU.paid}のご案内へ
              </Link>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

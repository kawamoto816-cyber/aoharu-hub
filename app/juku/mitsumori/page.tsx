import type { Metadata } from "next";
import Link from "next/link";
import { Estimate } from "@/components/juku/Estimate";
import { JukuNav } from "@/components/juku/JukuNav";
import { cleanStudents, ESTIMATE_AHEAD_DAYS, okEstimateDate } from "@/lib/team-pass/estimate";
import { MIN_STUDENTS, MONTHLY_PER_STUDENT } from "@/lib/team-pass/pricing";
import { jstDate } from "@/lib/team-pass/schedule";

// /juku/mitsumori：塾向けプランのお見積もり（2026-12-26）。人数と開始日から、月額とお支払いの予定を出す。印刷できる。
// ?n=<人数>&d=<開始日 YYYY-MM-DD> で、はじめの値を決められる（メールでリンクを送るため。塾の名前は URL に入れない）。
// 金額は lib/team-pass/pricing.ts のまま。ここに数字を書かない。
export const metadata: Metadata = {
  title: "お見積もり｜塾・教室向け｜アオハルOS",
  description: `塾・教室向けプランのお見積もり。生徒さんの人数と開始日を入れると、月額とお支払いの予定が出ます。生徒1人 月${MONTHLY_PER_STUDENT}円（税込）・${MIN_STUDENTS}人から・先生は無料。`,
  robots: { index: false, follow: true },
};
export const dynamic = "force-dynamic";

const nowMs = () => Date.now();

export default async function JukuEstimatePage({ searchParams }: { searchParams: Promise<{ n?: string; d?: string }> }) {
  const { n, d } = await searchParams;
  const now = nowMs();
  const today = jstDate(now);
  const students0 = cleanStudents(n) ?? 5;
  const start0 = d && okEstimateDate(d, today) ? d : today;
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 text-[#15172B] sm:px-6 print:max-w-none print:py-0">
      <JukuNav here="ryokin" />
      <p className="m-0 mt-4 text-xs font-black tracking-wider text-[#1533B8] print:mt-0">アオハルOS ／ 塾・教室の先生へ</p>
      <h1 className="mt-1 text-[26px] font-black leading-snug print:text-[20px]">
        <span className="hidden print:inline">アオハルOS 塾・教室向けプラン　</span>お見積もり
      </h1>
      <p className="mt-2 text-[14.5px] leading-relaxed text-[#3A3D55] print:hidden">
        生徒さんの人数と開始日を入れると、月額とお支払いの予定が出ます。生徒1人 月{MONTHLY_PER_STUDENT}円（税込）で、{MIN_STUDENTS}
        人からお申し込みいただけます。先生は無料です。
      </p>
      <Estimate students0={students0} start0={start0} today={today} maxDate={jstDate(now + ESTIMATE_AHEAD_DAYS * 86400000)} />
      <Link href="/juku#ryokin" className="mt-6 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8] print:hidden">
        ← 塾向けプランの説明へもどる
      </Link>
    </main>
  );
}

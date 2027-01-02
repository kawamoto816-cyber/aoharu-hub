import type { Metadata } from "next";
import Link from "next/link";
import { Estimate } from "@/components/juku/Estimate";
import { JukuNav } from "@/components/juku/JukuNav";
import { SEKI_HREF } from "@/lib/juku/hrefs";
import { ESTIMATE_AHEAD_DAYS, okEstimateDate, seatsFromQuery } from "@/lib/team-pass/estimate";
import { emptySeats, PLAN_NAME, SEAT_KEYS, SEATS, yen } from "@/lib/team-pass/pricing";
import { jstDate } from "@/lib/team-pass/schedule";

// /juku/mitsumori：教室版（塾・教室向けプラン）のお見積もり（2026-12-26。席を3種類にしたのは 2026-12-27。コースの席を足して4種類にしたのは 2027-01-02）。席の数と開始日から、月額とお支払いの予定を出す。印刷できる。
// ?kyoka=&sogo=&both=<席の数>&d=<開始日 YYYY-MM-DD> で、はじめの値を決められる（メールでリンクを送るため。塾の名前は URL に入れない）。
// 前のリンクの ?n=<人数> は、全員を両方の席として読む。金額は lib/team-pass/pricing.ts のまま。ここに数字を書かない。
const PRICE_LINE = SEAT_KEYS.map((k) => `${SEATS[k].name} 月${yen(SEATS[k].price)}`).join("・");

export const metadata: Metadata = {
  title: "お見積もり｜塾・教室向け｜アオハルOS",
  description: `アオハルOS ${PLAN_NAME}（塾・教室向けプラン）のお見積もり。席の数と開始日を入れると、月額とお支払いの予定が出ます。生徒1人あたり、${PRICE_LINE}（税込）。1人から・先生は無料。`,
  robots: { index: false, follow: true },
};
export const dynamic = "force-dynamic";

const nowMs = () => Date.now();

export default async function JukuEstimatePage({
  searchParams,
}: {
  searchParams: Promise<{ n?: string; d?: string; kyoka?: string; sogo?: string; both?: string; course?: string }>;
}) {
  const { d, ...q } = await searchParams;
  const now = nowMs();
  const today = jstDate(now);
  // 何も指定がなければ、教科の席5人から始める
  const seats0 = seatsFromQuery(q) ?? { ...emptySeats(), kyoka: 5 };
  const start0 = d && okEstimateDate(d, today) ? d : today;
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 text-[#15172B] sm:px-6 print:max-w-none print:py-0">
      <JukuNav here="ryokin" />
      <p className="m-0 mt-4 text-xs font-black tracking-wider text-[#1533B8] print:mt-0">アオハルOS ／ 塾・教室の先生へ</p>
      <h1 className="mt-1 text-[26px] font-black leading-snug print:text-[20px]">
        <span className="hidden print:inline">アオハルOS {PLAN_NAME}（塾・教室向けプラン）　</span>お見積もり
      </h1>
      <p className="mt-2 text-[14.5px] leading-relaxed text-[#3A3D55] print:hidden">
        席の数と開始日を入れると、月額とお支払いの予定が出ます。生徒1人あたり、{PRICE_LINE}（税込）です。合わせて1人からお申し込みいただけます。先生は無料です。
      </p>
      <Estimate seats0={seats0} start0={start0} today={today} maxDate={jstDate(now + ESTIMATE_AHEAD_DAYS * 86400000)} />
      <p className="m-0 mt-6 flex flex-wrap gap-x-5 print:hidden">
        <Link href="/juku#ryokin" className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          ← 料金の説明へもどる
        </Link>
        <Link href={SEKI_HREF} className="inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]">
          コースの席で、できること（席のちがいの表つき）→
        </Link>
      </p>
    </main>
  );
}

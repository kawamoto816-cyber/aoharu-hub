import type { Metadata } from "next";
import Link from "next/link";
import { ApplyForm } from "@/components/juku/ApplyForm";
import { isEnded, isMonthlyOpen } from "@/lib/team-pass/monthly";
import { seatsFromQuery } from "@/lib/team-pass/estimate";
import { APPLY_MAILTO, PLAN_NAME } from "@/lib/team-pass/pricing";
import { checkStart, jstDate, MAX_AHEAD_DAYS } from "@/lib/team-pass/schedule";
import { getTeamPassByManagerKey } from "@/lib/team-pass/store";

// /juku/moushikomi：塾向け「教室版」の月払いの本契約の申し込み。
// ?k=<先生用ページの鍵> つきで開くと、いまの招待コードと生徒さんを引きつぐ（先生用のページからリンクする）。
// ?kyoka=&sogo=&both=<席の数>&d=<開始日> は、お見積もり（/juku/mitsumori）から来たときの初めの値。おかしな値は使わない。
// （前のリンクの ?n=<人数> は、全員を両方の席として読む）
export const metadata: Metadata = {
  title: `${PLAN_NAME}（塾・教室向けプラン）のお申し込み｜アオハルOS`,
  description:
    "席の数と開始日を選んで、塾・教室向けの月払いのプラン「教室版」を申し込むページです。",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const nowMs = () => Date.now();

export default async function JukuApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ k?: string; n?: string; d?: string; kyoka?: string; sogo?: string; both?: string; course?: string }>;
}) {
  const { k, d, ...q } = await searchParams;
  const open = isMonthlyOpen();
  const pass = open && k ? await getTeamPassByManagerKey(k).catch(() => null) : null;
  const active = pass?.monthly && !isEnded(pass);
  const now = nowMs();
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-10 text-[#15172B] sm:px-6">
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        アオハルOS ／ 塾・教室の先生へ
      </p>
      <h1 className="mt-1 text-[26px] font-black leading-snug">
        {PLAN_NAME}のお申し込み
      </h1>
      {!open ? (
        <>
          <p className="mt-3 text-[15px] leading-relaxed">
            いまは、メールで受け付けています。塾・教室の名前、席の種類ごとの人数、始めたい日をお送りください。
          </p>
          <a
            href={APPLY_MAILTO}
            className="mt-4 flex min-h-[52px] items-center justify-center rounded-[14px] bg-[#15172B] px-4 text-[15px] font-black text-white no-underline"
          >
            メールで申し込む（pr@bluespring.co.jp）
          </a>
        </>
      ) : active ? (
        <p className="mt-3 text-[15px] leading-relaxed">
          この招待コードは、すでに本契約ずみです。席の数の変更や解約は、お申し込みのときのメールにある「契約の確認・席の数の変更・解約」のページからできます。
        </p>
      ) : k && !pass ? (
        <p className="mt-3 text-[15px] leading-relaxed">
          先生用のページが見つかりませんでした。先生用のページから、もう一度お進みください。はじめての方は、
          <Link href="/juku/moushikomi" className="font-bold text-[#1533B8]">
            こちらから申し込めます
          </Link>
          。
        </p>
      ) : (
        <ApplyForm
          k={pass ? k : undefined}
          org0={pass?.org ?? ""}
          members={(pass?.users ?? []).map(
            (u, i) => pass?.names?.[u] || `${i + 1}人目`,
          )}
          today={jstDate(now)}
          maxDate={jstDate(now + MAX_AHEAD_DAYS * 86400000)}
          now={now}
          seats0={seatsFromQuery(q) ?? undefined}
          start0={d && checkStart(d, now) ? d : undefined}
        />
      )}
      <Link
        href="/juku#ryokin"
        className="mt-8 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]"
      >
        ← 料金の説明へもどる
      </Link>
    </main>
  );
}

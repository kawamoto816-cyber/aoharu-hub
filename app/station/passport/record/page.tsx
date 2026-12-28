import type { Metadata } from "next";
import Link from "next/link";
import { SmartSignUpButton } from "@/components/SmartSignUpButton";
import { PrintButton } from "@/components/station/PrintButton";
import { RecordSheet } from "@/components/station/RecordSheet";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { jstToday } from "@/lib/station/bin";
import {
  loadPassport,
  PASSPORT_MAX_DAYS,
  periodOf,
} from "@/lib/station/passport";
import { stHref } from "@/lib/station/preview";

// /station/passport/record：学校に出せる学習の記録（2026-11-29 代表の指示・第3段）。
// 本人のアカウントで開き、期間をえらんで印刷する（PDF で保存もできる）。氏名・学校名は保存せず、紙に手で書く。
// 「出席認定」「出席になる」とは書かない（出席の扱いは在籍校の校長の判断）。
export const metadata: Metadata = {
  title: "学校に出す学習の記録｜アオハルパスポート",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const btn =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[14px] font-black text-[#15172B] no-underline";
const input =
  "min-h-[44px] rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-2 text-[14px]";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const sp = await searchParams;
  const userId = await getCurrentUserId();
  if (!userId) {
    return (
      <main className="mx-auto w-full max-w-[640px] flex-1 px-4 py-12 text-[#15172B]">
        <h1 className="m-0 text-[22px] font-black">学校に出す学習の記録</h1>
        <p className="m-0 mt-2 text-[14px] leading-relaxed">
          お子さまが学習に使っているアカウントでログインすると、記録を書類にできます。
        </p>
        <SmartSignUpButton
          redirectUrl={stHref("/station/passport/record")}
          className={`${btn} mt-4`}
        >
          ログインする
        </SmartSignUpButton>
      </main>
    );
  }
  const { from, to } = periodOf(sp.from, sp.to);
  const p = await loadPassport(userId, from, to);

  return (
    <main className="w-full flex-1 bg-[#EFEBE0] py-6 print:bg-white print:py-0">
      {/* 印刷のときは、画面に固定で出ているボタン類（無料登録など）を紙に出さない */}
      <style>{`@media print { [class~="fixed"] { display: none !important; } }`}</style>
      <div className="mx-auto mb-4 max-w-[800px] px-4 print:hidden">
        <p className="m-0 text-[13px]">
          <Link href={stHref("/station/passport")} className="font-black text-[#1533B8]">
            ← アオハルパスポートへもどる
          </Link>
        </p>
        <form method="get" className="mt-3 flex flex-wrap items-end gap-2">
          <label className="text-[12.5px] font-black">
            はじめの日
            <input
              type="date"
              name="from"
              defaultValue={from}
              max={jstToday()}
              className={`${input} mt-1 block`}
            />
          </label>
          <label className="text-[12.5px] font-black">
            おわりの日
            <input
              type="date"
              name="to"
              defaultValue={to}
              max={jstToday()}
              className={`${input} mt-1 block`}
            />
          </label>
          <button type="submit" className={btn}>
            この期間でつくる
          </button>
          <PrintButton className={`${btn} !bg-[#1533B8] !text-white`} />
        </form>
        <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#4A4D63]">
          1回に出せるのは{PASSPORT_MAX_DAYS}
          日ぶんまでです。氏名と学校名は保存していないので、印刷したあとに書きこんでください。提出の前に、担任の先生に、どんな形の記録が必要かを聞いておくと確実です。
        </p>
        {!p.ready ? (
          <p className="m-0 mt-2 text-[13px] font-black text-[#B3261E]">
            いま、記録を読みこめません。少し時間をおいて、もう一度開いてください。
          </p>
        ) : null}
      </div>
      <RecordSheet p={p} issued={jstToday()} />
    </main>
  );
}

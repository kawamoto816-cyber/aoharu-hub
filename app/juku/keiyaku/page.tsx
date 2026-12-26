import type { Metadata } from "next";
import Link from "next/link";
import { ContractActions } from "@/components/juku/ContractActions";
import {
  getTeamPassByContractKey,
  isEnded,
  nextAmount,
  seatsOf,
} from "@/lib/team-pass/monthly";
import { PLAN_NAME, SEAT_KEYS, SEATS, yen } from "@/lib/team-pass/pricing";
import { dateLabel, startAtOf } from "@/lib/team-pass/schedule";
import { ROLE_NAME } from "@/lib/team-pass/seats";
import { TEACHER_SEATS } from "@/lib/team-pass/store";

// /juku/keiyaku?k=<契約の鍵>：塾向け「教室版」の月払いの契約を確かめて、席の数・使う人・カード・解約を変えるページ。
// 鍵は、申し込みのあとの画面とメールだけで渡す（先生用ページの鍵とは別。ほかの先生に見せても、契約は変えられない）。
export const metadata: Metadata = {
  title: "契約の確認と変更｜アオハルOS",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function JukuContractPage({
  searchParams,
}: {
  searchParams: Promise<{ k?: string }>;
}) {
  const { k } = await searchParams;
  const pass = k ? await getTeamPassByContractKey(k).catch(() => null) : null;
  const m = pass?.monthly;
  const main =
    "mx-auto w-full max-w-xl flex-1 px-4 py-10 text-[#15172B] sm:px-6";
  if (!pass || !m)
    return (
      <main className={main}>
        <h1 className="m-0 text-2xl font-black">契約の確認と変更</h1>
        <p className="mt-3 text-[14.5px] leading-relaxed">
          お申し込みのときのメールにある「契約の確認・席の数の変更・解約」のURLから開いてください。見つからないときは、pr@bluespring.co.jp
          までご連絡ください。
        </p>
      </main>
    );
  const ended = isEnded(pass);
  const started = m.status !== "trialing";
  const next = nextAmount(pass);
  const seats = seatsOf(pass);
  const row = "flex justify-between gap-3 border-b border-[#E4E2D8] py-2 last:border-0";
  return (
    <main className={main}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        アオハルOS ／ {PLAN_NAME}
      </p>
      <h1 className="mt-1 text-[24px] font-black leading-snug">
        {pass.org ? `${pass.org} ` : ""}契約の確認と変更
      </h1>
      {m.status === "past_due" && (
        <p
          role="alert"
          className="mt-3 rounded-xl bg-[#FDECEA] p-4 text-[14px] font-bold leading-relaxed text-[#B42318]"
        >
          今月のお支払いが確認できていません。下の「カードを変える」から、カードを確かめてください。
          {dateLabel(pass.endsAt)}までに確認できないと、コードが使えなくなります。
        </p>
      )}
      <dl className="m-0 mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] px-5 py-3 text-[14.5px]">
        <div className={row}>
          <dt>いまの状態</dt>
          <dd className="m-0 text-right font-black">
            {ended
              ? "終わりました"
              : m.cancelAtPeriodEnd
                ? "解約の受付ずみ"
                : !started
                  ? "開始日の前"
                  : m.status === "past_due"
                    ? "お支払いの確認待ち"
                    : "ご利用中"}
          </dd>
        </div>
        <div className={row}>
          <dt>招待コード</dt>
          <dd className="m-0 font-mono font-black">{pass.code}</dd>
        </div>
        <div className={row}>
          <dt>席</dt>
          <dd className="m-0 text-right font-black">
            {SEAT_KEYS.filter((k) => seats[k] > 0).map((k) => (
              <span key={k} className="block">
                {SEATS[k].name} {seats[k]}人
              </span>
            ))}
            <span className="block">先生 {TEACHER_SEATS}人（無料）</span>
          </dd>
        </div>
        <div className={row}>
          <dt>開始日</dt>
          <dd className="m-0 font-black">{dateLabel(startAtOf(m.startDate)!)}</dd>
        </div>
        {next !== null && (
          <div className={row}>
            <dt>次のお支払い</dt>
            <dd className="m-0 text-right font-black">
              {dateLabel(m.periodEnd)}
              <br />
              {yen(next)}（税込）
            </dd>
          </div>
        )}
      </dl>
      {pass.mgr && (
        <Link
          href={
            ended
              ? `/juku/moushikomi?k=${pass.mgr}`
              : `/juku/dashboard?k=${pass.mgr}`
          }
          className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-black text-[#1533B8]"
        >
          {ended ? "もう一度申し込む →" : "先生用のページを開く →"}
        </Link>
      )}
      {!ended && (
        <ContractActions
          key={`${seats.kyoka}-${seats.sogo}-${seats.both}-${m.cancelAtPeriodEnd}`}
          k={m.key}
          seats={seats}
          members={pass.users.map((u, i) => ({
            name: pass.names?.[u] || `${i + 1}人目`,
            seat: ROLE_NAME[pass.seatOf?.[u] ?? "kyoka"],
          }))}
          dashboard={pass.mgr ? `/juku/dashboard?k=${pass.mgr}#seki` : null}
          cancelAtPeriodEnd={m.cancelAtPeriodEnd}
          started={started}
          endLabel={dateLabel(m.periodEnd)}
        />
      )}
      <p className="mt-6 text-[12.5px] leading-relaxed text-[#5A5D75]">
        このページのURLを知っている人は、契約を変えられます。お申し込みの方だけでお持ちください。
      </p>
    </main>
  );
}

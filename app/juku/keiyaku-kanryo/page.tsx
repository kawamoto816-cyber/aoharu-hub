import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutSuccessTracker } from "@/components/CheckoutSuccessTracker";
import { ensureMonthlyForSession, seatsOf } from "@/lib/team-pass/monthly";
import {
  dateLabel,
  payDayLabel,
  startAtOf,
} from "@/lib/team-pass/schedule";
import { monthlyPrice, PLAN_NAME, SEAT_KEYS, seatsLabel, yen } from "@/lib/team-pass/pricing";
import { TEACHER_SEATS } from "@/lib/team-pass/store";

// /juku/keiyaku-kanryo：塾向け「教室版」の月払いの申し込みのあと。招待コードと、2つのページ（先生用・契約）を見せる。同じ内容をメールでも送る。
export const metadata: Metadata = {
  title: "お申し込みありがとうございました｜アオハルOS",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function JukuContractDone({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const pass = session_id
    ? await ensureMonthlyForSession(session_id).catch((e) => {
        console.error("[juku-monthly/done]", e instanceof Error ? e.message : e);
        return null;
      })
    : null;
  const m = pass?.monthly;
  const seats = pass ? seatsOf(pass) : null;
  const mixed = !!seats && SEAT_KEYS.filter((k) => seats[k] > 0).length > 1;
  const box = "mt-5 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-5";
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-10 text-[#15172B] sm:px-6">
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">
        アオハルOS ／ {PLAN_NAME}
      </p>
      <h1 className="mt-1 text-[26px] font-black leading-snug">
        お申し込みありがとうございました
      </h1>
      <CheckoutSuccessTracker />
      {pass && m && seats ? (
        <>
          <p className="mt-3 text-[14.5px] leading-relaxed">
            {m.status === "trialing"
              ? `${dateLabel(startAtOf(m.startDate)!)}の10時ごろから使えます。1回目のお支払いも、この日です。`
              : "きょうから使えます。"}
            同じ内容を、お申し込みのメールアドレスにもお送りします。
          </p>
          <div className="mt-5 rounded-[18px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-5 text-center">
            <p className="m-0 text-[13px] font-bold">招待コード</p>
            <p className="m-0 mt-1 font-mono text-[26px] font-black tracking-widest">
              {pass.code}
            </p>
            <p className="m-0 mt-2 text-[13px] leading-relaxed">
              {seatsLabel(seats)}＋先生{TEACHER_SEATS}人（無料）
              <br />月{yen(monthlyPrice(seats))}（税込）・
              {payDayLabel(m.startDate)}にお支払い
            </p>
          </div>
          <section className={box}>
            <h2 className="m-0 text-[16px] font-black">生徒さんへの配り方</h2>
            <p className="m-0 mt-1 text-[14px] leading-relaxed">
              次のページを生徒さんに開いてもらい、無料の登録のあと、コードを入れます。先生ご自身も1人分使えます。
              {pass.users.length > 0 &&
                "すでにコードを入れている方は、入れ直さなくても、開始日から使えます。"}
            </p>
            <p className="m-0 mt-2 break-all font-mono text-[13px] text-[#1533B8]">
              https://app.bluespring.co.jp/juku/code?c={pass.code}
            </p>
            {mixed && (
              <p className="m-0 mt-2 text-[13.5px] leading-relaxed">
                コードを入れた人は、はじめは空いている席に安い順で入ります。だれがどの席かは、先生用のページの「席の割り当て」で選んでください。
              </p>
            )}
          </section>
          <section className={box}>
            <h2 className="m-0 text-[16px] font-black">
              2つのページを、保存しておいてください
            </h2>
            <div className="mt-3 grid gap-2">
              {pass.mgr && (
                <Link
                  href={`/juku/dashboard?k=${pass.mgr}`}
                  className="flex min-h-[48px] items-center rounded-xl border-[1.5px] border-[#15172B] px-4 text-[14.5px] font-black text-[#1533B8] no-underline"
                >
                  先生用のページ（生徒さんの学習状況）→
                </Link>
              )}
              <Link
                href={`/juku/keiyaku?k=${m.key}`}
                className="flex min-h-[48px] items-center rounded-xl border-[1.5px] border-[#15172B] px-4 text-[14.5px] font-black text-[#1533B8] no-underline"
              >
                契約のページ（席の数の変更・カード・解約）→
              </Link>
            </div>
            <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D75]">
              どちらも、URLを知っている人が開けます。契約のページは、お申し込みの方だけでお持ちください。
            </p>
          </section>
        </>
      ) : (
        <p className="mt-4 text-[14.5px] leading-relaxed">
          お申し込みの確認に、少し時間がかかっています。数分後に、お申し込みのメールアドレスに届くメールをご確認ください。届かないときは、pr@bluespring.co.jp
          までご連絡ください。
        </p>
      )}
    </main>
  );
}

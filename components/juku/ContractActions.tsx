"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { readSeats, SeatInputs, SeatLines, seatText } from "@/components/juku/SeatInputs";
import { monthlyPrice, seatsLabel, yen, type SeatCount } from "@/lib/team-pass/pricing";

const btn =
  "inline-flex min-h-[46px] items-center justify-center rounded-xl border-[1.5px] border-[#15172B] px-4 text-[14px] font-black disabled:opacity-40";

/** 契約の変更（席の数・使う人・カード・解約）。鍵を持っている、申し込んだ人だけが使う */
export function ContractActions({
  k,
  seats,
  members,
  dashboard,
  cancelAtPeriodEnd,
  started,
  endLabel,
}: {
  k: string;
  seats: SeatCount;
  /** コードを使っている人（先生用のページでの名前と、いまの席） */
  members: { name: string; seat: string }[];
  /** 先生用のページの「席の割り当て」へのリンク */
  dashboard: string | null;
  cancelAtPeriodEnd: boolean;
  started: boolean;
  endLabel: string;
}) {
  const router = useRouter();
  const [text, setText] = useState(() => seatText(seats));
  const [ask, setAsk] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const next = readSeats(text);
  const same =
    !!next && next.kyoka === seats.kyoka && next.sogo === seats.sogo && next.both === seats.both && next.course === seats.course;

  async function send(body: Record<string, unknown>, done: string) {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/team-pass/monthly/manage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ k, ...body }),
      });
      const j = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        url?: string;
        message?: string;
      };
      if (j.url) {
        window.location.assign(j.url);
        return;
      }
      if (j.ok) {
        setMsg({ ok: true, text: done });
        router.refresh();
      } else
        setMsg({
          ok: false,
          text:
            j.message ??
            "うまくいきませんでした。少し時間をおいてお試しください。",
        });
    } catch {
      setMsg({
        ok: false,
        text: "うまくいきませんでした。少し時間をおいてお試しください。",
      });
    }
    setAsk(null);
    setBusy(false);
  }

  const box =
    "mt-4 rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-5";
  const h = "m-0 text-[16px] font-black";
  return (
    <>
      {msg && (
        <p
          role="status"
          className={`mb-0 mt-4 rounded-xl p-3 text-[14px] font-bold ${msg.ok ? "bg-[#E7F6EC] text-[#0B5B2B]" : "bg-[#FDECEA] text-[#B42318]"}`}
        >
          {msg.text}
        </p>
      )}

      <section className={box}>
        <h2 className={h}>席の数を変える</h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
          使える席はすぐに変わり、料金は次のお支払い日から変わります。へらすときは、先に、その席の人を別の席に変えるか、下の一覧から外してください。
        </p>
        <div className="mt-3">
          <SeatInputs value={text} onChange={setText} legend="席の数（生徒さんの人数）" />
        </div>
        {next && !same && (
          <div className="mt-2 text-[13.5px] font-bold">
            <SeatLines seats={next} className="font-normal" />
            <p className="m-0">次のお支払いから 月{yen(monthlyPrice(next))}（税込）</p>
          </div>
        )}
        {!next && (
          <p className="m-0 mt-2 text-[13px] font-bold text-[#B42318]">
            席の数は、合わせて1〜100人で入れてください。
          </p>
        )}
        <button
          type="button"
          disabled={busy || !next || same}
          onClick={() =>
            next &&
            send({ action: "seats", seats: next }, `席の数を変えました（${seatsLabel(next)}）。`)
          }
          className={`${btn} mt-3 bg-[#15172B] text-white`}
        >
          この数にする
        </button>
      </section>

      <section className={box}>
        <h2 className={h}>コードを使っている人（{members.length}人）</h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
          外すと、その人の席が空き、別の人が入れます。もう一度コードを入れると、また使えます。外した人も、教科の教材は、これまでどおり無料で使えます（一部の機能は有料です）。
        </p>
        {dashboard && (
          <Link
            href={dashboard}
            className="mt-1 inline-flex min-h-[44px] items-center text-[13.5px] font-black text-[#1533B8]"
          >
            だれがどの席かを変える（先生用のページ）→
          </Link>
        )}
        {members.length === 0 ? (
          <p className="m-0 mt-2 text-[14px]">まだ、だれも入れていません。</p>
        ) : (
          <ul className="m-0 mt-2 list-none p-0">
            {members.map(({ name: m, seat }, i) => (
              <li
                key={`${i}-${m}`}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E2D8] py-1.5 last:border-0"
              >
                <span className="text-[15px] font-bold">
                  {m}
                  <span className="ml-2 text-[12px] font-bold text-[#5A5D75]">{seat}</span>
                </span>
                {ask === `r${i}` ? (
                  <span className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        send(
                          { action: "remove", no: i + 1, name: m },
                          `${m} さんを外しました。`,
                        )
                      }
                      className={`${btn} bg-[#B42318] text-white`}
                    >
                      外す
                    </button>
                    <button
                      type="button"
                      onClick={() => setAsk(null)}
                      className={`${btn} bg-white`}
                    >
                      やめる
                    </button>
                  </span>
                ) : (
                  <button
                    type="button"
                    aria-label={`${m} さんを外す`}
                    onClick={() => setAsk(`r${i}`)}
                    className="min-h-[44px] px-2 text-[13px] font-bold text-[#B42318] underline underline-offset-2"
                  >
                    外す
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={box}>
        <h2 className={h}>カードを変える</h2>
        <button
          type="button"
          disabled={busy}
          onClick={() => send({ action: "card" }, "")}
          className={`${btn} mt-3 bg-white`}
        >
          Stripe の画面でカードを変える
        </button>
      </section>

      <section className={box}>
        <h2 className={h}>解約</h2>
        {cancelAtPeriodEnd ? (
          <>
            <p className="m-0 mt-1 text-[14px] leading-relaxed">
              {started
                ? `${endLabel}で終わります。それまでは使えます。この先の請求はありません。`
                : "開始日の前に解約したので、請求はありません。"}
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                send({ action: "resume" }, "解約を取り消しました。")
              }
              className={`${btn} mt-3 bg-white`}
            >
              解約を取り消す
            </button>
          </>
        ) : (
          <>
            <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[#3A3D55]">
              {started
                ? `いま解約すると、${endLabel}まで使えて、次の請求はありません。日割りの返金はありません。`
                : "開始日の前なので、いま解約すれば請求はありません。"}
            </p>
            {ask === "cancel" ? (
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    send({ action: "cancel" }, "解約を受け付けました。")
                  }
                  className={`${btn} bg-[#B42318] text-white`}
                >
                  解約する
                </button>
                <button
                  type="button"
                  onClick={() => setAsk(null)}
                  className={`${btn} bg-white`}
                >
                  やめておく
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAsk("cancel")}
                className={`${btn} mt-3 bg-white`}
              >
                解約の手続きに進む
              </button>
            )}
          </>
        )}
      </section>
    </>
  );
}

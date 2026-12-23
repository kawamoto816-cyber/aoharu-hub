"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MIN_STUDENTS, yen } from "@/lib/team-pass/pricing";
import { amountOf, MAX_STUDENTS } from "@/lib/team-pass/schedule";

const btn =
  "inline-flex min-h-[46px] items-center justify-center rounded-xl border-[1.5px] border-[#15172B] px-4 text-[14px] font-black disabled:opacity-40";

/** 契約の変更（人数・使う人・カード・解約）。鍵を持っている、申し込んだ人だけが使う */
export function ContractActions({
  k,
  students,
  nextNo,
  early,
  members,
  cancelAtPeriodEnd,
  started,
  endLabel,
}: {
  k: string;
  students: number;
  nextNo: number;
  early: boolean;
  members: string[];
  cancelAtPeriodEnd: boolean;
  started: boolean;
  endLabel: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(String(students));
  const [ask, setAsk] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const n = Math.floor(Number(value));
  const okN = n >= MIN_STUDENTS && n <= MAX_STUDENTS;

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
        <h2 className={h}>人数を変える</h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
          使える人数はすぐに変わり、料金は次のお支払い日から変わります。
        </p>
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <label className="text-[13px] font-bold">
            生徒さんの人数
            <input
              type="number"
              inputMode="numeric"
              min={MIN_STUDENTS}
              max={MAX_STUDENTS}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="mt-1 block min-h-[46px] w-28 rounded-xl border-[1.5px] border-[#15172B] px-3 text-[16px] font-bold"
            />
          </label>
          <button
            type="button"
            disabled={busy || !okN || n === students}
            onClick={() =>
              send(
                { action: "students", students: n },
                `生徒${n}人に変えました。`,
              )
            }
            className={`${btn} bg-[#15172B] text-white`}
          >
            この人数にする
          </button>
        </div>
        {okN && n !== students && (
          <p className="m-0 mt-2 text-[13.5px] font-bold">
            次のお支払いから 月{yen(amountOf(n, early, nextNo))}（税込）
          </p>
        )}
      </section>

      <section className={box}>
        <h2 className={h}>コードを使っている人（{members.length}人）</h2>
        <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
          外すと、その人はすぐに使えなくなり、別の人が入れます。もう一度コードを入れると、また使えます。
        </p>
        {members.length === 0 ? (
          <p className="m-0 mt-2 text-[14px]">まだ、だれも入れていません。</p>
        ) : (
          <ul className="m-0 mt-2 list-none p-0">
            {members.map((m, i) => (
              <li
                key={`${i}-${m}`}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E2D8] py-1.5 last:border-0"
              >
                <span className="text-[15px] font-bold">{m}</span>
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

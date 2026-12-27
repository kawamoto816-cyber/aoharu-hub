"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { postKadai } from "@/components/juku/KadaiForm";

/** 1つの単元を、先生が手で「できた」にする・もどす（紙でやった分など） */
export function KadaiHand({ k, id, no, name, unit, unitName, on }: { k: string; id: string; no: number; name: string; unit: string; unitName: string; /** いま、手で「できた」にしてあるか */ on: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <>
      <button
        type="button"
        disabled={busy}
        aria-label={`${name} さんの「${unitName}」を${on ? "自動の判定にもどす" : "「できた」にする"}`}
        onClick={async () => {
          setBusy(true);
          setErr("");
          const r = await postKadai({ k, action: "hand", id, no, name, unit, on: !on });
          if (r.ok) router.refresh();
          else setErr(r.message);
          setBusy(false);
        }}
        className="inline-flex min-h-[44px] items-center text-[13px] font-black text-[#1533B8] underline underline-offset-2 disabled:opacity-40"
      >
        {busy ? "保存中…" : on ? "手の「できた」をもどす" : "「できた」にする"}
      </button>
      {err && (
        <span role="alert" className="block text-[12.5px] font-bold text-[#B42318]">
          {err}
        </span>
      )}
    </>
  );
}

/** 期限を変える・課題を消す */
export function KadaiEdit({ k, id, due, today, lastDue }: { k: string; id: string; due: string; today: string; lastDue: string }) {
  const router = useRouter();
  const [date, setDate] = useState(due);
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const btn = "inline-flex min-h-[46px] items-center justify-center rounded-xl border-[1.5px] border-[#15172B] px-4 text-[14px] font-black disabled:opacity-40";
  const ok = date !== due && date >= today && date <= lastDue;

  async function run(body: Record<string, unknown>, done: () => void) {
    setBusy(true);
    setMsg(null);
    const r = await postKadai({ k, id, ...body });
    if (r.ok) done();
    else setMsg({ ok: false, text: r.message });
    setBusy(false);
  }

  return (
    <div className="mt-3 grid gap-3">
      <div className="flex flex-wrap items-end gap-2">
        <label className="text-[13px] font-black">
          期限の日
          <input type="date" value={date} min={today} max={lastDue} onChange={(e) => setDate(e.target.value)} className="mt-1 block min-h-[46px] rounded-xl border-[1.5px] border-[#15172B] bg-white px-3 text-[15px] font-bold" />
        </label>
        <button
          type="button"
          disabled={busy || !ok}
          onClick={() =>
            run({ action: "due", due: date }, () => {
              setMsg({ ok: true, text: "期限を変えました。" });
              router.refresh();
            })
          }
          className={`${btn} bg-white`}
        >
          期限を変える
        </button>
      </div>
      {ask ? (
        <div className="rounded-xl border-[1.5px] border-[#B42318] p-3">
          <p className="m-0 text-[13.5px] font-bold leading-relaxed">この課題を消しますか。生徒のページからも消え、手で「できた」にした分も、もとにもどせません。生徒の学習の記録は消えません。</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                run({ action: "delete" }, () => {
                  router.push(`/juku/kadai?k=${encodeURIComponent(k)}`);
                  router.refresh();
                })
              }
              className={`${btn} border-[#B42318] bg-[#B42318] text-white`}
            >
              消す
            </button>
            <button type="button" disabled={busy} onClick={() => setAsk(false)} className={`${btn} bg-white`}>
              やめる
            </button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setAsk(true)} className="inline-flex min-h-[44px] w-fit items-center text-[13.5px] font-black text-[#B42318] underline underline-offset-2">
          この課題を消す
        </button>
      )}
      {msg && (
        <p role="status" className={`m-0 text-[13.5px] font-bold ${msg.ok ? "text-[#0B5B2B]" : "text-[#B42318]"}`}>
          {msg.text}
        </p>
      )}
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SeatCount } from "@/lib/team-pass/pricing";
import { capacityOf, countRoles, ROLE_NAME, SEAT_ROLES, type SeatRole } from "@/lib/team-pass/seats";

/**
 * 先生用のページの「席の割り当て」。だれがどの席かを、まとめて選んで保存する（教室版）。
 * 席の数そのものは、契約のページで変える。ここでは、契約した数の中で入れかえるだけ。
 */
export function SeatForm({
  k,
  plan,
  members,
  started,
}: {
  k: string;
  plan: SeatCount;
  members: { no: number; name: string; role: SeatRole; auto: boolean }[];
  /** 開始日を過ぎているか。前なら、開始日からこの割り当てになる */
  started: boolean;
}) {
  const router = useRouter();
  const [roles, setRoles] = useState<SeatRole[]>(() => members.map((m) => m.role));
  // 保存のあとや、新しい人が入ったあとは、サーバーから来た割り当てに合わせ直す（保存しましたの文は残す）
  const sig = members.map((m) => `${m.no}:${m.name}:${m.role}`).join("|");
  const [base, setBase] = useState(sig);
  if (base !== sig) {
    setBase(sig);
    setRoles(members.map((m) => m.role));
  }
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const cap = capacityOf(plan);
  const used = countRoles(roles);
  const over = SEAT_ROLES.filter((r) => used[r] > cap[r]);
  const changed = members.filter((m, i) => m.role !== roles[i]);
  // 契約に無い席は、えらぶ所に出さない（いま、その席の人がいるときは出す）
  const options = SEAT_ROLES.filter((r) => cap[r] > 0 || members.some((m) => m.role === r));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (busy || over.length || !changed.length) return;
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/juku/dashboard-seats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          k,
          list: members.map((m, i) => ({ no: m.no, name: m.name, role: roles[i] })),
        }),
      });
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (j.ok) {
        setMsg({ ok: true, text: "席の割り当てを保存しました。" });
        router.refresh();
      } else
        setMsg({
          ok: false,
          text: j.message ?? "保存できませんでした。少し時間をおいてお試しください。",
        });
    } catch {
      setMsg({ ok: false, text: "保存できませんでした。少し時間をおいてお試しください。" });
    }
    setBusy(false);
  }

  return (
    <form onSubmit={save} className="mt-3">
      <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0 text-[12.5px] font-bold tabular-nums">
        {SEAT_ROLES.filter((r) => cap[r] > 0 || used[r] > 0).map((r) => (
          <li
            key={r}
            className={`rounded-full border-[1.5px] px-2.5 py-1 ${
              used[r] > cap[r] ? "border-[#B42318] bg-[#FDECEA] text-[#B42318]" : "border-[#15172B] bg-white"
            }`}
          >
            {ROLE_NAME[r]} {used[r]} / {cap[r]}人
          </li>
        ))}
      </ul>
      {members.length === 0 ? (
        <p className="m-0 mt-2 text-[13.5px] leading-relaxed">まだ、コードを入れた人がいません。入った人は、空いている席に安い順で入ります。</p>
      ) : (
        <ul className="m-0 mt-2 grid list-none gap-1.5 p-0 sm:grid-cols-2">
          {members.map((m, i) => (
            <li key={m.no} className="flex items-center justify-between gap-2 rounded-xl border border-[#C9C7BC] bg-white px-3 py-1.5">
              <span className="min-w-0 text-[14.5px] font-bold">
                <span className="block truncate">{m.name}</span>
                {m.auto && <span className="block text-[11.5px] font-bold text-[#B42318]">自動で入った席です</span>}
              </span>
              <select
                value={roles[i]}
                onChange={(e) => setRoles((cur) => cur.map((r, j) => (j === i ? (e.target.value as SeatRole) : r)))}
                aria-label={`${m.name} さんの席`}
                className="min-h-[44px] shrink-0 rounded-lg border-[1.5px] border-[#15172B] bg-white px-2 text-[14px] font-bold text-[#15172B]"
              >
                {options.map((r) => (
                  <option key={r} value={r}>
                    {ROLE_NAME[r]}
                  </option>
                ))}
              </select>
            </li>
          ))}
        </ul>
      )}
      {over.length > 0 && (
        <p role="alert" className="m-0 mt-2 text-[13px] font-bold text-[#B42318]">
          {over.map((r) => `「${ROLE_NAME[r]}」は${cap[r]}人分です`).join("。")}
          。席の数は、契約のページでふやせます。
        </p>
      )}
      {msg && (
        <p role="status" className={`m-0 mt-2 text-[13.5px] font-bold ${msg.ok ? "text-[#0B5B2B]" : "text-[#B42318]"}`}>
          {msg.text}
        </p>
      )}
      {members.length > 0 && (
        <button
          type="submit"
          disabled={busy || over.length > 0 || changed.length === 0}
          className="mt-3 inline-flex min-h-[48px] items-center rounded-xl bg-[#15172B] px-5 text-[14px] font-black text-white disabled:opacity-40"
        >
          {busy ? "保存しています…" : "この割り当てで保存する"}
        </button>
      )}
      <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D75]">
        {started ? "保存すると、すぐに変わります。" : "開始日から、この割り当てになります（それまでは、全員がこれまでどおり使えます）。"}
        料金は、席の数で決まります（だれがどの席かでは変わりません）。席の数は、お申し込みのときのメールにある契約のページで変えられます。
      </p>
    </form>
  );
}

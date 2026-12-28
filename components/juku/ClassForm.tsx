"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

// 先生用のページの「クラス」（2026-12-28）。クラスを作る・名前を変える・消す・だれがどのクラスかを決める。
// 保存は /api/juku/dashboard-class。クラスごとの招待URLから入った人は、自動でそのクラスに入る。

const field = "min-h-[44px] min-w-0 rounded-lg border-[1.5px] border-[#15172B] bg-white px-2.5 text-[14.5px] font-bold text-[#15172B]";
const small = "inline-flex min-h-[44px] flex-none items-center rounded-lg border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] disabled:opacity-40";
const FAIL = "保存できませんでした。少し時間をおいてお試しください。";

async function post(body: Record<string, unknown>): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch("/api/juku/dashboard-class", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
    return j.ok ? { ok: true, message: "" } : { ok: false, message: j.message ?? FAIL };
  } catch {
    return { ok: false, message: FAIL };
  }
}

export interface ClassItem {
  id: string;
  name: string;
  /** いま入っている人数 */
  count: number;
  /** クラスごとの招待URL */
  url: string;
}

export function ClassForm({ k, classes, members, max }: { k: string; classes: ClassItem[]; members: { no: number; name: string; cls: string }[]; max: number }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [edit, setEdit] = useState<{ id: string; name: string } | null>(null);
  const [del, setDel] = useState("");
  const [picked, setPicked] = useState<string[]>(() => members.map((m) => m.cls));
  // 保存のあとや、新しい人が入ったあとは、サーバーから来た分け方に合わせ直す
  const sig = `${members.map((m) => `${m.no}:${m.name}:${m.cls}`).join("|")}#${classes.map((c) => c.id).join(",")}`;
  const [base, setBase] = useState(sig);
  if (base !== sig) {
    setBase(sig);
    setPicked(members.map((m) => m.cls));
  }
  const changed = members.some((m, i) => m.cls !== picked[i]);

  async function run(body: Record<string, unknown>, done: string, after?: () => void) {
    if (busy) return;
    setBusy(true);
    setMsg(null);
    const r = await post({ k, ...body });
    if (r.ok) {
      setMsg({ ok: true, text: done });
      after?.();
      router.refresh();
    } else setMsg({ ok: false, text: r.message });
    setBusy(false);
  }

  return (
    <div className="mt-3 grid gap-4">
      {classes.length > 0 && (
        <ul className="m-0 grid list-none gap-2 p-0">
          {classes.map((c) => (
            <li key={c.id} className="rounded-xl border border-[#C9C7BC] bg-white p-3">
              {edit?.id === c.id ? (
                <form
                  className="flex flex-wrap items-center gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    void run({ action: "rename", id: c.id, name: edit.name }, "クラスの名前を変えました。", () => setEdit(null));
                  }}
                >
                  <input value={edit.name} onChange={(e) => setEdit({ id: c.id, name: e.target.value })} maxLength={20} aria-label={`${c.name}の新しい名前`} className={`${field} flex-1`} />
                  <button type="submit" disabled={busy || !edit.name.trim()} className={small}>
                    保存
                  </button>
                  <button type="button" onClick={() => setEdit(null)} className={small}>
                    やめる
                  </button>
                </form>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="m-0 min-w-0 text-[15.5px] font-black">
                    {c.name}
                    <span className="ml-2 text-[12.5px] font-bold tabular-nums text-[#5A5D75]">{c.count}人</span>
                  </p>
                  <span className="flex flex-none gap-1.5">
                    <button type="button" onClick={() => { setEdit({ id: c.id, name: c.name }); setDel(""); }} className={small}>
                      名前を変える
                    </button>
                    <button type="button" onClick={() => { setDel(del === c.id ? "" : c.id); setEdit(null); }} className={`${small} !text-[#B42318]`}>
                      消す
                    </button>
                  </span>
                </div>
              )}
              {del === c.id && (
                <div className="mt-2 rounded-lg border-[1.5px] border-[#B42318] bg-[#FDECEA] p-2.5 text-[13.5px] leading-relaxed">
                  <p className="m-0 font-black">「{c.name}」を消しますか</p>
                  <p className="m-0 mt-0.5">入っている{c.count}人は「クラスなし」になります（生徒さんの記録は消えません）。このクラスに出した課題は、いま入っている人への課題として残ります。</p>
                  <p className="m-0 mt-2 flex gap-2">
                    <button type="button" disabled={busy} onClick={() => void run({ action: "remove", id: c.id }, "クラスを消しました。", () => setDel(""))} className={`${small} !border-[#B42318] !bg-[#B42318] !text-white`}>
                      消す
                    </button>
                    <button type="button" onClick={() => setDel("")} className={small}>
                      やめる
                    </button>
                  </p>
                </div>
              )}
              <p className="m-0 mt-1.5 text-[12px] font-bold text-[#5A5D75]">このクラスの招待URL（ここから入った人は、自動でこのクラスに入ります）</p>
              <p className="m-0 select-all break-all font-mono text-[12.5px] text-[#1533B8]">{c.url}</p>
            </li>
          ))}
        </ul>
      )}

      {classes.length < max ? (
        <form
          className="flex flex-wrap items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void run({ action: "add", name }, "クラスを作りました。", () => setName(""));
          }}
        >
          <label className="min-w-0 flex-1 text-[12.5px] font-bold">
            新しいクラスの名前（20字まで。例：中2A・火曜クラス）
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={20} className={`${field} mt-1 block w-full`} />
          </label>
          <button type="submit" disabled={busy || !name.trim()} className="inline-flex min-h-[44px] flex-none items-center rounded-lg bg-[#15172B] px-4 text-[14px] font-black text-white disabled:opacity-40">
            クラスを作る
          </button>
        </form>
      ) : (
        <p className="m-0 text-[13px] font-bold text-[#5A5D75]">クラスは{max}こまでです。</p>
      )}

      {classes.length > 0 && members.length > 0 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (changed) void run({ action: "assign", list: members.map((m, i) => ({ no: m.no, name: m.name, cls: picked[i] })) }, "クラスの分け方を保存しました。");
          }}
        >
          <h3 className="m-0 text-[14.5px] font-black">だれが、どのクラスか</h3>
          <ul className="m-0 mt-2 grid list-none gap-1.5 p-0 sm:grid-cols-2">
            {members.map((m, i) => (
              <li key={m.no} className="flex items-center justify-between gap-2 rounded-xl border border-[#C9C7BC] bg-white px-3 py-1.5">
                <span className="min-w-0 truncate text-[14.5px] font-bold">{m.name}</span>
                <select
                  value={picked[i] ?? ""}
                  onChange={(e) => setPicked((cur) => cur.map((x, j) => (j === i ? e.target.value : x)))}
                  aria-label={`${m.name} さんのクラス`}
                  className="min-h-[44px] max-w-[11em] shrink-0 rounded-lg border-[1.5px] border-[#15172B] bg-white px-2 text-[14px] font-bold text-[#15172B]"
                >
                  <option value="">クラスなし</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </li>
            ))}
          </ul>
          <button type="submit" disabled={busy || !changed} className="mt-3 inline-flex min-h-[48px] items-center rounded-xl bg-[#15172B] px-5 text-[14px] font-black text-white disabled:opacity-40">
            {busy ? "保存しています…" : "この分け方で保存する"}
          </button>
        </form>
      )}
      {msg && (
        <p role="status" className={`m-0 text-[13.5px] font-bold ${msg.ok ? "text-[#0B5B2B]" : "text-[#B42318]"}`}>
          {msg.text}
        </p>
      )}
    </div>
  );
}

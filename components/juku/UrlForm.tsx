"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { replaceSavedKey } from "./JukuNav";

// 先生用のページの「先生用のページのURL」（2026-12-28）。管理用のURLで開いている人だけに出す。
// 先生ごとのURLを出す・止める・作り直す、管理用のURLを作り直す。保存は /api/juku/dashboard-urls。

const field = "min-h-[44px] min-w-0 rounded-lg border-[1.5px] border-[#15172B] bg-white px-2.5 text-[14.5px] font-bold text-[#15172B]";
const small = "inline-flex min-h-[44px] flex-none items-center rounded-lg border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] disabled:opacity-40";
const danger = `${small} !border-[#B42318] !bg-[#B42318] !text-white`;
const FAIL = "できませんでした。少し時間をおいてお試しください。";

type Res = { ok: boolean; message: string; url?: string; k?: string };
async function post(body: Record<string, unknown>): Promise<Res> {
  try {
    const res = await fetch("/api/juku/dashboard-urls", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; url?: string; k?: string };
    return j.ok ? { ok: true, message: "", url: j.url, k: j.k } : { ok: false, message: j.message ?? FAIL };
  } catch {
    return { ok: false, message: FAIL };
  }
}

export interface TeacherUrl {
  id: string;
  name: string;
  /** 出した日（表示用） */
  day: string;
  url: string;
}

export function UrlForm({ k, teachers, max }: { k: string; teachers: TeacherUrl[]; max: number }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  /** 確かめの欄を開いているもの（"owner"・"renew:<id>"・"remove:<id>"） */
  const [ask, setAsk] = useState("");

  async function run(body: Record<string, unknown>, done: string, after?: (r: Res) => void) {
    if (busy) return;
    setBusy(true);
    setMsg(null);
    const r = await post({ k, ...body });
    if (r.ok) {
      setAsk("");
      setMsg({ ok: true, text: done });
      if (after) after(r);
      else router.refresh();
    } else setMsg({ ok: false, text: r.message });
    setBusy(false);
  }

  return (
    <div className="mt-3 grid gap-4">
      <div className="rounded-xl border border-[#C9C7BC] bg-white p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="m-0 text-[15px] font-black">
            管理用のURL
            <span className="ml-2 text-[12.5px] font-bold text-[#5A5D75]">いま開いているURLです</span>
          </p>
          <button type="button" onClick={() => setAsk(ask === "owner" ? "" : "owner")} className={small}>
            作り直す
          </button>
        </div>
        {ask === "owner" && (
          <div className="mt-2 rounded-lg border-[1.5px] border-[#B42318] bg-[#FDECEA] p-2.5 text-[13.5px] leading-relaxed">
            <p className="m-0 font-black">管理用のURLを作り直しますか</p>
            <p className="m-0 mt-0.5">いまのURLは、すぐに開けなくなります。作り直したあと、新しいURLのページに移ります。そのページをブックマークし直してください（新しいURLが分からなくなったときは、pr@bluespring.co.jp までご連絡ください）。先生ごとのURLは、そのまま使えます。</p>
            <p className="m-0 mt-2 flex gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  void run({ action: "renew-owner" }, "作り直しました。新しいURLのページに移ります。", (r) => {
                    if (r.k) replaceSavedKey(k, r.k);
                    if (r.k) window.location.replace(`/juku/dashboard?k=${encodeURIComponent(r.k)}&new=1#url`);
                  })
                }
                className={danger}
              >
                作り直す
              </button>
              <button type="button" onClick={() => setAsk("")} className={small}>
                やめる
              </button>
            </p>
          </div>
        )}
      </div>

      {teachers.length > 0 && (
        <ul className="m-0 grid list-none gap-2 p-0">
          {teachers.map((t) => (
            <li key={t.id} className="rounded-xl border border-[#C9C7BC] bg-white p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="m-0 min-w-0 text-[15px] font-black">
                  {t.name}
                  <span className="ml-2 text-[12.5px] font-bold text-[#5A5D75]">{t.day}に出しました</span>
                </p>
                <span className="flex flex-none gap-1.5">
                  <button type="button" onClick={() => setAsk(ask === `renew:${t.id}` ? "" : `renew:${t.id}`)} className={small}>
                    作り直す
                  </button>
                  <button type="button" onClick={() => setAsk(ask === `remove:${t.id}` ? "" : `remove:${t.id}`)} className={`${small} !text-[#B42318]`}>
                    止める
                  </button>
                </span>
              </div>
              <p className="m-0 mt-1 select-all break-all font-mono text-[12.5px] text-[#1533B8]">{t.url}</p>
              {(ask === `renew:${t.id}` || ask === `remove:${t.id}`) && (
                <div className="mt-2 rounded-lg border-[1.5px] border-[#B42318] bg-[#FDECEA] p-2.5 text-[13.5px] leading-relaxed">
                  <p className="m-0 font-black">{ask.startsWith("renew") ? `「${t.name}」のURLを作り直しますか` : `「${t.name}」のURLを止めますか`}</p>
                  <p className="m-0 mt-0.5">{ask.startsWith("renew") ? "いまのURLは、すぐに開けなくなります。新しいURLを、その先生に渡してください。" : "このURLは、すぐに開けなくなります。生徒さんの記録や課題は、そのままです。"}</p>
                  <p className="m-0 mt-2 flex gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void run(ask.startsWith("renew") ? { action: "renew", id: t.id } : { action: "remove", id: t.id }, ask.startsWith("renew") ? "作り直しました。新しいURLを、その先生に渡してください。" : "URLを止めました。")}
                      className={danger}
                    >
                      {ask.startsWith("renew") ? "作り直す" : "止める"}
                    </button>
                    <button type="button" onClick={() => setAsk("")} className={small}>
                      やめる
                    </button>
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {teachers.length < max ? (
        <form
          className="flex flex-wrap items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void run({ action: "add", name }, "URLを出しました。下のURLを、その先生に渡してください。", () => {
              setName("");
              router.refresh();
            });
          }}
        >
          <label className="min-w-0 flex-1 text-[12.5px] font-bold">
            このURLを使う先生の名前（20字まで。例：田中先生・火曜の講師）
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={20} className={`${field} mt-1 block w-full`} />
          </label>
          <button type="submit" disabled={busy || !name.trim()} className="inline-flex min-h-[44px] flex-none items-center rounded-lg bg-[#15172B] px-4 text-[14px] font-black text-white disabled:opacity-40">
            先生ごとのURLを出す
          </button>
        </form>
      ) : (
        <p className="m-0 text-[13px] font-bold text-[#5A5D75]">先生ごとのURLは{max}こまでです。</p>
      )}
      {msg && (
        <p role="status" className={`m-0 text-[13.5px] font-bold ${msg.ok ? "text-[#0B5B2B]" : "text-[#B42318]"}`}>
          {msg.text}
        </p>
      )}
    </div>
  );
}

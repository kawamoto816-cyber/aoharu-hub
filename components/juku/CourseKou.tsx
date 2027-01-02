"use client";

import { useState } from "react";
import { KOU_KEEP_DAYS, KOU_MAX, KOU_PROBLEM_TEXT, KOU_STUDENT, kouLength } from "@/lib/juku/kou";
import { setCourseKouMine, useCourseKou } from "./CourseCheck";

// 回のページ（/juku/home/sogo/[no]）の「書いたものを、先生に見せる」（2027-01-02。決まりは lib/juku/kou.ts・docs/juku-kou.md）。
// 出るのは、全体のスイッチ・教室のスイッチ・保護者の方の同意の3つがそろった生徒にだけ（GET /api/juku/course の kou.on）。
// それ以外の人には、何も出ない（機能があることも出さない）。
// 送るのは、本人が「先生に見せる」を押したときの、この欄の文章だけ。押すまでは、どこにも送らない・端末にも残さない（共用の端末かもしれないので）。
// 値段・席の名前は、書かない。

const box = "mt-3 rounded-xl border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-3 print:hidden";
const primary = "inline-flex min-h-[48px] items-center rounded-[12px] bg-[#15172B] px-4 text-[14.5px] font-black text-white disabled:opacity-50";
const quiet = "inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] disabled:opacity-50";
const FAILED = "うまくいきませんでした。少し時間をおいて、もう一度おしてください。";

const md = (day: string) => day.split("-").map(Number).slice(1).join("/");
/** 自動で消える日（見せた日から90日め） */
const untilOf = (day: string) => new Date(Date.parse(`${day}T00:00:00+09:00`) + KOU_KEEP_DAYS * 86_400_000 + 9 * 3_600_000).toISOString().slice(0, 10);

export function CourseKou({ no }: { no: number }) {
  const { on, mine } = useCourseKou(no);
  const [text, setText] = useState("");
  const [editing, setEditing] = useState(false);
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState("");
  if (!on) return null;

  const n = kouLength(text.trim());
  const over = n > KOU_MAX;

  async function send() {
    setBusy(true);
    setMsg("");
    setDone("");
    try {
      const res = await fetch("/api/juku/course/kou", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ no, text }) });
      const j = (await res.json().catch(() => null)) as { ok?: boolean; at?: string; n?: number; message?: string } | null;
      if (!res.ok || !j?.ok || !j.at) {
        setMsg(j?.message || FAILED);
        return;
      }
      setCourseKouMine(no, { at: j.at, n: j.n ?? n });
      setText("");
      setEditing(false);
      setDone("先生に見せました。");
    } catch {
      setMsg(FAILED);
    } finally {
      setBusy(false);
    }
  }

  /** いま見せている文を読みこんで、書き直せるようにする */
  async function edit() {
    setBusy(true);
    setMsg("");
    setDone("");
    try {
      const res = await fetch(`/api/juku/course/kou?no=${no}`, { cache: "no-store" });
      const j = (await res.json().catch(() => null)) as { ok?: boolean; text?: string } | null;
      if (!res.ok || !j?.ok || typeof j.text !== "string") {
        setMsg(FAILED);
        return;
      }
      setText(j.text);
      setEditing(true);
    } catch {
      setMsg(FAILED);
    } finally {
      setBusy(false);
    }
  }

  async function stop() {
    setBusy(true);
    setMsg("");
    setDone("");
    try {
      const res = await fetch(`/api/juku/course/kou?no=${no}`, { method: "DELETE" });
      if (!res.ok) {
        setMsg(FAILED);
        return;
      }
      setCourseKouMine(no, null);
      setAsking(false);
      setEditing(false);
      setText("");
      setDone("消しました。先生の画面からも、消えています。");
    } catch {
      setMsg(FAILED);
    } finally {
      setBusy(false);
    }
  }

  const showForm = !mine || editing;
  return (
    <section aria-label={KOU_STUDENT.title} className={box}>
      <p className="m-0 text-[14px] font-black">{KOU_STUDENT.title}</p>

      {mine && !editing && (
        <>
          <p className="m-0 mt-1 text-[14px] font-bold">
            先生に見せています（{md(mine.at)}・{mine.n.toLocaleString("ja-JP")}字）
          </p>
          <p className="m-0 text-[12.5px] text-[#3A3D55]">{md(untilOf(mine.at))} に、自動で消えます。</p>
          {asking ? (
            <div className="mt-2 rounded-[10px] border-[1.5px] border-[#B42318] bg-white p-2.5">
              <p className="m-0 text-[13px] font-bold">{KOU_STUDENT.stopAsk}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" disabled={busy} onClick={() => void stop()} className={`${quiet} border-[#B42318] text-[#B42318]`}>
                  {busy ? "消しています…" : "消す"}
                </button>
                <button type="button" disabled={busy} onClick={() => setAsking(false)} className={quiet}>
                  消さない
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" disabled={busy} onClick={() => void edit()} className={quiet}>
                {KOU_STUDENT.resend}
              </button>
              <button type="button" disabled={busy} onClick={() => setAsking(true)} className={quiet}>
                {KOU_STUDENT.stop}
              </button>
            </div>
          )}
        </>
      )}

      {showForm && (
        <form
          onSubmit={(ev) => {
            ev.preventDefault();
            if (n === 0) setMsg(KOU_PROBLEM_TEXT.empty);
            else if (over) setMsg(KOU_PROBLEM_TEXT.long);
            else void send();
          }}
          className="mt-1 grid gap-2"
        >
          {!mine && <p className="m-0 text-[13px] leading-relaxed text-[#3A3D55]">{KOU_STUDENT.lead}</p>}
          <label className="grid gap-1 text-[12.5px] font-black">
            見せる文章（文字だけ）
            <textarea
              value={text}
              onChange={(ev) => {
                setText(ev.target.value);
                setMsg("");
              }}
              rows={8}
              className="w-full rounded-[10px] border-[1.5px] border-[#15172B] bg-white p-2.5 text-[16px] font-normal leading-relaxed"
            />
          </label>
          <p className={`m-0 text-right text-[12.5px] tabular-nums ${over ? "font-black text-[#B42318]" : "text-[#5A5D75]"}`}>
            {n.toLocaleString("ja-JP")} / {KOU_MAX.toLocaleString("ja-JP")}字
          </p>
          <ul className="m-0 grid list-disc gap-0.5 pl-5 text-[12.5px] leading-relaxed text-[#3A3D55]">
            {KOU_STUDENT.notes.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            <button type="submit" disabled={busy} className={primary}>
              {busy ? "送っています…" : KOU_STUDENT.send}
            </button>
            {editing && (
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setEditing(false);
                  setText("");
                  setMsg("");
                }}
                className={quiet}
              >
                書き直すのをやめる
              </button>
            )}
          </div>
        </form>
      )}

      {msg && (
        <p role="alert" className="m-0 mt-2 text-[13px] font-bold text-[#B42318]">
          {msg}
        </p>
      )}
      {done && !msg && (
        <p role="status" className="m-0 mt-2 text-[13px] font-bold text-[#0F7B5F]">
          {done}
        </p>
      )}
    </section>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { COURSE_TYPE_KEYS, COURSE_TYPES } from "@/lib/juku/course-plan";
import { MARKS, type Mark } from "@/lib/juku/course-teacher";

// コースの名簿（/juku/course/meibo）で、先生が使う入力欄（2027-01-02）。
//   CoursePlanForm  … その生徒の方式・出願の締切・試験の日を決める。
//   CourseCheckForm … その回のチェック表の3つに印をつけ、「次に直す1点」をえらぶ。
// 送り先は /api/juku/dashboard-course。送るのは、方式・日付・印だけ（生徒が書いた文章は、あつかわない）。

const field = "min-h-[44px] rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-2.5 text-[14px]";
const primary = "inline-flex min-h-[44px] items-center rounded-[12px] bg-[#15172B] px-4 text-[13.5px] font-black text-white disabled:opacity-50";
const quiet = "inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3 text-[13px] font-black text-[#15172B] disabled:opacity-50";

async function post(body: Record<string, unknown>): Promise<string> {
  try {
    const res = await fetch("/api/juku/dashboard-course", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) return "";
    const j = (await res.json().catch(() => null)) as { message?: string } | null;
    return j?.message || "保存できませんでした。少し時間をおいて、もう一度お試しください。";
  } catch {
    return "保存できませんでした。少し時間をおいて、もう一度お試しください。";
  }
}

export function CoursePlanForm({
  k,
  no,
  name,
  type,
  apply,
  exam,
}: {
  k: string;
  no: number;
  name: string;
  type: string;
  apply: string;
  exam: string;
}) {
  const router = useRouter();
  const [t, setT] = useState(type);
  const [a, setA] = useState(apply);
  const [e, setE] = useState(exam);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [saved, setSaved] = useState(false);

  async function save(redo: boolean) {
    setBusy(true);
    setMsg("");
    setSaved(false);
    const err = await post({ k, action: "plan", no, name, type: t, apply: a, exam: e, redo });
    setBusy(false);
    if (err) setMsg(err);
    else {
      setSaved(true);
      router.refresh();
    }
  }

  return (
    <form
      onSubmit={(ev) => {
        ev.preventDefault();
        void save(false);
      }}
      className="grid gap-2"
    >
      <div className="flex flex-wrap items-end gap-x-3 gap-y-2">
        <label className="grid gap-0.5 text-[12.5px] font-black">
          方式
          <select value={t} onChange={(ev) => setT(ev.target.value)} className={field}>
            <option value="">まだ決めない（幹の25回）</option>
            {COURSE_TYPE_KEYS.map((key) => (
              <option key={key} value={key}>
                {COURSE_TYPES[key].name}（全{COURSE_TYPES[key].order.length}回）
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-0.5 text-[12.5px] font-black">
          出願の締切
          <input type="date" value={a} onChange={(ev) => setA(ev.target.value)} className={field} />
        </label>
        <label className="grid gap-0.5 text-[12.5px] font-black">
          試験（面接）の日
          <input type="date" value={e} onChange={(ev) => setE(ev.target.value)} className={field} />
        </label>
        <button type="submit" disabled={busy} className={primary}>
          {busy ? "保存中…" : "保存する"}
        </button>
      </div>
      <p className="m-0 text-[12px] leading-relaxed text-[#5A5D75]">
        出願の締切を入れると、回ごとの目安の日が出ます。日付は、募集要項で確かめたものを入れてください。試験の日は、分かってから入れればかまいません。
      </p>
      {apply && (
        <p className="m-0">
          <button type="button" disabled={busy} onClick={() => void save(true)} className={quiet}>
            きょうから、目安の日を引き直す
          </button>
          <span className="ml-2 text-[12px] text-[#5A5D75]">おくれが大きくなったときに使います（終わった回の印は、そのまま残ります）。</span>
        </p>
      )}
      {msg && (
        <p role="alert" className="m-0 text-[13px] font-bold text-[#B42318]">
          {msg}
        </p>
      )}
      {saved && !msg && (
        <p role="status" className="m-0 text-[13px] font-bold text-[#0F7B5F]">
          保存しました。
        </p>
      )}
    </form>
  );
}

export function CourseCheckForm({
  k,
  no,
  name,
  session,
  checks,
  next,
  marks,
  picked,
  at,
}: {
  k: string;
  no: number;
  name: string;
  session: number;
  /** チェック表の3つ */
  checks: string[];
  /** 次に直す1点の3つ */
  next: string[];
  /** いまの印（まだなら null） */
  marks: Mark[] | null;
  picked: number | null;
  /** つけた日（「1/9」の形） */
  at: string;
}) {
  const router = useRouter();
  const [m, setM] = useState<(Mark | null)[]>(marks ?? [null, null, null]);
  const [n, setN] = useState<number | null>(picked);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [saved, setSaved] = useState(false);
  const ready = m.every((x) => x !== null);

  async function save() {
    if (!ready) {
      setMsg("チェック表の3つに、印をつけてください。");
      return;
    }
    setBusy(true);
    setMsg("");
    setSaved(false);
    const err = await post({ k, action: "check", no, name, session, marks: m, next: n });
    setBusy(false);
    if (err) setMsg(err);
    else {
      setSaved(true);
      router.refresh();
    }
  }
  async function clear() {
    setBusy(true);
    setMsg("");
    setSaved(false);
    const err = await post({ k, action: "uncheck", no, name, session });
    setBusy(false);
    if (err) setMsg(err);
    else {
      setM([null, null, null]);
      setN(null);
      router.refresh();
    }
  }

  return (
    <div className="grid gap-2">
      <p className="m-0 text-[12px] font-black text-[#1533B8]">チェック表（生徒に画面を見せてもらい、3つに印をつけます）</p>
      <ol className="m-0 grid list-none gap-2 p-0">
        {checks.map((c, i) => (
          <li key={c} className="rounded-lg border border-[#15172B]/25 bg-white p-2.5">
            <p className="m-0 text-[13.5px] font-bold leading-relaxed">
              {i + 1}. {c}
            </p>
            <div role="radiogroup" aria-label={`チェック${i + 1}`} className="mt-1.5 flex flex-wrap gap-1.5">
              {MARKS.map((mk) => {
                const on = m[i] === mk.v;
                return (
                  <button
                    key={mk.v}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setM((prev) => prev.map((x, j) => (j === i ? mk.v : x)))}
                    className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-[1.5px] border-[#15172B] px-3.5 text-[13.5px] font-black ${on ? "bg-[#1533B8] text-white" : "bg-white text-[#15172B]"}`}
                  >
                    <span aria-hidden="true">{mk.short}</span>
                    {mk.label}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
      <p className="m-0 mt-1 text-[12px] font-black text-[#1533B8]">次に直す1点（生徒と決めて、1つえらびます）</p>
      <div role="radiogroup" aria-label="次に直す1点" className="grid gap-1.5">
        {next.map((t, i) => {
          const on = n === i;
          return (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setN(on ? null : i)}
              className={`flex min-h-[44px] items-center rounded-[10px] border-[1.5px] border-[#15172B] px-3 text-left text-[13.5px] font-bold leading-snug ${on ? "bg-[#FFE45C]" : "bg-white"}`}
            >
              {t}
            </button>
          );
        })}
      </div>
      <div className="mt-1 flex flex-wrap items-center gap-2">
        <button type="button" disabled={busy} onClick={() => void save()} className={primary}>
          {busy ? "保存中…" : marks ? "チェックを直す" : "チェックを保存する"}
        </button>
        {marks && (
          <button type="button" disabled={busy} onClick={() => void clear()} className={quiet}>
            このチェックを消す
          </button>
        )}
        {marks && at && <span className="text-[12px] text-[#5A5D75]">{at} につけました。生徒の画面にも出ています。</span>}
      </div>
      {msg && (
        <p role="alert" className="m-0 text-[13px] font-bold text-[#B42318]">
          {msg}
        </p>
      )}
      {saved && !msg && (
        <p role="status" className="m-0 text-[13px] font-bold text-[#0F7B5F]">
          保存しました。生徒の画面にも出ます。
        </p>
      )}
    </div>
  );
}

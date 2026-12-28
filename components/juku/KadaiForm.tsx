"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { PickerEntry } from "@/components/learn/UnitPicker";
import { dueLabel, KADAI_MAX_UNITS, KADAI_RULE_KEYS, KADAI_RULES, type KadaiRule } from "@/lib/team-pass/kadai";

// 先生用：課題（今週の単元）を出す。単元 → 相手 → 期限 → 「できた」の基準 の順にえらぶ。

const field = "min-h-[48px] w-full rounded-xl border-[1.5px] border-[#15172B] bg-white px-3 text-[15px] font-bold text-[#15172B] disabled:opacity-50";
const step = "m-0 text-[15px] font-black";

export async function postKadai(body: Record<string, unknown>): Promise<{ ok: boolean; message: string }> {
  const fail = "保存できませんでした。少し時間をおいてお試しください。";
  try {
    const res = await fetch("/api/juku/dashboard-kadai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const j = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
    return j.ok ? { ok: true, message: "" } : { ok: false, message: j.message ?? fail };
  } catch {
    return { ok: false, message: fail };
  }
}

export function KadaiForm({
  k,
  entries,
  grades,
  members,
  classes = [],
  today,
  firstDue,
  lastDue,
}: {
  k: string;
  entries: PickerEntry[];
  grades: string[];
  /** 課題を出せる生徒 */
  members: { no: number; name: string }[];
  /** クラス（count は、いま課題を出せる人数） */
  classes?: { id: string; name: string; count: number }[];
  today: string;
  firstDue: string;
  lastDue: string;
}) {
  const router = useRouter();
  const [grade, setGrade] = useState("");
  const [subject, setSubject] = useState("");
  const [units, setUnits] = useState<{ id: string; name: string }[]>([]);
  const [mode, setMode] = useState<"all" | "cls" | "pick">("all");
  const all = mode === "all";
  const [cls, setCls] = useState("");
  const [picked, setPicked] = useState<number[]>([]);
  const [due, setDue] = useState(firstDue);
  const [rule, setRule] = useState<KadaiRule>("m60");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const subjects = useMemo(() => [...new Set(entries.filter((e) => e.grade === grade).map((e) => e.subject))], [entries, grade]);
  const groups = entries.filter((e) => e.grade === grade && e.subject === subject);
  const full = units.length >= KADAI_MAX_UNITS;
  const dueOk = due >= today && due <= lastDue;
  const ready = units.length > 0 && (all || (mode === "cls" ? classes.some((c) => c.id === cls) : picked.length > 0)) && dueOk;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !ready) return;
    setBusy(true);
    setMsg(null);
    const r = await postKadai({
      k,
      action: "add",
      units: units.map((u) => u.id),
      to: all ? "all" : mode === "cls" ? { cls } : members.filter((m) => picked.includes(m.no)),
      due,
      rule,
    });
    if (r.ok) {
      setMsg({ ok: true, text: "課題を出しました。生徒のページのいちばん上に出ます。" });
      setUnits([]);
      setPicked([]);
      setMode("all");
      router.refresh();
    } else setMsg({ ok: false, text: r.message });
    setBusy(false);
  }

  return (
    <form onSubmit={send} className="mt-3 grid gap-5">
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className={`${step} p-0`}>① 単元をえらぶ（{KADAI_MAX_UNITS}つまで）</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <label className="text-[12.5px] font-bold">
            学年
            <select
              className={field}
              value={grade}
              onChange={(e) => {
                setGrade(e.target.value);
                setSubject("");
              }}
            >
              <option value="">えらぶ</option>
              {grades.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <label className="text-[12.5px] font-bold">
            教科
            <select className={field} value={subject} disabled={!grade} onChange={(e) => setSubject(e.target.value)}>
              <option value="">えらぶ</option>
              {subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="mt-2 block text-[12.5px] font-bold">
          単元（えらぶと、下に足されます）
          <select
            className={field}
            value=""
            disabled={!subject || full}
            onChange={(e) => {
              const u = groups.flatMap((g) => g.units).find((x) => x.id === e.target.value);
              if (u && !units.some((x) => x.id === u.id)) setUnits([...units, { id: u.id, name: `${u.name}（${grade} ${subject}）` }]);
              setMsg(null);
            }}
          >
            <option value="">{full ? `${KADAI_MAX_UNITS}つえらびました` : "えらぶ"}</option>
            {groups.map((g, i) => (
              <optgroup key={`${g.group}-${i}`} label={g.group}>
                {g.units.map((u) => (
                  <option key={u.id} value={u.id} disabled={units.some((x) => x.id === u.id)}>
                    {u.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        {units.length > 0 && (
          <ul aria-label="えらんだ単元" className="m-0 mt-2 grid list-none gap-1.5 p-0">
            {units.map((u) => (
              <li key={u.id} className="flex items-center justify-between gap-2 rounded-xl border-[1.5px] border-[#15172B] bg-[#EEF1FD] pl-3 text-[14.5px] font-black">
                <span className="min-w-0 py-1">{u.name}</span>
                <button
                  type="button"
                  onClick={() => setUnits(units.filter((x) => x.id !== u.id))}
                  aria-label={`${u.name}をはずす`}
                  className="min-h-[44px] flex-none px-3 text-[13px] font-black text-[#B42318] underline"
                >
                  はずす
                </button>
              </li>
            ))}
          </ul>
        )}
      </fieldset>

      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className={`${step} p-0`}>② 出す相手</legend>
        <div className="mt-2 grid gap-1.5 text-[14.5px] font-bold sm:grid-cols-2">
          <label className="flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-[1.5px] border-[#15172B] bg-white px-3">
            <input type="radio" name="to" checked={all} onChange={() => setMode("all")} className="h-5 w-5 flex-none accent-[#1533B8]" />
            <span>
              全員（いま{members.length}人）
              <span className="block text-[12px] text-[#5A5D75]">あとから入った生徒にも出ます</span>
            </span>
          </label>
          {classes.length > 0 && (
            <label className="flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-[1.5px] border-[#15172B] bg-white px-3">
              <input
                type="radio"
                name="to"
                checked={mode === "cls"}
                onChange={() => {
                  setMode("cls");
                  if (!cls) setCls(classes[0].id);
                }}
                className="h-5 w-5 flex-none accent-[#1533B8]"
              />
              <span>
                クラスに出す
                <span className="block text-[12px] text-[#5A5D75]">あとからクラスに入った生徒にも出ます</span>
              </span>
            </label>
          )}
          <label className="flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-[1.5px] border-[#15172B] bg-white px-3">
            <input type="radio" name="to" checked={mode === "pick"} disabled={!members.length} onChange={() => setMode("pick")} className="h-5 w-5 flex-none accent-[#1533B8]" />
            生徒をえらぶ
          </label>
        </div>
        {mode === "cls" && (
          <label className="mt-2 block text-[12.5px] font-bold">
            クラス
            <select className={field} value={cls} onChange={(e) => setCls(e.target.value)}>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}（いま{c.count}人）
                </option>
              ))}
            </select>
          </label>
        )}
        {mode === "pick" && (
          <ul className="m-0 mt-2 grid list-none grid-cols-2 gap-1.5 p-0 sm:grid-cols-3">
            {members.map((m) => (
              <li key={m.no}>
                <label className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#C9C7BC] bg-white px-3 text-[14px] font-bold">
                  <input
                    type="checkbox"
                    checked={picked.includes(m.no)}
                    onChange={(e) => setPicked(e.target.checked ? [...picked, m.no] : picked.filter((n) => n !== m.no))}
                    className="h-5 w-5 flex-none accent-[#1533B8]"
                  />
                  <span className="min-w-0 break-words">{m.name}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={step}>
          ③ 期限の日
          <input type="date" value={due} min={today} max={lastDue} onChange={(e) => setDue(e.target.value)} className={`${field} mt-2`} />
          <span className={`mt-1 block text-[12.5px] font-bold ${dueOk ? "text-[#5A5D75]" : "text-[#B42318]"}`}>
            {dueOk ? `${dueLabel(due)}の終わりまで` : "きょうから180日先までの日をえらんでください"}
          </span>
        </label>
        <label className={step}>
          ④ 「できた」の基準
          <select value={rule} onChange={(e) => setRule(e.target.value as KadaiRule)} className={`${field} mt-2`}>
            {KADAI_RULE_KEYS.map((r) => (
              <option key={r} value={r}>
                {KADAI_RULES[r].label}
              </option>
            ))}
          </select>
          <span className="mt-1 block text-[12.5px] font-bold text-[#5A5D75]">
            {rule === "t" ? "えらんだ単元から、1つの単元につき4問（1問5点）のテストを組みます。生徒のページから解くと、点が自動で届きます" : rule === "q10" ? "単元模試と、さかのぼりで解いた数です（1回の単元模試は、多くの単元で6問）" : "何回受けてもよく、1回でもとどけば「できた」です"}
          </span>
        </label>
      </div>

      <div>
        <button type="submit" disabled={busy || !ready} className="inline-flex min-h-[52px] w-full items-center justify-center rounded-[14px] bg-[#1533B8] px-6 text-[15px] font-black text-white disabled:opacity-40 sm:w-auto">
          {busy ? "出しています…" : "この課題を出す"}
        </button>
        {msg && (
          <p role="status" className={`m-0 mt-2 text-[14px] font-bold ${msg.ok ? "text-[#0B5B2B]" : "text-[#B42318]"}`}>
            {msg.text}
          </p>
        )}
      </div>
    </form>
  );
}

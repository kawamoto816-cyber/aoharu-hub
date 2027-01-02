"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { COURSE_TYPE_KEYS, COURSE_TYPES } from "@/lib/juku/course-plan";
import { MARKS, type Mark } from "@/lib/juku/course-teacher";
import type { CourseKey, ExamCourseKey } from "@/lib/juku/courses";
import { KOKO_TYPE_KEYS, KOKO_TYPES } from "@/lib/juku/koko-plan";
import { KYOTSU_TYPE_KEYS, KYOTSU_TYPES } from "@/lib/juku/kyotsu-plan";

// コースの名簿（/juku/course/meibo）で、先生が使う入力欄（2027-01-02）。
//   CoursePlanForm  … その生徒の方式・出願の締切・試験の日を決める。
//   CourseCheckForm … その回のチェック表の3つに印をつけ、「次に直す1点」をえらぶ（course で、どのコースのチェックかを言う。言わなければ総合型）。
//   KokoPlanForm    … 公立高校対策コース・共通テスト対策コース：その生徒の試験の日・進め方（公立高校は、受ける都道府県も）を決める。
//   KokoPlanAllForm … 同じ2つのコース：名簿の全員に、同じものをまとめて入れる。
//     どちらも course で、コースを言う（言わなければ、公立高校）。言葉と型は、下の EXAM_FORM。
//   KadaiQuick      … 同じ2つのコース：6割にとどかない単元を、その生徒の課題に出す（送り先は、課題の入口 /api/juku/dashboard-kadai）。
//   KouSwitchForm   … 「下書きを先生に見せる」を、教室で使う・やめる（ダッシュボード。管理用のURLだけ）。
//   KouOkForm       … その生徒の「保護者の方の同意」を入れる・切る（コースの名簿の、生徒ごとのページ）。
//     下の2つは、全体のスイッチ（TOC_LIVE.jukuKou）が入っているときだけ、ページが出す。決まりは lib/juku/kou.ts。
// 送り先は /api/juku/dashboard-course。送るのは、方式・日付・印と、設定の入・切だけ（生徒が書いた文章は、ここからは送らない）。KadaiQuick だけ、課題の入口へ送る。

const field = "min-h-[44px] max-w-full rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-2.5 text-[14px]";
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
      className="grid grid-cols-[minmax(0,1fr)] gap-2"
    >
      <div className="flex min-w-0 flex-wrap items-end gap-x-3 gap-y-2">
        <label className="flex min-w-0 max-w-full flex-col gap-0.5 text-[12.5px] font-black">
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
  course = "sogo",
}: {
  k: string;
  no: number;
  name: string;
  /** どのコースのチェックか（言わなければ、総合型選抜・推薦対策コース） */
  course?: CourseKey;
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
    const err = await post({ k, c: course, action: "check", no, name, session, marks: m, next: n });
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
    const err = await post({ k, c: course, action: "uncheck", no, name, session });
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

/** 試験の日から逆算するコース（公立高校・共通テスト）の、欄の言葉と型 */
const EXAM_FORM: Record<ExamCourseKey, { /** 欄の名前 */ dateLabel: string; /** 文の中での呼び方 */ date: string; note: string; types: { key: string; name: string; n: number }[] }> = {
  koko: {
    dateLabel: "入試（学力検査）の日",
    date: "入試の日",
    note: "入試の日を入れると、回ごとの目安の日が出ます。日にちは、教育委員会の資料で確かめたものを入れてください。「おまかせ」は、入試までの週の数で決まります（17週以上＝じっくり・8〜16週＝標準・8週未満＝直前）。",
    types: KOKO_TYPE_KEYS.map((key) => ({ key, name: KOKO_TYPES[key].name, n: KOKO_TYPES[key].order.length })),
  },
  kyotsu: {
    dateLabel: "共通テストの日（1日め）",
    date: "共通テストの日",
    note: "共通テストの日（1日め）を入れると、回ごとの目安の日が出ます。日にちは、大学入試センターの発表で確かめたものを入れてください。「おまかせ」は、試験までの週の数で決まります（17週以上＝じっくり・8〜16週＝標準・8週未満＝直前）。",
    types: KYOTSU_TYPE_KEYS.map((key) => ({ key, name: KYOTSU_TYPES[key].name, n: KYOTSU_TYPES[key].order.length })),
  },
};

/** 試験の日から逆算するコースの計画の欄（生徒ごと・全員まとめて、の両方で使う）。prefs が無ければ、都道府県の欄は出さない */
function KokoFields({
  course,
  exam,
  pref,
  type,
  prefs,
  onExam,
  onPref,
  onType,
}: {
  course: ExamCourseKey;
  exam: string;
  pref: string;
  type: string;
  prefs?: { slug: string; name: string }[];
  onExam: (v: string) => void;
  onPref: (v: string) => void;
  onType: (v: string) => void;
}) {
  const label = "flex min-w-0 max-w-full flex-col gap-0.5 text-[12.5px] font-black";
  const f = EXAM_FORM[course];
  return (
    <>
      <label className={label}>
        {f.dateLabel}
        <input type="date" value={exam} onChange={(ev) => onExam(ev.target.value)} className={field} />
      </label>
      {prefs && (
        <label className={label}>
          受ける都道府県
          <select value={pref} onChange={(ev) => onPref(ev.target.value)} className={field}>
            <option value="">えらばない</option>
            {prefs.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className={label}>
        進め方
        <select value={type} onChange={(ev) => onType(ev.target.value)} className={field}>
          <option value="">おまかせ（{f.date}から決める）</option>
          {f.types.map((t) => (
            <option key={t.key} value={t.key}>
              {t.name}（全{t.n}回）
            </option>
          ))}
        </select>
      </label>
    </>
  );
}

/** 公立高校対策コース・共通テスト対策コース：その生徒の試験の日・進め方（公立高校は、受ける都道府県も）を決める */
export function KokoPlanForm({
  k,
  no,
  name,
  type,
  exam,
  pref = "",
  prefs,
  course = "koko",
}: {
  k: string;
  no: number;
  name: string;
  type: string;
  exam: string;
  pref?: string;
  /** えらべる都道府県（公立高校だけ。無ければ、欄を出さない） */
  prefs?: { slug: string; name: string }[];
  course?: ExamCourseKey;
}) {
  const router = useRouter();
  const [t, setT] = useState(type);
  const [e, setE] = useState(exam);
  const [p, setP] = useState(pref);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [saved, setSaved] = useState(false);

  async function save(redo: boolean) {
    setBusy(true);
    setMsg("");
    setSaved(false);
    const err = await post({ k, c: course, action: "plan", no, name, type: t, exam: e, pref: p, redo });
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
      className="grid grid-cols-[minmax(0,1fr)] gap-2"
    >
      <div className="flex min-w-0 flex-wrap items-end gap-x-3 gap-y-2">
        <KokoFields course={course} exam={e} pref={p} type={t} prefs={prefs} onExam={setE} onPref={setP} onType={setT} />
        <button type="submit" disabled={busy} className={primary}>
          {busy ? "保存中…" : "保存する"}
        </button>
      </div>
      <p className="m-0 text-[12px] leading-relaxed text-[#5A5D75]">{EXAM_FORM[course].note}</p>
      {exam && (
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

/** 公立高校対策コース・共通テスト対策コース：名簿の全員に、同じ試験の日・進め方（公立高校は、都道府県も）をまとめて入れる */
export function KokoPlanAllForm({
  k,
  prefs,
  people,
  empty,
  course = "koko",
}: {
  k: string;
  prefs?: { slug: string; name: string }[];
  /** 名簿の人数 */ people: number;
  /** 試験の日がまだの人数 */ empty: number;
  course?: ExamCourseKey;
}) {
  const router = useRouter();
  const word = EXAM_FORM[course].date;
  const [t, setT] = useState("");
  const [e, setE] = useState("");
  const [p, setP] = useState("");
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [saved, setSaved] = useState("");

  async function save() {
    if (!e) {
      setMsg(`${word}を、入れてください。`);
      return;
    }
    setBusy(true);
    setMsg("");
    setSaved("");
    try {
      const res = await fetch("/api/juku/dashboard-course", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ k, c: course, action: "planAll", type: t, exam: e, pref: p, over }) });
      const j = (await res.json().catch(() => null)) as { count?: number; message?: string } | null;
      if (!res.ok) setMsg(j?.message || "保存できませんでした。少し時間をおいて、もう一度お試しください。");
      else {
        setSaved(j?.count ? `${j.count}人に入れました。` : `入れる生徒さんが、いませんでした（全員、${word}が決めてあります）。`);
        router.refresh();
      }
    } catch {
      setMsg("保存できませんでした。少し時間をおいて、もう一度お試しください。");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={(ev) => {
        ev.preventDefault();
        void save();
      }}
      className="grid grid-cols-[minmax(0,1fr)] gap-2"
    >
      <div className="flex min-w-0 flex-wrap items-end gap-x-3 gap-y-2">
        <KokoFields course={course} exam={e} pref={p} type={t} prefs={prefs} onExam={setE} onPref={setP} onType={setT} />
      </div>
      <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[13px] font-bold">
        <input type="checkbox" checked={over} onChange={(ev) => setOver(ev.target.checked)} className="h-5 w-5 flex-none accent-[#1533B8]" />
        <span>{word}を決めてある生徒さんの分も、入れ直す</span>
      </label>
      <p className="m-0">
        <button type="submit" disabled={busy} className={primary}>
          {busy ? "保存中…" : over ? `名簿の${people}人に入れる` : `${word}がまだの${empty}人に入れる`}
        </button>
      </p>
      <p className="m-0 text-[12px] leading-relaxed text-[#5A5D75]">{EXAM_FORM[course].note}</p>
      {msg && (
        <p role="alert" className="m-0 text-[13px] font-bold text-[#B42318]">
          {msg}
        </p>
      )}
      {saved && !msg && (
        <p role="status" className="m-0 text-[13px] font-bold text-[#0F7B5F]">
          {saved}
        </p>
      )}
    </form>
  );
}

/**
 * 公立高校対策コース・共通テスト対策コース：単元模試で6割にとどかない単元を、その生徒の課題に出す（コースの名簿の、生徒ごとのページ）。
 * 課題のしくみ（/juku/kadai）を、そのまま使う：相手はこの生徒だけ・「できた」の基準は「単元模試で6割以上」・期限は1週間後。
 * 期限や相手を変えたいとき・消したいときは、課題のページで。生徒への通知やメールは、出ない（課題は、生徒のホームに出る）。
 */
export function KadaiQuick({
  k,
  no,
  name,
  units,
  due,
  dueLabel,
}: {
  k: string;
  no: number;
  name: string;
  /** 課題に出す単元（1〜5つ） */
  units: { id: string; name: string }[];
  /** 期限の日（YYYY-MM-DD） */
  due: string;
  /** 期限の日の、画面での書き方 */
  dueLabel: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  async function send() {
    setBusy(true);
    setMsg("");
    try {
      const res = await fetch("/api/juku/dashboard-kadai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ k, action: "add", units: units.map((u) => u.id), to: [{ no, name }], due, rule: "m60" }),
      });
      if (res.ok) {
        setSent(true);
        router.refresh();
      } else {
        const j = (await res.json().catch(() => null)) as { message?: string } | null;
        setMsg(j?.message || "課題を出せませんでした。少し時間をおいて、もう一度お試しください。");
      }
    } catch {
      setMsg("課題を出せませんでした。少し時間をおいて、もう一度お試しください。");
    }
    setBusy(false);
  }

  return (
    <div className="mt-2 rounded-[12px] border border-[#15172B]/30 bg-[#FBF8EE] p-3">
      <p className="m-0 text-[13px] leading-relaxed">
        <b className="font-black">課題に出す単元：</b>
        {units.map((u) => u.name).join("・")}
      </p>
      <p className="m-0 mt-0.5 text-[12px] leading-relaxed text-[#5A5D75]">相手は、{name}さんだけ。「できた」の基準は、単元模試で6割以上。期限は、{dueLabel}。期限を変える・消すのは、課題のページでできます。</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" onClick={send} disabled={busy || sent} className={primary}>
          {busy ? "出しています…" : sent ? "課題に出しました" : `この${units.length}つを、課題に出す`}
        </button>
        <Link href={`/juku/kadai?k=${encodeURIComponent(k)}`} className="inline-flex min-h-[44px] items-center text-[13px] font-black text-[#1533B8] underline underline-offset-2">
          課題のページを開く
        </Link>
      </div>
      {sent && (
        <p role="status" className="m-0 mt-1 text-[13px] font-bold text-[#0F7B5F]">
          課題に出しました。生徒さんのホームの「先生からの課題」に出ます。
        </p>
      )}
      {msg && (
        <p role="alert" className="m-0 mt-1 text-[13px] font-bold text-[#B42318]">
          {msg}
        </p>
      )}
    </div>
  );
}

const danger = "inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#B42318] bg-white px-3 text-[13px] font-black text-[#B42318] disabled:opacity-50";
const checkRow = "flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-[10px] border border-[#15172B]/25 bg-white p-2.5 text-[13.5px] font-bold leading-relaxed";

/** 「下書きを先生に見せる」を、教室で使う・やめる（ダッシュボード） */
export function KouSwitchForm({
  k,
  since,
  owner,
  agree,
  students,
  drafts,
}: {
  k: string;
  /** 使う設定にした日（「1/9」の形）。使っていなければ "" */
  since: string;
  /** 管理用のURLで開いているか（先生ごとのURLでは、変えられない） */
  owner: boolean;
  /** 使うときに確かめる3つ（lib/juku/kou.ts の KOU_TEACHER_AGREE） */
  agree: readonly string[];
  /** いま下書きを見せている生徒の数と、下書きの数（やめる前に知らせる） */
  students: number;
  drafts: number;
}) {
  const router = useRouter();
  const [ticks, setTicks] = useState<boolean[]>(agree.map(() => false));
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [saved, setSaved] = useState("");

  async function send(on: boolean) {
    setBusy(true);
    setMsg("");
    setSaved("");
    const err = await post({ k, action: "kou", on, agree: ticks });
    setBusy(false);
    if (err) setMsg(err);
    else {
      setAsking(false);
      setTicks(agree.map(() => false));
      setSaved(on ? "使う設定にしました。つぎに、コースの名簿で、生徒さんごとに「保護者の方の同意」を入れてください。" : "やめました。預かっていた下書きは、すべて消えました。");
      router.refresh();
    }
  }

  return (
    <div className="grid gap-2">
      {since ? (
        <>
          <p className="m-0 text-[14px] font-black">いま：使う設定になっています（{since} から）</p>
          {!owner ? (
            <p className="m-0 text-[12.5px] text-[#5A5D75]">この設定は、管理用のURLで開いたときだけ変えられます。</p>
          ) : asking ? (
            <div className="rounded-[10px] border-[1.5px] border-[#B42318] bg-white p-2.5">
              <p className="m-0 text-[13.5px] font-bold leading-relaxed">
                やめると、いま預かっている下書き（{students}人・{drafts}本）は、すべて消えます。元にはもどせません。
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" disabled={busy} onClick={() => void send(false)} className={danger}>
                  {busy ? "消しています…" : "やめて、すべて消す"}
                </button>
                <button type="button" disabled={busy} onClick={() => setAsking(false)} className={quiet}>
                  やめない
                </button>
              </div>
            </div>
          ) : (
            <p className="m-0">
              <button type="button" disabled={busy} onClick={() => setAsking(true)} className={quiet}>
                この機能を使うのを、やめる
              </button>
            </p>
          )}
        </>
      ) : !owner ? (
        <p className="m-0 text-[13px] leading-relaxed text-[#3A3D55]">いま：使わない設定です。この設定は、管理用のURLで開いたときだけ変えられます。</p>
      ) : (
        <form
          onSubmit={(ev) => {
            ev.preventDefault();
            if (!ticks.every(Boolean)) setMsg("3つとも確かめて、印をつけてください。");
            else void send(true);
          }}
          className="grid gap-2"
        >
          <p className="m-0 text-[14px] font-black">いま：使わない設定です</p>
          <p className="m-0 text-[12px] font-black text-[#1533B8]">使うときは、下の3つを確かめて、印をつけてください</p>
          {agree.map((t, i) => (
            <label key={t} className={checkRow}>
              <input
                type="checkbox"
                checked={ticks[i]}
                onChange={(ev) => {
                  setTicks((prev) => prev.map((x, j) => (j === i ? ev.target.checked : x)));
                  setMsg("");
                }}
                className="mt-0.5 h-5 w-5 flex-none accent-[#1533B8]"
              />
              <span>{t}</span>
            </label>
          ))}
          <p className="m-0">
            <button type="submit" disabled={busy} className={primary}>
              {busy ? "保存中…" : "使う設定にする"}
            </button>
          </p>
        </form>
      )}
      {msg && (
        <p role="alert" className="m-0 text-[13px] font-bold text-[#B42318]">
          {msg}
        </p>
      )}
      {saved && !msg && (
        <p role="status" className="m-0 text-[13px] font-bold text-[#0F7B5F]">
          {saved}
        </p>
      )}
    </div>
  );
}

/** その生徒の「保護者の方の同意」を入れる・切る（コースの名簿の、生徒ごとのページ） */
export function KouOkForm({
  k,
  no,
  name,
  since,
  drafts,
}: {
  k: string;
  no: number;
  name: string;
  /** 同意を記録した日（「1/9」の形）。まだなら "" */
  since: string;
  /** いま預かっている、この生徒の下書きの数 */
  drafts: number;
}) {
  const router = useRouter();
  const [tick, setTick] = useState(false);
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [saved, setSaved] = useState("");

  async function send(on: boolean) {
    setBusy(true);
    setMsg("");
    setSaved("");
    const err = await post({ k, action: "kouOk", no, name, on });
    setBusy(false);
    if (err) setMsg(err);
    else {
      setAsking(false);
      setTick(false);
      setSaved(on ? "オンにしました。生徒さんの回のページに、「先生に見せる」が出ます。" : "オフにしました。預かっていた下書きは、消えました。");
      router.refresh();
    }
  }

  return (
    <div className="grid gap-2">
      {since ? (
        <>
          <p className="m-0 text-[14px] font-black">保護者の方の同意：いただいた（{since} に記録）</p>
          {asking ? (
            <div className="rounded-[10px] border-[1.5px] border-[#B42318] bg-white p-2.5">
              <p className="m-0 text-[13.5px] font-bold leading-relaxed">
                オフにすると、この生徒さんから預かっている下書き（{drafts}本）は、すぐに消えます。元にはもどせません。
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" disabled={busy} onClick={() => void send(false)} className={danger}>
                  {busy ? "消しています…" : "オフにして、消す"}
                </button>
                <button type="button" disabled={busy} onClick={() => setAsking(false)} className={quiet}>
                  オフにしない
                </button>
              </div>
            </div>
          ) : (
            <p className="m-0">
              <button type="button" disabled={busy} onClick={() => setAsking(true)} className={quiet}>
                オフにする（同意が取り消されたとき）
              </button>
            </p>
          )}
        </>
      ) : (
        <form
          onSubmit={(ev) => {
            ev.preventDefault();
            if (!tick) setMsg("保護者の方の同意を確かめて、印をつけてください。");
            else void send(true);
          }}
          className="grid gap-2"
        >
          <p className="m-0 text-[14px] font-black">保護者の方の同意：まだ</p>
          <label className={checkRow}>
            <input
              type="checkbox"
              checked={tick}
              onChange={(ev) => {
                setTick(ev.target.checked);
                setMsg("");
              }}
              className="mt-0.5 h-5 w-5 flex-none accent-[#1533B8]"
            />
            <span>この生徒さんの保護者の方から、同意をいただきました（同意書は、教室で保管します）。</span>
          </label>
          <p className="m-0">
            <button type="submit" disabled={busy} className={primary}>
              {busy ? "保存中…" : "この生徒さんの「見せる」をオンにする"}
            </button>
          </p>
        </form>
      )}
      {msg && (
        <p role="alert" className="m-0 text-[13px] font-bold text-[#B42318]">
          {msg}
        </p>
      )}
      {saved && !msg && (
        <p role="status" className="m-0 text-[13px] font-bold text-[#0F7B5F]">
          {saved}
        </p>
      )}
    </div>
  );
}

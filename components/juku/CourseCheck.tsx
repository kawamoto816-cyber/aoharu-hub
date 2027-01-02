"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import { dayLabel, type DoneMap, type PlanRow } from "@/lib/juku/course-plan";
import { markShort, type Mark } from "@/lib/juku/course-teacher";
import { COURSES, type CourseKey } from "@/lib/juku/courses";

// 総合型選抜・推薦対策コースの「この回は終わった」の印と、進み具合（生徒の画面）。
//   ・招待コードを入れている人（総合型選抜の記録が出る席）：印はサーバーに残る（どの端末でも、続きから見られる。2027-01-02 から）。
//     そのうち、コースの名簿に入っている人（course: true。だれが入るかは lib/team-pass/store.ts の courseOpen）は、印が先生のコースの名簿にも出る。
//     先生が決めた方式と出願の締切があれば、回の並びと目安の日も、ここで受け取る（GET /api/juku/course）。
//   ・コードを入れていない人・ログインしていない人：いままでどおり、印は端末（localStorage）にだけ残る。サーバーには送らない。
// 送るのは、回の番号と日付だけ。書いた文章・AIとの対話・点数は、送らない。
//   （書いた文章を送るのは、本人が「先生に見せる」を押したときだけ。それは別の部品 components/juku/CourseKou.tsx と、別の入口 /api/juku/course/kou）
// 使う所：生徒の回ごとのページ（/juku/home/sogo/[no]）・一覧（/juku/home/sogo）・ホーム（/juku/home）と、先生のしおり（/juku/course/sogo）。
// コースが3つになった（2027-01-02。公立高校対策コース /juku/home/koko・共通テスト対策コース /juku/home/kyotsu）。どの部品も course を受け取る（言わなければ、総合型）。
//   状態は、コースごとに別（印・並び・先生のチェック・端末の鍵。lib/juku/courses.ts）。入口は同じで、c=koko・c=kyotsu を付ける。

/** コードを入れていない人の印（端末だけ。コースごとの鍵は lib/juku/courses.ts。総合型は 2026-12-26 からの鍵をそのまま使う） */
const localKey = (c: CourseKey) => COURSES[c].localKey;
/** コードを入れている人の印の控え（サーバーの印を、次に開いたときにすぐ出すため。人ごと） */
const cacheKey = (c: CourseKey, who: string) => `${COURSES[c].cachePrefix}${who}`;
/** 端末に前からあった印を、引きつぐかどうかを聞いたか（人ごと） */
const askedKey = (c: CourseKey, who: string) => `${COURSES[c].askedPrefix}${who}`;
const EVENT = "juku-course-change";
/** 入口（総合型は、前からの形のまま。ほかのコースは c を付ける） */
const apiOf = (c: CourseKey) => (c === "sogo" ? "/api/juku/course" : `/api/juku/course?c=${c}`);

export interface StudentCheck {
  m: [Mark, Mark, Mark];
  next: number | null;
  at: string;
}

export interface KouMine {
  /** 見せた日（YYYY-MM-DD） */
  at: string;
  /** 字数 */
  n: number;
}

interface State {
  /** サーバーの答えを受け取ったか */
  ready: boolean;
  /** 招待コードを入れている人か（印がサーバーに残る人か） */
  member: boolean;
  /** コースの名簿に入っている人か（印と、先生のチェックが、先生のページに出る人か） */
  course: boolean;
  who: string;
  done: DoneMap;
  plan: PlanRow[] | null;
  type: string | null;
  apply: string | null;
  /** 試験の日（総合型）・入試の日（公立高校） */
  exam: string | null;
  /** 受ける都道府県（公立高校。先生が入れたとき） */
  pref: string | null;
  checks: Record<string, StudentCheck>;
  /** 「下書きを先生に見せる」が、この人に開いているか（lib/juku/kou.ts。開いていなければ、画面に何も出さない） */
  kouOn: boolean;
  /** 見せている下書き（回の番号 → 見せた日と字数。本文は持たない） */
  kouMine: Record<string, KouMine>;
  /** 端末に前からあった印（引きつぐかを聞く分） */
  carry: DoneMap;
  /** 保存に失敗した（もう一度おしてもらう） */
  failed: boolean;
}

const EMPTY: State = { ready: false, member: false, course: false, who: "", done: {}, plan: null, type: null, apply: null, exam: null, pref: null, checks: {}, kouOn: false, kouMine: {}, carry: {}, failed: false };

function readMap(key: string): DoneMap {
  try {
    const v = JSON.parse(window.localStorage.getItem(key) ?? "{}");
    const out: DoneMap = {};
    if (v && typeof v === "object") for (const [k, d] of Object.entries(v as Record<string, unknown>)) if (/^\d{1,2}$/.test(k) && typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)) out[k] = d;
    return out;
  } catch {
    return {};
  }
}
function writeMap(key: string, map: DoneMap) {
  try {
    window.localStorage.setItem(key, JSON.stringify(map));
  } catch {
    // 保存できない端末では、控えは残らない
  }
}
const flag = (key: string) => {
  try {
    return window.localStorage.getItem(key) === "1";
  } catch {
    return true;
  }
};

/** コースごとの状態（同じページに、2つのコースの部品がならんでも、まざらない） */
interface Store {
  state: State;
  started: boolean;
  listeners: Set<() => void>;
  subscribe: (cb: () => void) => () => void;
  get: () => State;
}
const stores: Partial<Record<CourseKey, Store>> = {};
function storeOf(c: CourseKey): Store {
  const had = stores[c];
  if (had) return had;
  const st: Store = {
    state: EMPTY,
    started: false,
    listeners: new Set(),
    subscribe: (cb) => {
      st.listeners.add(cb);
      const onStorage = () => {
        if (!st.state.member) set(c, { done: readMap(localKey(c)) });
      };
      window.addEventListener("storage", onStorage);
      window.addEventListener(EVENT, onStorage);
      if (!st.started) {
        st.started = true;
        void load(c);
      }
      return () => {
        st.listeners.delete(cb);
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(EVENT, onStorage);
      };
    },
    get: () => st.state,
  };
  stores[c] = st;
  return st;
}
function set(c: CourseKey, next: Partial<State>) {
  const st = storeOf(c);
  st.state = { ...st.state, ...next };
  for (const l of st.listeners) l();
}

async function load(c: CourseKey) {
  // まず、端末の印を出す（コードを入れていない人は、これがそのまま印になる）
  set(c, { done: readMap(localKey(c)) });
  try {
    const r = (await fetch(apiOf(c), { cache: "no-store" }).then((x) => x.json())) as {
      ok?: boolean;
      member?: boolean;
      course?: boolean;
      who?: string;
      done?: DoneMap;
      plan?: PlanRow[];
      type?: string | null;
      apply?: string | null;
      exam?: string | null;
      pref?: string | null;
      checks?: Record<string, StudentCheck>;
      kou?: { on?: boolean; mine?: Record<string, KouMine> };
    };
    if (!r.ok || !r.member || !r.who) {
      set(c, { ready: true, member: false });
      return;
    }
    const done = r.done ?? {};
    writeMap(cacheKey(c, r.who), done);
    // 端末に前からあった印で、サーバーに無いもの。自分の印かどうか分からないので（共用の端末かもしれない）、勝手には足さない
    const old = readMap(localKey(c));
    const carry: DoneMap = {};
    if (!flag(askedKey(c, r.who))) for (const [k, d] of Object.entries(old)) if (!done[k]) carry[k] = d;
    set(c, { ready: true, member: true, course: !!r.course, who: r.who, done, plan: r.plan ?? null, type: r.type ?? null, apply: r.apply ?? null, exam: r.exam ?? null, pref: r.pref ?? null, checks: r.checks ?? {}, kouOn: r.kou?.on === true, kouMine: r.kou?.mine ?? {}, carry });
  } catch {
    set(c, { ready: true, member: false });
  }
}

const getEmpty = () => EMPTY;
function useCourse(c: CourseKey = "sogo") {
  const st = storeOf(c);
  return useSyncExternalStore(st.subscribe, st.get, getEmpty);
}

const today = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);

/** 先生が決めた計画の、日付と都道府県（「入試まであと何日」の components/juku/KokoMine.tsx・KyotsuMine.tsx が使う。都道府県は、公立高校だけ） */
export function useCoursePlanInfo(course: CourseKey): { ready: boolean; exam: string | null; pref: string | null } {
  const s = useCourse(course);
  return { ready: s.ready, exam: s.course ? s.exam : null, pref: s.course ? s.pref : null };
}

/** 「下書きを先生に見せる」の部品（components/juku/CourseKou.tsx）が使う：開いているか・その回を見せているか */
export function useCourseKou(no: number): { on: boolean; mine: KouMine | null } {
  const s = useCourse("sogo");
  return { on: s.kouOn, mine: s.kouMine[String(no)] ?? null };
}
/** 見せた・消したあとに、画面の控えを直す（下書きを見せるのは、総合型選抜・推薦対策コースだけ） */
export function setCourseKouMine(no: number, item: KouMine | null) {
  const kouMine = { ...storeOf("sogo").state.kouMine };
  if (item) kouMine[String(no)] = item;
  else delete kouMine[String(no)];
  set("sogo", { kouMine });
}

async function toggle(c: CourseKey, no: number) {
  const state = storeOf(c).state;
  const key = String(no);
  const was = state.done[key];
  const next = { ...state.done };
  if (was) delete next[key];
  else next[key] = today();
  if (!state.member) {
    writeMap(localKey(c), next);
    set(c, { done: next });
    window.dispatchEvent(new Event(EVENT));
    return;
  }
  // 先に画面を変えて、あとから届ける。届かなかったら、もとにもどす
  set(c, { done: next, failed: false });
  try {
    const r = (await fetch("/api/juku/course", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ c, no, on: !was }) }).then((x) => x.json())) as { ok?: boolean; done?: DoneMap };
    if (!r.ok || !r.done) throw new Error("failed");
    writeMap(cacheKey(c, state.who), r.done);
    set(c, { done: r.done });
  } catch {
    const back = { ...storeOf(c).state.done };
    if (was) back[key] = was;
    else delete back[key];
    set(c, { done: back, failed: true });
  }
}

async function carryOver(c: CourseKey, take: boolean) {
  const { who, carry } = storeOf(c).state;
  try {
    window.localStorage.setItem(askedKey(c, who), "1");
  } catch {
    // 覚えられなくても続ける
  }
  if (!take) {
    set(c, { carry: {} });
    return;
  }
  try {
    const r = (await fetch("/api/juku/course", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ c, merge: carry }) }).then((x) => x.json())) as { ok?: boolean; done?: DoneMap };
    if (!r.ok || !r.done) throw new Error("failed");
    writeMap(cacheKey(c, who), r.done);
    set(c, { done: r.done, carry: {} });
  } catch {
    set(c, { failed: true });
  }
}

const md = (d: string) => d.split("-").map(Number).slice(1).join("/");
/** いまの並び（先生が決めていれば、その型。まだなら、そのコースのふつうの並び） */
const orderNow = (s: State, c: CourseKey) => (s.plan && s.plan.length ? s.plan.map((r) => r.no) : COURSES[c].defaultOrder);
/** 並びの基準の日（総合型＝出願の締切／公立高校＝入試の日） */
const baseDay = (s: State, c: CourseKey) => (c === "sogo" ? s.apply : s.exam);

/** 印が、どこに残るか（コースの名簿に入っている人 ＞ コードを入れている人 ＞ それ以外） */
const whereText = (s: State) => (s.member ? (s.course ? "印は、先生のページにも出ます" : "印は、あなたのアカウントに残ります") : "印は、この端末にだけ残ります");

function Where({ s }: { s: State }) {
  if (s.failed) return <span className="ml-2 text-[12px] font-bold text-[#B42318]">（保存できませんでした。もう一度、おしてください）</span>;
  return <span className="ml-2 text-[12px] font-normal">（{whereText(s)}）</span>;
}

export function CourseCheck({ no, course = "sogo" }: { no: number; course?: CourseKey }) {
  const s = useCourse(course);
  const at = s.done[String(no)];
  return (
    <span className="inline-flex flex-wrap items-center gap-x-1 print:hidden">
      <button
        type="button"
        onClick={() => void toggle(course, no)}
        aria-pressed={!!at}
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border-[1.5px] border-[#15172B] px-3 text-[13px] font-black ${at ? "bg-[#1533B8] text-white" : "bg-white text-[#15172B]"}`}
      >
        <span aria-hidden="true" className={`grid h-5 w-5 place-items-center rounded-[5px] border-[1.5px] ${at ? "border-white" : "border-[#15172B]"}`}>
          {at ? "✓" : ""}
        </span>
        {at ? `終わった（${md(at)}）` : "この回は終わった"}
      </button>
      {s.failed && <span className="text-[12px] font-bold text-[#B42318]">保存できませんでした。もう一度、おしてください。</span>}
    </span>
  );
}

/** 終わった回の数（全体の上に出す）。total は、方式が決まっていないときの数 */
export function CourseCount({ total, course = "sogo" }: { total: number; course?: CourseKey }) {
  const s = useCourse(course);
  const order = orderNow(s, course);
  const all = s.plan ? order.length : total;
  const done = s.plan ? order.filter((n) => s.done[String(n)]).length : Object.keys(s.done).length;
  return (
    <p className="m-0 text-[13px] font-bold text-[#3A3D55] print:hidden">
      終わった回：<b className="text-[18px] font-black tabular-nums text-[#15172B]">{Math.min(done, all)}</b> / {all}回
      <Where s={s} />
    </p>
  );
}

/** 一覧に出す印（終わった回は青い ✓） */
export function CourseDoneMark({ no, course = "sogo" }: { no: number; course?: CourseKey }) {
  const at = useCourse(course).done[String(no)];
  return (
    <span
      role="img"
      aria-label={at ? "終わった" : "まだ"}
      className={`grid h-6 w-6 flex-none place-items-center rounded-[6px] border-[1.5px] border-[#15172B] text-[13px] font-black ${at ? "bg-[#1533B8] text-white" : "bg-white text-transparent"}`}
    >
      ✓
    </span>
  );
}

/**
 * ホームに出す帯の出し分け：そのコースを始めている人（印が1つでもある・先生が日付を入れた）には children、まだの人には fallback。
 * 公立高校対策コースは中学3年生むけ、共通テスト対策コースは高校生むけなので、始めていない人のホームでは、1行の入口だけにする。
 */
export function CourseStarted({ course, children, fallback }: { course: CourseKey; children: ReactNode; fallback: ReactNode }) {
  const s = useCourse(course);
  const started = Object.keys(s.done).length > 0 || (s.course && !!baseDay(s, course));
  return <>{started ? children : fallback}</>;
}

/** 端末に前からあった印を、自分の印として引きつぐかを聞く（コードを入れている人に、1回だけ） */
export function CourseCarry({ course = "sogo" }: { course?: CourseKey }) {
  const s = useCourse(course);
  const n = Object.keys(s.carry).length;
  if (!s.member || n === 0) return null;
  return (
    <div className="mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF8E1] p-3 print:hidden">
      <p className="m-0 text-[13.5px] font-black">この端末に、前につけた印が{n}回分あります</p>
      <p className="m-0 mt-0.5 text-[12.5px] leading-relaxed text-[#3A3D55]">自分でつけた印なら、引きつげます{s.course ? "（先生のページにも出ます）" : ""}。ほかの人と使っている端末なら、「引きつがない」をえらんでください。</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" onClick={() => void carryOver(course, true)} className="inline-flex min-h-[44px] items-center rounded-[12px] bg-[#15172B] px-4 text-[13.5px] font-black text-white">
          自分の印として引きつぐ
        </button>
        <button type="button" onClick={() => void carryOver(course, false)} className="inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-4 text-[13.5px] font-black text-[#15172B]">
          引きつがない
        </button>
      </div>
    </div>
  );
}

/** ホームに出す「つぎの回」。並びの中で、終わっていない、いちばん前の回を出す */
export function CourseNext({ sessions, base, course = "sogo" }: { sessions: { no: number; title: string }[]; /** 回のページの前半（/juku/home/sogo） */ base: string; course?: CourseKey }) {
  const s = useCourse(course);
  const def = COURSES[course];
  const order = orderNow(s, course);
  const typeName = def.typeName(s.type);
  const day = baseDay(s, course);
  const titleOf = (no: number) => sessions.find((x) => x.no === no)?.title ?? "";
  const n = order.filter((no) => s.done[String(no)]).length;
  const nextNo = order.find((no) => !s.done[String(no)]);
  const due = nextNo !== undefined ? (s.plan?.find((r) => r.no === nextNo)?.due ?? null) : null;
  const pct = order.length ? Math.round((n / order.length) * 100) : 0;
  return (
    <div>
      {s.course && typeName && (
        <p className="m-0 mb-1 text-[12.5px] font-bold text-[#3A3D55]">
          先生が決めた並び：{typeName}
          {day ? `（${def.dateWord} ${dayLabel(day)}）` : ""}
        </p>
      )}
      <p className="m-0 text-[13px] font-bold text-[#3A3D55]">
        終わった回：<b className="text-[18px] font-black tabular-nums text-[#15172B]">{n}</b> / {order.length}回
      </p>
      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-white" aria-hidden="true">
        <div className="h-full bg-[#1533B8]" style={{ width: `${pct}%` }} />
      </div>
      {nextNo !== undefined ? (
        <Link href={`${base}/${nextNo}`} className="mt-3 flex min-h-[56px] items-center justify-between gap-3 rounded-[14px] bg-[#15172B] px-4 py-2.5 text-white no-underline">
          <span>
            <span className="block text-[12px] font-bold text-[#FFE45C]">
              {n === 0 ? "ここから始める" : "つぎの回"}
              {due ? `（めやす：${dayLabel(due)}まで）` : ""}
            </span>
            <span className="block text-[16px] font-black leading-snug">
              第{nextNo}回　{titleOf(nextNo)}
            </span>
          </span>
          <span aria-hidden="true" className="text-[18px] font-black">
            →
          </span>
        </Link>
      ) : (
        <p className="m-0 mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#E7F6EC] p-3 text-[14px] font-black">全部の回に、印がつきました。直したい回は、一覧からもう一度開けます。</p>
      )}
      <p className="m-0 mt-1.5 text-[12px] text-[#5A5D75]">{whereText(s)}。</p>
    </div>
  );
}

/**
 * 一覧（/juku/home/sogo）の上に出す、その人の並び。先生が方式を決めているときだけ出す。
 * 決めていないときは何も出さず、下の「段階ごと・枝ごと」の一覧をそのまま使ってもらう。
 */
export function CourseMyOrder({ sessions, base, course = "sogo" }: { sessions: { no: number; title: string; group: string; color: string }[]; base: string; course?: CourseKey }) {
  const s = useCourse(course);
  const def = COURSES[course];
  const typeName = def.typeName(s.type);
  const day = baseDay(s, course);
  // 出すのは、コースの名簿に入っていて、先生が決めた並びがあるときだけ
  if (!s.course || !s.plan || !typeName) return null;
  return (
    <section className="mx-auto max-w-3xl px-4 pb-8">
      <h2 className="m-0 text-[18px] font-black leading-snug">
        あなたの並び（{typeName}・全{s.plan.length}回）
      </h2>
      <p className="m-0 mt-1 text-[13px] leading-relaxed text-[#3A3D55]">
        先生が決めた{def.planWord}に合わせて、回を並べています。{day ? `${def.dateWord}は ${dayLabel(day)}。` : ""}日付は目安です。順番は、先生と相談して入れかえてかまいません。
      </p>
      <ol className="m-0 mt-2 grid list-none gap-1.5 p-0">
        {s.plan.map((r, i) => {
          const t = sessions.find((x) => x.no === r.no);
          if (!t) return null;
          const at = s.done[String(r.no)];
          const late = !at && r.due !== null && r.due < today();
          return (
            <li key={r.no}>
              <Link href={`${base}/${r.no}`} className="flex min-h-[60px] items-center gap-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[#15172B] no-underline">
                <span
                  role="img"
                  aria-label={at ? "終わった" : "まだ"}
                  className={`grid h-6 w-6 flex-none place-items-center rounded-[6px] border-[1.5px] border-[#15172B] text-[13px] font-black ${at ? "bg-[#1533B8] text-white" : "bg-white text-transparent"}`}
                >
                  ✓
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11.5px] font-black" style={{ color: t.color }}>
                    {i + 1}番め・第{r.no}回（{t.group}）
                  </span>
                  <span className="block text-[15.5px] font-black leading-snug">{t.title}</span>
                  {r.due && (
                    <span className={`block text-[12.5px] leading-snug ${late ? "font-black text-[#B42318]" : "text-[#3A3D55]"}`}>
                      めやす：{dayLabel(r.due)}まで{late ? "（すぎています）" : ""}
                    </span>
                  )}
                </span>
                <span aria-hidden="true" className="flex-none font-black text-[#1533B8]">
                  →
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** 回のページに出す、先生のチェックの結果（先生がつけたあとだけ出る） */
export function CourseTeacherMarks({ no, checks, next, course = "sogo" }: { no: number; /** その回のチェック表の3つ */ checks: string[]; /** 次に直す1点の3つ */ next: string[]; course?: CourseKey }) {
  const c = useCourse(course).checks[String(no)];
  if (!c) return null;
  return (
    <div className="mt-3 rounded-xl border-[1.5px] border-[#15172B] bg-[#E7F6EC] p-3">
      <p className="m-0 text-[12.5px] font-black">先生のチェック（{md(c.at)}）</p>
      <ul className="m-0 mt-1 grid list-none gap-1 p-0 text-[13.5px] leading-relaxed">
        {checks.map((t, i) => (
          <li key={t} className="flex gap-2">
            <span className="flex-none font-black" aria-hidden="true">
              {markShort(c.m[i])}
            </span>
            <span>
              <span className="sr-only">{c.m[i] === 2 ? "できた：" : c.m[i] === 1 ? "もう少し：" : "まだ："}</span>
              {t}
            </span>
          </li>
        ))}
      </ul>
      {c.next !== null && next[c.next] && (
        <p className="m-0 mt-2 text-[13.5px] font-black">
          次に直す1点：<span className="font-bold">{next[c.next]}</span>
        </p>
      )}
    </div>
  );
}

/** 回のページの下に出す「前の回・次の回」。先生が方式を決めていれば、その並びで。決めていなければ、番号の順で */
export function CoursePager({ no, sessions, base, course = "sogo" }: { no: number; sessions: { no: number; title: string }[]; base: string; course?: CourseKey }) {
  const s = useCourse(course);
  const mine = orderNow(s, course);
  // この回が、いまの並びに入っていないとき（枝の回を、一覧から開いたときなど）は、番号の順で出す
  const order = mine.includes(no) ? mine : sessions.map((x) => x.no);
  const i = order.indexOf(no);
  const at = (j: number) => sessions.find((x) => x.no === order[j]);
  const prev = i > 0 ? at(i - 1) : undefined;
  const next = i >= 0 && i < order.length - 1 ? at(i + 1) : undefined;
  return (
    <nav aria-label="前の回・次の回" className="mt-6 grid gap-2 sm:grid-cols-2">
      {prev ? (
        <Link href={`${base}/${prev.no}`} className="flex min-h-[60px] flex-col justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[#15172B] no-underline">
          <span className="text-[12px] font-black text-[#5A5D75]">← 前の回（第{prev.no}回）</span>
          <span className="text-[14.5px] font-black leading-snug">{prev.title}</span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next ? (
        <Link href={`${base}/${next.no}`} className="flex min-h-[60px] flex-col justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-right text-[#15172B] no-underline shadow-[3px_3px_0_#1533B8]">
          <span className="text-[12px] font-black text-[#1533B8]">次の回（第{next.no}回） →</span>
          <span className="text-[14.5px] font-black leading-snug">{next.title}</span>
        </Link>
      ) : (
        <p className="m-0 flex min-h-[60px] items-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#E7F6EC] px-3 py-2 text-[13.5px] font-bold leading-snug">これが、並びの最後の回です。直したい回は、一覧からもう一度開けます。</p>
      )}
    </nav>
  );
}

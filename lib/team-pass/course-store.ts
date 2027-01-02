import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { COURSE_TOTAL } from "@/lib/juku/course";
import { isCourseType, isDay, type CourseType, type DoneMap } from "@/lib/juku/course-plan";
import { isMark, type Mark } from "@/lib/juku/course-teacher";
import { getSetting, setSetting } from "@/lib/social/store";
import { coversSogo } from "./seats";
import { roleOf, seatsActive, type TeamPass } from "./store";

// 総合型選抜・推薦対策コースの、進み具合と先生のチェック（2027-01-02 じゅんさん：「あと5つ」の実装）。
// 保存先は app_settings（新しいテーブルは作らない）：
//   juku_course:<userId>    … 生徒が押した「この回は終わった」の印（回の番号 → 日付）。書くのは、生徒本人だけ。
//   team_pass_course:<CODE> … 先生が決めた型・出願の締切・試験の日と、先生のチェック（userId → …）。書くのは、先生だけ。
// 2つを分けてあるのは、生徒と先生の書きこみが重ならないようにするため（クラス・確認テストの点と同じ考え方）。
// 入れるのは、回の番号・日付・型・印（0/1/2）・「次に直す1点」の番号だけ。
// 生徒が書いた文章・AIとの対話・点数は、入れない（未成年の個人情報を集めない・保存しない）。

const DONE_KEY = (userId: string) => `juku_course:${userId}`;
const BOOK_KEY = (code: string) => `team_pass_course:${code}`;

export class CourseError extends Error {}

export const isSessionNo = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= COURSE_TOTAL;

/** 形のおかしいものを落とす。先の日付は、きょうにする（端末の時計がずれていても、先の日付を残さない） */
export function cleanDone(v: unknown, today: string): DoneMap {
  const out: DoneMap = {};
  if (!v || typeof v !== "object") return out;
  for (const [k, d] of Object.entries(v as Record<string, unknown>)) {
    const n = Number(k);
    if (isSessionNo(n) && isDay(d)) out[String(n)] = d > today ? today : d;
  }
  return out;
}

/** 端末の印と、サーバーの印を合わせる（純粋な関数）。同じ回は、早いほうの日付を残す */
export function mergeDone(server: DoneMap, local: DoneMap): DoneMap {
  const out: DoneMap = { ...server };
  for (const [k, d] of Object.entries(local)) if (!out[k] || d < out[k]) out[k] = d;
  return out;
}

/** 何人分かをまとめて読む（userId → 印）。まだ押していない人は入らない */
export async function loadCourseDone(userIds: string[], today: string): Promise<Map<string, DoneMap>> {
  const out = new Map<string, DoneMap>();
  if (!userIds.length) return out;
  const { data, error } = await getSupabaseAdmin().from("app_settings").select("key,value").in("key", userIds.map(DONE_KEY));
  if (error) throw new Error(`app_settings select: ${error.message}`);
  for (const x of (data ?? []) as { key: string; value: string }[]) {
    try {
      out.set(x.key.slice("juku_course:".length), cleanDone((JSON.parse(x.value) as { done?: unknown }).done, today));
    } catch {
      // こわれた行は読まない
    }
  }
  return out;
}

const saveDone = (userId: string, done: DoneMap) => setSetting(DONE_KEY(userId), JSON.stringify({ done }));

/** 生徒が、回の印をつける・はずす */
export async function setCourseDone(userId: string, no: number, on: boolean, today: string): Promise<DoneMap> {
  const done = { ...((await loadCourseDone([userId], today)).get(userId) ?? {}) };
  if (on) done[String(no)] = done[String(no)] ?? today;
  else delete done[String(no)];
  await saveDone(userId, done);
  return done;
}

/** 端末に残っていた印を、サーバーの印に足す（はじめて開いたとき・別の端末で押したとき） */
export async function mergeCourseDone(userId: string, local: unknown, today: string): Promise<DoneMap> {
  const server = (await loadCourseDone([userId], today)).get(userId) ?? {};
  const merged = mergeDone(server, cleanDone(local, today));
  if (JSON.stringify(merged) !== JSON.stringify(server)) await saveDone(userId, merged);
  return merged;
}

// ---- 先生が決めるもの ----

export interface CourseCheck {
  /** チェック表の3つの印（2＝できた・1＝もう少し・0＝まだ） */
  m: [Mark, Mark, Mark];
  /** 次に直す1点（0〜2。えらんでいなければ null） */
  next: number | null;
  /** つけた日（YYYY-MM-DD） */
  at: string;
}

export interface CourseEntry {
  type?: CourseType;
  /** 計画を数えはじめた日 */
  start?: string;
  /** 出願の締切 */
  apply?: string;
  /** 試験（面接）の日 */
  exam?: string;
  /** 回の番号 → 先生のチェック */
  checks?: Record<string, CourseCheck>;
}

export interface CourseBook {
  of: Record<string, CourseEntry>;
}

function cleanCheck(v: unknown): CourseCheck | null {
  const c = v as Partial<CourseCheck> | null;
  if (!c || !Array.isArray(c.m) || c.m.length !== 3 || !c.m.every(isMark) || !isDay(c.at)) return null;
  const next = c.next === 0 || c.next === 1 || c.next === 2 ? c.next : null;
  return { m: [c.m[0], c.m[1], c.m[2]], next, at: c.at };
}

function cleanEntry(v: unknown): CourseEntry {
  const e = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const out: CourseEntry = {};
  if (isCourseType(e.type)) out.type = e.type;
  if (isDay(e.start)) out.start = e.start;
  if (isDay(e.apply)) out.apply = e.apply;
  if (isDay(e.exam)) out.exam = e.exam;
  const checks: Record<string, CourseCheck> = {};
  for (const [k, c] of Object.entries(e.checks && typeof e.checks === "object" ? (e.checks as Record<string, unknown>) : {})) {
    const ok = cleanCheck(c);
    if (ok && isSessionNo(Number(k))) checks[String(Number(k))] = ok;
  }
  if (Object.keys(checks).length) out.checks = checks;
  return out;
}

export async function getCourseBook(code: string): Promise<CourseBook> {
  const raw = await getSetting(BOOK_KEY(code));
  if (!raw) return { of: {} };
  try {
    const v = JSON.parse(raw) as { of?: unknown };
    const of: Record<string, CourseEntry> = {};
    for (const [u, e] of Object.entries(v.of && typeof v.of === "object" ? (v.of as Record<string, unknown>) : {})) of[u] = cleanEntry(e);
    return { of };
  } catch {
    return { of: {} };
  }
}
const saveBook = (code: string, book: CourseBook) => setSetting(BOOK_KEY(code), JSON.stringify(book));

/** コースの名簿に出す人（コードを入れた順）。総合型選抜の記録が出る席の人。席の種類があるコードでは、先生の席の人は出さない */
export function courseMembers(pass: TeamPass): { userId: string; no: number; name: string }[] {
  const active = seatsActive(pass);
  return pass.users
    .map((userId, i) => ({ userId, no: i + 1, name: pass.names?.[userId] || `${i + 1}人目` }))
    .filter((x) => {
      const role = roleOf(pass, x.userId);
      return coversSogo(role) && !(active && role === "teacher");
    });
}

/** 画面の番号と名前から、その人を引く（一覧がずれていたら止める。userId は画面に出さない） */
function userOf(pass: TeamPass, no: unknown, name: unknown): string {
  const u = typeof no === "number" && Number.isInteger(no) ? pass.users[no - 1] : undefined;
  if (!u || (pass.names?.[u] || `${no}人目`) !== name) throw new CourseError("生徒の一覧が新しくなっています。ページを開き直してください。");
  if (!courseMembers(pass).some((x) => x.userId === u)) throw new CourseError("この生徒さんは、コースの名簿に入っていません。");
  return u;
}

const dayOrEmpty = (v: unknown, label: string): string | undefined => {
  if (v === "" || v === null || v === undefined) return undefined;
  if (!isDay(v)) throw new CourseError(`${label}の日付を、えらび直してください。`);
  return v;
};

/**
 * 先生が、その生徒の型・出願の締切・試験の日を決める。
 * 数えはじめる日（start）は、はじめて出願の締切を入れた日。型か出願の締切を変えたとき・redo のときは、きょうから数え直す。
 */
export async function setCoursePlan(
  pass: TeamPass,
  input: { no: unknown; name: unknown; type: unknown; apply: unknown; exam: unknown; redo?: unknown },
  today: string,
): Promise<CourseEntry> {
  const u = userOf(pass, input.no, input.name);
  const type = input.type === "" || input.type === null || input.type === undefined ? undefined : input.type;
  if (type !== undefined && !isCourseType(type)) throw new CourseError("方式を、えらび直してください。");
  const apply = dayOrEmpty(input.apply, "出願の締切");
  const exam = dayOrEmpty(input.exam, "試験の日");
  if (apply && exam && exam <= apply) throw new CourseError("試験の日は、出願の締切より後の日にしてください。");
  const book = await getCourseBook(pass.code);
  const prev = book.of[u] ?? {};
  const changed = prev.type !== type || prev.apply !== apply;
  const next: CourseEntry = { ...(prev.checks ? { checks: prev.checks } : {}) };
  if (type) next.type = type;
  if (apply) {
    next.apply = apply;
    next.start = !prev.start || changed || input.redo === true ? today : prev.start;
  }
  if (exam) next.exam = exam;
  await saveBook(pass.code, { of: { ...book.of, [u]: next } });
  return next;
}

/** 先生が、その回のチェック表に印をつける */
export async function setCourseCheck(
  pass: TeamPass,
  input: { no: unknown; name: unknown; session: unknown; marks: unknown; next: unknown },
  today: string,
): Promise<CourseCheck> {
  const u = userOf(pass, input.no, input.name);
  if (!isSessionNo(input.session)) throw new CourseError("回の番号が、ちがっています。");
  const m = Array.isArray(input.marks) ? input.marks : [];
  if (m.length !== 3 || !m.every(isMark)) throw new CourseError("チェック表の3つに、印をつけてください。");
  const next = input.next === 0 || input.next === 1 || input.next === 2 ? input.next : null;
  const check: CourseCheck = { m: [m[0], m[1], m[2]], next, at: today };
  const book = await getCourseBook(pass.code);
  const prev = book.of[u] ?? {};
  await saveBook(pass.code, { of: { ...book.of, [u]: { ...prev, checks: { ...(prev.checks ?? {}), [String(input.session)]: check } } } });
  return check;
}

/** 先生が、その回のチェックを消す（まちがえてつけたとき） */
export async function clearCourseCheck(pass: TeamPass, input: { no: unknown; name: unknown; session: unknown }): Promise<void> {
  const u = userOf(pass, input.no, input.name);
  if (!isSessionNo(input.session)) throw new CourseError("回の番号が、ちがっています。");
  const book = await getCourseBook(pass.code);
  const prev = book.of[u] ?? {};
  const checks = { ...(prev.checks ?? {}) };
  delete checks[String(input.session)];
  const entry: CourseEntry = { ...prev };
  if (Object.keys(checks).length) entry.checks = checks;
  else delete entry.checks;
  await saveBook(pass.code, { of: { ...book.of, [u]: entry } });
}

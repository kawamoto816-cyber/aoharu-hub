import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { isCourseType, isDay, type CourseType, type DoneMap } from "@/lib/juku/course-plan";
import { isMark, type Mark } from "@/lib/juku/course-teacher";
import { COURSES, type CourseKey, type ExamCourseKey } from "@/lib/juku/courses";
import { isKokoType, type KokoType } from "@/lib/juku/koko-plan";
import { isKyotsuType, type KyotsuType } from "@/lib/juku/kyotsu-plan";
import { getSetting, setSetting } from "@/lib/social/store";
import { dropKouOfCode, dropKouOfUser } from "./kou-store";
import { courseOpen, type TeamPass } from "./store";

// 総合型選抜・推薦対策コースの、進み具合と先生のチェック（2027-01-02 じゅんさん：「あと5つ」の実装）。
// 保存先は app_settings（新しいテーブルは作らない）：
//   juku_course:<userId>    … 生徒が押した「この回は終わった」の印（回の番号 → 日付）。書くのは、生徒本人だけ。
//   team_pass_course:<CODE> … 先生が決めた型・出願の締切・試験の日と、先生のチェック（userId → …）。書くのは、先生だけ。
// 2つを分けてあるのは、生徒と先生の書きこみが重ならないようにするため（クラス・確認テストの点と同じ考え方）。
// 入れるのは、回の番号・日付・型・印（0/1/2）・「次に直す1点」の番号だけ。
// 生徒が書いた文章・AIとの対話・点数は、入れない（未成年の個人情報を集めない・保存しない）。
// 「下書きを先生に見せる」（lib/juku/kou.ts。全体のスイッチが入るまで、どこにも出ない）の設定も、team_pass_course:<CODE> に入れる：
//   kou … 教室が「使う」を入れた日。of[userId].kouOk … 先生が、その生徒の保護者の方の同意を確かめた日。
//   下書きの本文は、ここには入れない（lib/team-pass/kou-store.ts の、1つずつの行）。

// コースが3つになった（2027-01-02。公立高校対策コース・共通テスト対策コース）。鍵は、コースごとに分ける：
//   総合型選抜・推薦 … juku_course:<userId>・team_pass_course:<CODE>（前からの鍵を、そのまま使う）
//   公立高校       … juku_course_koko:<userId>・team_pass_course_koko:<CODE>
//   共通テスト     … juku_course_kyotsu:<userId>・team_pass_course_kyotsu:<CODE>（2027-01-02。公立高校と同じ形）
// どの関数も、コースを言わなければ、総合型（前からある呼び出しを、そのまま通すため）。
const DONE_HEAD: Record<CourseKey, string> = { sogo: "juku_course:", koko: "juku_course_koko:", kyotsu: "juku_course_kyotsu:" };
const BOOK_HEAD: Record<CourseKey, string> = { sogo: "team_pass_course:", koko: "team_pass_course_koko:", kyotsu: "team_pass_course_kyotsu:" };
const DONE_KEY = (userId: string, course: CourseKey = "sogo") => `${DONE_HEAD[course]}${userId}`;
const BOOK_KEY = (code: string, course: CourseKey = "sogo") => `${BOOK_HEAD[course]}${code}`;

export class CourseError extends Error {}

export const isSessionNo = (v: unknown, course: CourseKey = "sogo"): v is number => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= COURSES[course].total;

/** 形のおかしいものを落とす。先の日付は、きょうにする（端末の時計がずれていても、先の日付を残さない） */
export function cleanDone(v: unknown, today: string, course: CourseKey = "sogo"): DoneMap {
  const out: DoneMap = {};
  if (!v || typeof v !== "object") return out;
  for (const [k, d] of Object.entries(v as Record<string, unknown>)) {
    const n = Number(k);
    if (isSessionNo(n, course) && isDay(d)) out[String(n)] = d > today ? today : d;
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
export async function loadCourseDone(userIds: string[], today: string, course: CourseKey = "sogo"): Promise<Map<string, DoneMap>> {
  const out = new Map<string, DoneMap>();
  if (!userIds.length) return out;
  const { data, error } = await getSupabaseAdmin().from("app_settings").select("key,value").in("key", userIds.map((u) => DONE_KEY(u, course)));
  if (error) throw new Error(`app_settings select: ${error.message}`);
  for (const x of (data ?? []) as { key: string; value: string }[]) {
    try {
      out.set(x.key.slice(DONE_HEAD[course].length), cleanDone((JSON.parse(x.value) as { done?: unknown }).done, today, course));
    } catch {
      // こわれた行は読まない
    }
  }
  return out;
}

const saveDone = (userId: string, done: DoneMap, course: CourseKey) => setSetting(DONE_KEY(userId, course), JSON.stringify({ done }));

/** 生徒が、回の印をつける・はずす */
export async function setCourseDone(userId: string, no: number, on: boolean, today: string, course: CourseKey = "sogo"): Promise<DoneMap> {
  const done = { ...((await loadCourseDone([userId], today, course)).get(userId) ?? {}) };
  if (on) done[String(no)] = done[String(no)] ?? today;
  else delete done[String(no)];
  await saveDone(userId, done, course);
  return done;
}

/** 端末に残っていた印を、サーバーの印に足す（はじめて開いたとき・別の端末で押したとき） */
export async function mergeCourseDone(userId: string, local: unknown, today: string, course: CourseKey = "sogo"): Promise<DoneMap> {
  const server = (await loadCourseDone([userId], today, course)).get(userId) ?? {};
  const merged = mergeDone(server, cleanDone(local, today, course));
  if (JSON.stringify(merged) !== JSON.stringify(server)) await saveDone(userId, merged, course);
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
  /** 「下書きを先生に見せる」：先生が、この生徒の保護者の方の同意を確かめた日（無ければ、この生徒にボタンは出ない） */
  kouOk?: string;
}

export interface CourseBook {
  of: Record<string, CourseEntry>;
  /** 「下書きを先生に見せる」を、教室で使う設定にした日（無ければ、使わない） */
  kou?: { at: string };
}

function cleanCheck(v: unknown): CourseCheck | null {
  const c = v as Partial<CourseCheck> | null;
  if (!c || !Array.isArray(c.m) || c.m.length !== 3 || !c.m.every(isMark) || !isDay(c.at)) return null;
  const next = c.next === 0 || c.next === 1 || c.next === 2 ? c.next : null;
  return { m: [c.m[0], c.m[1], c.m[2]], next, at: c.at };
}

function cleanChecks(v: unknown, course: CourseKey): Record<string, CourseCheck> | undefined {
  const checks: Record<string, CourseCheck> = {};
  for (const [k, c] of Object.entries(v && typeof v === "object" ? (v as Record<string, unknown>) : {})) {
    const ok = cleanCheck(c);
    if (ok && isSessionNo(Number(k), course)) checks[String(Number(k))] = ok;
  }
  return Object.keys(checks).length ? checks : undefined;
}

function cleanEntry(v: unknown): CourseEntry {
  const e = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const out: CourseEntry = {};
  if (isCourseType(e.type)) out.type = e.type;
  if (isDay(e.start)) out.start = e.start;
  if (isDay(e.apply)) out.apply = e.apply;
  if (isDay(e.exam)) out.exam = e.exam;
  const checks = cleanChecks(e.checks, "sogo");
  if (checks) out.checks = checks;
  if (isDay(e.kouOk)) out.kouOk = e.kouOk;
  return out;
}

export async function getCourseBook(code: string): Promise<CourseBook> {
  const raw = await getSetting(BOOK_KEY(code));
  if (!raw) return { of: {} };
  try {
    const v = JSON.parse(raw) as { of?: unknown; kou?: { at?: unknown } | null };
    const of: Record<string, CourseEntry> = {};
    for (const [u, e] of Object.entries(v.of && typeof v.of === "object" ? (v.of as Record<string, unknown>) : {})) of[u] = cleanEntry(e);
    return v.kou && isDay(v.kou.at) ? { of, kou: { at: v.kou.at } } : { of };
  } catch {
    return { of: {} };
  }
}
const saveBook = (code: string, book: CourseBook) => setSetting(BOOK_KEY(code), JSON.stringify(book));

/**
 * コースの名簿に出す人（コードを入れた順）。コースのしくみを使える人（lib/team-pass/store.ts の courseOpen）：
 *   席の種類があるコード … コースの席の人だけ（2027-01-02 案B。先生の席・教科の席・総合型選抜の席・両方の席の人は出さない）
 *   席の種類がないコード（無料お試しなど）… 全員
 */
export function courseMembers(pass: TeamPass): { userId: string; no: number; name: string }[] {
  return pass.users.map((userId, i) => ({ userId, no: i + 1, name: pass.names?.[userId] || `${i + 1}人目` })).filter((x) => courseOpen(pass, x.userId));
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
  const next: CourseEntry = { ...(prev.checks ? { checks: prev.checks } : {}), ...(prev.kouOk ? { kouOk: prev.kouOk } : {}) };
  if (type) next.type = type;
  if (apply) {
    next.apply = apply;
    next.start = !prev.start || changed || input.redo === true ? today : prev.start;
  }
  if (exam) next.exam = exam;
  await saveBook(pass.code, { ...book, of: { ...book.of, [u]: next } });
  return next;
}

/** チェックを読み書きするときの、コースごとの名簿の形（総合型も公立高校も、of[userId].checks にチェックが入る） */
type AnyBook = { of: Record<string, { checks?: Record<string, CourseCheck> }> };
const readBook = (code: string, course: CourseKey): Promise<AnyBook> => (course === "sogo" ? getCourseBook(code) : getExamBook(code, course));
const writeBook = (code: string, course: CourseKey, book: AnyBook) => setSetting(BOOK_KEY(code, course), JSON.stringify(book));

/** 先生が、その回のチェック表に印をつける */
export async function setCourseCheck(
  pass: TeamPass,
  input: { no: unknown; name: unknown; session: unknown; marks: unknown; next: unknown },
  today: string,
  course: CourseKey = "sogo",
): Promise<CourseCheck> {
  const u = userOf(pass, input.no, input.name);
  if (!isSessionNo(input.session, course)) throw new CourseError("回の番号が、ちがっています。");
  const m = Array.isArray(input.marks) ? input.marks : [];
  if (m.length !== 3 || !m.every(isMark)) throw new CourseError("チェック表の3つに、印をつけてください。");
  const next = input.next === 0 || input.next === 1 || input.next === 2 ? input.next : null;
  const check: CourseCheck = { m: [m[0], m[1], m[2]], next, at: today };
  const book = await readBook(pass.code, course);
  const prev = book.of[u] ?? {};
  await writeBook(pass.code, course, { ...book, of: { ...book.of, [u]: { ...prev, checks: { ...(prev.checks ?? {}), [String(input.session)]: check } } } });
  return check;
}

/** 先生が、その回のチェックを消す（まちがえてつけたとき） */
export async function clearCourseCheck(pass: TeamPass, input: { no: unknown; name: unknown; session: unknown }, course: CourseKey = "sogo"): Promise<void> {
  const u = userOf(pass, input.no, input.name);
  if (!isSessionNo(input.session, course)) throw new CourseError("回の番号が、ちがっています。");
  const book = await readBook(pass.code, course);
  const prev = book.of[u] ?? {};
  const checks = { ...(prev.checks ?? {}) };
  delete checks[String(input.session)];
  const entry = { ...prev };
  if (Object.keys(checks).length) entry.checks = checks;
  else delete entry.checks;
  await writeBook(pass.code, course, { ...book, of: { ...book.of, [u]: entry } });
}

// ---- 試験の日から逆算するコース（公立高校・共通テスト）：先生が決めるもの（2027-01-02。型と逆算は lib/juku/koko-plan.ts・kyotsu-plan.ts） ----

export interface KokoEntry {
  /** 進め方。無ければ、おまかせ（入試の日から決める） */
  type?: KokoType;
  /** 計画を数えはじめた日 */
  start?: string;
  /** 入試（学力検査）の日。共通テスト対策コースでは、共通テストの日（1日め） */
  exam?: string;
  /** 受ける都道府県（lib/exam/koko の slug。生徒のページで、県別ガイドと県の型の模試への道を出すのに使う）。公立高校だけ */
  pref?: string;
  /** 回の番号 → 先生のチェック */
  checks?: Record<string, CourseCheck>;
}

export interface KokoBook {
  of: Record<string, KokoEntry>;
}

/** 共通テスト対策コースの名簿（形は、公立高校と同じ。都道府県は使わない） */
export type KyotsuEntry = Omit<KokoEntry, "type" | "pref"> & { type?: KyotsuType };
export type ExamEntry = KokoEntry | KyotsuEntry;

const isPrefSlug = (v: unknown): v is string => typeof v === "string" && /^[a-z]{3,12}$/.test(v);
/** そのコースの、進め方の型か（鍵の名前は同じでも、コースごとに確かめる） */
const isExamType = (v: unknown, course: ExamCourseKey): v is KokoType => (course === "koko" ? isKokoType(v) : isKyotsuType(v));
/** そのコースの、試験の日の呼び方（入力のまちがいを伝える文に使う） */
const examWord = (course: ExamCourseKey) => COURSES[course].dateWord;

function cleanExamEntry(v: unknown, course: ExamCourseKey): KokoEntry {
  const e = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const out: KokoEntry = {};
  if (isExamType(e.type, course)) out.type = e.type;
  if (isDay(e.start)) out.start = e.start;
  if (isDay(e.exam)) out.exam = e.exam;
  if (course === "koko" && isPrefSlug(e.pref)) out.pref = e.pref;
  const checks = cleanChecks(e.checks, course);
  if (checks) out.checks = checks;
  return out;
}

/** そのコースの名簿を読む（形のおかしいものは落とす） */
export async function getExamBook(code: string, course: ExamCourseKey): Promise<KokoBook> {
  const raw = await getSetting(BOOK_KEY(code, course));
  if (!raw) return { of: {} };
  try {
    const v = JSON.parse(raw) as { of?: unknown };
    const of: Record<string, KokoEntry> = {};
    for (const [u, e] of Object.entries(v.of && typeof v.of === "object" ? (v.of as Record<string, unknown>) : {})) of[u] = cleanExamEntry(e, course);
    return { of };
  } catch {
    return { of: {} };
  }
}
export const getKokoBook = (code: string): Promise<KokoBook> => getExamBook(code, "koko");

/** 入力から、進め方・試験の日・都道府県を読む（形がおかしければ止める） */
function examInput(input: { type: unknown; exam: unknown; pref?: unknown }, course: ExamCourseKey): { type?: KokoType; exam?: string; pref?: string } {
  const t = input.type === "" || input.type === null || input.type === undefined ? undefined : input.type;
  if (t !== undefined && !isExamType(t, course)) throw new CourseError("進め方を、えらび直してください。");
  const p = course !== "koko" || input.pref === "" || input.pref === null || input.pref === undefined ? undefined : input.pref;
  if (p !== undefined && !isPrefSlug(p)) throw new CourseError("都道府県を、えらび直してください。");
  return { type: t, exam: dayOrEmpty(input.exam, examWord(course)), pref: p };
}

/** 前の計画と、新しい入力から、その生徒の計画を作る。進め方か試験の日を変えたとき・redo のときは、きょうから数え直す */
function kokoNext(prev: KokoEntry, v: { type?: KokoType; exam?: string; pref?: string }, redo: boolean, today: string): KokoEntry {
  const next: KokoEntry = { ...(prev.checks ? { checks: prev.checks } : {}) };
  if (v.type) next.type = v.type;
  if (v.pref) next.pref = v.pref;
  if (v.exam) {
    next.exam = v.exam;
    next.start = !prev.start || prev.type !== v.type || prev.exam !== v.exam || redo ? today : prev.start;
  }
  return next;
}

/** 先生が、その生徒の試験の日・進め方（公立高校は、都道府県も）を決める */
export async function setExamPlan(
  pass: TeamPass,
  input: { no: unknown; name: unknown; type: unknown; exam: unknown; pref?: unknown; redo?: unknown },
  today: string,
  course: ExamCourseKey,
): Promise<KokoEntry> {
  const u = userOf(pass, input.no, input.name);
  const v = examInput(input, course);
  const book = await getExamBook(pass.code, course);
  const next = kokoNext(book.of[u] ?? {}, v, input.redo === true, today);
  await writeBook(pass.code, course, { ...book, of: { ...book.of, [u]: next } });
  return next;
}
export const setKokoPlan = (pass: TeamPass, input: { no: unknown; name: unknown; type: unknown; exam: unknown; pref: unknown; redo?: unknown }, today: string): Promise<KokoEntry> => setExamPlan(pass, input, today, "koko");

/**
 * 先生が、名簿の全員に、同じ試験の日・進め方（公立高校は、都道府県も）をまとめて入れる。
 * over が true でなければ、試験の日がまだ入っていない生徒にだけ入れる（先に決めた生徒の分は、変えない）。入れた人数を返す。
 */
export async function setExamPlanAll(pass: TeamPass, input: { type: unknown; exam: unknown; pref?: unknown; over?: unknown }, today: string, course: ExamCourseKey): Promise<number> {
  const v = examInput(input, course);
  if (!v.exam) throw new CourseError(`${examWord(course)}を、入れてください。`);
  const book = await getExamBook(pass.code, course);
  const of = { ...book.of };
  let n = 0;
  for (const m of courseMembers(pass)) {
    const prev = of[m.userId] ?? {};
    if (prev.exam && input.over !== true) continue;
    of[m.userId] = kokoNext(prev, v, false, today);
    n++;
  }
  if (n) await writeBook(pass.code, course, { ...book, of });
  return n;
}
export const setKokoPlanAll = (pass: TeamPass, input: { type: unknown; exam: unknown; pref: unknown; over?: unknown }, today: string): Promise<number> => setExamPlanAll(pass, input, today, "koko");

// ---- 下書きを先生に見せる（lib/juku/kou.ts。全体のスイッチ TOC_LIVE.jukuKou が入っているときだけ、入口から呼ばれる） ----

/** その教室で、いま下書きを見せられる人（名簿に出ていて、保護者の方の同意を先生が確かめた人）。教室のスイッチが切れていれば、だれもいない */
export function kouUsers(pass: TeamPass, book: CourseBook): Set<string> {
  if (!book.kou) return new Set();
  return new Set(courseMembers(pass).filter((m) => book.of[m.userId]?.kouOk).map((m) => m.userId));
}

/** いま見せられる人のほかの下書きを消す（席を入れかえた・教室から外れた・同意を切った・スイッチを切った、のあとの片づけ）。消した数を返す */
export async function pruneKou(pass: TeamPass, book?: CourseBook): Promise<number> {
  const keep = kouUsers(pass, book ?? (await getCourseBook(pass.code)));
  // keep が空のときは、全部消す（dropKouOfCode は、空の集まりを「全部」と読む）
  return dropKouOfCode(pass.code, keep);
}

/**
 * 教室の管理者が、「下書きを先生に見せる」を使う・やめる。
 * 使う：3つの確かめ（lib/juku/kou.ts の KOU_TEACHER_AGREE）に、全部印がついているときだけ。
 * やめる：その教室で預かっている下書きを、その場で全部消す（保護者の方の同意の記録は残す。もう一度使うときに、聞き直さなくてよいように）。
 */
export async function setKouSwitch(pass: TeamPass, on: unknown, agree: unknown, today: string): Promise<{ on: boolean; dropped: number }> {
  const book = await getCourseBook(pass.code);
  if (on === true) {
    if (!Array.isArray(agree) || agree.length !== 3 || !agree.every((x) => x === true)) throw new CourseError("3つとも確かめて、印をつけてください。");
    if (!book.kou) await saveBook(pass.code, { ...book, kou: { at: today } });
    return { on: true, dropped: 0 };
  }
  if (on !== false) throw new CourseError("入力を確かめてください。");
  if (book.kou) await saveBook(pass.code, { of: book.of });
  return { on: false, dropped: await dropKouOfCode(pass.code) };
}

/** 先生が、その生徒の「保護者の方の同意」を入れる・切る。切ると、その生徒の下書きは、その場で消える */
export async function setKouOk(pass: TeamPass, input: { no: unknown; name: unknown; on: unknown }, today: string): Promise<{ on: boolean; dropped: number }> {
  const u = userOf(pass, input.no, input.name);
  if (typeof input.on !== "boolean") throw new CourseError("入力を確かめてください。");
  const book = await getCourseBook(pass.code);
  if (!book.kou) throw new CourseError("先に、ダッシュボードで「下書きを先生に見せる」を使う設定にしてください。");
  const entry: CourseEntry = { ...(book.of[u] ?? {}) };
  if (input.on) entry.kouOk = entry.kouOk ?? today;
  else delete entry.kouOk;
  await saveBook(pass.code, { ...book, of: { ...book.of, [u]: entry } });
  return { on: input.on, dropped: input.on ? 0 : await dropKouOfUser(pass.code, u) };
}

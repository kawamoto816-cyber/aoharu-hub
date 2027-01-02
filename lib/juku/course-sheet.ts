// コースの「進み表」（保護者の方にわたす1枚。2027-01-02。提案の「6 保護者にわたす1枚：進み表と、できあがったものの一覧」）。
// 3つのコース（総合型選抜・推薦対策／公立高校対策／共通テスト対策）で、同じ紙を出す。ページは app/juku/course/sheet/page.tsx。
// もとにするのは、コースの名簿と同じ記録だけ：生徒が押した「この回は終わった」の印（回の番号と日付）と、先生がチェックをつけた日。
//   新しい保存はしない。生徒が書いた文章・AIとの対話・模試の点・先生の印の中身（◯△ー）は、紙に出さない。
// 決まり：値段・席の名前は書かない。合格・成績は約束しない。ほかの生徒とくらべない。
// 名簿に出る人（コースのしくみを使える人）の分だけ作る（lib/team-pass/course-store.ts の courseMembers）。

import { COURSE_TYPES, buildPlan, dayLabel, daysBetween, doneCount, nextRow, type DoneMap, type PlanRow } from "@/lib/juku/course-plan";
import { courseSession } from "@/lib/juku/course-topics";
import { COURSES, isExamCourse, type CourseKey } from "@/lib/juku/courses";
import { EXAM_KITS } from "@/lib/juku/exam-kit";
import { courseMembers, getCourseBook, getExamBook, loadCourseDone } from "@/lib/team-pass/course-store";
import type { TeamPass } from "@/lib/team-pass/store";

export interface SheetRow {
  /** 並びの何番めか（並びの外で終わった回は null） */
  index: number | null;
  no: number;
  title: string;
  /** 段階・枝の名前 */
  group: string;
  color: string;
  /** その回で、できあがるもの */
  make: string;
  /** 「この回は終わった」の日（YYYY-MM-DD。まだなら null） */
  doneAt: string | null;
  /** 先生が確かめた日（チェックをつけた日。まだなら null） */
  checkedAt: string | null;
}

export interface CourseSheet {
  course: CourseKey;
  courseName: string;
  /** 教室の名前（無ければ、空） */
  org: string;
  no: number;
  name: string;
  /** 「総合型選抜の型」「標準の型」など（決まっていなければ null） */
  typeText: string | null;
  /** 「出願の締切 9月1日（水）」「入試の日 3月4日（木）・あと61日」など（入っていなければ null） */
  dateText: string | null;
  rows: SheetRow[];
  /** 並びの外で、終わった回 */
  extra: SheetRow[];
  doneN: number;
  total: number;
  /** 先生が確かめた回の数 */
  checkedN: number;
  next: { no: number; title: string } | null;
  /** 作った日（YYYY-MM-DD） */
  today: string;
}

/** 回の番号から、紙に出す題・段階・できあがるもの（知らない回は null） */
export type SheetSessionOf = (no: number) => { title: string; group: string; color: string; make: string } | null;

/** 並び・印・先生のチェックから、紙の行を作る（純粋な関数） */
export function sheetRows(plan: readonly PlanRow[], done: DoneMap, checks: Readonly<Record<string, { at: string }>> | undefined, sessionOf: SheetSessionOf): { rows: SheetRow[]; extra: SheetRow[] } {
  const row = (no: number, index: number | null): SheetRow | null => {
    const s = sessionOf(no);
    return s ? { index, no, ...s, doneAt: done[String(no)] ?? null, checkedAt: checks?.[String(no)]?.at ?? null } : null;
  };
  const rows = plan.map((r, i) => row(r.no, i + 1)).filter((x): x is SheetRow => !!x);
  const inPlan = new Set(plan.map((r) => r.no));
  const extra = Object.keys(done)
    .map(Number)
    .filter((n) => Number.isInteger(n) && !inPlan.has(n))
    .sort((a, b) => a - b)
    .map((n) => row(n, null))
    .filter((x): x is SheetRow => !!x);
  return { rows, extra };
}

const leftWord = (left: number, past: string) => (left > 0 ? `あと${left}日` : left === 0 ? "きょう" : past);

/** その生徒の進み表を作る。名簿に出ない人・番号がおかしいときは null */
export async function loadCourseSheet(pass: TeamPass, no: number, course: CourseKey, today: string): Promise<CourseSheet | null> {
  const m = courseMembers(pass).find((x) => x.no === no);
  if (!m) return null;
  const head = { course, courseName: COURSES[course].name, org: pass.org ?? "", no: m.no, name: m.name, today };
  if (isExamCourse(course)) {
    const kit = EXAM_KITS[course];
    const [book, doneOf] = await Promise.all([getExamBook(pass.code, course), loadCourseDone([m.userId], today, course)]);
    const entry = book.of[m.userId] ?? {};
    const done = doneOf.get(m.userId) ?? {};
    const { type, rows: plan } = kit.plan({ type: entry.type ?? null, start: entry.start ?? today, exam: entry.exam ?? null });
    const { rows, extra } = sheetRows(plan, done, entry.checks, (n) => {
      const s = kit.session(n);
      return s ? { title: s.title, group: s.stage.name, color: s.stage.color, make: s.make } : null;
    });
    const nx = nextRow(plan, done);
    const typeName = kit.typeName(type);
    return {
      ...head,
      typeText: typeName ? `${typeName}の型` : null,
      dateText: entry.exam ? `${kit.dateWord} ${dayLabel(entry.exam)}・${leftWord(daysBetween(today, entry.exam), kit.pastText)}` : null,
      rows,
      extra,
      doneN: doneCount(plan, done),
      total: plan.length,
      checkedN: rows.filter((r) => r.checkedAt).length,
      next: nx ? { no: nx.no, title: kit.session(nx.no)?.title ?? "" } : null,
    };
  }
  const [book, doneOf] = await Promise.all([getCourseBook(pass.code), loadCourseDone([m.userId], today)]);
  const entry = book.of[m.userId] ?? {};
  const done = doneOf.get(m.userId) ?? {};
  const plan = buildPlan({ type: entry.type ?? null, start: entry.start ?? today, apply: entry.apply ?? null, exam: entry.exam ?? null });
  const { rows, extra } = sheetRows(plan, done, entry.checks, (n) => {
    const s = courseSession(n);
    return s ? { title: s.title, group: s.kind === "branch" ? `枝：${s.group.name}` : s.group.name, color: s.group.color, make: s.make } : null;
  });
  const nx = nextRow(plan, done);
  return {
    ...head,
    typeText: entry.type ? `${COURSE_TYPES[entry.type].name}の型` : null,
    dateText: entry.apply ? `${COURSES.sogo.dateWord} ${dayLabel(entry.apply)}・${leftWord(daysBetween(today, entry.apply), "締切を過ぎています")}` : null,
    rows,
    extra,
    doneN: doneCount(plan, done),
    total: plan.length,
    checkedN: rows.filter((r) => r.checkedAt).length,
    next: nx ? { no: nx.no, title: courseSession(nx.no)?.title ?? "" } : null,
  };
}

/**
 * 印刷のときの縮め方の、はじめの値（A4 たて1枚に入るように、行の数から小さめに決める。画面は変わらない）。
 * 紙は2段組み。1段の行の数 × 行の高さの目安 ＋ 上と下の分から、紙の高さに入る割合を出す。
 * 画面が開いたら、components/station/ReportPrintFit.tsx が、じっさいの高さを測って、入るいちばん大きい割合に直す。
 */
export function sheetZoom(rowCount: number): number {
  const perCol = Math.ceil(rowCount / 2);
  const est = 360 + perCol * 50 + 250;
  return Math.max(0.5, Math.min(0.92, Math.floor((1040 / est) * 100) / 100));
}

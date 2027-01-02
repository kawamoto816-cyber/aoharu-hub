// 試験の日から逆算するコース（公立高校対策コース・共通テスト対策コース）を、同じ画面で出すための「ひとそろい」（2027-01-02）。
// コースの名簿（app/juku/course/meibo/exam-view.tsx）が、コースの鍵でこれを引く。サーバーのページで使う（回と先生カードの中身を読むので、ブラウザには届けない）。
//   コースを足すときは、lib/juku/courses.ts（鍵・名前・回の数）と、ここに1つ足す。

import type { PlanRow } from "./course-plan";
import type { TeacherCard } from "./course-teacher";
import { COURSES, type ExamCourseKey } from "./courses";
import { readKokoTitle, readKyotsuTitle, type CourseUnit, type MockSubjectDef, type MockTitleReader } from "./exam-record";
import { KOKO_NAME, KOKO_SCORE_NOTE, KOKO_SESSIONS, KOKO_SUBJECTS, kokoHref, kokoSession } from "./koko-course";
import { buildKokoPlan, isKokoType, KOKO_TYPES } from "./koko-plan";
import { KOKO_DONT, kokoCard } from "./koko-teacher";
import { kokoUnits } from "./koko-units";
import { KYOTSU_MOSHI, KYOTSU_NAME, KYOTSU_SCORE_NOTE, KYOTSU_SESSIONS, kyotsuHref, kyotsuSession } from "./kyotsu-course";
import { buildKyotsuPlan, isKyotsuType, KYOTSU_TYPES } from "./kyotsu-plan";
import { KYOTSU_DONT, kyotsuCard } from "./kyotsu-teacher";
import { kyotsuGroup } from "./kyotsu-units";

export interface ExamKit {
  key: ExamCourseKey;
  name: string;
  /** 模試の点の読み方（共通の注意） */
  scoreNote: string;
  /** どの回にも共通の「しないこと」 */
  dont: string[];
  /** 先生のしおり */
  shiori: string;
  /** 試験の日の呼び方（「入試の日」「共通テストの日」） */
  dateWord: string;
  /** 試験の日を過ぎているときの言い方 */
  pastText: string;
  /** 日にちを、何で確かめるか（名簿の注） */
  dateSource: string;
  /** 「まとめて入れる」の題のうしろに足す言葉 */
  allHint: string;
  /** 型を決めていないときの並びの、型の名前と回の数 */
  fallback: { name: string; n: number };
  /** 進め方の名前（知らない型は null） */
  typeName(type: string | null): string | null;
  /** 回の並びと、目安の日 */
  plan(input: { type: string | null; start: string; exam: string | null }): { type: string | null; rows: PlanRow[] };
  session(no: number): { no: number; title: string; make: string; stage: { no: number; name: string; color: string } } | null;
  card(no: number): TeacherCard | null;
  /** 生徒の回のページ */
  href(no: number): string;
  // ---- 名簿に出す「模試の点」と「単元模試の記録」（lib/juku/exam-record.ts。もとは、前から届いている得点） ----
  /** コースの模試の科目（並びの順） */
  subjects: MockSubjectDef[];
  /** 届いている模試の題から、科目を見分ける */
  readTitle: MockTitleReader;
  /** 科目が全部そろったときに出す、合計の呼び方（公立高校の「5教科の合計」。科目が人ごとにちがうコースは null） */
  sumLabel: string | null;
  /** その回で解く模試の、科目の鍵（模試の回だけ。ほかの回は空） */
  mockKeys(no: number): string[];
  /** その回の単元（土台の回だけ。ほかの回は空） */
  units(no: number): CourseUnit[];
  /** コースで使う単元の全部（重なりなし） */
  allUnits(): CourseUnit[];
}

/** 模試を解くページへのリンクから、科目の鍵をとり出す（/learn/exam/<型>/play?s=<鍵>&seed=…） */
const keysOf = (links: { href: string }[]): string[] => [
  ...new Set(
    links
      .filter((l) => l.href.startsWith("/learn/exam/") && l.href.includes("/play?"))
      .map((l) => new URLSearchParams(l.href.split("?")[1] ?? "").get("s") ?? "")
      .filter(Boolean),
  ),
];
const uniq = (units: CourseUnit[]): CourseUnit[] => [...new Map(units.map((u) => [u.id, u])).values()];
const kokoUnitsOf = (no: number): CourseUnit[] => uniq((kokoSession(no)?.groups ?? []).flatMap(kokoUnits));
const kyotsuUnitsOf = (no: number): CourseUnit[] => uniq((kyotsuSession(no)?.groups ?? []).flatMap((g) => kyotsuGroup(g)?.units ?? []));

export const EXAM_KITS: Record<ExamCourseKey, ExamKit> = {
  koko: {
    key: "koko",
    name: KOKO_NAME,
    scoreNote: KOKO_SCORE_NOTE,
    dont: KOKO_DONT,
    shiori: COURSES.koko.shiori,
    dateWord: COURSES.koko.dateWord,
    pastText: "入試の日を過ぎています",
    dateSource: "入試の日にちは、教育委員会の資料で確かめたものを入れてください。",
    allHint: "（同じ都道府県を受ける生徒さんが多いとき）",
    fallback: { name: KOKO_TYPES.jikkuri.name, n: KOKO_TYPES.jikkuri.order.length },
    typeName: (t) => (isKokoType(t) ? KOKO_TYPES[t].name : null),
    plan: (i) => buildKokoPlan({ type: isKokoType(i.type) ? i.type : null, start: i.start, exam: i.exam }),
    session: kokoSession,
    card: kokoCard,
    href: kokoHref,
    subjects: KOKO_SUBJECTS.map(([key, name]) => ({ key, name })),
    readTitle: readKokoTitle,
    sumLabel: "5教科の合計",
    mockKeys: (no) => keysOf(kokoSession(no)?.doLinks ?? []),
    units: kokoUnitsOf,
    allUnits: () => uniq(KOKO_SESSIONS.flatMap((s) => kokoUnitsOf(s.no))),
  },
  kyotsu: {
    key: "kyotsu",
    name: KYOTSU_NAME,
    scoreNote: KYOTSU_SCORE_NOTE,
    dont: KYOTSU_DONT,
    shiori: COURSES.kyotsu.shiori,
    dateWord: COURSES.kyotsu.dateWord,
    pastText: "共通テストの日を過ぎています",
    dateSource: "共通テストの日にちは、大学入試センターの発表で確かめたものを入れてください。",
    allHint: "（同じ年に受ける生徒さんを、まとめて）",
    fallback: { name: KYOTSU_TYPES.jikkuri.name, n: KYOTSU_TYPES.jikkuri.order.length },
    typeName: (t) => (isKyotsuType(t) ? KYOTSU_TYPES[t].name : null),
    plan: (i) => buildKyotsuPlan({ type: isKyotsuType(i.type) ? i.type : null, start: i.start, exam: i.exam }),
    session: kyotsuSession,
    card: kyotsuCard,
    href: kyotsuHref,
    subjects: KYOTSU_MOSHI.map((m) => ({ key: m.key, name: m.name })),
    readTitle: readKyotsuTitle,
    sumLabel: null,
    mockKeys: (no) => {
      const s = kyotsuSession(no);
      return s ? keysOf([...s.doLinks, ...(s.picks ?? []).flatMap((p) => p.links)]) : [];
    },
    units: kyotsuUnitsOf,
    allUnits: () => uniq(KYOTSU_SESSIONS.flatMap((s) => kyotsuUnitsOf(s.no))),
  },
};

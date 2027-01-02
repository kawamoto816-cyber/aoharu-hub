// 教室版のコースの一覧（2027-01-02。総合型選抜・推薦対策コースに、公立高校対策コース・共通テスト対策コースを足したときに作った）。
// 軽い値だけ（回の中身は読みこまない。ブラウザの部品 components/juku/CourseCheck.tsx からも読む）。
//   回の中身：総合型 lib/juku/course.ts・course-topics.ts／公立高校 lib/juku/koko-course.ts／共通テスト lib/juku/kyotsu-course.ts
//   型と逆算：総合型 lib/juku/course-plan.ts／公立高校 lib/juku/koko-plan.ts／共通テスト lib/juku/kyotsu-plan.ts
// 名前と回の数は、中身のファイルと同じ値を、ここにも書いてある（点検 scripts/check-juku-koko.ts・check-juku-kyotsu.ts が、同じかを確かめる）。
//
// 席の決まり（lib/team-pass/seats.ts・store.ts）：
//   生徒のページと、印をサーバーに残すこと … 総合型＝総合型選抜の記録が出る席（coversSogo）／公立高校・共通テスト＝教科の記録が出る席（coversKyoka）
//   先生のしくみ（コースの名簿・先生カード・逆算・先生のチェック）… どのコースも、コースの席だけ（courseOpen。席の種類がないコードは全員）

import { COURSE_TYPES, DEFAULT_ORDER, isCourseType } from "./course-plan";
import { isKokoType, KOKO_DEFAULT_ORDER, KOKO_TYPES } from "./koko-plan";
import { isKyotsuType, KYOTSU_DEFAULT_ORDER, KYOTSU_TYPES } from "./kyotsu-plan";

export type CourseKey = "sogo" | "koko" | "kyotsu";
export const COURSE_KEYS = ["sogo", "koko", "kyotsu"] as const;
export const isCourseKey = (v: unknown): v is CourseKey => typeof v === "string" && (COURSE_KEYS as readonly string[]).includes(v);
/** URL や入力の c から、コースを決める（無い・知らない値は、総合型。前からある呼び出しを、そのまま通すため） */
export const courseKeyOf = (v: unknown): CourseKey => (isCourseKey(v) ? v : "sogo");
/** 試験の日から逆算するコース（公立高校・共通テスト）。先生が入れるのは、試験の日と進め方。名簿・計画・チェックは、同じしくみで動く */
export type ExamCourseKey = "koko" | "kyotsu";
export const isExamCourse = (c: CourseKey): c is ExamCourseKey => c === "koko" || c === "kyotsu";

export interface CourseDef {
  key: CourseKey;
  name: string;
  /** 短い名前（タブ・ボタン） */
  short: string;
  /** 回の数 */
  total: number;
  /** 生徒の回のページの前半（`${home}/${回}`） */
  home: string;
  /** 先生のしおり */
  shiori: string;
  /** 先生が型を決めていないときの並び */
  defaultOrder: number[];
  /** 型の名前（決まっていない・知らない型は null） */
  typeName: (type: string | null | undefined) => string | null;
  /** 先生が決めるものの呼び方（「方式」「進め方」） */
  planWord: string;
  /** 並びの基準になる日の呼び方（「出願の締切」「入試の日」） */
  dateWord: string;
  /** 端末に残す印の鍵（コードを入れていない人） */
  localKey: string;
  /** サーバーの印の控えの鍵の頭（人ごと） */
  cachePrefix: string;
  /** 端末の印を引きつぐかを聞いたかの鍵の頭（人ごと） */
  askedPrefix: string;
}

export const COURSES: Record<CourseKey, CourseDef> = {
  sogo: {
    key: "sogo",
    name: "総合型選抜・推薦対策コース",
    short: "総合型選抜・推薦",
    total: 35,
    home: "/juku/home/sogo",
    shiori: "/juku/course/sogo",
    defaultOrder: DEFAULT_ORDER,
    typeName: (t) => (isCourseType(t) ? COURSE_TYPES[t].name : null),
    planWord: "方式",
    dateWord: "出願の締切",
    // 2026-12-26 からの鍵を、そのまま使う
    localKey: "juku_course_sogo_v1",
    cachePrefix: "juku_course_v2.",
    askedPrefix: "juku_course_v1_asked.",
  },
  koko: {
    key: "koko",
    name: "公立高校対策コース",
    short: "公立高校",
    total: 24,
    home: "/juku/home/koko",
    shiori: "/juku/course/koko",
    defaultOrder: KOKO_DEFAULT_ORDER,
    typeName: (t) => (isKokoType(t) ? KOKO_TYPES[t].name : null),
    planWord: "進め方",
    dateWord: "入試の日",
    localKey: "juku_course_koko_v1",
    cachePrefix: "juku_course_koko_v2.",
    askedPrefix: "juku_course_koko_v1_asked.",
  },
  kyotsu: {
    key: "kyotsu",
    name: "共通テスト対策コース",
    short: "共通テスト",
    total: 23,
    home: "/juku/home/kyotsu",
    shiori: "/juku/course/kyotsu",
    defaultOrder: KYOTSU_DEFAULT_ORDER,
    typeName: (t) => (isKyotsuType(t) ? KYOTSU_TYPES[t].name : null),
    planWord: "進め方",
    dateWord: "共通テストの日",
    localKey: "juku_course_kyotsu_v1",
    cachePrefix: "juku_course_kyotsu_v2.",
    askedPrefix: "juku_course_kyotsu_v1_asked.",
  },
};

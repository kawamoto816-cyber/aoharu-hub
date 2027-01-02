// 試験の日から逆算するコース（公立高校対策コース・共通テスト対策コース）を、同じ画面で出すための「ひとそろい」（2027-01-02）。
// コースの名簿（app/juku/course/meibo/exam-view.tsx）が、コースの鍵でこれを引く。サーバーのページで使う（回と先生カードの中身を読むので、ブラウザには届けない）。
//   コースを足すときは、lib/juku/courses.ts（鍵・名前・回の数）と、ここに1つ足す。

import type { PlanRow } from "./course-plan";
import type { TeacherCard } from "./course-teacher";
import { COURSES, type ExamCourseKey } from "./courses";
import { KOKO_NAME, KOKO_SCORE_NOTE, kokoHref, kokoSession } from "./koko-course";
import { buildKokoPlan, isKokoType, KOKO_TYPES } from "./koko-plan";
import { KOKO_DONT, kokoCard } from "./koko-teacher";
import { KYOTSU_NAME, KYOTSU_SCORE_NOTE, kyotsuHref, kyotsuSession } from "./kyotsu-course";
import { buildKyotsuPlan, isKyotsuType, KYOTSU_TYPES } from "./kyotsu-plan";
import { KYOTSU_DONT, kyotsuCard } from "./kyotsu-teacher";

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
}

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
  },
};

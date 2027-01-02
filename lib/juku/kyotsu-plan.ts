// 共通テスト対策コース：進め方の型と、試験の日からの逆算（2027-01-02。公立高校対策コースの lib/juku/koko-plan.ts と同じ作り）。
// 純粋な関数だけ（DB も画面もさわらない。サーバーとブラウザの両方で使う）。回の中身は lib/juku/kyotsu-course.ts。
//
// 先生が入れるのは「共通テストの日（1日め）」だけでよい。入れると、その生徒の回の並び（進め方の型）と、回ごとの目安の日が決まる。
// 進め方は、試験までの週の数から自動で決まる（おまかせ）。先生が、型をえらび直すこともできる。
// 日付はどれも目安。回の順番は、先生が生徒に合わせて入れかえてよい（画面にもそう書く）。合格・成績は約束しない。
// 試験の日にちは、ここに書かない（年度ごとに、大学入試センターの発表で確かめたものを、先生が入れる）。

import { addDays, daysBetween, type PlanRow } from "./course-plan";

export type KyotsuType = "jikkuri" | "hyojun" | "chokuzen";
export const KYOTSU_TYPE_KEYS = ["jikkuri", "hyojun", "chokuzen"] as const;
export const isKyotsuType = (v: unknown): v is KyotsuType => typeof v === "string" && (KYOTSU_TYPE_KEYS as readonly string[]).includes(v);

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const KYOTSU_TYPES: Record<KyotsuType, { name: string; who: string; order: number[] }> = {
  jikkuri: {
    name: "じっくり",
    who: "試験まで4か月以上ある人。受ける科目の土台を、ひととおり確かめます。",
    order: range(1, 23),
  },
  hyojun: {
    name: "標準",
    who: "試験まで2〜4か月の人。土台は、英語・数学・国語の5回にしぼります。",
    order: [...range(1, 9), ...range(14, 23)],
  },
  chokuzen: {
    name: "直前",
    who: "試験まで8週間を切っている人。解き直し・過去問・直前の確かめにしぼります。",
    order: [1, 2, 3, 4, 15, 16, 17, 19, 20, 21, 22, 23],
  },
};

/** 型を決めていないときの並び（じっくりと同じ） */
export const KYOTSU_DEFAULT_ORDER = KYOTSU_TYPES.jikkuri.order;

/** 共通テストのあとの回 */
const AFTER = new Set([22, 23]);

/** おまかせ：試験までの週の数で、型を決める（17週以上＝じっくり・8〜16週＝標準・8週未満＝直前） */
export function kyotsuAutoType(start: string, exam: string): KyotsuType {
  const weeks = Math.floor(daysBetween(start, exam) / 7);
  return weeks >= 17 ? "jikkuri" : weeks >= 8 ? "hyojun" : "chokuzen";
}

export interface KyotsuPlanInput {
  /** 進め方。null＝おまかせ（試験の日から決める） */
  type: KyotsuType | null;
  /** 数えはじめる日（計画を決めた日） */
  start: string;
  /** 共通テストの日（1日め） */
  exam: string | null;
}

/**
 * 回の並びと、回ごとの目安の日。
 *   試験の前の回 … きょう（計画を決めた日）から「試験の前の日」までに、同じ間隔でならべる。
 *   試験のあとの回 … 試験の日から、1週間ごと。
 * 試験の日が無ければ、並びだけ（目安の日は無い）。日付は、どれも目安。
 */
export function buildKyotsuPlan(input: KyotsuPlanInput): { type: KyotsuType | null; rows: PlanRow[] } {
  const { start, exam } = input;
  const type = input.type ?? (exam ? kyotsuAutoType(start, exam) : null);
  const order = type ? KYOTSU_TYPES[type].order : KYOTSU_DEFAULT_ORDER;
  const rows: PlanRow[] = order.map((no) => ({ no, phase: AFTER.has(no) ? "after" : "pre", due: null }));
  if (!exam) return { type, rows };
  const pre = rows.filter((r) => r.phase === "pre");
  const span = Math.max(0, daysBetween(start, exam) - 1);
  pre.forEach((r, i) => {
    r.due = addDays(start, Math.round(((i + 1) * span) / pre.length));
  });
  rows
    .filter((r) => r.phase === "after")
    .forEach((r, i) => {
      r.due = addDays(exam, 7 * (i + 1));
    });
  return { type, rows };
}

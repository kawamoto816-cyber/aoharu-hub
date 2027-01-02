// 公立高校対策コース：進め方の型と、入試の日からの逆算（2027-01-02）。
// 純粋な関数だけ（DB も画面もさわらない。サーバーとブラウザの両方で使う）。回の中身は lib/juku/koko-course.ts。
//
// 先生が入れるのは「入試（学力検査）の日」だけでよい。入れると、その生徒の回の並び（進め方の型）と、回ごとの目安の日が決まる。
// 進め方は、入試までの週の数から自動で決まる（おまかせ）。先生が、型をえらび直すこともできる。
// 日付はどれも目安。回の順番は、先生が生徒に合わせて入れかえてよい（画面にもそう書く）。合格・成績は約束しない。

import { addDays, daysBetween, type PlanRow } from "./course-plan";

export type KokoType = "jikkuri" | "hyojun" | "chokuzen";
export const KOKO_TYPE_KEYS = ["jikkuri", "hyojun", "chokuzen"] as const;
export const isKokoType = (v: unknown): v is KokoType => typeof v === "string" && (KOKO_TYPE_KEYS as readonly string[]).includes(v);

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const KOKO_TYPES: Record<KokoType, { name: string; who: string; order: number[] }> = {
  jikkuri: {
    name: "じっくり",
    who: "入試まで4か月以上ある人。5教科の土台を、ひととおり確かめます。",
    order: [...range(1, 20), 22, 23, 24],
  },
  hyojun: {
    name: "標準",
    who: "入試まで2〜4か月の人。土台は、前半の5回にしぼります。",
    order: [...range(1, 8), 14, 15, 16, 17, 18, 20, 22, 23, 24],
  },
  chokuzen: {
    name: "直前",
    who: "入試まで8週間を切っている人。解き直し・県の型・過去問にしぼります。",
    order: [1, 2, 3, 15, 16, 17, 18, 20, 22, 23, 24],
  },
};

/** 型を決めていないときの並び（じっくりと同じ。第21回は、必要な人だけが一覧から開く） */
export const KOKO_DEFAULT_ORDER = KOKO_TYPES.jikkuri.order;

/** 入試のあとの回 */
const AFTER = new Set([23, 24]);

/** おまかせ：入試までの週の数で、型を決める（17週以上＝じっくり・8〜16週＝標準・8週未満＝直前） */
export function kokoAutoType(start: string, exam: string): KokoType {
  const weeks = Math.floor(daysBetween(start, exam) / 7);
  return weeks >= 17 ? "jikkuri" : weeks >= 8 ? "hyojun" : "chokuzen";
}

export interface KokoPlanInput {
  /** 進め方。null＝おまかせ（入試の日から決める） */
  type: KokoType | null;
  /** 数えはじめる日（計画を決めた日） */
  start: string;
  /** 入試（学力検査）の日 */
  exam: string | null;
}

/**
 * 回の並びと、回ごとの目安の日。
 *   入試の前の回 … きょう（計画を決めた日）から「入試の前の日」までに、同じ間隔でならべる。
 *   入試のあとの回 … 入試の日から、1週間ごと。
 * 入試の日が無ければ、並びだけ（目安の日は無い）。日付は、どれも目安。
 */
export function buildKokoPlan(input: KokoPlanInput): { type: KokoType | null; rows: PlanRow[] } {
  const { start, exam } = input;
  const type = input.type ?? (exam ? kokoAutoType(start, exam) : null);
  const order = type ? KOKO_TYPES[type].order : KOKO_DEFAULT_ORDER;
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

/** 入試まで、あと何日（きょうが入試の日なら 0。過ぎていれば、マイナス） */
export const kokoDaysLeft = (today: string, exam: string) => daysBetween(today, exam);

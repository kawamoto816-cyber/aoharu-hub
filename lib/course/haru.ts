import type { CourseDay, CoursePlan, CourseStep } from "./types";

// 春のさかのぼりコース（2026-12-16 戦略キュー S34）。新しい学年の前に、前の学年の算数・数学と英語を14日で。
// 単元のえらび方（サーバー側：app/learn/haru/page.tsx）：新しい学年の単元の「前に必要な単元」（lib/sakanobori の needsOf）のうち、
// 前の学年のもの。教科書の順。計画（ここ）：14日。7日目と14日目は単元模試、ほかの12日に単元を割りふる。
export const HARU_DAYS = 14;

export interface HaruUnit {
  id: string;
  name: string;
  kyoka: string;
}

const DAY = 86_400_000;
const toNum = (d: string) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / DAY;
const toStr = (n: number) => new Date(n * DAY).toISOString().slice(0, 10);

/** 教科がまざるように、交互に並べる（それぞれの中は教科書の順のまま） */
export function interleave(units: HaruUnit[]): HaruUnit[] {
  const by = new Map<string, HaruUnit[]>();
  for (const u of units) by.set(u.kyoka, [...(by.get(u.kyoka) ?? []), u]);
  const lists = [...by.values()];
  const out: HaruUnit[] = [];
  for (let i = 0; out.length < units.length; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

export function haruPlan(units: HaruUnit[], start: string): CoursePlan | null {
  if (!units.length || !/^\d{4}-\d{2}-\d{2}$/.test(start)) return null;
  const order = interleave(units);
  const half = Math.ceil(order.length / 2);
  const parts = [order.slice(0, half), order.slice(half)];
  const s = toNum(start);
  const days: CourseDay[] = [];
  let heavy = false;
  parts.forEach((part, w) => {
    // 1週間＝6日の単元＋1日の模試
    const base = Math.floor(part.length / 6);
    const extra = part.length % 6;
    let k = 0;
    for (let i = 0; i < 6; i++) {
      const n = base + (i < extra ? 1 : 0);
      if (n >= 3) heavy = true;
      const steps: CourseStep[] = part.slice(k, k + n).map((u) => ({ kind: "unit", unit: u.id, name: u.name }));
      k += n;
      days.push({ date: toStr(s + w * 7 + i), day: w * 7 + i + 1, steps });
    }
    const moshiUnits = (w === 0 ? part : order).map((u) => u.id);
    days.push({ date: toStr(s + w * 7 + 6), day: w * 7 + 7, steps: part.length ? [{ kind: "moshi", units: moshiUnits }] : [] });
  });
  return { goal: "sakanobori", title: "春のさかのぼりコース", days: days.filter((d) => d.steps.length), heavy };
}

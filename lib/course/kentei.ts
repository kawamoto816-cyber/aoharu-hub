import type { CourseDay, CoursePlan, CourseStep } from "./types";
import type { KenteiLink } from "@/lib/kentei";

// 検定コース（2026-12-16 戦略キュー S33）。級のページ（/learn/kentei/<種類>/<級>）にある教材を、30日に割りふる。
// 決まり：毎日、教材を1つ（級のページの順にくり返す）。7・14・21・28日目は練習テストの日（テストのない級は教材の日）。
// 29日目はまちがえた所の見直し、30日目は練習テストの仕上げ。合格をうけあう言い方はしない。
export const KENTEI_DAYS = 30;
const TEST_DAYS = new Set([7, 14, 21, 28, 30]);

const DAY = 86_400_000;
const toNum = (d: string) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / DAY;
const toStr = (n: number) => new Date(n * DAY).toISOString().slice(0, 10);

export function kenteiPlan(links: KenteiLink[], testHref: string | null, start: string): CoursePlan | null {
  if (!links.length || !/^\d{4}-\d{2}-\d{2}$/.test(start)) return null;
  const s = toNum(start);
  const days: CourseDay[] = [];
  let k = 0;
  for (let d = 1; d <= KENTEI_DAYS; d++) {
    let steps: CourseStep[];
    if (testHref && TEST_DAYS.has(d)) steps = [{ kind: "test", href: testHref }];
    else if (d === KENTEI_DAYS - 1 && testHref) steps = [{ kind: "link", href: links[0].href, label: "これまでにまちがえた所を見直す", note: links[0].label }];
    else {
      const l = links[k++ % links.length];
      steps = [{ kind: "link", href: l.href, label: l.label, note: l.note }];
    }
    days.push({ date: toStr(s + d - 1), day: d, steps });
  }
  return { goal: "kentei", title: "検定コース", days, heavy: false };
}

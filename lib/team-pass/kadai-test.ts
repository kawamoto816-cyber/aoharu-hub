import { hashSeed } from "@/lib/moshi/rng";
import type { Daimon, Exam, Item } from "@/lib/moshi/types";
import { buildUnitRound, unitView } from "@/lib/moshi/unit";
import type { Kadai } from "./kadai";

// 画面で解く確認テスト（2026-12-28 じゅんさんの指示：点を、自動で集める）。サーバー側で使う（単元模試の全データを読む）。
// 先生が、課題の「できた」の基準に「確認テストを受ける」をえらぶと、えらんだ単元（1〜5つ）から1回分を組む。
//   ・1つの単元につき4問。その単元の単元模試の1回分から、自動で採点できる問題（えらぶ・数や式・語句・ならべかえ）を、前から順に取る。
//     自分で採点する記述の問題と、前の小問の答えを使う小問は、入れない（どの生徒さんの点も、同じ決まりで自動に出るように）。
//   ・1問5点（単元模試の配点は単元ごとにちがうので、そろえる）。1つの単元で20点、5つの単元なら100点満点。
//   ・問題は、課題ごとに決まる（課題のIDからシードを作る）。同じ課題なら、どの生徒さんにも、何回解いても、同じ問題が出る。
// 点は、解き終わったときに /api/juku/test へ届き、生徒さんごとの行（juku_scores:<userId> の tests）に入る（scores.ts）。

export const TEST_PER_UNIT = 4;
/** 1問の点（どの単元も同じ重さにする） */
export const TEST_POINTS = 5;

export interface KadaiTest {
  exam: Exam;
  daimon: Daimon[];
  /** 問題の数 */
  count: number;
  /** MoshiPlay に渡す、単元の情報 */
  units: Record<string, ReturnType<typeof unitView>>;
}

export const testSeed = (taskId: string) => hashSeed(`kadai:${taskId}`);

export function buildKadaiTest(task: Pick<Kadai, "id" | "units">): KadaiTest | null {
  const seed = testSeed(task.id);
  const daimon: Daimon[] = [];
  const used: string[] = [];
  let seconds = 0;
  for (const unit of task.units) {
    const round = buildUnitRound(unit, seed);
    if (!round) continue;
    let left = TEST_PER_UNIT;
    for (const d of round.daimon) {
      if (left <= 0) break;
      const kept: Item[] = [];
      for (const it of d.items) {
        if (kept.length >= left) break;
        if (it.answer.kind === "written" || it.dependsOn) continue;
        kept.push(it);
      }
      if (!kept.length) continue;
      left -= kept.length;
      seconds += (d.minutes * 60 * kept.length) / Math.max(1, d.items.length);
      daimon.push({ ...d, id: `kt:${d.id}`, items: kept.map((it, k) => ({ ...it, no: `(${k + 1})`, points: TEST_POINTS })), points: kept.length * TEST_POINTS, minutes: Math.max(1, Math.round((d.minutes * kept.length) / Math.max(1, d.items.length))) });
    }
    if (left < TEST_PER_UNIT) used.push(unit);
  }
  if (!daimon.length) return null;
  const units: KadaiTest["units"] = {};
  for (const u of new Set([...used, ...daimon.flatMap((d) => d.items.map((it) => it.unit).filter((x): x is string => !!x))])) units[u] = unitView(u);
  const names = used.map((u) => units[u]?.name ?? u);
  return {
    daimon,
    units,
    count: daimon.reduce((a, d) => a + d.items.length, 0),
    exam: {
      id: `kadai:${task.id}`,
      title: `確認テスト「${names.join("・")}」`,
      subject: daimon[0].subject,
      grade: daimon[0].grade,
      kind: "teiki",
      units: used,
      minutes: Math.max(5, Math.ceil(seconds / 60)),
      total: daimon.reduce((a, d) => a + d.points, 0),
      daimon: daimon.map((d) => d.id),
    },
  };
}

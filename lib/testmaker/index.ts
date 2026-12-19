import { GAKUNEN_GRADES, type GakunenGrade } from "@/lib/gakunen";
import { getLecture } from "@/lib/lecture";
import { testMakerHash } from "./build";

// 範囲テストメーカー（2026-12-20 第5便 L2）。/learn/test-maker/<学年>。小1〜小6・中1〜中3。
// 学校の範囲表のとおりに単元をえらぶと、その単元の「確認の問い」だけで確認テストができる。
// 問いは単元データの check（1単元に2〜4問）をそのまま使う。新しい問題や事実は足さない。
// 学年の分け方は、学年ごとの総復習（lib/gakunen）と同じ。中学の社会は3分野とも、どの学年にも出す。

export const TESTMAKER_HOME = "/learn/test-maker";
export const testMakerHref = (key: string) => `${TESTMAKER_HOME}/${key}`;
export const TESTMAKER_GRADES: GakunenGrade[] = GAKUNEN_GRADES;
export const getTestMakerGrade = (key: string) => TESTMAKER_GRADES.find((g) => g.key === key);

export interface TmQ {
  q: string;
  a: string;
  why: string;
}
export interface TmUnit {
  id: string;
  /** ふりがなつきの名前（小学生）か、ふつうの名前 */
  name: string;
  qs: TmQ[];
}
export interface TmSet {
  id: string;
  name: string;
  units: TmUnit[];
}

/** その学年の教科（セット）ごとの単元と、確認の問い。確認の問いがない単元は出さない */
export function testMakerSets(g: GakunenGrade): TmSet[] {
  return g.sets
    .map((s) => ({
      id: s.id,
      name: s.nameRuby ?? s.name,
      units: s.units.flatMap((u) => {
        const lec = getLecture(u.id);
        if (!lec || lec.check.length === 0) return [];
        return [{ id: u.id, name: lec.nameRuby ?? u.name, qs: lec.check.map((c) => ({ q: c.q, a: c.a, why: c.why })) }];
      }),
    }))
    .filter((s) => s.units.length > 0);
}

export const testMakerUnitCount = (g: GakunenGrade) => testMakerSets(g).reduce((a, s) => a + s.units.length, 0);
export const testMakerQCount = (g: GakunenGrade) => testMakerSets(g).reduce((a, s) => a + s.units.reduce((b, u) => b + u.qs.length, 0), 0);

/** 全学年を通した単元の数と問いの数（同じ単元が2つの学年に出るときは1回だけ数える） */
export function testMakerTotals(): { units: number; qs: number } {
  const seen = new Map<string, number>();
  for (const g of TESTMAKER_GRADES) for (const s of testMakerSets(g)) for (const u of s.units) seen.set(u.id, u.qs.length);
  let qs = 0;
  for (const n of seen.values()) qs += n;
  return { units: seen.size, qs };
}

const UNIT_HREF = new Map<string, string | null>();
/**
 * 単元ページから範囲テストメーカーへのリンク。
 * 1つの学年だけに入っている単元は、その学年のメーカーを、その単元をえらんだ状態（1単元3問）で開く。
 * 2つ以上の学年に出る単元（中学の社会、小3・4や小5・6の英語）は、入口のページへ。小1〜中3にない単元（高校など）は undefined。
 */
export function testMakerUnitHref(unitId: string): string | undefined {
  const hit = UNIT_HREF.get(unitId);
  if (hit !== undefined) return hit ?? undefined;
  const grades = TESTMAKER_GRADES.filter((g) => g.sets.some((s) => s.units.some((u) => u.id === unitId)));
  let href: string | null = null;
  if (grades.length > 1) href = TESTMAKER_HOME;
  else if (grades.length === 1) {
    const flat = testMakerSets(grades[0]).flatMap((s) => s.units);
    const i = flat.findIndex((u) => u.id === unitId);
    href = i < 0 ? TESTMAKER_HOME : `${testMakerHref(grades[0].key)}#${testMakerHash(flat.map((_u, k) => k === i), flat.length, 3, "r", 0)}`;
  }
  UNIT_HREF.set(unitId, href);
  return href ?? undefined;
}

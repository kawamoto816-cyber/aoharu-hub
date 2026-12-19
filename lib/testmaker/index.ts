import { GAKUNEN_GRADES, type GakunenGrade } from "@/lib/gakunen";
import { getLecture } from "@/lib/lecture";
import { MATOME_SETS, type MatomeSet } from "@/lib/matome/sets";
import { testMakerHash } from "./build";

// 範囲テストメーカー（2026-12-20 第5便 L2）。/learn/test-maker/<学年>。小1〜小6・中1〜中3。
// 高校は教科ごと（/learn/test-maker/ko-<教科>。2026-12-20 第5便 M4）。科目（数学Ⅰ・物理基礎など）が、小中の「教科」の位置に入る。
// 学校の範囲表のとおりに単元をえらぶと、その単元の「確認の問い」だけで確認テストができる。
// 問いは単元データの check（1単元に2〜4問）をそのまま使う。新しい問題や事実は足さない。
// 学年の分け方は、学年ごとの総復習（lib/gakunen）と同じ。中学の社会は3分野とも、どの学年にも出す。

export const TESTMAKER_HOME = "/learn/test-maker";
export const testMakerHref = (key: string) => `${TESTMAKER_HOME}/${key}`;
export const TESTMAKER_GRADES: GakunenGrade[] = GAKUNEN_GRADES;
export const getTestMakerGrade = (key: string) => TESTMAKER_GRADES.find((g) => g.key === key);

/** 高校の教科ごとのページ。sets は、その教科の科目（学年・科目ごとのまとめと同じ分け方） */
export interface TestMakerKo {
  key: string;
  /** 教科の名前（数学・地理歴史 など） */
  subject: string;
  /** ページの題や紙に出す名前（高校数学 など） */
  label: string;
  sets: MatomeSet[];
}
const KO_KEYS: [string, string][] = [
  ["kokugo", "ko-kokugo"],
  ["math", "ko-sugaku"],
  ["english", "ko-eigo"],
  ["science", "ko-rika"],
  ["geohist", "ko-chireki"],
  ["civics", "ko-komin"],
  ["info", "ko-joho"],
];
// 特別授業（吉田松陰と松下村塾）は、テスト範囲の教材ではないので入れない
const KO_SKIP = new Set(["ko-shoin"]);
export const TESTMAKER_KO: TestMakerKo[] = KO_KEYS.map(([subjectKey, key]) => {
  const sets = MATOME_SETS.filter((s) => s.level === "ko" && s.subjectKey === subjectKey && !KO_SKIP.has(s.id));
  const subject = sets[0]?.subject ?? "";
  return { key, subject, label: `高校${subject}`, sets };
}).filter((k) => k.sets.length > 0);
export const getTestMakerKo = (key: string) => TESTMAKER_KO.find((k) => k.key === key);
/** 範囲テストメーカーのページの key（小1〜中3 と、高校の教科） */
export const TESTMAKER_KEYS: string[] = [...TESTMAKER_GRADES.map((g) => g.key), ...TESTMAKER_KO.map((k) => k.key)];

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
export function testMakerSets(g: { sets: MatomeSet[] }): TmSet[] {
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

export const testMakerUnitCount = (g: { sets: MatomeSet[] }) => testMakerSets(g).reduce((a, s) => a + s.units.length, 0);
export const testMakerQCount = (g: { sets: MatomeSet[] }) => testMakerSets(g).reduce((a, s) => a + s.units.reduce((b, u) => b + u.qs.length, 0), 0);

/** 全学年を通した単元の数と問いの数（同じ単元が2つの学年に出るときは1回だけ数える） */
export function testMakerTotals(): { units: number; qs: number } {
  const seen = new Map<string, number>();
  for (const g of [...TESTMAKER_GRADES, ...TESTMAKER_KO]) for (const s of testMakerSets(g)) for (const u of s.units) seen.set(u.id, u.qs.length);
  let qs = 0;
  for (const n of seen.values()) qs += n;
  return { units: seen.size, qs };
}

const UNIT_HREF = new Map<string, string | null>();
/**
 * 単元ページから範囲テストメーカーへのリンク。
 * 1つの学年だけに入っている単元は、その学年のメーカーを、その単元をえらんだ状態（1単元3問）で開く。
 * 2つ以上の学年に出る単元（中学の社会、小3・4や小5・6の英語）は、入口のページへ。高校の単元は、その教科のページを、その単元をえらんだ状態で開く。
 * どのページにもない単元（中学の美術、特別授業など）は undefined。
 */
export function testMakerUnitHref(unitId: string): string | undefined {
  const hit = UNIT_HREF.get(unitId);
  if (hit !== undefined) return hit ?? undefined;
  const grades: { key: string; sets: MatomeSet[] }[] = [...TESTMAKER_GRADES, ...TESTMAKER_KO].filter((g) => g.sets.some((s) => s.units.some((u) => u.id === unitId)));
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

/**
 * そのセット（学年・科目）の単元をえらべる範囲テストメーカーのページ。
 * 1つの学年・教科だけに入っているセットはそのページ、中学の社会のように複数の学年に出るセットは入口、どこにもないセットは undefined。
 */
export function testMakerHrefOfSet(setId: string): string | undefined {
  const hits = [...TESTMAKER_GRADES, ...TESTMAKER_KO].filter((g) => g.sets.some((s) => s.id === setId));
  if (hits.length === 0) return undefined;
  return hits.length === 1 ? testMakerHref(hits[0].key) : TESTMAKER_HOME;
}

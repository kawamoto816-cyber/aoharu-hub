import { MATOME_SETS, type MatomeSet } from "@/lib/matome/sets";
import { teachPickOf } from "@/lib/oshieru/pick";
import type { FuyuGrade, FuyuSet } from "./fuyu";
import { tokiPlan, type TokiCourse, type TokiUnit } from "./toki";

// 冬期講習と学習計画メーカーで使う、学年・教科・コースの一覧（サーバー側だけで読む。単元の一覧が大きいため）。
// 範囲は「12月までに習う目安」。教科書や学校で順番がちがうので、画面には必ず「目安」と書き、えらび直せるようにする。

const toSet = (s: MatomeSet, label: string): FuyuSet => ({ id: s.id, label, name: s.name, units: s.units.map((u) => ({ id: u.id, name: u.name, ...(teachPickOf(u.id) ? {} : { noTeach: true }) })) });

function buildGrades(): FuyuGrade[] {
  const out: FuyuGrade[] = [];
  const sho = MATOME_SETS.filter((s) => s.level === "sho");
  for (let n = 1; n <= 6; n++) {
    const sets = sho.filter((s) => s.group === `小${n}` || (s.group.includes("小3・4") && (n === 3 || n === 4)) || (s.group.includes("小5・6") && (n === 5 || n === 6)));
    if (sets.length) out.push({ key: `e${n}`, label: `小${n}`, byGrade: true, sets: sets.map((s) => toSet(s, s.subject)) });
  }
  const chu = MATOME_SETS.filter((s) => s.level === "chu" && s.subjectKey !== "bijutsu");
  for (let n = 1; n <= 3; n++) {
    const sets = chu.filter((s) => s.group === `中${n}` || s.subjectKey === "shakai");
    if (sets.length) out.push({ key: `j${n}`, label: `中${n}`, byGrade: true, sets: sets.map((s) => toSet(s, s.group === `中${n}` ? s.subject : s.name.replace(/^中学/, ""))) });
  }
  const ko = MATOME_SETS.filter((s) => s.level === "ko");
  if (ko.length) out.push({ key: "h", label: "高校", byGrade: false, sets: ko.map((s) => toSet(s, s.name)) });
  return out;
}
export const FUYU_GRADES: FuyuGrade[] = buildGrades();

/** 学年ごとの範囲の目安 [どこから, どこまで]。書いていない教科は、はじめから4分の3まで */
const RANGE: Record<string, Record<string, [number, number]>> = {
  e3: { "sho34-eigo": [0, 5] },
  e4: { "sho34-eigo": [5, 10] },
  e5: { "sho5-sansu": [0, 13], "sho56-eigo": [0, 6] },
  e6: { "sho56-eigo": [7, 14] },
  j1: { "chu1-sugaku": [0, 5], "chu-shakai-chiri": [0, 7], "chu-shakai-rekishi": [0, 5] },
  j2: { "chu2-sugaku": [0, 4], "chu-shakai-chiri": [9, 15], "chu-shakai-rekishi": [6, 11] },
  j3: { "chu3-sugaku": [0, 6], "chu-shakai-rekishi": [14, 17], "chu-shakai-komin": [0, 10] },
};
export const rangeOf = (g: FuyuGrade, s: FuyuSet): [number, number] => RANGE[g.key]?.[s.id] ?? [0, g.byGrade ? Math.ceil(s.units.length * 0.75) : s.units.length];

function course(g: FuyuGrade, key: string, name: string, ids: string[], recent = false, last?: number): TokiCourse {
  const from: Record<string, number> = {};
  const upto: Record<string, number> = {};
  const units: TokiUnit[] = [];
  for (const id of ids) {
    const s = g.sets.find((x) => x.id === id);
    if (!s) throw new Error(`toki: ${g.key} に ${id} がない`);
    const [a, b] = rangeOf(g, s);
    // 5教科は量が多いので、2学期に習う目安のところ（範囲の後ろ半分くらい）だけにする
    const f = recent ? Math.max(a, a === 0 ? Math.round(s.units.length / 3) : a) : a;
    // last：残り3日コース。範囲のさいごの last 単元だけ（いちばん最近習ったところ）
    const f2 = last ? Math.max(a, b - last) : f >= b ? a : f;
    from[id] = f2;
    upto[id] = b;
    units.push(...s.units.slice(f2, b).map((u) => ({ ...u, kyoka: s.label })));
  }
  const plan = tokiPlan(units, "2026-01-01", last ? 3 : undefined);
  const c = plan.filter((d) => d.steps[0].kind !== "test").map((d) => d.steps.length);
  const lo = Math.min(...c);
  const hi = Math.max(...c);
  return { key, name, grade: g.key, sets: ids, from, upto, units: units.length, perDay: lo === hi ? `${lo}` : `${lo}〜${hi}`, days: plan.map((d) => d.steps.map((s) => s.id)), ...(last ? { len: 3 as const } : {}) };
}

export interface TokiGrade {
  /** URL（sho5・chu2・ko） */
  key: string;
  label: string;
  /** 小学5年生・中学2年生・高校生 */
  long: string;
  kids: boolean;
  fuyu: FuyuGrade;
  courses: TokiCourse[];
  /** ページに時間割の例を出すコース */
  sample: TokiCourse;
  /** 残り3日コース（いちばん最近の単元だけ） */
  short: TokiCourse[];
}

function buildToki(): TokiGrade[] {
  return FUYU_GRADES.map((g) => {
    const lv = g.key[0];
    const n = g.key.slice(1);
    let courses: TokiCourse[];
    if (lv === "e") {
      const [k, s] = [`sho${n}-kokugo`, `sho${n}-sansu`];
      courses = [course(g, "sansu", "算数コース", [s]), course(g, "2", "国語・算数コース", [k, s])];
      if (+n >= 3) courses.push(course(g, "5", "5教科コース", [k, s, `sho${n}-rika`, `sho${n}-shakai`, +n <= 4 ? "sho34-eigo" : "sho56-eigo"], true));
    } else if (lv === "j") {
      const p = `chu${n}`;
      const sha = n === "3" ? ["chu-shakai-rekishi", "chu-shakai-komin"] : ["chu-shakai-chiri", "chu-shakai-rekishi"];
      courses = [
        course(g, "sugaku", "数学コース", [`${p}-sugaku`]),
        course(g, "eigo", "英語コース", [`${p}-eigo`]),
        course(g, "2", "数学・英語コース", [`${p}-sugaku`, `${p}-eigo`]),
        course(g, "5", "5教科コース", [`${p}-kokugo`, `${p}-sugaku`, `${p}-eigo`, `${p}-rika`, ...sha], true),
      ];
    } else {
      courses = [
        course(g, "bunpo", "英文法コース", ["ko-eigo-bunpo"]),
        course(g, "su1a", "数学Ⅰ・Aコース", ["ko-sugaku-1", "ko-sugaku-a"]),
        course(g, "su2b", "数学Ⅱ・Bコース", ["ko-sugaku-2", "ko-sugaku-b"]),
        course(g, "gengo", "言語文化（古文・漢文）コース", ["ko-gengo-bunka"]),
        course(g, "rika", "化学基礎・生物基礎コース", ["ko-kagaku-kiso", "ko-seibutsu-kiso"]),
        course(g, "chireki", "地理総合・歴史総合コース", ["ko-chiri-sogo", "ko-rekishi-sogo"]),
      ];
    }
    return {
      key: lv === "e" ? `sho${n}` : lv === "j" ? `chu${n}` : "ko",
      label: g.label,
      long: lv === "e" ? `小学${n}年生` : lv === "j" ? `中学${n}年生` : "高校生",
      kids: lv === "e",
      fuyu: g,
      courses,
      sample: courses.find((c) => c.key === "2") ?? courses[0],
      short: courses
        .filter((c) => lv !== "h" || c.sets.length)
        .map((c) => course(g, `${c.key}-3`, c.name.replace("コース", "（3日）"), c.sets, false, c.sets.length === 1 ? 4 : c.sets.length === 2 ? 2 : 1)),
    };
  });
}
export const TOKI_GRADES: TokiGrade[] = buildToki();
export const getToki = (key: string) => TOKI_GRADES.find((g) => g.key === key);
export const tokiKeyOf = (fuyuKey: string) => (fuyuKey[0] === "e" ? `sho${fuyuKey.slice(1)}` : fuyuKey[0] === "j" ? `chu${fuyuKey.slice(1)}` : "ko");

/** コースの単元（教科の名前つき） */
export function courseUnits(g: FuyuGrade, c: Pick<TokiCourse, "sets" | "from" | "upto">): TokiUnit[] {
  return c.sets.flatMap((id) => {
    const s = g.sets.find((x) => x.id === id);
    return s ? s.units.slice(c.from[id], c.upto[id]).map((u) => ({ ...u, kyoka: s.label })) : [];
  });
}

/** 単元ページ・プリントのページから冬期講習へつなぐための、単元 → 学年・教科（2026-12-25） */
export interface TokiOfUnit {
  /** sho5・chu2・ko */
  key: string;
  label: string;
  kids: boolean;
  kyoka: string;
  /** この単元を1日目にして、その場で始める時間割（この単元の教科だけ） */
  start: { grade: string; sets: string[]; from: Record<string, number>; upto: Record<string, number>; first: string; days: string[][] };
  /** 宿題セットのコース（この教科が入っているもの。なければ出さない） */
  shukudai?: string;
}
// 学年をまたぐ教科（中学の社会、小学校の英語）は、範囲の目安（RANGE）が書いてある学年だけを見る
const SHARED = /^(chu-shakai-|sho34-|sho56-)/;
const OF_UNIT = new Map<string, TokiOfUnit | null>();
export function tokiOfUnit(unit: string): TokiOfUnit | null {
  if (OF_UNIT.has(unit)) return OF_UNIT.get(unit)!;
  let best: { g: TokiGrade; s: FuyuSet; d: number } | null = null;
  for (const g of TOKI_GRADES)
    for (const s of g.fuyu.sets) {
      const i = s.units.findIndex((u) => u.id === unit);
      if (i < 0 || (SHARED.test(s.id) && !RANGE[g.fuyu.key]?.[s.id])) continue;
      const [a, b] = rangeOf(g.fuyu, s);
      const d = i < a ? a - i : i >= b ? i - b + 1 : 0;
      if (!best || d < best.d) best = { g, s, d };
    }
  let out: TokiOfUnit | null = null;
  if (best) {
    const { g, s } = best;
    const [a, b] = rangeOf(g.fuyu, s);
    const range = s.units.slice(a, b).map((u) => ({ ...u, kyoka: s.label }));
    const me = s.units.find((u) => u.id === unit)!;
    const units = range.some((u) => u.id === unit) ? range : [{ ...me, kyoka: s.label }, ...range];
    const c = [...g.courses].sort((x, y) => x.sets.length - y.sets.length).find((x) => x.sets.includes(s.id));
    out = {
      key: g.key,
      label: g.label,
      kids: g.kids,
      kyoka: s.label,
      start: { grade: g.fuyu.key, sets: [s.id], from: { [s.id]: a }, upto: { [s.id]: b }, first: unit, days: tokiPlan(units, "2026-01-01", undefined, unit).map((d) => d.steps.map((x) => x.id)) },
      ...(c ? { shukudai: c.key } : {}),
    };
  }
  OF_UNIT.set(unit, out);
  return out;
}

/** 範囲をじかに指定して、14日のコースを作る（学年末テスト対策 lib/course/matsu.ts が使う） */
export function rangeCourse(g: FuyuGrade, key: string, name: string, ranges: Record<string, [number, number]>, kind?: "matsu"): TokiCourse | null {
  const ids = Object.keys(ranges).filter((id) => g.sets.some((s) => s.id === id) && ranges[id][1] > ranges[id][0]);
  if (!ids.length) return null;
  const from = Object.fromEntries(ids.map((id) => [id, ranges[id][0]]));
  const upto = Object.fromEntries(ids.map((id) => [id, ranges[id][1]]));
  const units = courseUnits(g, { sets: ids, from, upto });
  if (!units.length) return null;
  const plan = tokiPlan(units, "2026-01-01");
  const c = plan.filter((d) => d.steps[0].kind !== "test").map((d) => d.steps.length);
  const [lo, hi] = [Math.min(...c), Math.max(...c)];
  return { key, name, grade: g.key, sets: ids, from, upto, units: units.length, perDay: lo === hi ? `${lo}` : `${lo}〜${hi}`, days: plan.map((d) => d.steps.map((x) => x.id)), ...(kind ? { kind } : {}) };
}

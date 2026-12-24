import type { TokiCourse } from "./toki";
import { rangeCourse, rangeOf, TOKI_GRADES, type TokiGrade } from "./tokiGrades";

// 学年末テスト対策（2026-12-25）。/learn/gakunenmatsu。冬期講習の型（14日の時間割・スタンプ・たしかめテスト）を、学年末に使う。
// サーバー側だけで読む。範囲は目安：
//   「3学期の単元」＝冬期講習の範囲（12月までに習う目安）のあと。学年で分かれている教科だけ（中学の社会・小学校の英語は、学年の境目を決められないので入れない）。
//   「1年ぶん」＝その教科の、その学年の全単元。
// 学校や教科書で順番も時期もちがうので、画面には必ず「目安」と書き、えらび直せるようにする。点数や成績の約束はしない。
export const MATSU_HOME = "/learn/gakunenmatsu";
export const matsuHref = (key: string) => `${MATSU_HOME}/${key}`;
export const matsuPrintHref = (key: string) => `${MATSU_HOME}/${key}/print`;
export const MATSU_KEYS = ["sho1", "sho2", "sho3", "sho4", "sho5", "sho6", "chu1", "chu2"] as const;

export interface MatsuGrade {
  g: TokiGrade;
  courses: TokiCourse[];
  /** 時間割の例・プリントセットに使うコース */
  sample: TokiCourse;
}

const SHARED = /^(chu-shakai-|sho34-|sho56-)/;

function build(g: TokiGrade): MatsuGrade | null {
  const own = g.fuyu.sets.filter((s) => !SHARED.test(s.id));
  const n = g.key.slice(3);
  const chu = g.key.startsWith("chu");
  const id = (k: string) => `${chu ? "chu" : "sho"}${n}-${k}`;
  const full = (ids: string[]) => Object.fromEntries(ids.flatMap((x) => own.filter((s) => s.id === x).map((s) => [s.id, [0, s.units.length] as [number, number]])));
  const term3 = Object.fromEntries(own.map((s) => [s.id, [rangeOf(g.fuyu, s)[1], s.units.length] as [number, number]]));
  const math = chu ? "sugaku" : "sansu";
  const list = [
    rangeCourse(g.fuyu, "3", "3学期の単元コース", term3, "matsu"),
    rangeCourse(g.fuyu, math, `${chu ? "数学" : "算数"} 1年ぶんコース`, full([id(math)]), "matsu"),
    chu ? rangeCourse(g.fuyu, "eigo", "英語 1年ぶんコース", full([id("eigo")]), "matsu") : rangeCourse(g.fuyu, "kokugo", "国語 1年ぶんコース", full([id("kokugo")]), "matsu"),
    chu ? rangeCourse(g.fuyu, "rika", "理科 1年ぶんコース", full([id("rika")]), "matsu") : null,
  ].filter((c): c is TokiCourse => c !== null);
  return list.length ? { g, courses: list, sample: list[0] } : null;
}

export const MATSU_GRADES: MatsuGrade[] = TOKI_GRADES.filter((g) => (MATSU_KEYS as readonly string[]).includes(g.key)).flatMap((g) => build(g) ?? []);
export const getMatsu = (key: string) => MATSU_GRADES.find((m) => m.g.key === key);

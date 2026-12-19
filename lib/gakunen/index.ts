import { JIGAKU_GRADES, type JigakuGrade } from "@/lib/jigaku";
import { getLecture } from "@/lib/lecture";
import type { MatomeSet } from "@/lib/matome/sets";

// 学年ごとの総復習（2026-12-20 第5便 K1）。/learn/gakunen/<学年>。小1〜小6・中1〜中3。
// その学年のセット（lib/jigaku と同じ分け方）を1か所に集める。中身は単元データの並べかえだけで、新しい事実は足さない。
// 中学の社会は分野ごと（地理・歴史・公民）なので、どの学年にも出す（学校によって習う学年がちがうため）。

export type GakunenGrade = JigakuGrade;
export const GAKUNEN_GRADES: GakunenGrade[] = JIGAKU_GRADES;
export const getGakunen = (key: string) => GAKUNEN_GRADES.find((g) => g.key === key);
export const gakunenHref = (key: string) => `/learn/gakunen/${key}`;
export const gakunenTestHref = (key: string) => `/learn/gakunen/${key}/test`;
export const GAKUNEN_HOME = "/learn/gakunen";
/** 題名に使う名前（小学5年生・中学2年生） */
export const gakunenName = (g: GakunenGrade) => (g.kids ? `小学${g.n}年生` : `中学${g.n}年生`);
/** 「全教科」か「5教科」か */
export const gakunenScope = (g: GakunenGrade) => (g.kids ? "全教科" : "5教科");
export const gakunenUnits = (g: GakunenGrade) => g.sets.reduce((a, s) => a + s.units.length, 0);

/** そのセットが、1つの学年だけに入っているとき、その学年（中学の社会のように複数の学年に出るセットは undefined） */
export function gakunenOfSet(setId: string): GakunenGrade | undefined {
  const hit = GAKUNEN_GRADES.filter((g) => g.sets.some((s) => s.id === setId));
  return hit.length === 1 ? hit[0] : undefined;
}

export interface GakunenQ {
  unit: string;
  unitName: string;
  q: string;
  a: string;
  why: string;
}

/** 1教科あたりの問いの数 */
export const GAKUNEN_PER = 5;

/**
 * 学年まとめテスト：セット（教科）ごとに、単元を前から後ろまでまんべんなく拾って per 問ずつ出す。
 * 問いは単元データの確認の問い（check）の1問目。単元の数が per より少ないときは、2問目・3問目を足す。毎回同じ並びになる（乱数は使わない）。
 */
export function gakunenTest(g: GakunenGrade, per: number = GAKUNEN_PER): { set: MatomeSet; items: GakunenQ[] }[] {
  return g.sets
    .map((set) => {
      const units = set.units
        .map((u) => ({ u, lec: getLecture(u.id) }))
        .filter((x) => x.lec && x.lec.check.length > 0);
      const items: GakunenQ[] = [];
      const used = new Set<string>();
      const add = (ui: number, ci: number) => {
        const x = units[ui];
        const c = x?.lec?.check[ci];
        const key = `${ui}:${ci}`;
        if (!x || !c || used.has(key)) return;
        used.add(key);
        items.push({ unit: x.u.id, unitName: x.lec!.nameRuby ?? x.u.name, q: c.q, a: c.a, why: c.why });
      };
      if (units.length >= per) {
        for (let i = 0; i < per; i++) add(Math.round((i * (units.length - 1)) / (per - 1)), 0);
      } else {
        for (let ci = 0; ci < 3 && items.length < per; ci++) for (let ui = 0; ui < units.length && items.length < per; ui++) add(ui, ci);
      }
      return { set, items };
    })
    .filter((b) => b.items.length > 0);
}
export const gakunenTestCount = (g: GakunenGrade) => gakunenTest(g).reduce((a, b) => a + b.items.length, 0);

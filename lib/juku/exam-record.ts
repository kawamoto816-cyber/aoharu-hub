// 試験の日から逆算するコース（公立高校対策コース・共通テスト対策コース）の名簿に出す、「模試の点」と「単元模試の記録」（2027-01-02）。
// もとになるのは、前から先生用ダッシュボードに届いている得点（lib/team-pass/scores.ts の juku_scores:<userId>）だけ。
//   新しく集めるものは無い（模試の題・日付・得点・満点と、単元模試の回数・得点率）。答えの中身・大問ごとの点は、届いていない。
// ここは、純粋な関数だけ（DB はさわらない）。コースごとの科目・単元は、lib/juku/exam-kit.ts が渡す。
// 決まり：
//   ・点を、ほかの生徒とくらべない（出すのは、その生徒の点の動きだけ。順位・平均は出さない）。
//   ・アプリの模試の点は、本番の点や合格の目安と同じではない（名簿の注に書く）。
//   ・「6割」は、課題の「できた」の基準（単元模試で6割以上。lib/team-pass/kadai.ts の m60）と同じにする。

import type { ExamScore, MoshiScore } from "@/lib/team-pass/scores";

/** 単元模試で「できた」とみる得点率（課題の基準 m60 と同じ） */
export const UNIT_OK_PCT = 60;

export interface MockSubjectDef {
  key: string;
  name: string;
}

export interface MockTry {
  /** 解いた時刻（ISO） */
  at: string;
  score: number;
  total: number;
  /** 県の型で解いたとき、その都道府県の名前（公立高校だけ） */
  pref?: string;
}

export interface MockSubject extends MockSubjectDef {
  /** 解いた順（古い → 新しい） */
  tries: MockTry[];
}

/** コースごとの、模試の題の読み方（題 → 科目の名前と、県の型の都道府県） */
export type MockTitleReader = (title: string) => { name: string; pref?: string } | null;

/** 公立高校入試型の題：「公立高校入試型　数学」「東京都の公立高校入試型　数学」 */
export const readKokoTitle: MockTitleReader = (title) => {
  const m = /^(?:(.+)の)?公立高校入試型[\s　]+(.+)$/.exec(title);
  return m ? { name: m[2], ...(m[1] ? { pref: m[1] } : {}) } : null;
};

/** 共通テスト型の題：「共通テスト型　国語型」 */
export const readKyotsuTitle: MockTitleReader = (title) => {
  const m = /^共通テスト型[\s　]+(.+)型$/.exec(title);
  return m ? { name: m[1] } : null;
};

/**
 * 届いている模試の記録を、コースの科目ごとに、解いた順にならべる。
 * 解いていない科目は入れない。並びは、コースの科目の順。ほかの模試（大学別型など）は入れない。
 */
export function mockScores(subjects: readonly MockSubjectDef[], read: MockTitleReader, exams: readonly ExamScore[]): MockSubject[] {
  const byName = new Map(subjects.map((s) => [s.name, s]));
  const tries = new Map<string, MockTry[]>();
  for (const e of exams) {
    const r = read(e.title);
    const s = r ? byName.get(r.name) : undefined;
    if (!r || !s || !(e.total > 0) || !e.at) continue;
    const list = tries.get(s.key) ?? [];
    list.push({ at: e.at, score: e.score, total: e.total, ...(r.pref ? { pref: r.pref } : {}) });
    tries.set(s.key, list);
  }
  return subjects.filter((s) => tries.has(s.key)).map((s) => ({ ...s, tries: (tries.get(s.key) ?? []).sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0)) }));
}

/** いちばん新しい1回 */
export const lastTry = (s: MockSubject): MockTry => s.tries[s.tries.length - 1];

/** 1つ前の回からの、点の動き（満点が同じときだけ。1回しか無いとき・満点がちがうときは null） */
export function diffOf(s: MockSubject): number | null {
  if (s.tries.length < 2) return null;
  const a = s.tries[s.tries.length - 2];
  const b = s.tries[s.tries.length - 1];
  return a.total === b.total ? b.score - a.score : null;
}

/** 科目が全部そろっているときだけ、いちばん新しい点の合計（公立高校の「5教科の合計」に使う）。そろっていなければ null */
export function totalOf(subjects: readonly MockSubjectDef[], scores: readonly MockSubject[]): { score: number; total: number } | null {
  if (!subjects.length || scores.length !== subjects.length) return null;
  return scores.reduce((t, s) => ({ score: t.score + lastTry(s).score, total: t.total + lastTry(s).total }), { score: 0, total: 0 });
}

export interface CourseUnit {
  id: string;
  name: string;
  /** 単元のページ */
  href: string;
}

export interface UnitMark extends CourseUnit {
  /** 単元模試を解いた回数 */
  c: number;
  /** 最高の得点率 */
  best: number;
  /** 最後の得点率 */
  last: number;
  /** 最後に解いた時刻（ISO） */
  at: string;
}

export interface UnitMarks {
  /** 単元模試を1回でも解いた単元の数 */
  tried: number;
  /** 最高が6割以上（新しい順） */
  over: UnitMark[];
  /** 最高が6割にとどかない（低い順） */
  under: UnitMark[];
}

/** 単元の一覧のうち、単元模試を解いた単元を、「6割以上」と「6割にとどかない」に分ける（同じ単元は、1回だけ数える） */
export function unitMarks(units: readonly CourseUnit[], moshi: Readonly<Record<string, MoshiScore>>): UnitMarks {
  const seen = new Set<string>();
  const over: UnitMark[] = [];
  const under: UnitMark[] = [];
  for (const u of units) {
    const m = moshi[u.id];
    if (seen.has(u.id) || !m || !(m.c > 0)) continue;
    seen.add(u.id);
    const x: UnitMark = { ...u, c: m.c, best: m.best, last: m.last, at: m.at };
    (m.best >= UNIT_OK_PCT ? over : under).push(x);
  }
  over.sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));
  under.sort((a, b) => a.best - b.best || (a.at < b.at ? 1 : -1));
  return { tried: over.length + under.length, over, under };
}

/** 日本時間の「月/日」（ISO の時刻から） */
export const mdOf = (iso: string): string => {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return "";
  const d = new Date(t + 9 * 3600_000);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`;
};

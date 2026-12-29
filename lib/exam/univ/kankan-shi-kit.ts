import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";
import { steps, type D, type Four } from "./kankan-eigo-kit";

// 関関同立の日本史・世界史の追加の問題 (2026-12-29) を書くための道具。
// 1つの文章に問いを多めに作っておき、大学の型に合う数と形だけを出す。
//   [[a:語]]    空欄。出すときは【ア】【イ】…、出さないときは語にもどす。同志社・立命館型は「書く」、関西・関西学院型は「えらぶ」になる
//   <<u:文>>    下線部。出すときだけ ①{{文}} にする

const KANA = ["ア", "イ", "ウ", "エ", "オ", "カ"];
const MARU = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨"];
const sec = (d: D) => (d === 1 ? 40 : d === 2 ? 50 : 70);
type Three = [string, string, string];
interface Item { id: string; make: (no: string, write: boolean) => Question }

const meta = (id: string, d: D, unit: string, point: string, st: string[], seconds = sec(d)) => ({ id, type: "B" as const, difficulty: d, points: 3, seconds, skill: d === 3 ? "思考・判断・表現" : "知識・技能", unit, point, steps: steps(st) });
const four = (options: Four, why: Four) => ({ kind: "choice", options, correct: 0, why: why.map((w, i) => (i === 0 ? `正しい。${w}` : `誤り。${w}`)) });

/** 空欄の語。what は「人物の名」など。書く型では accept、えらぶ型では accept[0] と bad の3つ */
export const T = (id: string, d: D, unit: string, what: string, accept: string[], bad: Three, whyOk: string, whyBad: Three, point: string, ...st: string[]): Item => ({
  id,
  make: (no, write) => {
    const kanji = accept.every((x) => /^[\u4e00-\u9fff々]+$/.test(x));
    return write
      ? ({ ...meta(id, d, unit, point, st, 40), skill: "知識・技能", prompt: `空欄${no}に入る${what}を${kanji ? "漢字で" : ""}答えよ。`, answer: { kind: "term", accept, script: kanji ? "kanji" : "any" } } as Question)
      : ({ ...meta(id, d, unit, point, st), prompt: `空欄${no}に入る${what}として正しいものを選べ。`, answer: four([accept[0], ...bad], [whyOk, ...whyBad]) } as Question);
  },
});
/** 4択。§ は下線部の番号 */
export const C = (id: string, d: D, unit: string, prompt: string, options: Four, why: Four, point: string, ...st: string[]): Item => ({
  id, make: (no) => ({ ...meta(id, d, unit, point, st), prompt: prompt.replace("§", no), answer: four(options, why) }) as Question,
});
/** 2文の正誤 */
export const X = (id: string, d: D, unit: string, lead: string, x: string, y: string, ok: [boolean, boolean], why: [string, string], point: string, ...st: string[]): Item => ({
  id,
  make: (no) => {
    const correct = (ok[0] ? 0 : 2) + (ok[1] ? 0 : 1);
    const options = ["X 正　Y 正", "X 正　Y 誤", "X 誤　Y 正", "X 誤　Y 誤"];
    return {
      ...meta(id, d, unit, point, st, 80), keepOrder: true, skill: "思考・判断・表現",
      prompt: `${lead.replace("§", no)}について述べた次の文X・Yの正誤の組合せとして正しいものを選べ。\nX　${x}\nY　${y}`,
      answer: { kind: "choice", options, correct, why: options.map((_, i) => `${i === correct ? "正しい組合せ。" : `誤り。X は${ok[0] ? "正" : "誤"}、Y は${ok[1] ? "正" : "誤"}。`}X: ${why[0]} Y: ${why[1]}`) },
    } as Question;
  },
});
/** 年代の古い順。items は出す順、years は [表示, 並べかえ用の年] */
export const N = (id: string, d: D, unit: string, lead: string, items: Three, years: Three, order: [number, number, number], point: string, ...st: string[]): Item => ({
  id,
  make: (no) => {
    const R = ["Ⅰ", "Ⅱ", "Ⅲ"];
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    const options = perms.map((p) => p.map((k) => R[k]).join("→"));
    const correct = perms.findIndex((p) => p.join() === order.join());
    const right = order.map((k) => `${R[k]}（${years[k]}）`).join("→");
    return {
      ...meta(id, d, unit, point, st, 70), keepOrder: true, skill: "思考・判断・表現",
      prompt: `${lead.replace("§", no)}次のⅠ〜Ⅲを年代の古い順に正しく並べたものを選べ。\n${items.map((x, i) => `${R[i]}　${x}`).join("\n")}`,
      answer: { kind: "choice", options, correct, why: options.map((_, i) => (i === correct ? `正しい。${right}。` : `誤り。正しくは ${right}。`)) },
    } as Question;
  },
});

export interface Shi { id: string; unit: string; title: string; body: string; items: Item[]; uses: { univ: string; n: number; skip?: string[]; ask?: string[] }[] }
const LEAD = "次の文章・史料を読み、空欄・下線部などに関する問いに答えよ。";

export function shiPool(sets: Shi[], univ: string): ExamPoolSection[] {
  const write = /^(doshisha|ritsumei|gakushuin|chuo|rikkyo)/.test(univ);
  return sets.flatMap((s) => s.uses.filter((x) => x.univ === univ).map((x) => {
    const use = x.ask ? x.ask.map((k) => { const it = s.items.find((q) => q.id === k); if (!it) throw new Error(`${s.id}: ${k} がない`); return it; }) : s.items.filter((q) => !(x.skip ?? []).includes(q.id));
    const on = new Set(use.map((q) => q.id));
    const no: Record<string, string> = {};
    let k = 0;
    let m = 0;
    const body = s.body
      .replace(/\[\[(\w+):([^\]]*)\]\]/g, (_, id: string, w: string) => (on.has(id) ? `【${(no[id] = KANA[k++])}】` : w))
      .replace(/<<(\w+):([\s\S]*?)>>/g, (_, id: string, w: string) => (on.has(id) ? `${(no[id] = MARU[m++])}{{${w}}}` : w));
    return {
      unit: s.unit, tag: `${univ}:${x.n}`,
      section: {
        id: `${univ}-x-${s.id}`, title: s.title, lead: LEAD, style: "reading", examOnly: true, pick: use.length,
        material: [{ kind: "passage", lang: "ja", body }],
        questions: use.map((q) => {
          const r = q.make(no[q.id] ?? "", write) as Question & { prompt: string };
          if (/^t/.test(q.id) && !no[q.id]) throw new Error(`${s.id}: 本文に ${q.id} がない`);
          if (/§|下線部に|下線部が/.test(r.prompt) || (/下線部/.test(r.prompt) && !no[q.id])) throw new Error(`${s.id}: ${q.id} の下線部がない`);
          return { ...r, id: `${univ}-${s.id}-${q.id}` } as Question;
        }),
      },
    } as ExamPoolSection;
  }));
}

/** 学習院・MARCH の日本史・世界史に、同じ文章の題を足す（大学 → 大問ごとの題の id） */
const TASU: Record<string, string[][]> = {
  "gakushuin-nihonshi": [["ritsuryo", "genko", "ikki"], ["genroku", "tenpo", "kasei", "kaikoku"], ["kenpo", "nisshin", "jugonen"]],
  "aoyama-nihonshi": [["insei", "ritsuryo", "ikki"], ["kasei", "genroku", "kaikoku"], ["nisshin", "dokuritsu", "kenpo"]],
  "chuo-nihonshi": [["dokuritsu", "jugonen"], ["ritsuryo", "insei"], ["genko", "ikki"], ["genroku", "tenpo"], ["kenpo", "nisshin"]],
  "rikkyo-nihonshi": [["ikki", "genroku"], ["kaikoku", "jugonen"]],
  "gakushuin-sekaishi": [["kan", "frank", "iran", "mongol"], ["osman", "renais", "minshin2", "gin"], ["sangyo", "indo", "kyoko", "usa20"]],
  "aoyama-sekaishi": [["kan", "mongol", "minshin2"], ["frank", "renais"], ["sangyo", "indo", "bismarck"]],
  "chuo-sekaishi": [["usa20", "indo"], ["iran", "frank"], ["mongol", "osman"], ["bismarck", "kyoko"]],
  "rikkyo-sekaishi": [["mongol", "frank"], ["sangyo", "kyoko"]],
};
export const shiTasu = (sets: Shi[], univ: string) => shiPool((TASU[univ] ?? []).flatMap((ids, i) => ids.map((id) => {
  const s = sets.find((x) => x.id === id);
  if (!s) throw new Error(`${univ}: ${id} がない`);
  return { ...s, uses: [{ univ, n: i + 1 }] };
})), univ);

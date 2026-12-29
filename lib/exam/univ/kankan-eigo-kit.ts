import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";

// 関関同立の英語の追加の問題 (2026-12-29) を書くための道具。
// 1つの英文に、空所・下線部・内容の問いを多めに作っておき、大学の型に合う組み合わせだけを出す（同じ英文でも、大学ごとに問いがちがう）。
//   [[b1:word]]       空所。その大学で b1 を出すときは ( 1 ) に、出さないときは word にもどす
//   <<u1:text>>       下線部。u1 を出すときだけ ①{{text}} にする
//   <<w:日本語||英語>> 和文英訳。w を出すときだけ日本語にする

export type Four = [string, string, string, string];
export type D = 1 | 2 | 3;
export const CHO = "h-eng-skill-chobun";
export const V2000 = "h-eng-vocab-2000";
export const JUKU = "h-eng-vocab-jukugo";
export const KAIWA = "h-eng-vocab-kaiwa";
export const WABUN = "h-eng-skill-wabun";
export const G = (s: string) => `h-eng-gram-${s}`;
const MARU = ["①", "②", "③", "④", "⑤"];

/** 「題|文」の並び */
export const steps = (xs: string[]) => xs.map((x) => { const i = x.indexOf("|"); return { title: x.slice(0, i), body: x.slice(i + 1) }; });

/** 4択。選択肢・理由は先頭が正解。§ は下線部や空所の番号に置きかわる */
export function c4(id: string, d: D, unit: string, seconds: number, prompt: string, options: Four, why: Four, point: string, ...st: string[]): Question {
  const read = /^[cu]/.test(id) && unit === CHO;
  return {
    id, type: "B", difficulty: d, points: 5, seconds,
    skill: read ? "思考・判断・表現" : "知識・技能",
    unit, prompt,
    answer: { kind: "choice", options, correct: 0, why: why.map((w, i) => (i === 0 ? `正しい。${w}` : `誤り。${w}`)) },
    point, steps: steps(st),
  } as Question;
}
export const b = (id: string, d: D, unit: string, options: Four, why: Four, point: string, ...st: string[]) => c4(id, d, unit, 45, "空所（　§　）に入る最も適切なものを選べ。", options, why, point, ...st);
export const u = (id: string, d: D, word: string, options: Four, why: Four, point: string, ...st: string[]) => c4(id, d, V2000, 50, `下線部§ ${word} の意味に最も近いものを選べ。`, options, why, point, ...st);
export const c = (id: string, d: D, prompt: string, options: Four, why: Four, point: string, ...st: string[]) => c4(id, d, CHO, 80, prompt, options, why, point, ...st);

export interface Use { univ: string; n: number; ask: string[]; lead: string; unit?: string; pick?: number }
export interface Text { id: string; title: string; ptitle: string; body: string; qs: Question[]; uses: Use[] }

/** 英文を、大学の型の大問にする */
export function build(t: Text): { univ: string; entry: ExamPoolSection }[] {
  return t.uses.map(({ univ, n, ask, lead, unit = CHO, pick }) => {
    const on = new Set(ask);
    const no: Record<string, string> = {};
    let bi = 0;
    let ui = 0;
    const body = t.body
      .replace(/\[\[(b\d+):([^\]]*)\]\]/g, (_, k: string, w: string) => (on.has(k) ? `( ${(no[k] = String(++bi))} )` : w))
      .replace(/<<(u\d+|w):([\s\S]*?)>>/g, (_, k: string, w: string) => {
        const [jp, eng] = w.split("||");
        if (!on.has(k)) return eng ?? jp;
        return `${(no[k] = MARU[ui++])}{{${jp}}}`;
      });
    const questions = ask.map((k) => {
      const q = t.qs.find((x) => x.id === k);
      if (!q) throw new Error(`${t.id}: ${k} がない`);
      if (/^[buw]/.test(k) && !no[k]) throw new Error(`${t.id}: 本文に ${k} がない`);
      return { ...q, id: `${univ}-${t.id}-${k}`, prompt: (q as { prompt: string }).prompt.replace("§", no[k] ?? "") } as Question;
    });
    return {
      univ,
      entry: {
        unit,
        tag: `${univ}:${n}`,
        section: { id: `${univ}-x-${t.id}`, title: t.title, lead, style: "reading", examOnly: true, pick: pick ?? questions.length, material: [{ kind: "passage", lang: "en", title: t.ptitle, body }], questions },
      } as ExamPoolSection,
    };
  });
}
export const pickUniv = (texts: Text[], univ: string) => texts.flatMap(build).filter((x) => x.univ === univ).map((x) => x.entry);

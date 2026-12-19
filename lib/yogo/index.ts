import { noRuby } from "@/components/lecture/Rich";
import { getLecture } from "@/lib/lecture";
import { MATOME_SETS, type MatomeSet } from "@/lib/matome/sets";
import { splitSentences } from "@/lib/worksheet/cloze";

// 用語集（2026-12-19 流入づくり 第2便 G2）。/learn/yogo/<set>。
// 単元の本文（body・reading）から、「〜を{{◯◯}}といいます／という／とよびます」の形の文だけを取り出す。
// 「◯◯とは」の説明は、その文そのもの（新しい文は作らない）。定義の形になっていない重要語は入れない。

export interface YogoTerm {
  /** 用語（ルビ《》つきのまま） */
  term: string;
  /** ルビを外した用語（並べかえ・見出し用） */
  plain: string;
  /** 説明：もとの文（{{ }} は外す。ルビは残る）。前の文がないと分からない文は、前の文もつける */
  text: string;
  unit: string;
  unitName: string;
}

const DEF = /^(?:[（(][^）)]{1,20}[）)])?(?:といいます|といい、|という(?!意味|こと|の|より|わけ|と|よう|点|考え|ふう|気持|順)|といって|とよびます|とよび、|と呼びます|と呼び、|とよばれます|と呼ばれます|とよばれ、|と呼ばれ、)/;
const LEAD = /^(これ|それ|この|その|こう|そう|ここ|そこ|こちら|そちら)/;
const unmark = (s: string) => s.replace(/\{\{(.+?)\}\}/g, "$1");

function termsOfUnit(unit: string, unitName: string): YogoTerm[] {
  const lec = getLecture(unit);
  if (!lec) return [];
  const out: YogoTerm[] = [];
  const seen = new Set<string>();
  const texts = lec.sections.flatMap((s) => [s.body, ...(s.reading ?? [])]);
  for (const t of texts) {
    let prev = "";
    for (const sentence of splitSentences(t)) {
      for (const m of sentence.matchAll(/\{\{(.+?)\}\}/g)) {
        const after = sentence.slice(m.index + m[0].length);
        if (!DEF.test(after)) continue;
        const term = m[1].trim();
        const plain = noRuby(term).replace(/\s+/g, "");
        const len = [...plain].length;
        if (len < 2 || len > 14 || seen.has(plain)) continue;
        // 用語が文のはじめにあって、前に説明がない文（「{{◯◯}}といいます。」だけ）は入れない
        const before = noRuby(unmark(sentence.slice(0, m.index))).replace(/\s+/g, "");
        if (before.length < 6) continue;
        const needsLead = LEAD.test(before);
        // 前の文がないと分からない文は、前の文が短いときだけ、前の文をつけて入れる
        if (needsLead && (!prev || [...prev].length > 90)) continue;
        const lead = needsLead ? prev : "";
        seen.add(plain);
        out.push({ term, plain, text: lead + unmark(sentence), unit, unitName });
      }
      prev = unmark(sentence);
    }
  }
  return out;
}

const cache = new Map<string, YogoTerm[]>();
/** そのセット（学年・科目）の用語。単元の順 → 単元の中の順 */
export function yogoOf(set: MatomeSet): YogoTerm[] {
  let v = cache.get(set.id);
  if (!v) {
    const seen = new Set<string>();
    v = set.units.flatMap((u) => termsOfUnit(u.id, u.name)).filter((t) => (seen.has(t.plain) ? false : (seen.add(t.plain), true)));
    cache.set(set.id, v);
  }
  return v;
}

/** 用語集を出すセット（用語が5つ以上あるもの） */
export const YOGO_MIN = 5;
export const yogoSets = () => MATOME_SETS.filter((s) => yogoOf(s).length >= YOGO_MIN);
export const yogoHref = (id: string) => `/learn/yogo/${id}`;

import { getLecture } from "@/lib/lecture";
import type { MatomeSet } from "@/lib/matome/sets";
import { yogoOf, type YogoTerm } from "./index";

// 用語の暗記カード（2026-12-20 第5便 L4）。/learn/yogo/<set>/cards。
// 用語集（lib/yogo）の文をそのまま使い、用語のところを「（　　　）」にした文を表、用語を裏にする。新しい説明は書かない。

export const YOGO_BLANK = "（　　　）";
export const yogoCardsHref = (id: string) => `/learn/yogo/${id}/cards`;

export interface YogoCard {
  /** 用語（ルビ《》つきのまま） */
  term: string;
  plain: string;
  /** もとの文（用語が入っている） */
  text: string;
  /** 用語のところを（　　　）にした文 */
  cloze: string;
  unit: string;
  /** 単元の名前（小学生はルビつき） */
  unitName: string;
}

/** 《》（ふりがな）の中はさわらずに、外にある word を（　　　）にかえる */
function blankOutside(s: string, word: string): string {
  if (!word) return s;
  return s
    .split(/(《[^》]*》)/)
    .map((part) => (part.startsWith("《") ? part : part.split(word).join(YOGO_BLANK)))
    .join("");
}

/** 用語のところを（　　　）にした文。ふりがなつきの形と、ふりがななしの形の両方をかくす */
export function yogoCloze(t: Pick<YogoTerm, "term" | "plain" | "text">): string {
  let s = t.text.split(t.term).join(YOGO_BLANK);
  if (t.plain !== t.term) s = blankOutside(s, t.plain);
  // （　　　）のすぐあとに、かくした用語のふりがなだけが残ることはない（用語ごと置きかえているため）
  return s;
}

const cache = new Map<string, YogoCard[]>();
export function yogoCards(set: MatomeSet): YogoCard[] {
  let v = cache.get(set.id);
  if (!v) {
    v = yogoOf(set).map((t) => ({ term: t.term, plain: t.plain, text: t.text, cloze: yogoCloze(t), unit: t.unit, unitName: getLecture(t.unit)?.nameRuby ?? t.unitName }));
    cache.set(set.id, v);
  }
  return v;
}

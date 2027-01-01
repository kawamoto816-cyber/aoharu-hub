import type { ExamPoolSection } from "../pool/types";
import type { Question } from "@/lib/moshi/types";
import { G, pickUniv, type Text } from "./kankan-eigo-kit";
import { READ } from "./kankan-eigo-read";
import { GRAM_KWANSEI, GRAM_RITSUMEI, SEIJO_KWANSEI, TALK } from "./kankan-eigo-talk";
import { CHUKEN_READ, CHUKEN_TALK } from "./chuken-eigo-read";
import { C_GRAM, C_SEIJO } from "./chuken-eigo-gram";
import { HARD } from "./soukei-eigo-read";
import { TASU_GRAM, TASU_READ, TASU_SEIJO, TASU_TALK } from "./eigo-tasu-2027";
import { BUN, kokugoPool, type Bun } from "./kankan-kokugo-tasu";
import { CHUKEN_BUN } from "./chuken-kokugo-bun";
import { CHUKEN_BUN_2 } from "./chuken-kokugo-bun-2";

// MARCH の英語・国語に足す題 (2026-12-29)。ほかの型のために書き下ろした文章を、大問の問いの数に合わせて使う。
// 大問ごとに [文章の id, 問いの id（空白区切り）]。英語の b＝空所・u＝下線部・c＝内容。
// 2027-01-02：6回のうちに同じ題がもう一度出る大問に、新しい書き下ろしの題（eigo-tasu-2027.ts の stone・paper・plants）を足した（各行の最後）。

const KW = "h-eng-vocab-kaiwa";
const LR = "次の英文を読み、問いに答えよ。";
const LT = "次の対話文を読み、空所に入る最も適切なものを選べ。";
const TEXTS = [...READ, ...HARD, ...CHUKEN_READ, ...TASU_READ];
const TALKS = [...TALK, ...CHUKEN_TALK, ...TASU_TALK];
const EIGO: Record<string, [number, "read" | "talk", string, string][]> = {
  meiji: [[1, "read", "queue", "u1 u2 u3 c1 c2 c3 c4 c5"], [1, "read", "dord", "u1 u2 c1 c2 c3 c4 c5 c6"], [2, "read", "moss", "u1 u2 u3 c1 c2 c3 c4 c5"], [2, "read", "seeds", "u1 u2 c1 c2 c3 c4 c5 c6"], [3, "talk", "interview", "6"], [3, "talk", "cook", "6"], [1, "read", "stone", "u1 u2 u3 c1 c2 c3 c4 c5"], [2, "read", "paper", "u1 u2 u3 c1 c2 c3 c4 c5"], [3, "talk", "plants", "6"]],
  aoyama: [[1, "read", "free", "u1 u2 u3 c1 c2 c3 c4 c5"], [1, "read", "light", "u1 u2 c1 c2 c3 c4 c5 c6"], [2, "read", "stranger", "b1 b2 b3 b4 c1 c2 c3 c5"], [2, "read", "queue", "b1 b2 b4 b6 c1 c2 c3 c4"], [4, "talk", "roommate", "6"], [4, "talk", "lost", "6"], [1, "read", "stone", "u1 u2 u3 c1 c2 c3 c4 c5"], [2, "read", "paper", "b1 b2 b3 b4 c1 c2 c5 c7"], [4, "talk", "plants", "6"]],
  rikkyo: [[1, "read", "bitter", "u1 u2 c1 c2 c3 c4 c5"], [1, "read", "measure", "c1 c2 c3 c4 c5 c6 c7"], [4, "talk", "interview", "5"], [4, "talk", "lost", "5"], [1, "read", "stone", "u1 u2 c1 c2 c3 c4 c5"], [4, "talk", "plants", "5"]],
  hosei: [[1, "talk", "cook", "6"], [1, "talk", "clinic", "6"], [4, "read", "flood", "u1 c1 c2 c3 c4 c5 c6 c7"], [4, "read", "free", "b1 b2 b3 b4 u1 u2 c2 c3"], [5, "read", "sleepbird", "b1 b2 b3 u1 c1 c2 c3 c4"], [5, "read", "moss", "u1 u2 u3 c1 c2 c3 c4 c5"], [4, "read", "stone", "b1 b2 b3 b4 u1 u2 c2 c3"], [1, "talk", "plants", "6"], [5, "read", "paper", "b1 b2 b3 u1 c1 c3 c5 c6"]],
  chuo: [[7, "read", "queue", "b1 b2 b3 b4 b5 b6"], [7, "read", "moss", "b1 b2 b3 b4 b5 b6"], [8, "read", "seeds", "u1 u2 u3 c1 c3 c4 c6"], [8, "read", "restore", "c1 c2 c3 c4 c5 c6 c7"], [8, "read", "stone", "u1 u2 u3 c1 c3 c4 c6"], [7, "read", "paper", "b1 b2 b3 b4 b5 b6"]],
};
const qs = (xs: ExamPoolSection[]) => xs.flatMap((x) => x.section.questions as Question[]);
const GK = qs(GRAM_KWANSEI);
const GR = qs(GRAM_RITSUMEI.slice(0, 2));
const SE = qs(SEIJO_KWANSEI);
const ASK = "次の各問いに答えよ。";
const ORD = "次の日本文に合うように、語句を並べかえて英文を完成させよ。";
/** 文法・整序：[大問の番号, 題, 問い, 1つの大きさ, 指示, 単元] */
const DRILL: Record<string, [number, string, Question[], number, string, string][]> = {
  meiji: [[4, "文法・語法", [...GK, ...TASU_GRAM.slice(0, 10)], 10, ASK, G("domeishi")]],
  aoyama: [[3, "文法・語法", C_GRAM.slice(0, 20), 10, ASK, G("domeishi")]],
  hosei: [[2, "文法・語彙", [...GR, ...C_GRAM.slice(20)], 10, ASK, G("domeishi")], [3, "語句整序", [...SE, ...TASU_SEIJO.slice(0, 5)], 5, ORD, G("bunkei")]],
  chuo: [[4, "整序英作文", C_SEIJO, 4, ORD, G("bunkei")], [5, "文法・語法", C_GRAM.slice(9, 24), 5, ASK, G("domeishi")]],
};

export function marchEigo(slug: string): ExamPoolSection[] {
  const key = `${slug}-eigo`;
  const texts: Text[] = (EIGO[slug] ?? []).map(([n, kind, id, ask]) => {
    const t = (kind === "talk" ? TALKS : TEXTS).find((x) => x.id === id);
    if (!t) throw new Error(`${key}: ${id} がない`);
    return { ...t, uses: [{ univ: key, n, lead: kind === "talk" ? LT : LR, ...(kind === "talk" ? { unit: KW } : {}), ask: kind === "talk" ? Array.from({ length: Number(ask) }, (_, i) => `b${i + 1}`) : ask.split(" ") }] };
  });
  const drill = (DRILL[slug] ?? []).flatMap(([n, title, xs, size, lead, unit]) => Array.from({ length: Math.floor(xs.length / size) }, (_, i) => ({
    unit, tag: `${key}:${n}`,
    section: { id: `${key}-t${n}-${i + 1}`, title: `${title}（追加${i + 1}）`, lead, style: "mix", examOnly: true, questions: xs.slice(i * size, i * size + size).map((q, j) => ({ ...q, id: `${key}-t${n}-${i + 1}-${j + 1}` })) },
  }) as ExamPoolSection));
  return [...pickUniv(texts, key), ...drill];
}

const KOKUGO: Record<string, [number, string, number][]> = {
  meiji: [[1, "jisho", 9], [1, "rule", 9], [2, "kage", 8], [2, "mado", 8], [3, "toru", 8], [3, "hakama", 8]],
  aoyama: [[1, "mado", 9], [1, "wasure", 9], [2, "rule", 9], [2, "machi", 9]],
  rikkyo: [[1, "kage", 8], [1, "jisho", 8], [2, "kasa", 7], [2, "bus", 7], [3, "uokai", 7], [3, "ryoshu", 7]],
  chuo: [[1, "rule", 8], [1, "kage", 8], [2, "mado", 7], [2, "wasure", 7], [3, "hakama", 6], [3, "toru", 6], [2, "keshigomu", 7]],
  hosei: [[1, "jisho", 8], [1, "mado", 8], [2, "kage", 7], [2, "machi", 7], [3, "uokai", 6], [3, "ryoshu", 6], [2, "namae", 7]],
};
/** 明治・中央・法政の型は、範囲が「現代の国語・言語文化」なので、論理国語・古典探究の単元を、同じ内容の必修の単元に読みかえる */
const HISSHU: Record<string, string> = { "h-jpn-ronri-hyoron": "h-jpn-gen-ronri", "h-jpn-ronri-kozo": "h-jpn-gen-ronri", "h-jpn-koten-keigo": "h-jpn-bunka-kobun-dokkai", "h-jpn-koten-joshiki": "h-jpn-bunka-kobun-dokkai", "h-jpn-koten-waka": "h-jpn-bunka-kobun-dokkai" };

export function marchKokugo(slug: string): ExamPoolSection[] {
  const key = `${slug}-kokugo`;
  const narrow = ["meiji", "chuo", "hosei"].includes(slug);
  const to = (u?: string) => (narrow && u && HISSHU[u] ? HISSHU[u] : u);
  const list: Bun[] = (KOKUGO[slug] ?? []).map(([n, id, size]) => {
    const b = [...BUN, ...CHUKEN_BUN, ...CHUKEN_BUN_2].find((x) => x.id === id);
    if (!b) throw new Error(`${key}: ${id} がない`);
    const xs = b.qs.filter((q) => q.id !== "w");
    // むずかしい問いを残す（多いときは、やさしい問いから外す）
    const drop = new Set([...xs].sort((p, q) => Number(p.difficulty) - Number(q.difficulty)).slice(0, Math.max(0, xs.length - size)).map((q) => q.id));
    return { ...b, unit: to(b.unit)!, qs: b.qs.map((q) => ({ ...q, unit: to(q.unit) })) as Bun["qs"], uses: [{ univ: key, n, ask: xs.filter((q) => !drop.has(q.id)).map((q) => q.id) }] };
  });
  return kokugoPool(key, list);
}

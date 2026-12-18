import { noRuby } from "@/components/lecture/Rich";
import type { Lecture } from "@/lib/lecture/types";

// 穴うめワークシート（2026-12-19 流入づくり F3）の穴うめを、単元データから作る。
// もとになるのは、各節の本文（body）と教科書がわりの説明（reading）の {{ }}（重要語）だけ。新しい文は作らない。
// 決まり：1つの文に穴は1つ。長すぎる語は穴にしない。同じ文の中にもう一度出てくる語は穴にしない（答えが見えてしまうため）。
// 同じ単元なら、いつ作っても同じ穴になる（乱数は使わない）。

export interface ClozeItem {
  /** 1 からの番号 */
  no: number;
  /** 穴の前の文（{{ }} は外してある。ルビ《》は残る） */
  before: string;
  /** 穴の後の文 */
  after: string;
  /** 答え（ルビ《》つきのまま） */
  answer: string;
  /** 何番めの節から取ったか（0 から） */
  section: number;
}

/** 穴にする語の長さ（ルビを外した文字数）の上限 */
const MAX_TERM = 12;
/** 1枚に出す穴の数の上限 */
export const CLOZE_MAX = 8;
/** 本文だけでこの数に足りないとき、説明（reading）からも取る */
const WANT = 6;

const OPEN = "「『（(";
const CLOSE = "」』）)";

/** 「。」で文に分ける。かっこ・かぎかっこ・{{ }} の中の「。」では切らない。 */
export function splitSentences(text: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let inMark = false;
  let cur = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    cur += ch;
    if (text.startsWith("{{", i)) inMark = true;
    else if (text.startsWith("}}", i)) inMark = false;
    if (OPEN.includes(ch)) depth++;
    else if (CLOSE.includes(ch)) depth = Math.max(0, depth - 1);
    else if (ch === "。" && depth === 0 && !inMark) {
      out.push(cur);
      cur = "";
    }
  }
  if (cur.trim()) out.push(cur);
  return out.map((s) => s.trim()).filter(Boolean);
}

const unmark = (s: string) => s.replace(/\{\{(.+?)\}\}/g, "$1");
const flat = (s: string) => noRuby(unmark(s)).replace(/\s+/g, "");

interface Cand {
  before: string;
  after: string;
  answer: string;
  score: number;
  /** 「これが…」「その…」のように、前の文がないと分かりにくい文 */
  needsLead: boolean;
}

/** 前の文を受けて始まる文（こそあど・「もう1つは」など） */
const LEAD = /^(これ|それ|この|その|こう|そう|ここ|そこ|もう[1１一]つ|もう[1１一]方)/;

/** 1つの文から、穴にする語を1つ選ぶ。選べないときは undefined。 */
function pickInSentence(sentence: string): Cand | undefined {
  const re = /\{\{(.+?)\}\}/g;
  const needsLead = LEAD.test(flat(sentence));
  let best: Cand | undefined;
  for (const m of sentence.matchAll(re)) {
    const term = m[1];
    const bare = noRuby(term).trim();
    const len = [...bare.replace(/\s+/g, "")].length;
    if (len < 1 || len > MAX_TERM) continue;
    // 記号だけ（例「＝」「→」）は穴にしない
    if (!/[\p{L}\p{N}]/u.test(bare)) continue;
    const rawBefore = sentence.slice(0, m.index);
    const rawAfter = sentence.slice(m.index + m[0].length);
    // 同じ文の中にもう一度出てくる語は、答えが見えてしまうので穴にしない
    const key = bare.replace(/\s+/g, "");
    if (flat(rawBefore).includes(key) || flat(rawAfter).includes(key)) continue;
    // ルビの「漢字《かんじ》」が {{ }} の境目をまたぐ形は穴にしない（穴の後ろが《で始まる）
    if (rawAfter.startsWith("《")) continue;
    // 文が短すぎて手がかりがないとき（例「答えは（　）です。」）：数や式だけの答えは穴にしない。ことばなら、前の文をつけて出す。
    const japanese = /[\u3040-\u30FF\u3400-\u9FFF]/.test(bare);
    const thin = flat(rawBefore).length + flat(rawAfter).length < 8;
    if (thin && !japanese) continue;
    const lead = needsLead || thin;
    let score = 0;
    if (/^(といい|という|とい[っわ]|とよ|と呼|です|である|だ。)/.test(rawAfter)) score += 3;
    if (len >= 2 && len <= 8) score += 2;
    else score += 1;
    // 数字や式だけの語より、ことばを先に
    if (japanese) score += 1;
    // 前の文がないと分かりにくい文は、あと回し
    if (lead) score -= 2;
    const cand: Cand = { before: unmark(rawBefore), after: unmark(rawAfter), answer: term.trim(), score, needsLead: lead };
    if (!best || cand.score > best.score) best = cand;
  }
  return best;
}

/** 単元から穴うめの問い（多くて CLOZE_MAX 個）を作る。 */
export function buildCloze(lec: Lecture, max: number = CLOZE_MAX): ClozeItem[] {
  type Row = Cand & { section: number; order: number; prev?: string };
  const collect = (texts: (string | undefined)[][], base: number): Row[][] =>
    texts.map((list, si) => {
      const rows: Row[] = [];
      let order = base;
      for (const t of list) {
        if (!t) continue;
        let prev: string | undefined;
        for (const s of splitSentences(t)) {
          order++;
          const c = pickInSentence(s);
          if (c) rows.push({ ...c, section: si, order, prev });
          prev = unmark(s);
        }
        order++; // 段落が変わったら、前の文とはつなげない
      }
      return rows;
    });

  const choose = (perSection: Row[][], taken: Row[], seen: Set<string>) => {
    // 節ごとに、点の高い文から。節を順番に回って1つずつ取る（どの節からも出るように）
    const queues = perSection.map((rows) => [...rows].sort((a, b) => b.score - a.score || a.order - b.order));
    let moved = true;
    while (taken.length < max && moved) {
      moved = false;
      for (const q of queues) {
        if (taken.length >= max) break;
        while (q.length) {
          const r = q.shift()!;
          const key = flat(r.answer);
          if (seen.has(key)) continue;
          seen.add(key);
          taken.push(r);
          moved = true;
          break;
        }
      }
    }
  };

  const taken: Row[] = [];
  const seen = new Set<string>();
  choose(collect(lec.sections.map((s) => [s.body]), 0), taken, seen);
  if (taken.length < Math.min(WANT, max)) {
    // 本文だけでは少ないとき：説明（reading）からも取る。本文の文と同じ答えは seen で外れる。
    const extra: Row[] = [];
    choose(collect(lec.sections.map((s) => s.reading ?? []), 1000), extra, seen);
    for (const r of extra) {
      if (taken.length >= Math.min(WANT, max)) break;
      taken.push(r);
    }
  }
  taken.sort((a, b) => a.section - b.section || a.order - b.order);
  const answers = taken.map((r) => flat(r.answer));
  return taken.map((r, i) => {
    // 「これが（　）です。」のような文は、すぐ前の文が紙にないときだけ、前の文をつけて出す。
    // 前の文に、この紙のどれかの答えが入っているときはつけない（答えが見えてしまうため）。
    const prevOnSheet = taken.some((o) => o.section === r.section && o.order === r.order - 1);
    const lead = r.needsLead && r.prev && !prevOnSheet && !answers.some((a) => flat(r.prev!).includes(a)) ? r.prev : "";
    return { no: i + 1, before: lead + r.before, after: r.after, answer: r.answer, section: r.section };
  });
}

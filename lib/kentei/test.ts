import { ALL_KANJI, GRADES as KANJI_GRADES, gradeOf } from "@/lib/kanji";
import type { KanjiEntry } from "@/lib/kanji/types";
import { CHU_WORDS } from "@/lib/chutango";
import type { ChuWord } from "@/lib/chutango/types";
import { STAGES } from "@/lib/eitango/stages";
import { STAGE_DATA } from "@/lib/eitango/data";
import type { KenteiLevel } from "./index";
import { DRILL_SETS, drillUnitName } from "@/lib/drill";

// 検定の級ごとの練習テスト（4択・20問）。問題はこのサイトの教材データから毎回組み立てる。過去問は使わない。
// 漢字：その級で新しく範囲に入る字を中心に「読み」と「書き（文の中の同じ読みの字）」。
// 英語：級の目安に合わせた単語で「意味」「英語にする」「文の空所」。

export interface TestQ {
  /** 問題の種類（表示用：読み・書き・意味 など） */
  kind: string;
  /** 指示文 */
  lead: string;
  /** 問題の本文（【 】は強調） */
  body: string;
  choices: string[];
  answer: number;
  /** 答えのあとに見せる説明 */
  explain: string;
  /** まちがえたときに戻る先 */
  back?: { href: string; label: string };
}

export interface KenteiTestSet {
  title: string;
  qs: TestQ[];
}

// ---- 乱数（シードつき。同じシードなら同じ問題） ----
export function rng(seed: number) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
type R = () => number;
const shuffle = <T,>(r: R, xs: T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pick = <T,>(r: R, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];

/** 正解と、まちがいの選択肢から4択を作る */
function choices(r: R, right: string, wrong: string[]): { choices: string[]; answer: number } | null {
  const ws = [...new Set(wrong.filter((w) => w && w !== right))];
  if (ws.length < 3) return null;
  const cs = shuffle(r, [right, ...shuffle(r, ws).slice(0, 3)]);
  return { choices: cs, answer: cs.indexOf(right) };
}

// ================= 漢字 =================
const isKanji = (c: string) => /[一-鿿々]/.test(c);
const kata2hira = (s: string) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
/** 文字列の漢字が、すべて小学1〜g年の配当漢字か */
const withinGrade = (s: string, g: number) => [...s].every((c) => !isKanji(c) || (gradeOf(c) >= 1 && gradeOf(c) <= g) || c === "々");

const ALL_WORDS = new Set(ALL_KANJI.flatMap((e) => e.words.map((w) => w.w)));

interface KW {
  e: KanjiEntry;
  w: string;
  y: string;
}

function kanjiWords(list: KanjiEntry[], g: number): KW[] {
  return list.flatMap((e) => e.words.filter((x) => x.w.includes(e.k) && [...x.w].some(isKanji) && withinGrade(x.w, g)).map((x) => ({ e, w: x.w, y: x.y })));
}

/** 漢字の練習テスト：読み10問・書き10問（その級で新しく入る字を7割） */
export function kanjiTest(l: KenteiLevel, seed: number): KenteiTestSet {
  const g = l.kanjiUpTo ?? 1;
  const r = rng(seed);
  const newList = KANJI_GRADES.find((x) => x.g === g)?.list ?? [];
  const oldList = KANJI_GRADES.filter((x) => x.g < g).flatMap((x) => x.list);
  const poolAll = [...newList, ...oldList];
  const kids = g <= 3;
  const wordsAll = kanjiWords(poolAll, g);
  const backOf = (k: string) => {
    const kg = gradeOf(k);
    return { href: `/learn/kanji/${kg}`, label: kids ? `${kg}年生の かん字を 見なおす` : `${kg}年生の漢字の一覧で見直す` };
  };

  // 読み
  const yomi: TestQ[] = [];
  const usedK = new Set<string>();
  const order = (n: number) => [...shuffle(r, newList).slice(0, Math.round(n * 0.7) + 6), ...shuffle(r, oldList).slice(0, n)];
  for (const e of order(10)) {
    if (yomi.length >= 10) break;
    if (usedK.has(e.k)) continue;
    const ws = kanjiWords([e], g);
    if (!ws.length) continue;
    const x = pick(r, ws);
    const len = [...x.y].length;
    const wrong = shuffle(r, wordsAll.filter((o) => o.y !== x.y && o.w !== x.w && Math.abs([...o.y].length - len) <= 1 && o.y[0] === x.y[0]).map((o) => o.y));
    const wrong2 = shuffle(r, wordsAll.filter((o) => o.y !== x.y && o.w !== x.w && Math.abs([...o.y].length - len) <= 1).map((o) => o.y));
    const c = choices(r, x.y, [...wrong.slice(0, 2), ...wrong2]);
    if (!c) continue;
    usedK.add(e.k);
    yomi.push({
      kind: kids ? "よみ" : "読み",
      lead: kids ? "ことばの よみを えらびましょう。" : "言葉の読みを選びましょう。",
      body: `【${x.w}】`,
      ...c,
      explain: `${x.w}（${x.y}）。「${e.k}」の読み：${[...e.on, ...e.kun].join("・") || "—"}`,
      back: backOf(e.k),
    });
  }

  // 書き：文の中の言葉を、同じ読みの字とまちがえないように選ぶ
  const kaki: TestQ[] = [];
  for (const e of order(14)) {
    if (kaki.length >= 10) break;
    if (usedK.has(e.k)) continue;
    const ons = e.on.map(kata2hira);
    // 例文の漢字が級の範囲内なら、文の中で問う。そうでなければ言葉だけで問う
    const inSentence = !!e.ex && withinGrade(e.ex, g);
    const ws = kanjiWords([e], g).filter((x) => (!inSentence || e.ex.includes(x.w)) && ons.some((o) => x.y.includes(o)));
    if (!ws.length) continue;
    const x = pick(r, ws);
    const fakes = ALL_KANJI.filter((o) => gradeOf(o.k) <= Math.min(6, g + 2))
      .filter((o) => o.k !== e.k && o.on.some((on) => e.on.includes(on)))
      .map((o) => x.w.replace(e.k, o.k))
      .filter((f) => f !== x.w && !ALL_WORDS.has(f));
    const c = choices(r, x.w, fakes);
    if (!c) continue;
    usedK.add(e.k);
    kaki.push({
      kind: kids ? "かき" : "書き",
      lead: kids ? "【 】の ところを かん字で 書くと、どれですか。" : "【 】の部分を漢字で書くと、どれですか。",
      body: inSentence ? e.ex.replace(x.w, `【${x.y}】`) : `【${x.y}】`,
      ...c,
      explain: inSentence ? `${x.w}（${x.y}）。${e.ex}` : `${x.w}（${x.y}）`,
      back: backOf(e.k),
    });
  }

  // 書きが10問に足りない級（低い級）は、読みで20問にそろえる
  for (const e of order(20)) {
    if (yomi.length + kaki.length >= 20) break;
    if (usedK.has(e.k)) continue;
    const ws = kanjiWords([e], g);
    if (!ws.length) continue;
    const x = pick(r, ws);
    const len = [...x.y].length;
    const c = choices(r, x.y, shuffle(r, wordsAll.filter((o) => o.y !== x.y && o.w !== x.w && Math.abs([...o.y].length - len) <= 1).map((o) => o.y)));
    if (!c) continue;
    usedK.add(e.k);
    yomi.push({
      kind: kids ? "よみ" : "読み",
      lead: kids ? "ことばの よみを えらびましょう。" : "言葉の読みを選びましょう。",
      body: `【${x.w}】`,
      ...c,
      explain: `${x.w}（${x.y}）。「${e.k}」の読み：${[...e.on, ...e.kun].join("・") || "—"}`,
      back: backOf(e.k),
    });
  }

  // 送りがな（8級から）：訓読みの送りがなを正しく書けるか
  const okuri: TestQ[] = [];
  if (g >= 3) {
    for (const e of shuffle(r, newList)) {
      if (okuri.length >= 5) break;
      if (usedK.has(e.k)) continue;
      const kun = e.kun.find((x) => /^[ぁ-ん]+\([ぁ-ん]+\)$/.test(x));
      if (!kun) continue;
      const [, stem, ok] = kun.match(/^([ぁ-ん]+)\(([ぁ-ん]+)\)$/)!;
      const right = e.k + ok;
      const fakes = [e.k + stem.slice(-1) + ok, ok.length >= 2 ? e.k + ok.slice(1) : "", stem.length >= 2 ? e.k + stem.slice(-2) + ok : "", ok.length >= 2 ? e.k + ok.slice(0, -1) : ""].filter((f) => f && f !== right && f !== e.k);
      const c = choices(r, right, fakes);
      if (!c) continue;
      usedK.add(e.k);
      okuri.push({
        kind: kids ? "おくりがな" : "送りがな",
        lead: kids ? "【 】を かん字と おくりがなで 書くと、どれですか。" : "【 】を漢字と送りがなで書くと、どれですか。",
        body: `【${stem}${ok}】`,
        ...c,
        explain: `${right}（${stem}${ok}）。「${e.k}」の訓読み：${e.kun.join("・")}`,
        back: backOf(e.k),
      });
    }
  }

  return { title: `漢字検定${l.name}の範囲の練習テスト`, qs: [...yomi.slice(0, Math.max(5, 20 - kaki.length - okuri.length)), ...okuri, ...kaki] };
}

// ================= 英語 =================
interface EW {
  word: string;
  pos: string;
  ja: string;
  ex: string;
  exJa: string;
  back: { href: string; label: string };
}

const chuW = (w: ChuWord): EW => ({ word: w.word, pos: w.pos, ja: w.ja, ex: w.ex, exJa: w.exJa, back: { href: `/learn/chu-tango`, label: `中学英単語（中${w.g}）で見直す` } });

function eitangoWords(fromStage: number, toStage: number): EW[] {
  return STAGES.filter((s) => s.open && s.no >= fromStage && s.no <= toStage).flatMap((s) =>
    (STAGE_DATA[s.no] ?? []).map((w) => ({ word: w.word, pos: w.pos, ja: w.ja, ex: w.ex, exJa: w.exJa, back: { href: `/learn/eitango`, label: `英単語2000（ステージ${s.no}）で見直す` } })),
  );
}

/** 級ごとの単語：main から多めに、review から少し */
function eigoPool(kyu: string): { main: EW[]; review: EW[] } {
  const g = (n: 1 | 2 | 3) => CHU_WORDS.filter((w) => w.g === n).map(chuW);
  switch (kyu) {
    case "5":
      return { main: g(1), review: [] };
    case "4":
      return { main: g(2), review: g(1) };
    case "3":
      return { main: g(3), review: [...g(1), ...g(2)] };
    case "j2":
      return { main: eitangoWords(1, 6), review: g(3) };
    case "j2p":
      return { main: eitangoWords(5, 10), review: eitangoWords(1, 4) };
    case "j1":
      return { main: eitangoWords(15, 20), review: eitangoWords(7, 14) };
    default:
      return { main: eitangoWords(7, 14), review: eitangoWords(1, 6) };
  }
}

const firstJa = (ja: string) => ja.split(/[、,]/)[0].trim();
const jaSet = (ja: string) => new Set(ja.split(/[、,（）()]/).map((x) => x.replace(/[〜～]/g, "").trim()).filter(Boolean));
/** 訳が1つでも重なる語は、まちがいの選択肢にしない（どちらも正しくなるのをさける） */
const overlaps = (a: EW, b: EW) => {
  const s = jaSet(a.ja);
  return [...jaSet(b.ja)].some((x) => s.has(x));
};
const blankRe = (w: string) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");

/** 英語の練習テスト：意味7問・英語にする6問・文の空所7問 */
export function eigoTest(l: KenteiLevel, seed: number): KenteiTestSet {
  const r = rng(seed);
  const { main, review } = eigoPool(l.kyu);
  const all = [...main, ...review];
  const used = new Set<string>();
  const take = (n: number) => [...shuffle(r, main).slice(0, Math.ceil(n * 0.8) + 8), ...shuffle(r, review).slice(0, Math.floor(n * 0.2) + 4)];
  const samePos = (w: EW) => all.filter((o) => o.pos === w.pos && o.word.toLowerCase() !== w.word.toLowerCase() && !overlaps(w, o));

  const imi: TestQ[] = [];
  for (const w of take(7)) {
    if (imi.length >= 7) break;
    if (used.has(w.word)) continue;
    const c = choices(r, firstJa(w.ja), shuffle(r, samePos(w)).map((o) => firstJa(o.ja)).filter((j) => j !== firstJa(w.ja)));
    if (!c) continue;
    used.add(w.word);
    imi.push({ kind: "意味", lead: "英語の意味を選びましょう。", body: `【${w.word}】`, ...c, explain: `${w.word}（${w.pos}）：${w.ja}`, back: w.back });
  }

  const eigo: TestQ[] = [];
  for (const w of take(6)) {
    if (eigo.length >= 6) break;
    if (used.has(w.word)) continue;
    const c = choices(r, w.word, shuffle(r, samePos(w)).filter((o) => firstJa(o.ja) !== firstJa(w.ja)).map((o) => o.word));
    if (!c) continue;
    used.add(w.word);
    eigo.push({ kind: "英語にする", lead: "日本語に合う英語を選びましょう。", body: `【${firstJa(w.ja)}】`, ...c, explain: `${firstJa(w.ja)}：${w.word}（${w.pos}）`, back: w.back });
  }

  const kuusho: TestQ[] = [];
  for (const w of take(10)) {
    if (kuusho.length >= 7) break;
    if (used.has(w.word)) continue;
    const re = blankRe(w.word);
    if (!w.ex || !re.test(w.ex)) continue;
    const c = choices(r, w.word, shuffle(r, samePos(w)).map((o) => o.word).filter((o) => !re.test(o)));
    if (!c) continue;
    used.add(w.word);
    kuusho.push({ kind: "文の空所", lead: "（　）に入る語を選びましょう。", body: `${w.ex.replace(re, "（　　）")}\n${w.exJa}`, ...c, explain: w.ex, back: w.back });
  }

  // 文法（4択ドリルから5問）：5級＝中1、4級＝中1・中2、3級＝中学すべて、準2級から＝高校英文法
  const gset = ["5", "4", "3"].includes(l.kyu) ? DRILL_SETS["eibunpo-chu"] : DRILL_SETS["eibunpo-ko"];
  const gpre = l.kyu === "5" ? ["j-en-1-"] : l.kyu === "4" ? ["j-en-1-", "j-en-2-"] : [""];
  const gq = shuffle(
    r,
    gset.units.filter((u) => gpre.some((p) => u.unit.startsWith(p))).flatMap((u) => u.qs.map((q) => ({ u: u.unit, q, href: `/learn/${gset.key}/${u.unit}` }))),
  ).slice(0, 5);
  const bunpo: TestQ[] = gq.map(({ u, q, href }) => {
    const order = shuffle(r, [0, 1, 2, 3]);
    return {
      kind: "文法",
      lead: "（　）に入るものを選びましょう。",
      body: q.q.replace(/___/g, "（　　）"),
      choices: order.map((i) => q.c[i]),
      answer: order.indexOf(q.a),
      explain: q.ex,
      back: { href, label: `${gset.name}「${drillUnitName(u)}」で見直す` },
    };
  });

  const n = bunpo.length;
  return {
    title: `英語検定${l.name}の目安に合わせた単語・文法の練習テスト`,
    qs: [...imi.slice(0, n ? 5 : 7), ...eigo.slice(0, n ? 4 : 6), ...kuusho.slice(0, n ? 6 : 7), ...bunpo],
  };
}

// ================= 高校数学（数学検定 準2級・2級） =================
/** 高校数学のドリル（4択）の単元の頭文字：準2級＝数学Ⅰ・A、2級＝数学Ⅱ・B（復習に数学Ⅰ・A） */
const KO_PREFIX: Record<string, { main: string[]; review: string[] }> = {
  j2: { main: ["h-math-1-", "h-math-a-"], review: [] },
  "2": { main: ["h-math-2-", "h-math-b-"], review: ["h-math-1-", "h-math-a-"] },
};
export const hasSugakuKoTest = (l: KenteiLevel) => l.kind === "sugaku" && !!KO_PREFIX[l.kyu];

/** 高校数学の4択の練習テスト：今ある「高校数学の図形・データ・証明」のドリルから20問 */
export function sugakuKoTest(l: KenteiLevel, seed: number): KenteiTestSet | null {
  const pre = KO_PREFIX[l.kyu];
  if (!pre) return null;
  const r = rng(seed);
  const units = DRILL_SETS["sugaku-ko"].units;
  const qsOf = (ps: string[]) =>
    units.filter((u) => ps.some((p) => u.unit.startsWith(p))).flatMap((u) => u.qs.map((q) => ({ u: u.unit, q })));
  const main = shuffle(r, qsOf(pre.main));
  const review = shuffle(r, qsOf(pre.review));
  const nMain = review.length ? 16 : 20;
  const picked = [...main.slice(0, nMain), ...review.slice(0, 20 - Math.min(nMain, main.length))].slice(0, 20);
  const qs: TestQ[] = picked.map(({ u, q }) => {
    const order = shuffle(r, [0, 1, 2, 3]);
    return {
      kind: drillUnitName(u),
      lead: "正しいものを選びましょう。",
      body: q.q.replace(/___/g, "（　　）"),
      choices: order.map((i) => q.c[i]),
      answer: order.indexOf(q.a),
      explain: q.ex,
      back: { href: `/learn/sugaku-ko/${u}`, label: `「${drillUnitName(u)}」のポイントとドリルで見直す` },
    };
  });
  return { title: `数学検定${l.name.replace("数学検定", "")}の目安に合わせた練習テスト（図形・データ・証明）`, qs };
}

// ================= 漢字検定 4級〜2級（中学・高校の国語ドリルから） =================
const KANJI_CHU: Record<string, { set: "kokugo-chu" | "kokugo-ko"; unit: string }[]> = {
  "4": ["j-ja-1-kanji", "j-ja-1-goi", "j-ja-2-kanji", "j-ja-2-goi"].map((unit) => ({ set: "kokugo-chu" as const, unit })),
  "3": ["j-ja-1-kanji", "j-ja-1-goi", "j-ja-2-kanji", "j-ja-2-goi", "j-ja-3-kanji", "j-ja-3-goi"].map((unit) => ({ set: "kokugo-chu" as const, unit })),
  j2: [
    ...["j-ja-3-kanji", "j-ja-3-goi"].map((unit) => ({ set: "kokugo-chu" as const, unit })),
    ...["h-jpn-gen-kanji", "h-jpn-gen-goi"].map((unit) => ({ set: "kokugo-ko" as const, unit })),
  ],
  "2": [
    ...["j-ja-3-kanji", "j-ja-3-goi"].map((unit) => ({ set: "kokugo-chu" as const, unit })),
    ...["h-jpn-gen-kanji", "h-jpn-gen-goi", "h-jpn-ronri-yogo"].map((unit) => ({ set: "kokugo-ko" as const, unit })),
  ],
};
export const hasKanjiChuTest = (l: KenteiLevel) => l.kind === "kanji" && !!KANJI_CHU[l.kyu];

function kanjiChuTest(l: KenteiLevel, seed: number): KenteiTestSet | null {
  const src = KANJI_CHU[l.kyu];
  if (!src) return null;
  const r = rng(seed);
  const all = src.flatMap(({ set, unit }) => {
    const u = DRILL_SETS[set].units.find((x) => x.unit === unit);
    return (u?.qs ?? []).map((q) => ({ q, unit, set, name: DRILL_SETS[set].name }));
  });
  const qs: TestQ[] = shuffle(r, all)
    .slice(0, 20)
    .map(({ q, unit, set, name }) => {
      const order = shuffle(r, [0, 1, 2, 3]);
      return {
        kind: drillUnitName(unit),
        lead: "正しいものを選びましょう。",
        body: q.q.replace(/___/g, "（　　）"),
        choices: order.map((i) => q.c[i]),
        answer: order.indexOf(q.a),
        explain: q.ex,
        back: { href: `/learn/${set}/${unit}`, label: `${name}「${drillUnitName(unit)}」で見直す` },
      };
    });
  return { title: `漢字検定${l.name}の範囲に合わせた漢字・語句の練習テスト`, qs };
}

export function buildTest(l: KenteiLevel, seed: number): KenteiTestSet | null {
  if (hasKanjiChuTest(l)) return kanjiChuTest(l, seed);
  if (l.kind === "kanji") return kanjiTest(l, seed);
  if (l.kind === "eigo") return eigoTest(l, seed);
  if (hasSugakuKoTest(l)) return sugakuKoTest(l, seed);
  return null;
}

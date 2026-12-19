import { POEMS } from "./data";

// 百人一首の暗記テスト（2026-12-20 第5便 M1）。/learn/hyakunin-isshu/test と /learn/hyakunin-isshu/test/<範囲>。
// 番号の範囲と形（下の句を書く・上の句を書く・作者を書く・はじめの句から全部を書く）をえらんで、テストと答えを印刷する。
// 歌・作者・読み方は lib/hyakunin/data.ts のまま（新しい事実は足さない）。ここには画面の部品を置かない（サーバーでも呼べるように）。

export const HT_HOME = "/learn/hyakunin-isshu/test";
export interface HtRange {
  key: string;
  from: number;
  to: number;
}
/** 範囲ごとのページ：10首ずつ（10ページ）と20首ずつ（5ページ） */
export const HT_RANGES: HtRange[] = [
  ...Array.from({ length: 10 }, (_, i) => ({ key: `${i * 10 + 1}-${i * 10 + 10}`, from: i * 10 + 1, to: i * 10 + 10 })),
  ...Array.from({ length: 5 }, (_, i) => ({ key: `${i * 20 + 1}-${i * 20 + 20}`, from: i * 20 + 1, to: i * 20 + 20 })),
];
export const htRangeHref = (key: string) => `${HT_HOME}/${key}`;
export const getHtRange = (key: string) => HT_RANGES.find((r) => r.key === key);

/** s＝下の句を書く　k＝上の句を書く　p＝作者を書く　z＝はじめの句から全部を書く */
export type HtType = "s" | "k" | "p" | "z";
/** j＝漢字とかな　k＝ひらがな（歴史的仮名遣い） */
export type HtScript = "j" | "k";
export type HtOrder = "r" | "m";
export const HT_SEEDS = 20;
export const HT_TYPES: { key: HtType; label: string; short: string; lead: string }[] = [
  { key: "s", label: "下の句を書く", short: "下の句を書く", lead: "上の句を見て、下の句を書きましょう。" },
  { key: "k", label: "上の句を書く", short: "上の句を書く", lead: "下の句を見て、上の句を書きましょう。" },
  { key: "p", label: "作者を書く", short: "作者を書く", lead: "歌を見て、作者を書きましょう。" },
  { key: "z", label: "はじめの句から全部を書く", short: "全部を書く", lead: "はじめの句につづけて、歌を全部書きましょう。" },
];
export const htTypeLabel = (t: HtType) => HT_TYPES.find((x) => x.key === t)?.label ?? "";

export interface HtItem {
  /** 歌の番号（1〜100） */
  n: number;
  /** 問いとして見せる文 */
  q: string;
  /** 答え */
  a: string;
  /** 答えの読み方（ひらがな） */
  aKana: string;
  poet: string;
}

function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (n: number) => Math.min(100, Math.max(1, Math.floor(Number.isFinite(n) ? n : 1)));
/** 範囲を 1〜100 の中にそろえる（from が to より大きいときは入れかえる） */
export function htNormRange(from: number, to: number): [number, number] {
  const a = clamp(from);
  const b = clamp(to);
  return a <= b ? [a, b] : [b, a];
}

/** テストを組む。order が "m" のときは順番をまぜる（同じ seed なら同じ並び） */
export function htBuild(from: number, to: number, type: HtType, script: HtScript, order: HtOrder, seed: number): HtItem[] {
  const [a, b] = htNormRange(from, to);
  const kana = script === "k";
  const items: HtItem[] = POEMS.filter((p) => p.n >= a && p.n <= b).map((p) => {
    const kami = kana ? p.kamiKana : p.kami;
    const shimo = kana ? p.shimoKana : p.shimo;
    if (type === "s") return { n: p.n, q: kami, a: p.shimo, aKana: p.shimoKana, poet: p.poet };
    if (type === "k") return { n: p.n, q: shimo, a: p.kami, aKana: p.kamiKana, poet: p.poet };
    if (type === "p") return { n: p.n, q: `${kami}　${shimo}`, a: p.poet, aKana: p.poetYomi, poet: p.poet };
    return { n: p.n, q: `${kami.split(" ")[0]} ……`, a: `${p.kami}　${p.shimo}`, aKana: `${p.kamiKana}　${p.shimoKana}`, poet: p.poet };
  });
  if (order === "m" && items.length > 1) {
    const r = rng(seed * 1009 + a * 101 + b);
    for (let k = items.length - 1; k > 0; k--) {
      const j = Math.floor(r() * (k + 1));
      [items[k], items[j]] = [items[j], items[k]];
    }
  }
  return items;
}

/** ページのリンクの # のうしろに入れる文 */
export function htHash(from: number, to: number, type: HtType, script: HtScript, order: HtOrder, seed: number): string {
  const [a, b] = htNormRange(from, to);
  // 番号の順のときは、並びの数（s）は使わないので 0 にそろえる
  return `a=${a}&b=${b}&t=${type}&h=${script}&o=${order}&s=${order === "m" ? seed : 0}`;
}

import type { TmSet } from "./index";

// 範囲テストメーカーの計算（2026-12-20 第5便 L2）。画面（components/testmaker/Maker.tsx）と、単元ページのリンク（lib/testmaker/index.ts）の両方から使う。
// ここには画面の部品を置かない（サーバーでも呼べるように）。

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
/** 1単元の問いは2〜4問なので、12回で一回りする */
export const SEEDS = 12;

export type Per = 1 | 2 | 3;
export type Order = "r" | "m";
export interface TmItem {
  no: number;
  unit: string;
  unitName: string;
  q: string;
  a: string;
  why: string;
}
export interface TmBlock {
  id: string;
  name: string;
  items: TmItem[];
}

/** えらんだ単元（学年の中で前から何番目か）を、6つずつ1文字にする。うしろの空きは省く */
export function encodeSel(sel: boolean[]): string {
  let out = "";
  for (let i = 0; i < sel.length; i += 6) {
    let v = 0;
    for (let k = 0; k < 6; k++) if (sel[i + k]) v |= 1 << k;
    out += B64[v];
  }
  return out.replace(/A+$/, "");
}
export function decodeSel(s: string, n: number): boolean[] {
  const out = new Array<boolean>(n).fill(false);
  for (let i = 0; i < s.length; i++) {
    const v = B64.indexOf(s[i]);
    if (v < 0) continue;
    for (let k = 0; k < 6; k++) {
      const idx = i * 6 + k;
      if (idx < n && (v & (1 << k)) !== 0) out[idx] = true;
    }
  }
  return out;
}

/** 同じ数からは、いつも同じ並びになる乱数（リンクを開いた人にも同じテストが出るように） */
function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * テストを組む。えらんだ単元から、1単元あたり per 問ずつ。
 * seed が 0 のときは各単元の1問目から。seed を1つ進めると、出す問いが1つずつうしろにずれる。
 * order が "m" のときは、教科の中で順番をまぜる（教科の見出しはそのまま）。
 */
export function buildTest(sets: TmSet[], sel: boolean[], per: Per, order: Order, seed: number): TmBlock[] {
  let gi = 0;
  const blocks: TmBlock[] = [];
  sets.forEach((s, si) => {
    const items: TmItem[] = [];
    for (const u of s.units) {
      const i = gi++;
      if (!sel[i]) continue;
      const len = u.qs.length;
      const take = Math.min(per, len);
      const start = take >= len ? 0 : seed % len;
      const idx = Array.from({ length: take }, (_, k) => (start + k) % len).sort((a, b) => a - b);
      for (const k of idx) items.push({ no: 0, unit: u.id, unitName: u.name, q: u.qs[k].q, a: u.qs[k].a, why: u.qs[k].why });
    }
    if (order === "m" && items.length > 1) {
      const r = rng(seed * 1009 + si + 1);
      for (let k = items.length - 1; k > 0; k--) {
        const j = Math.floor(r() * (k + 1));
        [items[k], items[j]] = [items[j], items[k]];
      }
    }
    if (items.length > 0) blocks.push({ id: s.id, name: s.name, items });
  });
  let no = 0;
  for (const b of blocks) for (const it of b.items) it.no = ++no;
  return blocks;
}

/** ページのリンクの # のうしろに入れる文（何もえらんでいないときは空） */
export function testMakerHash(sel: boolean[], total: number, per: Per, order: Order, seed: number): string {
  const r = encodeSel(sel);
  return r ? `r=${r}&c=${total}&n=${per}&o=${order}&s=${seed}` : "";
}

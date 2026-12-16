"use client";

import { useSyncExternalStore } from "react";

// 単元ページの1本道（ためす → わかる → 教える → もう一度ためす）の進み具合（2026-12-16 戦略キュー S10・S11・S15）。
// この端末のブラウザにだけ残す（登録なし・サーバーには送らない）。名前などの個人の情報は入れない。
//   flow: { [単元id]: UnitFlow }

const KEY = "aoharu_unit_flow_v1";
const EVENT = "aoharu-unit-flow";
/** 残しておく単元の数（古いものから消す） */
const MAX_UNITS = 300;

export interface UnitFlow {
  /** はじめの「ためす」。問いごとに、できた＝true */
  pre?: boolean[];
  /** 読んだあとの「もう一度ためす」 */
  post?: boolean[];
  /** えらんで教える。pick＝正しい説明をえらべた、judge＝ハルの言い直しを見ぬけた */
  teach?: { pick: boolean; judge: boolean };
  /** さいごに進めた時刻 (ms) */
  at?: number;
}

type Store = Record<string, UnitFlow>;
const EMPTY: Store = {};
const NONE: UnitFlow = {};

function read(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw) as Store;
      if (p && typeof p === "object") return p;
    }
  } catch {
    // 読めないときは空として扱う
  }
  return EMPTY;
}

/** 単元の進み具合に書き足す（同じ単元の、ほかの項目は残す） */
export function writeFlow(unit: string, patch: Partial<UnitFlow>) {
  try {
    const all = { ...read(), [unit]: { ...read()[unit], ...patch, at: Date.now() } };
    const keep = Object.entries(all)
      .sort((a, b) => (b[1].at ?? 0) - (a[1].at ?? 0))
      .slice(0, MAX_UNITS);
    localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(keep)));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // 保存できない環境では記録しない
  }
}

/** 「はじめからやり直す」を押した回数（画面の中の途中の状態も消すための合図） */
let generation = 0;

/** 単元の進み具合を消す（「はじめからやり直す」） */
export function resetFlow(unit: string) {
  try {
    const all = { ...read() };
    delete all[unit];
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // 保存できない環境でも、画面の中の状態は消す
  }
  generation += 1;
  window.dispatchEvent(new Event(EVENT));
}

/** 「はじめからやり直す」の合図。これを key にすると、画面の中の途中の状態も最初にもどる */
export function useFlowGeneration(): number {
  return useSyncExternalStore(subscribe, () => generation, () => 0);
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

let cache: { raw: string | null; value: Store } = { raw: null, value: EMPTY };
function snapshot(): Store {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    raw = null;
  }
  if (raw !== cache.raw) cache = { raw, value: read() };
  return cache.value;
}

/** この単元の進み具合（サーバー描画のときと、まだ何もしていないときは空） */
export function useUnitFlow(unit: string): UnitFlow {
  const all = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  return all[unit] ?? NONE;
}

/** 全部の単元の進み具合（成果カードを作るときに使う。サーバー描画のときは空） */
export function useAllFlow(): Record<string, UnitFlow> {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

/** できた数 */
export const doneCount = (a: boolean[] | undefined) => (a ?? []).filter(Boolean).length;

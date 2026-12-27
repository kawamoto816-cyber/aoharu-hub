"use client";

import { useSyncExternalStore } from "react";
import type { GuideKey } from "@/lib/donyu/content";

// 導入のご案内（/donyu）で、えらんだ「教室・学校の種類」を、ページの中の3つの部品
// （使い方のタブ・料金の試算・申し込みフォーム）で分け合う。保存はしない（開いているあいだだけ）。

export interface Pick {
  kind: GuideKey;
  /** 読む人が、自分でえらんだか（はじめの表示のままなら false） */
  picked: boolean;
}

let cur: Pick = { kind: "juku", picked: false };
const FIRST: Pick = cur;
const subs = new Set<() => void>();

export function pickKind(kind: GuideKey) {
  cur = { kind, picked: true };
  subs.forEach((f) => f());
}

const subscribe = (f: () => void) => {
  subs.add(f);
  return () => {
    subs.delete(f);
  };
};

export const usePick = (): Pick => useSyncExternalStore(subscribe, () => cur, () => FIRST);

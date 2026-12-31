"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import type { RoomSubject } from "@/lib/plus/room";

// プラスルームの部屋（components/plus/PlusRoom.tsx）で使う、小さな部品と、端末の保存領域の読み書き。
// 自由に書いた文（作戦・やりたいこと・ふりかえり・志望校の名前）は、LOCAL(...) の置き場に置く：この端末の中だけに残り、サーバーには写さない
// （lib/plus/save.ts の一覧に入れていない。2026-12-31 じゅんさん決定）。

export const INK = "#15172B";
export const card = "rounded-[20px] border-2 border-[#15172B] bg-white p-4 shadow-[5px_5px_0_#15172B] sm:p-5";
export const h2 = "m-0 text-[18px] font-black leading-snug";
export const sub = "m-0 mt-1 text-[12.5px] leading-relaxed text-[#5A5D73]";
export const chip = "inline-flex items-center rounded-full border-[1.5px] border-[#15172B] px-2.5 py-0.5 text-[11.5px] font-black text-[#15172B]";
export const pill = "inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border-2 border-[#15172B] px-4 text-[13px] font-black text-[#15172B] no-underline";
export const field = "rounded-[10px] border-[1.5px] border-[#15172B] bg-white px-3 py-2 text-[15px] font-bold text-[#15172B]";

/** この端末の中だけに残す置き場の名前 */
export const LOCAL = (k: string) => `aoharu.plus.local.${k}`;

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  // ほかのタブ・同期（components/plus/PlusSync.tsx）で書きかわったとき、ほかのページからもどってきたときに読み直す
  window.addEventListener("storage", cb);
  window.addEventListener("focus", cb);
  document.addEventListener("visibilitychange", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
    window.removeEventListener("focus", cb);
    document.removeEventListener("visibilitychange", cb);
  };
}
export function readKey(k: string): string | null {
  try {
    return window.localStorage.getItem(k);
  } catch {
    return null;
  }
}
export function writeKey(k: string, v: string | null) {
  try {
    if (v === null) window.localStorage.removeItem(k);
    else window.localStorage.setItem(k, v);
  } catch {
    // 保存できない端末でも、画面はそのまま使える
  }
  listeners.forEach((f) => f());
}
/** 保存領域の値（生の文字列）。書きかわると、画面も変わる */
export function useKey(k: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => readKey(k),
    () => null,
  );
}
/** この端末の中だけに残す文 */
export function useLocalText(k: string): [string, (v: string) => void] {
  const raw = useKey(LOCAL(k));
  return [raw ?? "", (v) => writeKey(LOCAL(k), v === "" ? null : v)];
}

function subscribeClock(cb: () => void) {
  const id = window.setInterval(cb, 30_000);
  return () => window.clearInterval(id);
}
/** いまの時刻（1分きざみ）。サーバーでの描画のときは 0 */
export function useNow(): number {
  return useSyncExternalStore(
    subscribeClock,
    () => Math.floor(Date.now() / 60_000) * 60_000,
    () => 0,
  );
}

export function Mark({ s, size = 34 }: { s: Pick<RoomSubject, "ch" | "color"> | null; size?: number }) {
  return (
    <span aria-hidden="true" className="flex flex-none items-center justify-center rounded-full font-black text-white" style={{ width: size, height: size, background: s?.color ?? "#5A5D73", fontSize: size * 0.45 }}>
      {s?.ch ?? "全"}
    </span>
  );
}

export function Ring({ ratio, color }: { ratio: number; color: string }) {
  const r = 34;
  const L = 2 * Math.PI * r;
  const pct = Math.round(ratio * 100);
  return (
    <svg viewBox="0 0 84 84" width={84} height={84} role="img" aria-label={`${pct}%`} className="flex-none">
      <circle cx={42} cy={42} r={r} fill="#fff" stroke="#F1EFE6" strokeWidth={10} />
      <circle cx={42} cy={42} r={r} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - ratio)} transform="rotate(-90 42 42)" />
      <text x={42} y={48} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>
        {pct}%
      </text>
    </svg>
  );
}

/** 記録がまだ無いときの、ひとこと */
export function Empty({ children }: { children: ReactNode }) {
  return <p className="m-0 mt-3 rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] px-3 py-2.5 text-[13px] font-bold leading-relaxed">{children}</p>;
}

export const mmss = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
/** 分 → 「◯時間◯分」 */
export const hm = (min: number) => (min >= 60 ? `${Math.floor(min / 60)}時間${min % 60 ? `${min % 60}分` : ""}` : `${min}分`);

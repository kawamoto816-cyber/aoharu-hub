"use client";

import { useSyncExternalStore } from "react";
import { trackEvent } from "@/lib/analytics";

// 冬期講習・学習計画の保存（この端末だけ。サーバーには送らない）。はじめの形は学習計画メーカー（2026-12-19）と同じ鍵で、足りない項目は任意。
export interface TokiSaved {
  grade: string;
  sets: string[];
  upto: Record<string, number>;
  start: string;
  from?: Record<string, number>;
  /** 3＝残り3日コース、4〜13＝テストの日から逆算した時間割。書いていなければ14日 */
  len?: number;
  /** 学年末テスト対策：テストの日（入れた人だけ） */
  exam?: string;
  /** matsu＝学年末テストの時間割（書いていなければ冬期講習） */
  kind?: "matsu";
  /** 単元ページから始めたとき：1日目にする単元 */
  first?: string;
  /** 時間割の手順id（ほかのページから「何日目のコマか」を知るため） */
  days?: string[][];
  /** おしたスタンプ：何日目 → おした日 */
  stamps?: Record<string, string>;
  /** 自分で「できた」にした手順 */
  done?: string[];
  /** たしかめテスト：番号 → [できた数, 問いの数] */
  scores?: Record<string, [number, number]>;
  /** たしかめテストで「まだ」だった単元 */
  miss?: Record<string, string[]>;
}

const KEY = "aoharu_fuyu_v1";
const EVENT = "aoharu-fuyu";
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};
const isObj = (x: unknown) => typeof x === "object" && x !== null && !Array.isArray(x);
let cache: { raw: string; value: TokiSaved | null } = { raw: "", value: null };
function snapshot(): TokiSaved | null {
  let raw = "";
  try {
    raw = localStorage.getItem(KEY) ?? "";
  } catch {
    raw = memory;
  }
  if (raw === cache.raw) return cache.value;
  let value: TokiSaved | null = null;
  try {
    const s = raw ? (JSON.parse(raw) as TokiSaved) : null;
    if (s && typeof s.grade === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s.start) && Array.isArray(s.sets) && s.sets.every((x) => typeof x === "string") && isObj(s.upto)) {
      value = {
        grade: s.grade,
        sets: s.sets,
        upto: s.upto,
        start: s.start,
        ...(isObj(s.from) ? { from: s.from } : {}),
        ...(Number.isInteger(s.len) && s.len! >= 3 && s.len! < 14 ? { len: s.len } : {}),
        ...(typeof s.exam === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s.exam) ? { exam: s.exam } : {}),
        ...(typeof s.first === "string" ? { first: s.first } : {}),
        ...(s.kind === "matsu" ? { kind: "matsu" as const } : {}),
        ...(Array.isArray(s.days) && s.days.every(Array.isArray) ? { days: s.days } : {}),
        ...(isObj(s.stamps) ? { stamps: s.stamps } : {}),
        ...(Array.isArray(s.done) ? { done: s.done } : {}),
        ...(isObj(s.scores) ? { scores: s.scores } : {}),
        ...(isObj(s.miss) ? { miss: s.miss } : {}),
      };
    }
  } catch {
    value = null;
  }
  cache = { raw, value };
  return value;
}
let memory = "";
export function saveToki(s: TokiSaved | null) {
  const raw = s ? JSON.stringify(s) : "";
  memory = raw;
  try {
    if (s) localStorage.setItem(KEY, raw);
    else localStorage.removeItem(KEY);
  } catch {
    /* 保存できない端末では、その場だけ */
  }
  window.dispatchEvent(new Event(EVENT));
}
/** いまの時間割に書き足す（時間割がなければ何もしない） */
export function patchToki(f: (s: TokiSaved) => Partial<TokiSaved>) {
  const s = snapshot();
  if (s) saveToki({ ...s, ...f(s) });
}
export const useToki = (): TokiSaved | null => useSyncExternalStore(subscribe, snapshot, () => null);
export const stampCount = (s: TokiSaved | null) => Object.keys(s?.stamps ?? {}).length;
/** まだスタンプをおしていない、いちばん早い日（全部おしたら null） */
export function nextDay(s: TokiSaved): number | null {
  const n = s.days?.length ?? 0;
  for (let d = 1; d <= n; d++) if (!s.stamps?.[d]) return d;
  return null;
}

/** 出席スタンプをおす（時間割のページと、単元ページの下の両方から使う）。もうおしてある日は何もしない */
export function pressStamp(day: number, today: string, place: string) {
  const s = snapshot();
  if (!s || s.stamps?.[day]) return;
  const count = stampCount(s);
  const total = s.days?.length ?? 0;
  saveToki({ ...s, stamps: { ...s.stamps, [day]: today } });
  trackEvent("toki_stamp", { day, place });
  if (count + 1 === 3) trackEvent("toki_stamp3");
  if (total > 0 && count + 1 === total) trackEvent("toki_shuryo", { grade: s.grade });
}
/** きょう（日本時間）スタンプをおしたか */
export const stampedOn = (s: TokiSaved | null, today: string) => !!today && Object.values(s?.stamps ?? {}).includes(today);

/** 時間割の名前（画面の見出しに使う） */
export const planName = (s: Pick<TokiSaved, "kind"> | null) => (s?.kind === "matsu" ? "学年末テスト対策" : "冬期講習");

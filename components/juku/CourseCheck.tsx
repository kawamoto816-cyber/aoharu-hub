"use client";

import { useSyncExternalStore } from "react";

// /juku/course/sogo の「この回は終わった」の印。生徒の端末（localStorage）にだけ残す。サーバーには送らない。
// 先生に見えるのは、いままでどおり先生用のページの回数と日付だけ。

const KEY = "juku_course_sogo_v1";
const EVENT = "juku-course-change";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}
const snap = () => {
  try {
    return window.localStorage.getItem(KEY) ?? "{}";
  } catch {
    return "{}";
  }
};
function parse(raw: string): Record<string, string> {
  try {
    const v = JSON.parse(raw);
    return v && typeof v === "object" ? (v as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function CourseCheck({ no }: { no: number }) {
  const done = parse(useSyncExternalStore(subscribe, snap, () => "{}"));
  const at = done[String(no)];
  const toggle = () => {
    const next = { ...done };
    if (at) delete next[String(no)];
    else next[String(no)] = new Date().toISOString().slice(0, 10);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // 保存できない端末では、印は残らない
    }
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!!at}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border-[1.5px] border-[#15172B] px-3 text-[13px] font-black print:hidden ${
        at ? "bg-[#1533B8] text-white" : "bg-white text-[#15172B]"
      }`}
    >
      <span aria-hidden="true" className={`grid h-5 w-5 place-items-center rounded-[5px] border-[1.5px] ${at ? "border-white" : "border-[#15172B]"}`}>
        {at ? "✓" : ""}
      </span>
      {at ? `終わった（${at.split("-").map(Number).slice(1).join("/")}）` : "この回は終わった"}
    </button>
  );
}

/** 終わった回の数（全体の上に出す） */
export function CourseCount({ total }: { total: number }) {
  const done = Object.keys(parse(useSyncExternalStore(subscribe, snap, () => "{}"))).length;
  return (
    <p className="m-0 text-[13px] font-bold text-[#3A3D55] print:hidden">
      終わった回：<b className="text-[18px] font-black tabular-nums text-[#15172B]">{Math.min(done, total)}</b> / {total}回
      <span className="ml-2 text-[12px] font-normal">（印は、この端末にだけ残ります）</span>
    </p>
  );
}

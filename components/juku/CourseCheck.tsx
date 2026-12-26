"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

// 総合型選抜コースの「この回は終わった」の印。生徒の端末（localStorage）にだけ残す。サーバーには送らない。
// 先生に見えるのは、いままでどおり先生用のページの回数と日付だけ。
// 使う所：生徒の回ごとのページ（/juku/home/sogo/[no]）・一覧（/juku/home/sogo）・ホーム（/juku/home）と、先生のしおり（/juku/course/sogo）。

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

/** 一覧に出す印（終わった回は青い ✓） */
export function CourseDoneMark({ no }: { no: number }) {
  const at = parse(useSyncExternalStore(subscribe, snap, () => "{}"))[String(no)];
  return (
    <span
      role="img"
      aria-label={at ? "終わった" : "まだ"}
      className={`grid h-6 w-6 flex-none place-items-center rounded-[6px] border-[1.5px] border-[#15172B] text-[13px] font-black ${
        at ? "bg-[#1533B8] text-white" : "bg-white text-transparent"
      }`}
    >
      ✓
    </span>
  );
}

/** ホームに出す「つぎの回」。終わっていない、いちばん前の回を出す */
export function CourseNext({ sessions, base }: { sessions: { no: number; title: string }[]; /** 回のページの前半（/juku/home/sogo） */ base: string }) {
  const done = parse(useSyncExternalStore(subscribe, snap, () => "{}"));
  const n = sessions.filter((x) => done[String(x.no)]).length;
  const next = sessions.find((x) => !done[String(x.no)]);
  const pct = sessions.length ? Math.round((n / sessions.length) * 100) : 0;
  return (
    <div>
      <p className="m-0 text-[13px] font-bold text-[#3A3D55]">
        終わった回：<b className="text-[18px] font-black tabular-nums text-[#15172B]">{n}</b> / {sessions.length}回
      </p>
      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full border-[1.5px] border-[#15172B] bg-white" aria-hidden="true">
        <div className="h-full bg-[#1533B8]" style={{ width: `${pct}%` }} />
      </div>
      {next ? (
        <Link
          href={`${base}/${next.no}`}
          className="mt-3 flex min-h-[56px] items-center justify-between gap-3 rounded-[14px] bg-[#15172B] px-4 py-2.5 text-white no-underline"
        >
          <span>
            <span className="block text-[12px] font-bold text-[#FFE45C]">{n === 0 ? "ここから始める" : "つぎの回"}</span>
            <span className="block text-[16px] font-black leading-snug">
              第{next.no}回　{next.title}
            </span>
          </span>
          <span aria-hidden="true" className="text-[18px] font-black">
            →
          </span>
        </Link>
      ) : (
        <p className="m-0 mt-3 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#E7F6EC] p-3 text-[14px] font-black">
          全部の回に、印がつきました。直したい回は、一覧からもう一度開けます。
        </p>
      )}
      <p className="m-0 mt-1.5 text-[12px] text-[#5A5D75]">印は、この端末にだけ残ります。</p>
    </div>
  );
}

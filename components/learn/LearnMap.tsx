"use client";

import Link from "next/link";
import { useState } from "react";
import type { BookChapter } from "@/lib/lecture/book";
import type { Level } from "@/lib/learn/kyoka";
import { useAllFlow } from "@/lib/lecture/unitFlow";
import { useReadLog } from "@/lib/lecture/readLog";
import { lectureV2Href } from "@/lib/lecture/v2";

// 学びの地図（2026-12-16 戦略キュー S53）。学年・科目ごとに単元を並べ、この端末の記録で色をつける。
// 緑＝ためす（読んだあと）か教えるまでした／黄＝読んだ／白＝まだ。サーバーには何も送らない。

export interface MapBook {
  level: Level;
  kyoka: string;
  name: string;
  chapters: BookChapter[];
}
const LEVELS: { key: Level; label: string }[] = [
  { key: "sho", label: "小学校" },
  { key: "chu", label: "中学校" },
  { key: "ko", label: "高校" },
];

export function LearnMap({ books }: { books: MapBook[] }) {
  const [level, setLevel] = useState<Level>("chu");
  const flows = useAllFlow();
  const log = useReadLog();
  const state = (u: string) => {
    const f = flows[u];
    if (f && ((f.post?.length ?? 0) > 0 || f.teach)) return "done";
    if (log.read[u]) return "read";
    return "none";
  };
  const tone = { done: "bg-[#DFF3E4] border-[#2E7D4F]", read: "bg-[#FFF4C2] border-[#B58A00]", none: "bg-white border-[#C9C6B4]" } as const;
  return (
    <div className="mt-5">
      <div className="flex gap-2">
        {LEVELS.map((l) => (
          <button key={l.key} type="button" aria-pressed={level === l.key} onClick={() => setLevel(l.key)} className={`min-h-[44px] flex-1 rounded-[12px] border-[1.5px] border-[#15172B] text-[14px] font-black ${level === l.key ? "bg-[#15172B] text-white" : "bg-white"}`}>
            {l.label}
          </button>
        ))}
      </div>
      <p className="m-0 mt-3 flex flex-wrap gap-3 text-[12px] text-[#3A3D55]">
        <span><span className="mr-1 inline-block h-3 w-3 rounded-sm border bg-[#DFF3E4] align-middle" />ためす・教えるまでした</span>
        <span><span className="mr-1 inline-block h-3 w-3 rounded-sm border bg-[#FFF4C2] align-middle" />読んだ</span>
        <span><span className="mr-1 inline-block h-3 w-3 rounded-sm border bg-white align-middle" />まだ</span>
      </p>
      {books
        .filter((b) => b.level === level)
        .map((b) => {
          const all = b.chapters.flatMap((c) => c.units);
          const done = all.filter((u) => state(u.id) === "done").length;
          return (
            <section key={b.kyoka} className="mt-6">
              <h2 className="m-0 flex items-baseline justify-between text-[18px] font-black">
                {b.name}
                <span className="text-[12.5px] font-bold text-[#3A3D55]">
                  {done} / {all.length}
                </span>
              </h2>
              {b.chapters.map((c) => (
                <div key={c.title} className="mt-2">
                  <p className="m-0 text-[12.5px] font-black text-[#1533B8]">{c.title}</p>
                  <ul className="m-0 mt-1 flex list-none flex-wrap gap-1.5 p-0">
                    {c.units.map((u) => (
                      <li key={u.id}>
                        <Link href={lectureV2Href(u.id)} className={`inline-flex min-h-[32px] items-center rounded-[8px] border px-2 text-[12.5px] font-bold text-[#15172B] no-underline ${tone[state(u.id)]}`}>
                          {u.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          );
        })}
    </div>
  );
}

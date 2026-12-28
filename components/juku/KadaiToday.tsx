"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { MOSHI_RESULTS_KEY, readMoshiResults } from "@/lib/moshi/results";
import { dueLabel, KADAI_RULES, KADAI_STATE_NAME, kadaiState, unitState, type KadaiState, type StudentKadai } from "@/lib/team-pass/kadai";

// 生徒のページのいちばん上に出す「先生からの課題」。
// 状態はサーバーの記録から出す。この端末で解いたばかりの単元模試は、まだ届いていないことがあるので、端末の記録も合わせて見る。
// 料金の話・ほかの生徒とのくらべは出さない。

const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  window.addEventListener("pageshow", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("pageshow", cb);
  };
};
const snap = () => {
  try {
    return window.localStorage.getItem(MOSHI_RESULTS_KEY) ?? "";
  } catch {
    return "";
  }
};

const TONE: Record<KadaiState, string> = {
  done: "border-[#0B5B2B] bg-[#E7F6EC] text-[#0B5B2B]",
  doing: "border-[#15172B] bg-[#FFF8E1] text-[#15172B]",
  yet: "border-[#8A8D9F] bg-white text-[#3A3D55]",
};
const RANK: Record<KadaiState, number> = { yet: 0, doing: 1, done: 2 };

export function KadaiToday({ list }: { list: StudentKadai[] }) {
  const local = useSyncExternalStore(subscribe, snap, () => "");
  const mine = local ? readMoshiResults() : {};
  const shown = list.map((t) => ({
    ...t,
    // 確認テストの課題は、サーバーに届いた点だけで決める（単元模試の記録では「できた」にしない）
    units: t.test ? t.units : t.units.map((u) => {
      const m = mine[u.id];
      const here = m
        ? unitState(t.rule, t.at, 0, [
            { at: m.lastAt, pct: m.lastPct },
            { at: m.bestAt, pct: m.bestPct },
          ])
        : "yet";
      return RANK[here] > RANK[u.state] ? { ...u, state: here } : u;
    }),
  }));

  return (
    <section id="kadai" className="mx-auto max-w-3xl scroll-mt-4 px-4 pb-8">
      <h2 className="m-0 text-[20px] font-black leading-snug">先生からの課題</h2>
      <ul className="m-0 mt-3 grid list-none gap-3 p-0">
        {shown.map((t) => {
          const done = kadaiState(t.units.map((u) => u.state)) === "done";
          return (
            <li key={t.id} className="rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 shadow-[4px_4px_0_#15172B]">
              <p className={`m-0 text-[14.5px] font-black ${t.late && !done ? "text-[#B42318]" : ""}`}>
                {done ? "ぜんぶ「できた」になりました" : `${dueLabel(t.due)}まで${t.late ? "（期限を過ぎています）" : ""}`}
              </p>
              <p className="m-0 mt-0.5 text-[12.5px] font-bold text-[#5A5D75]">{KADAI_RULES[t.rule].student}</p>
              {t.test && (
                <div className="mt-2 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#EEF1FD] p-3">
                  <p className="m-0 text-[15.5px] font-black leading-snug">確認テスト（{t.units.length}単元・1つの単元につき4問）</p>
                  <p className="m-0 mt-0.5 text-[12.5px] font-bold leading-relaxed text-[#3A3D55]">
                    {t.test.last ? `まえの回：${t.test.last[0]} / ${t.test.last[1]}点（${t.test.n}回 解きました）。` : ""}
                    解き終わると、点が先生に届きます。
                  </p>
                  <Link
                    href={t.test.href}
                    prefetch={false}
                    className={`mt-2 flex min-h-[52px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] px-3 text-[15.5px] font-black no-underline ${t.test.n ? "bg-white text-[#15172B]" : "bg-[#1533B8] text-white"}`}
                  >
                    {t.test.n ? "もう1回解く" : "確認テストを解く"}
                  </Link>
                </div>
              )}
              <ul className="m-0 mt-2 grid list-none gap-2 p-0">
                {t.units.map((u) => (
                  <li key={u.id} className="border-t border-[#E4E2D8] pt-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className="m-0 min-w-0 text-[16px] font-black leading-snug">
                        {u.name}
                        <span className="block text-[12px] font-bold text-[#5A5D75]">{u.where}</span>
                      </p>
                      {!t.test && <span className={`flex-none rounded-full border-[1.5px] px-2.5 py-0.5 text-[12.5px] font-black ${TONE[u.state]}`}>{KADAI_STATE_NAME[u.state]}</span>}
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <Link
                        href={`/learn/lecture/${u.id}`}
                        aria-label={`${u.name}の図解を見る`}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-2 text-[14px] font-black text-[#15172B] no-underline"
                      >
                        図解で学ぶ
                      </Link>
                      <Link
                        href={`/learn/moshi/${u.id}`}
                        prefetch={false}
                        aria-label={`${u.name}の単元模試を解く`}
                        className={`inline-flex min-h-[48px] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] px-2 text-[14px] font-black no-underline ${u.state === "done" ? "bg-white text-[#15172B]" : "bg-[#1533B8] text-white"}`}
                      >
                        {t.test ? "単元模試で練習する" : u.state === "done" ? "もう1回解く" : "単元模試を解く"}
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
      <p className="m-0 mt-2 text-[12.5px] leading-relaxed text-[#5A5D73]">
        ログインして解くと、結果が先生に届きます（少し時間がかかることがあります）。紙でやったときは、先生に伝えてください。
      </p>
    </section>
  );
}

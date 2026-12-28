"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { hmLabel } from "@/lib/station/mimamori";

// 自由席（無料の自習室）の画面に、見守りコースを使っている人にだけ出す「きょうの予定」（2026-12-28）。
// 使っていない人には、何も出さない（お子さんの画面で、有料のコースを勧めない）。
// 保護者の方に何が届くかを、お子さん本人にも、ここで知らせる。
interface View {
  member: boolean;
  today: { start: string; end: string; entered: boolean; over: boolean } | null;
}

const EVERY_MS = 2 * 60 * 1000;

export function MimamoriToday() {
  const { isLoaded, isSignedIn } = useAuth();
  const [v, setV] = useState<View | null>(null);

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;
    let alive = true;
    let timer = 0;
    const load = () =>
      fetch("/api/station/mimamori", { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<View>) : null))
        .then((j) => {
          if (!alive || !j) return;
          setV(j);
          // 見守りコースを使っていない人は、1回たしかめたら、もう聞きにいかない
          if (!j.member) window.clearInterval(timer);
        })
        .catch(() => undefined);
    void load();
    timer = window.setInterval(() => void load(), EVERY_MS);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [isLoaded, isSignedIn]);

  if (!v?.member) return null;
  const t = v.today;
  const span = t ? `${hmLabel(t.start)}〜${hmLabel(t.end)}` : "";
  return (
    <section aria-label="見守りコースの、きょうの予定" className="mb-4 rounded-[14px] border-[1.5px] border-[#15172B] bg-[#FFF6C4] px-3.5 py-3 text-[#15172B]">
      <p className="m-0 text-[12px] font-black text-[#1533B8]">見守りコース</p>
      <p className="m-0 mt-0.5 text-[16px] font-black leading-snug">
        {!t ? "きょうは、予定の日ではありません" : t.entered ? `きょうの入室を記録しました（${span}）` : t.over ? `きょうの予定（${span}）は、終わりました` : `きょうの自習は ${span}。集中を始めると、入室になります`}
      </p>
      <p className="m-0 mt-1 text-[12.5px] leading-relaxed text-[#3A3D55]">
        おうちの人に届くのは、入室の時刻・集中した時間・解いた問題の数と正解の数・単元の名前です（単元ごとの正解の割合と、学びの地図も、おうちの人が見られます）。やることの文や、ひとことは届きません。
      </p>
    </section>
  );
}

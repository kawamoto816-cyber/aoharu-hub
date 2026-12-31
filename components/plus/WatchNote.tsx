"use client";

import { useEffect, useState } from "react";

// 部屋の「今週のまとめ」の下に出す、見守りの予定（アオハル プラスルームの「見守りの設定」。決まりは lib/plus/watch.ts）。
// 保護者の方が設定ページで予定を決めているときだけ出す。何が届くかを、お子さん本人にも知らせる。予定が無い人には、何も出さない（値段・申し込みの案内は出さない）。
interface View {
  member?: boolean;
  kind?: "plus";
  plan?: string;
  paused?: boolean;
}

export function WatchNote({ className = "" }: { className?: string }) {
  const [v, setV] = useState<View | null>(null);
  useEffect(() => {
    let alive = true;
    fetch("/api/station/mimamori", { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<View>) : null))
      .then((j) => {
        if (alive && j) setV(j);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);
  if (!v?.member || v.kind !== "plus" || !v.plan) return null;
  return (
    <p className={className}>
      見守りの予定：{v.plan}。おうちの人が決めた予定です。
      {v.paused
        ? "いまは、お知らせが止まっています（おうちの人が再開すると、この時刻の入室の記録が、おうちの人に届きます。点数や、きみが書いた文は、届きません）。"
        : "この時刻にアオハル自習室の自由席で集中を始めると、入室の記録になります。おうちの人に届くのは、入室の時刻・集中した時間・解いた問題の数・単元の名前です。予定の時刻に入室がないときも、お知らせが届きます。点数や、きみが書いた文は、届きません。"}
    </p>
  );
}

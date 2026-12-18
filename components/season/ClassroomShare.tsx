"use client";

import { trackEvent } from "@/lib/analytics";

// Google Classroom で配るリンク（2026-12-19 流入づくり F7）。
// 形は Google for Developers「Classroom の共有ボタン」にある共有リンク https://classroom.google.com/share?url=<URL>。
// 文字だけのリンクにする（Google のアイコンは作らない）。開くと Google の画面で、先生が自分のクラスをえらぶ。
export function ClassroomShare({ path, place, className }: { path: string; place: string; className?: string }) {
  const href = `https://classroom.google.com/share?url=${encodeURIComponent(`https://app.bluespring.co.jp${path}`)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("classroom_share_click", { place, path })}
      className={className ?? "inline-flex min-h-[44px] items-center text-[13px] font-bold text-[#1533B8] underline underline-offset-2"}
    >
      先生へ：Google Classroom で配る
    </a>
  );
}

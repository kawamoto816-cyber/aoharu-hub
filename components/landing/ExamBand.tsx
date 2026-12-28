"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { trackEvent } from "@/lib/analytics";

// 表紙（/）の上の帯：入試の直前（1月〜3月なかば）は「試験まであと何日」（2026-12-28 じゅんさん OK の提案）。
// 文と日数は、サーバーで作って受け取る（lib/toc/scenes.ts の examCountdown。表紙は開くたびに作る）。
// 「まなぶ」のページの上の帯（冬期講習 → 学年末テスト対策。components/course/TokiBand.tsx）は、そのまま。
const HIDE = "aoharu_exam_band_off";
const EVENT = "aoharu-exam-band";
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
const hidden = () => {
  try {
    return localStorage.getItem(HIDE) === "1";
  } catch {
    return false;
  }
};

export function ExamBand({ lead, text, href }: { /** 黄色で出す前半（「共通テスト（1月16日）まで あと19日。」） */ lead: string; text: string; href: string }) {
  const off = useSyncExternalStore(subscribe, hidden, () => false);
  if (off) return null;
  return (
    <div className="border-b-[1.5px] border-[#15172B] bg-[#15172B] text-white print:hidden">
      <div className="mx-auto flex max-w-[1200px] items-stretch px-2 sm:px-4">
        <Link href={href} onClick={() => trackEvent("home_exam_click", { place: "band" })} className="flex min-h-[44px] flex-1 flex-wrap items-center gap-x-2 px-2 py-1.5 text-[13.5px] font-black leading-snug text-white no-underline">
          <span className="text-[#FFE45C]">{lead}</span>
          <span>{text} →</span>
        </Link>
        <button
          type="button"
          aria-label="この案内を閉じる"
          onClick={() => {
            try {
              localStorage.setItem(HIDE, "1");
            } catch {
              /* 残せないときは、次に開いたときまた出る */
            }
            window.dispatchEvent(new Event(EVENT));
          }}
          className="min-w-[44px] text-[18px] font-bold text-white/80"
        >
          ×
        </button>
      </div>
    </div>
  );
}

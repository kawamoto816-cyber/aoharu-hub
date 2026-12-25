"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { nextDay, planName, useToki } from "@/lib/course/tokiStore";
import { TOKI_BAND_UNTIL, TOKI_HOME, TOKI_PLAN } from "@/lib/course/toki";
import { todayJst } from "@/lib/report/card";
import { trackEvent } from "@/lib/analytics";
import { inMatsuSeason } from "./UntilWinter";

// ページの上の、冬期講習の案内（2026-12-24）。1月7日を過ぎると自動で消える。
// 時間割を始めた人には、「つづき」への道になる（こちらは1月7日のあとも、始めてから40日は出す）。
// 1月8日〜2月28日は、学年末テスト対策の案内にかわる（公開スイッチがオンのときだけ。閉じた記録は別にする）。
// 問題を解いている画面・授業の画面・講習のページには出さない。無料の案内だけ。
const OFF = /^\/learn\/(toki-koshu|gakunenmatsu|fuyu|moshi|koko-moshi|kyotsu-moshi|daigaku-moshi|kakomon|niji|koko-nyushi|jugyo|exam|kentei|sakanobori|oshieru|oshieru-ai)(\/|$)|\/play\/?$/;
const HIDE = "aoharu_toki_band_off";
const HIDE_MATSU = "aoharu_matsu_band_off";
const MATSU = "/learn/gakunenmatsu";
const EVENT = "aoharu-toki-band";
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
const hidden = () => {
  try {
    return localStorage.getItem(inMatsuSeason(todayJst()) ? HIDE_MATSU : HIDE) === "1";
  } catch {
    return false;
  }
};
const dayNum = (d: string) => Date.parse(`${d}T00:00:00Z`) / 86_400_000;

export function TokiBand() {
  const path = usePathname() ?? "";
  const plan = useToki();
  const today = useSyncExternalStore(subscribe, () => todayJst(), () => "");
  const off = useSyncExternalStore(subscribe, hidden, () => false);
  if (OFF.test(path)) return null;
  const day = plan ? nextDay(plan) : null;
  const active = !!plan && !!plan.days && day !== null && !!today && dayNum(today) - dayNum(plan.start) <= 40;
  const matsu = !active && inMatsuSeason(today);
  if (!active && (off || (!matsu && ((today && today > TOKI_BAND_UNTIL) || (plan?.days && day === null))))) return null;
  return (
    <div className="border-b-[1.5px] border-[#15172B] bg-[#15172B] text-white print:hidden">
      <div className="mx-auto flex max-w-[1100px] items-stretch px-2 sm:px-4">
        <Link
          href={active ? `${TOKI_PLAN}#kyou` : matsu ? MATSU : TOKI_HOME}
          onClick={() => trackEvent("toki_band_click", { to: active ? "plan" : matsu ? "matsu" : "home" })}
          className="flex min-h-[44px] flex-1 flex-wrap items-center gap-x-2 px-2 py-1.5 text-[13.5px] font-black leading-snug text-white no-underline"
        >
          {active ? (
            <>
              <span className="text-[#FFE45C]">{planName(plan)} {day}日目</span>
              <span>時間割にもどる →</span>
            </>
          ) : matsu ? (
            <>
              <span className="text-[#FFE45C]">学年末テスト対策、0円。</span>
              <span>小1〜中2。テストの前の日に終わる時間割 →</span>
            </>
          ) : (
            <>
              <span className="text-[#FFE45C]">冬期講習、0円。</span>
              <span>申込なしで、きょうから14日 →</span>
            </>
          )}
        </Link>
        {!active && (
          <button
            type="button"
            aria-label="この案内を閉じる"
            onClick={() => {
              try {
                localStorage.setItem(matsu ? HIDE_MATSU : HIDE, "1");
              } catch {
                /* 残せないときは、次のページでまた出る */
              }
              window.dispatchEvent(new Event(EVENT));
            }}
            className="min-w-[44px] text-[18px] font-bold text-white/80"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

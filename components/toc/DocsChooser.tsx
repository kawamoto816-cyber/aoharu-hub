"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { TicketBuyButton } from "@/components/billing/TicketBuyButton";
import { UpgradeActions } from "@/components/billing/UpgradeActions";
import { FreePaidBar } from "@/components/toc/SceneCard";
import { trackEvent } from "@/lib/analytics";
import type { Scene, SceneOption } from "@/lib/toc/scenes";

// 「受験の書類と面接」の料金を、場面で見せて、その場で申し込めるようにする（2026-12-28 じゅんさん OK の提案）。
//   「ここまで無料｜ここから有料」の線 →「あと、どのくらい直しますか」（この1通だけ／今月は何度でも／出願と面接が終わるまで）→ えらんだものの申し込み
//   申し込みのボタンは、前からある部品をそのまま使う（1通分＝TicketBuyButton、Pro・受験シーズンパス＝UpgradeActions）。
//   Pro と受験シーズンパスは「自分で申し込む」と「保護者にお願いする」が同じ大きさで並ぶ。1通分は本人だけ（ログインしている人）。
// 値段・期限は lib/toc/scenes.ts（もとの定義から読む）。ここに数字を書かない。
// 見えたら season_offer_view を1回送る（これまでの「シーズンパスの案内を見た」と同じ数え方。form: "scene" で見分ける）。

export function DocsChooser({
  scene,
  location,
  initial = "pro",
  bare = false,
  className = "",
}: {
  scene: Scene;
  /** どのページに置いたか（計測用。支払いの計測にもそのまま渡る） */
  location: string;
  /** はじめにえらんでおくもの */
  initial?: SceneOption["id"];
  /** 題（いつ・だれ／場面の名前）を出さない（ページの題と同じになるとき） */
  bare?: boolean;
  className?: string;
}) {
  const options = scene.options ?? [];
  const [picked, setPicked] = useState<SceneOption["id"]>(options.some((o) => o.id === initial) ? initial : (options[0]?.id ?? "pro"));
  const { isSignedIn } = useAuth();
  const name = useId();
  const ref = useRef<HTMLDivElement>(null);
  const sent = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || sent.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !sent.current) {
          sent.current = true;
          trackEvent("season_offer_view", { location, form: "scene" });
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [location]);

  if (!options.length || !scene.paid) return null;
  return (
    <div ref={ref} className={`rounded-[18px] border-[1.5px] border-[#15172B] bg-white p-4 text-left text-[#15172B] shadow-[4px_4px_0_#15172B] sm:p-5 ${className}`}>
      {!bare && (
        <>
          <p className="m-0 text-[12px] font-black text-[#1533B8]">{scene.when}</p>
          <p className="m-0 mt-0.5 text-[19px] font-black leading-snug">{scene.title}</p>
        </>
      )}
      <FreePaidBar free={scene.free} paid={scene.paid} className={bare ? "" : "mt-3"} />

      <fieldset className="m-0 mt-4 min-w-0 border-0 p-0">
        <legend className="p-0 text-[15px] font-black">あと、どのくらい直しますか</legend>
        <div className="mt-2 grid gap-2">
          {options.map((o) => {
            const on = o.id === picked;
            return (
              <label key={o.id} className={`grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-2.5 rounded-[14px] border-[1.5px] px-3.5 py-2.5 ${on ? "border-[#1533B8] bg-[#EEF1FF] shadow-[0_0_0_1.5px_#1533B8]" : "border-[#C9C7BC] bg-white"}`}>
                <input
                  type="radio"
                  name={name}
                  value={o.id}
                  checked={on}
                  onChange={() => {
                    setPicked(o.id);
                    trackEvent("price_pick", { option: o.id, location });
                  }}
                  className="h-[18px] w-[18px] accent-[#1533B8]"
                />
                <span className="min-w-0">
                  <b className="block text-[15px] font-black">{o.name}</b>
                  <span className="block text-[12px] leading-snug text-[#5A5D75]">{o.note}</span>
                </span>
                <b className="whitespace-nowrap text-[18px] font-black tabular-nums">{o.price}</b>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div aria-live="polite" className="mt-1">
        {picked === "ticket" &&
          (isSignedIn ? (
            <TicketBuyButton location={location} className="mt-3" />
          ) : (
            <div className="mt-3">
              <Link
                href="/tensaku"
                onClick={() => trackEvent("price_ticket_go", { location })}
                className="flex min-h-[52px] w-full items-center justify-center rounded-[14px] border-2 border-[#15172B] bg-white px-4 text-center text-[15px] font-black text-[#15172B] no-underline"
              >
                添削の画面へ（書いた文章を貼る）→
              </Link>
              <p className="mb-0 mt-1.5 text-xs leading-relaxed text-[#5A5D73]">1通分は、添削の結果の画面で買えます（無料登録が要ります）。はじめの3つの指摘は、登録なしで返ります。</p>
            </div>
          ))}
        {picked === "pro" && <UpgradeActions location={location} product="pro" />}
        {picked === "season" && <UpgradeActions location={location} product="season" />}
      </div>

      {scene.payer && <p className="m-0 mt-3 border-t border-[#E4E2D8] pt-2.5 text-[12.5px] font-bold leading-relaxed text-[#3A3D55]">払う人：{scene.payer}</p>}
    </div>
  );
}

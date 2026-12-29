"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// 見守りコースのご案内（保護者の方のページ）で、スマホの下に出す「申し込みへ」の帯。
// 申し込みの欄（#moushikomi）が画面に見えているあいだは、出さない。パソコンの幅では出さない。
export function MimamoriSticky({ price, label }: { price: string; label: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = document.getElementById("moushikomi");
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => setShow(!es.some((e) => e.isIntersecting)), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  if (!show) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-[1.5px] border-[#15172B] bg-white px-4 py-2.5 shadow-[0_-4px_12px_rgba(21,23,43,0.12)] sm:hidden print:hidden" style={{ paddingBottom: "calc(10px + env(safe-area-inset-bottom, 0px))" }}>
      <div className="mx-auto flex max-w-[560px] items-center gap-3">
        <p className="m-0 min-w-0 flex-1 text-[12.5px] font-bold leading-snug text-[#3A3D55]">
          <b className="block text-[15px] font-black text-[#15172B]">{price}</b>
          いつでも解約できます
        </p>
        <a href="#moushikomi" onClick={() => trackEvent("jishu_cta_click", { to: "apply", place: "mimamori_sticky" })} className="inline-flex min-h-[48px] flex-none items-center justify-center rounded-[14px] bg-[#1533B8] px-5 text-[15px] font-black text-white no-underline shadow-[0_3px_0_#0B1F7A]">
          {label}
        </a>
      </div>
    </div>
  );
}

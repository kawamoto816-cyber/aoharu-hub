"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// 導入のご案内：スクロールしても、申し込みと料金へ行けるように、下に置く細い帯。
//  - いちばん上（ページの表紙）と、申し込みフォームが見えているあいだは出さない。
//  - 入力のとちゅう（欄にカーソルがあるあいだ）も出さない（スマホのキーボードの上にかぶらないように）。
// 右上には、サイトの「登録・アカウント」の枠が固定されているので、上ではなく下に置く。

export function StickyCta({ heroId, formId }: { heroId: string; formId: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const form = document.getElementById(formId);
    if (!hero || !form || typeof IntersectionObserver === "undefined") return;
    const seen = { hero: true, form: false, typing: false };
    const update = () => setShow(!seen.hero && !seen.form && !seen.typing);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) seen.hero = e.isIntersecting;
        if (e.target === form) seen.form = e.isIntersecting;
      }
      update();
    });
    io.observe(hero);
    io.observe(form);
    // 文字を入れる欄だけ（チェックの四角を押しただけでは、帯を消さない）
    const isField = (t: EventTarget | null) =>
      t instanceof HTMLTextAreaElement ||
      t instanceof HTMLSelectElement ||
      (t instanceof HTMLInputElement && !["checkbox", "radio", "button", "submit"].includes(t.type));
    const onIn = (e: FocusEvent) => {
      if (isField(e.target)) {
        seen.typing = true;
        update();
      }
    };
    const onOut = () => {
      seen.typing = false;
      update();
    };
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      io.disconnect();
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, [heroId, formId]);

  if (!show) return null;
  return (
    <div
      data-donyu-sticky
      className="fixed inset-x-0 bottom-0 z-40 border-t-[1.5px] border-[#15172B] bg-[#FBF8EE]/95 px-3 pt-2 backdrop-blur print:hidden"
      style={{ paddingBottom: "max(8px, env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="mx-auto flex max-w-3xl gap-2">
        <a
          href="#ryokin"
          onClick={() => trackEvent("donyu_cta_click", { location: "sticky", to: "ryokin" })}
          className="flex min-h-[48px] flex-1 items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-2 text-center text-[14px] font-black text-[#15172B] no-underline"
        >
          料金を試算する
        </a>
        <a
          href={`#${formId}`}
          onClick={() => trackEvent("donyu_cta_click", { location: "sticky", to: "form" })}
          className="flex min-h-[48px] flex-[1.4] items-center justify-center rounded-[12px] border-[1.5px] border-[#15172B] bg-[#1533B8] px-2 text-center text-[14px] font-black text-white no-underline"
        >
          無料お試しを申し込む
        </a>
      </div>
    </div>
  );
}

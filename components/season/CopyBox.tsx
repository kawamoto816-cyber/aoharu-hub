"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

// コピーして使う文（リンクの HTML など）を、ボタンひとつでコピーできる箱（2026-12-20 第5便 K3）。
export function CopyBox({ label, text, place }: { label: string; text: string; place: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-[12px] border-[1.5px] border-[#15172B] bg-[#F7F6F1] p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="m-0 text-[13px] font-black">{label}</p>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
              trackEvent("link_snippet_copy", { place, label });
              setTimeout(() => setCopied(false), 2000);
            } catch {
              /* コピーできない端末では、下の文を選んでコピーする */
            }
          }}
          className="min-h-[40px] shrink-0 rounded-full border-[1.5px] border-[#15172B] bg-white px-3.5 text-[12.5px] font-black text-[#15172B]"
        >
          {copied ? "コピーしました" : "コピー"}
        </button>
      </div>
      <p className="m-0 mt-1.5 select-all break-all font-mono text-[11.5px] leading-relaxed text-[#3A3D55]">{text}</p>
    </div>
  );
}

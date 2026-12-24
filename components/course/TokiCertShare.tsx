"use client";

import { useState, useSyncExternalStore } from "react";
import { trackEvent } from "@/lib/analytics";

// 修了証を印刷する・家の人に送る（2026-12-24）。送るのはリンクだけ（名前や学校は入っていない）。
const noop = () => () => {};
export function TokiCertShare({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);
  const origin = useSyncExternalStore(noop, () => window.location.origin, () => "https://app.bluespring.co.jp");
  const phone = useSyncExternalStore(noop, () => /iPhone|iPad|iPod|Android/i.test(navigator.userAgent), () => false);
  const canShare = useSyncExternalStore(noop, () => typeof navigator.share === "function", () => false);
  const url = `${origin}${path}`;
  const text = "冬期講習の14日を、さいごまでやりました（アオハルラーン）";
  const btn = "flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] border-[#15172B] px-4 text-[15px] font-black text-[#15172B] no-underline";
  return (
    <div className="mt-3 grid gap-2 print:hidden sm:grid-cols-2">
      <button type="button" onClick={() => { trackEvent("toki_cert_print"); window.print(); }} className={`${btn} bg-[#FFE45C]`}>
        印刷する
      </button>
      {phone && (
        <a href={`https://line.me/R/share?text=${encodeURIComponent(`${text}\n${url}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("toki_cert_send", { method: "line" })} className={`${btn} bg-white`}>
          LINEで家の人に送る
        </a>
      )}
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            trackEvent("toki_cert_send", { method: "copy" });
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* コピーできない端末では、ほかの方法を使う */
          }
        }}
        className={`${btn} bg-white`}
      >
        {copied ? "コピーしました" : "リンクをコピー"}
      </button>
      {canShare && (
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.share({ title: "修了証｜アオハル冬期講習", text, url });
              trackEvent("toki_cert_send", { method: "share" });
            } catch {
              /* やめたときは何もしない */
            }
          }}
          className={`${btn} bg-white`}
        >
          ほかの方法で送る
        </button>
      )}
    </div>
  );
}

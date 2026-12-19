"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// 宣言カードを家の人に送る（LINE・リンクをコピー・共有）。送るのはリンクだけ（名前などは入っていない）。
export function SengenShare({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [origin, setOrigin] = useState("https://app.bluespring.co.jp");
  useEffect(() => {
    setOrigin(window.location.origin);
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);
  const url = `${origin}${path}`;
  const text = "2027年の学習の宣言です（アオハルラーン）";
  return (
    <div className="mt-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <a href={`https://line.me/R/share?text=${encodeURIComponent(`${text}\n${url}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("sengen_send", { method: "line" })} className="flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] border-[#15172B] bg-[#06C755] px-4 text-[15px] font-black text-white no-underline">
          LINEで送る
        </a>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url);
              setCopied(true);
              trackEvent("sengen_send", { method: "copy" });
              setTimeout(() => setCopied(false), 2000);
            } catch {
              /* コピーできない端末では、下のリンクを使う */
            }
          }}
          className="min-h-[48px] rounded-full border-[1.5px] border-[#15172B] bg-white px-4 text-[15px] font-black text-[#15172B]"
        >
          {copied ? "コピーしました" : "リンクをコピー"}
        </button>
        {canShare && (
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.share({ title: "2027年の宣言｜アオハルラーン", text, url });
                trackEvent("sengen_send", { method: "share" });
              } catch {
                /* やめたときは何もしない */
              }
            }}
            className="min-h-[48px] rounded-full border-[1.5px] border-[#15172B] bg-white px-4 text-[15px] font-black text-[#15172B] sm:col-span-2"
          >
            ほかの方法で送る
          </button>
        )}
      </div>
      <p className="m-0 mt-2 break-all rounded-[10px] bg-white px-3 py-2 text-[11.5px] leading-relaxed text-[#3A3D55]">{url}</p>
    </div>
  );
}

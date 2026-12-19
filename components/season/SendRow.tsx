"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// ページのリンクを、家の人や友だちに送る（2026-12-20 第5便 K3）。送るのはリンクと短い説明だけ（名前などは入らない）。
// LINE は、LINE Developers「LINE URL スキームで LINE の機能を使う」にある https://line.me/R/share?text=<文>。
// この URL スキームはスマホの LINE（iOS・Android）だけが対象で、パソコン版の LINE は対象外と書かれているので、スマホのときだけ出す。
// LINE のロゴや色は使わない（文字だけのボタン）。パソコンでは「リンクをコピー」と、ブラウザの共有（あれば）を出す。
export function SendRow({ path, text, place, kids = false }: { path: string; text: string; place: string; kids?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
    setPhone(typeof navigator !== "undefined" && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
  }, []);
  const url = `https://app.bluespring.co.jp${path}`;
  const msg = `${text}｜アオハルラーン`;
  const btn = "inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-[#15172B] bg-white px-3.5 text-[13.5px] font-black text-[#15172B] no-underline";
  return (
    <div className="rounded-[12px] border-[1.5px] border-dashed border-[#15172B] bg-[#FFFBE6] p-3 print:hidden">
      <p className="m-0 text-[12.5px] font-black text-[#3A3D55]">{kids ? "このページを おうちの人・友だちに 送る（リンクだけを 送ります）" : "このページを送る（リンクだけを送ります）"}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {phone && (
          <a href={`https://line.me/R/share?text=${encodeURIComponent(`${msg}\n${url}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("page_send", { place, method: "line" })} className={btn}>
            LINEで送る
          </a>
        )}
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url);
              setCopied(true);
              trackEvent("page_send", { place, method: "copy" });
              setTimeout(() => setCopied(false), 2000);
            } catch {
              /* コピーできない端末では、ほかの方法を使う */
            }
          }}
          className={btn}
        >
          {copied ? "コピーしました" : "リンクをコピー"}
        </button>
        {canShare && (
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.share({ title: msg, text: msg, url });
                trackEvent("page_send", { place, method: "share" });
              } catch {
                /* やめたときは何もしない */
              }
            }}
            className={btn}
          >
            {kids ? "ほかの 方法で 送る" : "ほかの方法で送る"}
          </button>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

// 成果カードを家の人に送る（2026-12-16 戦略キュー S21）。LINEで送る／リンクをコピー／（使える端末では）共有。
// 送るのはリンクだけ。リンクの中に、名前などの個人の情報は入っていない（lib/report/card.ts）。

export function ReportShare({ path, units }: { path: string; units: number }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [origin, setOrigin] = useState("https://app.bluespring.co.jp");
  useEffect(() => {
    setOrigin(window.location.origin);
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);
  const url = `${origin}${path}`;
  const message = `きょうの学習の記録です（アオハルラーン）\n${url}`;
  const lineUrl = `https://line.me/R/share?text=${encodeURIComponent(message)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      trackEvent("report_card_send", { method: "copy", units });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボードが使えない環境では何もしない（リンクは下に出している）
    }
  };
  const share = async () => {
    try {
      await navigator.share({ title: "きょうの成果｜アオハルラーン", text: "きょうの学習の記録です（アオハルラーン）", url });
      trackEvent("report_card_send", { method: "share", units });
    } catch {
      // 共有をやめたときは何もしない
    }
  };

  return (
    <div className="mt-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <a
          href={lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("report_card_send", { method: "line", units })}
          className="flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] border-[#15172B] bg-[#06C755] px-4 text-[15px] font-black text-white no-underline"
        >
          LINEで送る
        </a>
        <button type="button" onClick={copy} className="min-h-[48px] rounded-full border-[1.5px] border-[#15172B] bg-white px-4 text-[15px] font-black text-[#15172B]">
          {copied ? "コピーしました" : "リンクをコピー"}
        </button>
        {canShare && (
          <button type="button" onClick={share} className="min-h-[48px] rounded-full border-[1.5px] border-[#15172B] bg-white px-4 text-[15px] font-black text-[#15172B] sm:col-span-2">
            ほかの方法で送る
          </button>
        )}
      </div>
      <p className="m-0 mt-2 break-all rounded-[10px] bg-white px-3 py-2 text-[11.5px] leading-relaxed text-[#3A3D55]">{url}</p>
    </div>
  );
}

/** 成果カードが開かれたことを1回数える（送られた先で開かれたときだけ置く） */
export function ReportViewPing({ units }: { units: number }) {
  useEffect(() => {
    trackEvent("report_view", { units });
  }, [units]);
  return null;
}

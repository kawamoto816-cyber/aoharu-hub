"use client";

import { trackEvent } from "@/lib/analytics";

// 学校に出す記録のページで、印刷の画面を開くボタン（印刷すると、このボタン自身は紙に出ない）。
// event を渡すと、おした数を GA4 に送る（まとめ・一問一答・プリント。2026-12-19）。
export function PrintButton({ className, event, id }: { className?: string; event?: string; id?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (event) trackEvent(event, id ? { id } : undefined);
        window.print();
      }}
      className={className}
    >
      印刷する・PDFで保存する
    </button>
  );
}

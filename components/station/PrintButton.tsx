"use client";

// 学校に出す記録のページで、印刷の画面を開くボタン（印刷すると、このボタン自身は紙に出ない）。
export function PrintButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      印刷する・PDFで保存する
    </button>
  );
}

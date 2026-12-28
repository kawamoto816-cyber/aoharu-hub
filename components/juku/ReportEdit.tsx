"use client";

import type { ClipboardEvent, FormEvent, KeyboardEvent } from "react";

// 月ごとの学習レポート（components/juku/MonthReport.tsx）の、紙の上で直せる所（名前・先生からのひとこと）。
// 打った文字は、その画面の中だけにある（どこにも送らない・保存しない）。印刷すると、打ったとおりに紙に出る。
// 入力欄（input・textarea）ではなく、書きかえられる文字にしてある：印刷のとき、長さに合わせて枠がのび、紙の大きさを測る部品（ReportPrintFit）も、同じ高さで測れるため。

/** はりつけは、文字だけにする（色や大きさを持ちこまない） */
function pastePlain(e: ClipboardEvent<HTMLElement>, oneLine: boolean) {
  e.preventDefault();
  const raw = e.clipboardData.getData("text/plain").replace(/\r/g, "");
  const text = oneLine ? raw.replace(/\s*\n+\s*/g, " ").trim() : raw;
  const sel = window.getSelection();
  if (!text || !sel || !sel.rangeCount) return;
  const range = sel.getRangeAt(0);
  range.deleteContents();
  range.insertNode(document.createTextNode(text));
  range.collapse(false);
}

/** 全部消したときに、ブラウザが残す改行を取りのぞく（「まだ何も打っていない」ときの案内を、もう一度出すため） */
function tidy(e: FormEvent<HTMLElement>) {
  const el = e.currentTarget;
  if (!el.textContent) el.replaceChildren();
}

/** 1行の文字（名前）。Enter では改行しない */
export function EditLine({ text, label, placeholder }: { text: string; label: string; placeholder: string }) {
  return (
    <span
      role="textbox"
      aria-label={label}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      data-ph={placeholder}
      className="mr-edit mr-line"
      onKeyDown={(e: KeyboardEvent<HTMLElement>) => {
        // 日本語の変換を決める Enter は、そのまま通す
        if (e.key === "Enter" && !e.nativeEvent.isComposing) e.preventDefault();
      }}
      onPaste={(e) => pastePlain(e, true)}
      onDrop={(e) => e.preventDefault()}
      onInput={tidy}
    >
      {text}
    </span>
  );
}

/** 何行かの文字（先生からのひとこと） */
export function EditNote({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div
      role="textbox"
      aria-multiline="true"
      aria-label={label}
      contentEditable
      suppressContentEditableWarning
      data-ph={placeholder}
      className="mr-edit mr-note"
      onPaste={(e) => pastePlain(e, false)}
      onDrop={(e) => e.preventDefault()}
      onInput={tidy}
    />
  );
}

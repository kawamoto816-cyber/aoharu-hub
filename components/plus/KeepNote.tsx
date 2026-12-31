"use client";

import { useEffect, useState } from "react";
import { TOC_LIVE } from "@/lib/toc/flags";
import { keepText } from "@/lib/plus/keep-note";
import { STATE_EVENT, STATE_KEY, type SaveKey } from "@/lib/plus/save";

// 「記録は、この端末に保存されます」の1文（決まりは lib/plus/keep-note.ts）。
// 公開の前は、前の文のまま。公開のあとは、プラスルームの人には「アカウントに保存されます」、
// それ以外の人には「◯月◯日からは、その日かぎり」→ 切りかえのあとは「その日かぎり」。
// プラスルームかどうかは、「セーブ」（components/plus/PlusSync.tsx）が端末に書いた印（STATE_KEY）を見る（お知らせの帯と同じ）。
// はじめの表示は、サーバーと同じ（プラスルームでない人・切りかえの前の文）。開いてから、その人の文に変わる。
export function KeepNote({ what, before, base, lead, k, after, tail }: { what: string; before: string; base?: string; lead?: string; k?: SaveKey; after?: string; tail?: string }) {
  const live = TOC_LIVE.plusRoom;
  const [st, setSt] = useState<{ plus: boolean; now: number } | null>(null);
  useEffect(() => {
    if (!live) return;
    const read = () => {
      let plus = false;
      try {
        plus = window.localStorage.getItem(STATE_KEY) === "plus";
      } catch {
        // 読めないときは、プラスルームでない人の文
      }
      setSt({ plus, now: Date.now() });
    };
    read();
    window.addEventListener(STATE_EVENT, read);
    return () => window.removeEventListener(STATE_EVENT, read);
  }, [live]);
  return <>{keepText({ live, plus: st?.plus ?? false, now: st?.now ?? 0, what, before, base, lead, key: k, after, tail })}</>;
}

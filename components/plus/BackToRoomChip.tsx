"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { useReadLog } from "@/lib/lecture/readLog";
import { PLUS } from "@/lib/plus/config";

// あなたの部屋（アオハル プラスルーム）のクエストや入口から、まなぶのページへ来た人にだけ出す「← あなたの部屋」（2026-12-31）。
// 授業のページは長いので、読み終えたあとに、いちばん上までもどらなくても部屋へ帰れるようにする（クエスト → 授業 → 部屋、の輪を閉じる）。
//   ・部屋のリンクには ?from=plus が付いている（components/plus/RoomStart.tsx の fromPlus）。それを見て、このタブの中だけで覚える（sessionStorage）。
//   ・「×」で消せる。部屋から来ていない人には、何も出さない（いまのページの見た目は変えない）。
//   ・出すのは、まなぶ（/learn）の中だけ。自習室（/station/room）には、自分の「もどる道」がある（components/station/MimamoriToday.tsx）。
//   ・図解の授業（/learn/lecture/<単元>）を読み終えたら、「✓ 読みおわり → あなたの部屋へ」に変わる（クエストが済んだことが、その場で分かるように）。
// 値段・申し込みは書かない（生徒の画面）。

const KEY = "aoharu.plus.from";
const EVENT = "aoharu-plus-from";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}
function on(): boolean {
  try {
    return window.sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}
function set(v: boolean) {
  try {
    if (v) window.sessionStorage.setItem(KEY, "1");
    else window.sessionStorage.removeItem(KEY);
  } catch {
    // 覚えられない環境では、出さないだけ
  }
  window.dispatchEvent(new Event(EVENT));
}

/** このタブに、あなたの部屋（アオハル プラスルーム）から来たか（自習室の「集中中」の画面で、部屋への近道を出すのにも使う） */
export function useFromPlus(): boolean {
  return useSyncExternalStore(subscribe, on, () => false);
}

export function BackToRoomChip() {
  const path = usePathname() ?? "";
  const show = useFromPlus();
  useEffect(() => {
    // 部屋から来たら覚える。部屋にもどったら、忘れる
    if (path === PLUS.path) set(false);
    else if (new URLSearchParams(window.location.search).get("from") === "plus") set(true);
  }, [path]);
  // いま開いている図解の授業を、読み終えたか（読んだ記録は、この端末の中。lib/lecture/readLog.ts）
  const log = useReadLog();
  const unit = path.startsWith("/learn/lecture/") ? (path.split("/")[3] ?? "") : "";
  const done = !!unit && !!log.read[unit];
  if (!show || !path.startsWith("/learn")) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-start px-3 pb-[max(12px,env(safe-area-inset-bottom))] print:hidden">
      <div className={`pointer-events-auto flex items-center overflow-hidden rounded-full border-2 border-[#15172B] shadow-[3px_3px_0_#15172B] ${done ? "bg-[#D5F0E0]" : "bg-[#FFE45C]"}`}>
        <Link href={PLUS.path} className="flex min-h-[44px] items-center pl-4 pr-2 text-[13.5px] font-black text-[#15172B] no-underline" aria-live="polite">
          {done ? "✓ 読みおわり → あなたの部屋へ" : "← あなたの部屋"}
        </Link>
        <button type="button" onClick={() => set(false)} aria-label="「あなたの部屋」へのボタンを消す" className="flex min-h-[44px] cursor-pointer items-center border-l-[1.5px] border-[#15172B]/40 bg-transparent px-3 text-[15px] font-black text-[#15172B]">
          ×
        </button>
      </div>
    </div>
  );
}

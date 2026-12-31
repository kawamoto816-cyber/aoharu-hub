"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { PLUS } from "@/lib/plus/config";
import { NOTICE_HIDE_DAYS, noticeCopy, noticeOn, noticePhase, type NoticePhase } from "@/lib/plus/notice";
import { STATE_EVENT, STATE_KEY } from "@/lib/plus/save";

// 「学習の記録が、その日かぎりになる」お知らせの帯（app/layout.tsx に置く。決まりは lib/plus/notice.ts）。
// 公開の前（live が false）は、何も出さない。プラスルームの人（お試し中もふくむ）にも出さない。
// プラスルームかどうかは、「セーブ」（components/plus/PlusSync.tsx）が端末に書いた印（STATE_KEY）を見る。まだ分からないあいだは出さない。
// 値段と申し込みのことは書かない。「×」で閉じると、7日は出さない。

const HIDE_KEY = "aoharu.plus.notice.off";
const DAY = 86_400_000;

export function PlusNotice({ live }: { live: boolean }) {
  const { isLoaded, isSignedIn } = useAuth();
  return <NoticeBand live={live} loaded={isLoaded} signedIn={!!isSignedIn} />;
}

/** 帯の中身（ログインしているかどうかは、外から受け取る） */
export function NoticeBand({ live, loaded, signedIn }: { live: boolean; loaded: boolean; signedIn: boolean }) {
  const path = usePathname() ?? "";
  const [phase, setPhase] = useState<NoticePhase>(null);
  const [plus, setPlus] = useState<"plus" | "no" | "">("");
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!live) return;
    const read = () => {
      try {
        const v = window.localStorage.getItem(STATE_KEY);
        setPlus(v === "plus" || v === "no" ? v : "");
        const off = Number(window.localStorage.getItem(HIDE_KEY)) || 0;
        setHidden(Date.now() - off < NOTICE_HIDE_DAYS * DAY);
      } catch {
        setHidden(true);
      }
      setPhase(noticePhase(Date.now(), live));
    };
    read();
    window.addEventListener(STATE_EVENT, read);
    return () => window.removeEventListener(STATE_EVENT, read);
  }, [live]);

  if (!live || !phase || hidden || !loaded || !noticeOn(path)) return null;
  // ログイン中：プラスルームでないと分かったときだけ出す。ログインしていない人には出す
  if (signedIn && plus !== "no") return null;
  const c = noticeCopy(phase, signedIn);
  const close = () => {
    try {
      window.localStorage.setItem(HIDE_KEY, String(Date.now()));
    } catch {
      // 書けなくても、この画面では閉じる
    }
    setHidden(true);
  };
  return (
    <div className="border-b-[1.5px] border-[#15172B] bg-[#FFFBE6] text-[#15172B] print:hidden" role="note">
      <div className="mx-auto flex max-w-[1100px] items-start gap-2 px-3 py-2 sm:px-5">
        <p className="m-0 flex-1 text-[13px] font-bold leading-relaxed">
          {c.lead}
          {c.text}{" "}
          <Link href={PLUS.path} className="whitespace-nowrap font-black text-[#1533B8]">
            {c.link}
          </Link>
        </p>
        <button type="button" onClick={close} aria-label="このお知らせを閉じる" className="-mr-1 flex h-9 w-9 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[18px] font-black text-[#15172B]">
          ×
        </button>
      </div>
    </div>
  );
}

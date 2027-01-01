"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { PLUS } from "@/lib/plus/config";
import { keepHow } from "@/lib/plus/keep-note";
import { STATE_EVENT, STATE_KEY } from "@/lib/plus/save";
import { TOC_LIVE } from "@/lib/toc/flags";

// 「その日かぎり」の文（KeepNote）のとなりに出す、「残すには」の1文（2027-01-01。学年末テスト対策の入口で使う。決まりは lib/plus/keep-note.ts の keepHow）。
//   登録していない人 … 「登録すると、お試し（30日）のあいだ、記録が残ります。」＋「くわしく →」（お知らせの帯と同じ文）
//   ログイン中で、プラスルームでないと分かった人（お試しが終わった人）… 「記録を残すには →」だけ
//   プラスルームの人（お試し中もふくむ）・まだ分からないあいだ・公開の前 … 何も出さない
// 生徒が読む文なので、値段と申し込みのことは書かない。行き先は、とびら（/plus。値段は出ない）。
export function KeepHow() {
  const live = TOC_LIVE.plusRoom;
  const { isLoaded, isSignedIn } = useAuth();
  const [state, setState] = useState<"plus" | "no" | "" | null>(null);
  useEffect(() => {
    if (!live) return;
    const read = () => {
      try {
        const v = window.localStorage.getItem(STATE_KEY);
        setState(v === "plus" || v === "no" ? v : "");
      } catch {
        setState("");
      }
    };
    read();
    window.addEventListener(STATE_EVENT, read);
    return () => window.removeEventListener(STATE_EVENT, read);
  }, [live]);
  const c = state === null ? null : keepHow({ live, loaded: isLoaded, signedIn: !!isSignedIn, state });
  if (!c) return null;
  return (
    <>
      {c.text}
      <Link href={PLUS.path} className="whitespace-nowrap font-bold text-[#1533B8] underline underline-offset-2">
        {c.link}
      </Link>
    </>
  );
}

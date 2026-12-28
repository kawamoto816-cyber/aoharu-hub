"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { isJishuPath, jishuHref } from "@/lib/station/brand";
import { TOC_LIVE } from "@/lib/toc/flags";

// 自習室の中のリンク（2026-12-28）。新しい名前に切りかえる前、確認用のページ（/station/v2/…・見守りコースのご案内）の中では、
// 行き先を確認用の道（/station/v2/…）にする。本番のページ・切りかえたあとは、ふつうの Link と同じ（行き先は変えない）。
// サーバーの部品からも、画面の部品からも使える（いまのURLで見分けるので、何も渡さなくてよい）。

/** この画面を、新しい名前（アオハル オンライン自習室）で出すか。画面の部品（"use client"）用。サーバーの部品は lib/station/preview.ts の jishuNow() */
export function useJishu(): boolean {
  const path = usePathname() ?? "";
  return TOC_LIVE.jishushitsu || isJishuPath(path);
}

/** 自習室の中のリンク先を作る関数（確認用のページでは /station/v2/… になる） */
export function useStHref(): (href: string) => string {
  const path = usePathname() ?? "";
  const on = isJishuPath(path);
  return (href: string) => jishuHref(href, on);
}

/** 自習室の中のリンク。href は "/station/…" の文字で渡す */
export function StLink({ href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const st = useStHref();
  return <Link href={st(href)} {...rest} />;
}

import "server-only";
import { cache } from "react";
import { TOC_LIVE } from "@/lib/toc/flags";
import { jishuHref } from "./brand";

// 確認用のページ（app/station/v2/…）で、本番と同じページの部品を「新しい名前」で描くための印（2026-12-28）。
// サーバーの部品だけが読む（画面の部品は components/station/StLink.tsx の useJishu() を使う）。
//
// しくみ：React の cache() は、1回の表示（1つのリクエスト）のあいだだけ同じ入れ物を返す。
//   確認用のページが、中身を描く前に markJishuPreview() を呼ぶ → その表示のあいだ、下の部品（StationShell・各ページの文）が jishuNow() で読める。
//   本番のページは印をつけないので、いつも「スイッチ（lib/toc/flags.ts の jishushitsu）」のとおりになる。ほかの人の表示には、うつらない。
// 切りかえたあと（jishushitsu が true）は、どちらも「新しい名前」になる。app/station/v2 を消すときに、このファイルの印も要らなくなる
// （jishuNow は TOC_LIVE.jishushitsu を返すだけにしてよい）。

const store = cache(() => ({ on: false }));

/** 確認用のページ（app/station/v2/…）が、中身を描く前に呼ぶ */
export function markJishuPreview(): void {
  store().on = true;
}

/** この表示は、確認用のページか */
export const jishuPreviewNow = (): boolean => store().on;

/** この表示を、新しい名前（アオハル オンライン自習室）で出すか。スイッチが入っているか、確認用のページのとき */
export const jishuNow = (): boolean => TOC_LIVE.jishushitsu || store().on;

/** 自習室の中のリンク先。確認用のページでは、確認用の道（/station/v2/…）にして返す（lib/station/brand.ts の jishuHref） */
export const stHref = (href: string): string => jishuHref(href, store().on);

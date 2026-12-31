"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { PREVIEW_KEY, STATE_EVENT, STATE_KEY, hashOf, type PushItem } from "@/lib/plus/save";
import { clearSynced, markDay, pending, syncPull, syncPush, wipeDay, type SyncIO } from "@/lib/plus/sync-core";
import { httpIO } from "@/lib/plus/sync-io";

// プラスルームの「セーブ」を、画面のうしろで動かす（見た目は何も出さない。app/layout.tsx に置く）。
//   ・ログイン中でプラスルームの人：開いたときにサーバーの記録を受け取り、開いているあいだは10秒ごとに、端末で変わった記録を送る。
//     ページを離れるときは、送っていない分を sendBeacon で送る。もどってきたとき（1分より空いていたら）は、受け取り直す。
//   ・ログアウトしたとき：サーバーに写してある記録を、この端末から消す（次にこの端末を使う人に見せないため）。
//   ・プラスルームでない人（登録なしもふくむ）：切りかえの日から、日付が変わったら「その日かぎり」の記録を消す（lib/plus/save.ts の wipeList）。
//     通信できなくて、プラスルームかどうかが分からないときは、消さない。
// 公開の前（live が false）は、何もしない。管理者が /plus を開いた端末（PREVIEW_KEY の印がある）でだけ、同期をためせる。

const EVERY_MS = 10_000;
const REPULL_MS = 30_000;
const RETURN_MS = 60_000;
const RETRY_MS = 30_000;
const RETRY_MAX = 5;
const SAVE_URL = "/api/plus/save";

const io: SyncIO = httpIO({
  url: SAVE_URL,
  fetch: (url, init) => window.fetch(url, init),
  store: () => window.localStorage,
  applied(keys) {
    // 記録を読んでいる画面に、書きかわったことを知らせる（ほかのタブで書きかわったときと同じ知らせ）
    for (const key of keys) {
      try {
        window.dispatchEvent(new StorageEvent("storage", { key, newValue: window.localStorage.getItem(key), storageArea: window.localStorage }));
      } catch {
        // 知らせられなくても、次にページを開いたときには新しい記録になる
      }
    }
  },
});

// このページを開いているあいだに、プラスルームとして合わせていたか（ログアウトを見分けるため）
let synced = false;

/** この端末に、いまの状態を書いて、お知らせの帯に知らせる（""＝分からない・ログインしていない） */
function noteState(v: "plus" | "no" | "") {
  try {
    if (v) window.localStorage.setItem(STATE_KEY, v);
    else window.localStorage.removeItem(STATE_KEY);
    window.dispatchEvent(new Event(STATE_EVENT));
  } catch {
    // 書けなくても、同期は続ける
  }
}

export function PlusSync({ live }: { live: boolean }) {
  const { isLoaded, isSignedIn, userId } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;
    let preview = false;
    try {
      preview = !live && window.localStorage.getItem(PREVIEW_KEY) === "1";
    } catch {
      return; // 端末に書けない設定のブラウザでは、何もしない
    }
    if (!live && !preview) return;
    if (!isSignedIn || !userId) {
      if (synced) {
        synced = false;
        clearSynced(io);
      }
      noteState("");
      wipeDay(io, live);
      return;
    }

    const user = hashOf(userId);
    let stopped = false;
    let busy = false;
    let timer: number | undefined;
    let retry: number | undefined;
    let tries = 0;
    let lastPull = 0;

    const flush = () => {
      try {
        const items: Record<string, PushItem> = pending(io, user);
        if (Object.keys(items).length) navigator.sendBeacon?.(SAVE_URL, JSON.stringify({ items }));
      } catch {
        // 送れなくても、次に開いたときに送られる
      }
    };
    const stop = () => {
      if (timer) window.clearInterval(timer);
      timer = undefined;
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVis);
    };
    const pull = async () => {
      lastPull = Date.now();
      const state = await syncPull(io, user).catch(() => "offline" as const);
      if (stopped) return;
      if (state === "plus") {
        synced = true;
        noteState("plus");
        markDay(io);
        if (!timer) {
          timer = window.setInterval(tick, EVERY_MS);
          window.addEventListener("pagehide", flush);
          document.addEventListener("visibilitychange", onVis);
        }
      } else if (state === "no") {
        // プラスルームではない（使えなくなった）：送るのをやめて、「その日かぎり」の決まりにする
        synced = false;
        noteState("no");
        stop();
        wipeDay(io, live);
      } else if (!timer && tries < RETRY_MAX) {
        // はじめの受け取りができなかった（通信の切れ目など）：間をあけて、もう一度ためす
        tries++;
        retry = window.setTimeout(() => void guarded(pull), RETRY_MS * tries);
      }
    };
    const guarded = async (job: () => Promise<void>) => {
      if (busy || stopped) return;
      busy = true;
      try {
        await job();
      } catch {
        // 次の回にまかせる
      } finally {
        busy = false;
      }
    };
    function tick() {
      if (document.visibilityState === "hidden") return;
      void guarded(async () => {
        const r = await syncPush(io, user);
        // サーバーが書かなかった分がある（ほかの端末が先に書いている）：受け取り直して、決め直す
        if (r.sent > r.stored && Date.now() - lastPull > REPULL_MS) await pull();
      });
    }
    function onVis() {
      if (document.visibilityState === "hidden") flush();
      else if (Date.now() - lastPull > RETURN_MS) void guarded(pull);
    }

    void guarded(pull);

    return () => {
      stopped = true;
      if (retry) window.clearTimeout(retry);
      stop();
    };
  }, [isLoaded, isSignedIn, userId, live]);

  return null;
}

import type { PushItem, Remote } from "./save";
import type { SyncIO } from "./sync-core";

// 「セーブ」の端末側の入れ物（localStorage と、/api/plus/save との通信）。components/plus/PlusSync.tsx が使う。
// 点検（scripts/check-plus-save.ts）は、同じこの関数を、にせの保存領域と手元のサーバーにつないで動かす。

export interface Store {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function httpIO(opts: {
  /** 窓口の URL（/api/plus/save） */
  url: string;
  fetch: (url: string, init?: RequestInit) => Promise<Response>;
  /** 端末の保存領域（使うときに取り出す。サーバーでの描画のときは window が無いため） */
  store: () => Store;
  now?: () => number;
  applied?: (keys: string[]) => void;
}): SyncIO {
  return {
    now: opts.now ?? (() => Date.now()),
    get: (k) => opts.store().getItem(k),
    set: (k, v) => opts.store().setItem(k, v),
    remove: (k) => opts.store().removeItem(k),
    async heads() {
      try {
        const res = await opts.fetch(opts.url, { cache: "no-store" });
        // 「プラスルームではない」と決めるのは、サーバーがはっきりそう答えたとき（200 で plus:false）だけ。
        // ログインの確認がずれたとき（401）・公開の前（404）・読めなかったとき（503）は「分からない」として、端末の記録に何もしない
        if (!res.ok) return null;
        const j = (await res.json()) as { plus?: unknown; heads?: unknown };
        if (typeof j.plus !== "boolean") return null;
        const heads: Record<string, number> = {};
        if (j.heads && typeof j.heads === "object") for (const [k, at] of Object.entries(j.heads)) if (typeof at === "number" && at > 0) heads[k] = at;
        return { plus: j.plus, heads };
      } catch {
        return null;
      }
    },
    async load(keys) {
      try {
        const res = await opts.fetch(`${opts.url}?keys=${keys.map(encodeURIComponent).join(",")}`, { cache: "no-store" });
        if (!res.ok) return null;
        const j = (await res.json()) as { plus?: unknown; items?: unknown };
        if (j.plus !== true || !j.items || typeof j.items !== "object") return null;
        const items: Record<string, Remote> = {};
        for (const [k, it] of Object.entries(j.items as Record<string, { v?: unknown; at?: unknown }>)) {
          if (it && (typeof it.v === "string" || it.v === null) && typeof it.at === "number" && it.at > 0) items[k] = { v: it.v, at: it.at };
        }
        return items;
      } catch {
        return null;
      }
    },
    async push(items: Record<string, PushItem>) {
      try {
        const body = JSON.stringify({ items });
        // keepalive：ページを閉じるところでも送りきれるように（使えるのは 64KB まで）
        const res = await opts.fetch(opts.url, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: body.length < 50_000 });
        if (!res.ok) return null;
        const j = (await res.json()) as { stored?: unknown };
        if (!j.stored || typeof j.stored !== "object" || Array.isArray(j.stored)) return null;
        const stored: Record<string, number> = {};
        for (const [k, at] of Object.entries(j.stored)) if (typeof at === "number") stored[k] = at;
        return stored;
      } catch {
        return null;
      }
    },
    applied: opts.applied,
  };
}

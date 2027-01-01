// 画像をまだ作っていない単元を、順番の表（lib/social/tangen-order.ts）の上から出す（空白区切りで標準出力へ）。
//   node scripts/sns-tangen/todo.mjs
// 環境変数：SUPABASE_URL（必須）／TANGEN_UNITS（単元idを空白区切りで。入れると、その単元だけ）／TANGEN_MAX（1回に作る数。既定 150）／
//   TANGEN_FORCE=1（作ってある単元も作り直す）
// 作ってあるかどうかは、公開の URL に manifest.json があるかで見る（鍵は使わない）。
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, "../../lib/social/tangen-order.ts"), "utf8");
const order = [...src.matchAll(/^\s*"([a-z0-9-]+)",\s*$/gm)].map((m) => m[1]);
if (order.length < 100) throw new Error(`順番の表を読めませんでした（${order.length} 単元）`);

const base = (process.env.SUPABASE_URL ?? "").replace(/\/+$/, "");
if (!base) throw new Error("SUPABASE_URL がありません");
const max = Math.max(1, Number(process.env.TANGEN_MAX || 150));
const force = process.env.TANGEN_FORCE === "1";
const asked = (process.env.TANGEN_UNITS ?? "").split(/\s+/).filter(Boolean);
for (const u of asked) if (!order.includes(u)) throw new Error(`順番の表に無い単元です: ${u}`);

async function has(unit) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(`${base}/storage/v1/object/public/shorts/tangen/${unit}/manifest.json`, { method: "HEAD", cache: "no-store" });
      if (res.ok) return true;
      if (res.status === 400 || res.status === 404) return false;
    } catch {
      /* もう一度 */
    }
    await new Promise((r) => setTimeout(r, 800));
  }
  return false;
}

const pool = asked.length ? asked : order;
const todo = [];
if (force) todo.push(...pool.slice(0, asked.length ? pool.length : max));
else {
  // 16個ずつ確かめ、要る数がそろったら止める
  for (let i = 0; i < pool.length && todo.length < max; i += 16) {
    const part = pool.slice(i, i + 16);
    const done = await Promise.all(part.map(has));
    part.forEach((u, k) => {
      if (!done[k] && todo.length < max) todo.push(u);
    });
  }
}
process.stdout.write(todo.join(" "));

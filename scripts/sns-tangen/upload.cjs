/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS のまま node で動かすスクリプト */
// 1単元ぶんの画像と manifest.json を、Supabase Storage（shorts/tangen/<単元id>/）に置く。
//   使い方（ほかのスクリプトから）：await uploadUnit(dir, unit)
// 画像を先に置き、manifest.json を最後に置く（manifest があれば、画像はそろっている、という決まりにする）。
// 環境変数：SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
const fs = require("fs");
const path = require("path");

async function put(file, key, type) {
  const base = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const role = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!base || !role) throw new Error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY がありません");
  const body = fs.readFileSync(file);
  let last = "";
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(`${base}/storage/v1/object/shorts/${key}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${role}`, apikey: role, "Content-Type": type, "x-upsert": "true", "cache-control": "3600" },
        body,
      });
      if (res.ok) return;
      last = `HTTP ${res.status} ${(await res.text().catch(() => "")).slice(0, 160)}`;
    } catch (e) {
      last = String((e && e.message) || e);
    }
    await new Promise((r) => setTimeout(r, 2000 * (i + 1)));
  }
  throw new Error(`アップロードできませんでした: ${key}（${last}）`);
}

async function uploadUnit(dir, unit) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, "manifest.json"), "utf8"));
  if (manifest.unit !== unit) throw new Error("manifest.json の単元がちがいます");
  const files = [];
  for (let i = 1; i <= manifest.x.n; i++) files.push(`x-${i}.jpg`);
  for (let i = 1; i <= manifest.ig.n; i++) files.push(`ig-${i}.jpg`);
  for (const f of files) {
    const p = path.join(dir, f);
    const b = fs.readFileSync(p);
    if (b.length < 1000 || b[0] !== 0xff || b[1] !== 0xd8) throw new Error(`JPEG ではありません: ${f}`);
    await put(p, `tangen/${unit}/${f}`, "image/jpeg");
  }
  await put(path.join(dir, "manifest.json"), `tangen/${unit}/manifest.json`, "application/json");
  return files.length;
}

module.exports = { uploadUnit };

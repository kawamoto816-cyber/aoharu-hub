/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS のまま node で動かすスクリプト */
// 「1投稿＝1単元」の画像を、単元ごとに 撮る → 組み立てる →（--upload のとき）Supabase Storage に置く。
//   node scripts/sns-tangen/render.cjs --units <units.json> --out <作業フォルダ> --font-dir <@fontsource/zen-kaku-gothic-new のフォルダ>
//        [--base https://app.bluespring.co.jp] [--formats ig,x] [--upload] [--keep 8] [--cap-font-dir <フォルダ>] <単元id> ...
//   --keep N … 確かめ用に、はじめの N 単元の画像を <作業フォルダ>/post/ に残す（ほかは、置いたあとで消す）。--upload なしのときは全部残す。
//   --cap-font-dir … 手もと（外の書体を読めない場所）で撮るときだけ。本番のページを撮るときは要らない。
// 環境変数：TANGEN_MINUTES（この分数をすぎたら、新しい単元を始めない。既定 50）
// 失敗した単元は1回やり直す。だめな単元が多いとき（全体の2割と3つの大きい方をこえる、または1つもできない）は、終了コード1。
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { capUnit } = require("./capture.cjs");
const { composeUnit } = require("./compose.cjs");
const { uploadUnit } = require("./upload.cjs");

function args(argv) {
  const o = { ids: [], formats: ["ig", "x"], base: "https://app.bluespring.co.jp", keep: 0, upload: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--units") o.units = argv[++i];
    else if (a === "--out") o.out = argv[++i];
    else if (a === "--font-dir") o.fontDir = argv[++i];
    else if (a === "--cap-font-dir") o.capFontDir = argv[++i];
    else if (a === "--base") o.base = argv[++i].replace(/\/+$/, "");
    else if (a === "--formats") o.formats = argv[++i].split(",").filter(Boolean);
    else if (a === "--keep") o.keep = Number(argv[++i]);
    else if (a === "--upload") o.upload = true;
    else if (a.startsWith("--")) throw new Error("知らない指定: " + a);
    else o.ids.push(a);
  }
  if (!o.units || !o.out || !o.fontDir) throw new Error("--units・--out・--font-dir を指定してください");
  if (!fs.existsSync(path.join(o.fontDir, "700.css"))) throw new Error("書体のフォルダに 700.css がありません: " + o.fontDir);
  return o;
}

(async () => {
  const o = args(process.argv.slice(2));
  const by = new Map(JSON.parse(fs.readFileSync(o.units, "utf8")).map((u) => [u.unit, u]));
  const capDir = path.join(o.out, "cap");
  const outDir = path.join(o.out, "post");
  fs.mkdirSync(capDir, { recursive: true });
  fs.mkdirSync(outDir, { recursive: true });
  const until = Date.now() + Math.max(1, Number(process.env.TANGEN_MINUTES || 50)) * 60_000;
  const rows = [];
  let browser = await chromium.launch();
  let ok = 0, ng = 0, kept = 0, left = 0;
  for (const [idx, id] of o.ids.entries()) {
    if (Date.now() > until) { left = o.ids.length - idx; break; }
    const u = by.get(id);
    let err = u ? "" : "授業のデータに無い単元";
    let res = null;
    for (let attempt = 0; u && attempt < 2 && !res; attempt++) {
      try {
        await capUnit(browser, u, { base: o.base, capDir, fontDir: o.capFontDir });
        res = await composeUnit(browser, u, { capDir, outDir, fontDir: o.fontDir, formats: o.formats });
        if (o.upload) {
          if (!res.manifest) throw new Error("manifest が作れない（ig と x の両方が要る）");
          await uploadUnit(path.join(outDir, id), id);
        }
        err = "";
      } catch (e) {
        res = null;
        err = String((e && e.message) || e).replace(/\s+/g, " ").slice(0, 200);
        if (attempt === 0) { await browser.close().catch(() => {}); browser = await chromium.launch(); }
      }
    }
    fs.rmSync(path.join(capDir, id), { recursive: true, force: true });
    if (res) {
      ok++;
      console.log("OK", id, o.formats.map((k) => `${k}=${res[k].n}`).join(" "));
      rows.push([id, "OK", o.formats.map((k) => `${k}=${res[k].n}`).join(" ")]);
      if (o.upload && kept >= o.keep) fs.rmSync(path.join(outDir, id), { recursive: true, force: true });
      else kept++;
    } else {
      ng++;
      console.log("NG", id, err);
      rows.push([id, "NG", err]);
      fs.rmSync(path.join(outDir, id), { recursive: true, force: true });
    }
    // 長く回すときは、ブラウザを時々入れかえる
    if ((ok + ng) % 40 === 0) { await browser.close().catch(() => {}); browser = await chromium.launch(); }
  }
  await browser.close().catch(() => {});
  fs.writeFileSync(path.join(o.out, "summary.tsv"), rows.map((r) => r.join("\t")).join("\n") + "\n");
  console.log(`END できた ${ok}・だめ ${ng}・時間切れで次回 ${left}`);
  if ((ok === 0 && ng > 0) || ng > Math.max(3, Math.floor((ok + ng) * 0.2))) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });

/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS のまま node で動かすスクリプト */
// 1単元ぶんの「実際のアプリの画面」を撮る（単元ページ /learn/lecture/<単元id> の部品を、1つずつ）。
//   ほかのスクリプトから：await capUnit(browser, u, { base, capDir, fontDir })
// 撮るもの（どれも、アプリがいま出している画面そのまま。文は書きかえない。写真（資料）は撮らない）：
//   try-q.png … 「ためす」の1問め（答えを見る前）　／　try-a.png … 同じ問い（答えを見たあと）
//   points.png … この単元の要点
//   fig<k>-h.png … 図のある節（k番め）の見出し　／　fig<k>.png … その節の図（図のある節は、ぜんぶ撮る）
//   mis1.png, mis2.png … よくあるまちがい（1つめ・2つめ）
// 背景（方眼の紙）は透明にして撮り、組み立てるとき（compose.cjs）に同じ紙を下にしく。
// 計測（Google タグ）は読みこまない（撮影が、アクセスの数に入らないように）。
const fs = require("fs");
const path = require("path");
const PAD = 8; // 影（3px）まで入れる

async function route(page, fontDir) {
  await page.route(/googletagmanager\.com|google-analytics\.com|analytics\.google\.com|doubleclick\.net|clarity\.ms/, (r) => r.abort());
  if (!fontDir) return;
  // 手もと（外の書体を読めない場所）で撮るときだけ：本番と同じ書体（Zen Kaku Gothic New）をファイルから読ませる
  await page.route(/fonts\.googleapis\.com|fonts\.gstatic\.com|clerk\.example/, (r) => r.abort());
  await page.route("http://fonts.local/**", (r) => {
    const f = path.join(fontDir, decodeURIComponent(new URL(r.request().url()).pathname));
    if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: "" });
    r.fulfill({ status: 200, contentType: f.endsWith(".css") ? "text/css" : "font/woff2", headers: { "access-control-allow-origin": "*" }, body: fs.readFileSync(f) });
  });
}

async function prep(page, fontDir) {
  const font = fontDir
    ? ["400", "500", "700", "900"].map((w) => `@import url("http://fonts.local/${w}.css");`).join("\n") +
      `\nmain, main *:not(code):not(pre):not(kbd), header, header * { font-family: "Zen Kaku Gothic New", "Noto Sans CJK JP", sans-serif !important; }`
    : "";
  await page.addStyleTag({
    content: `${font}
    nextjs-portal{display:none!important}
    html, body, main { background: transparent !important; background-image: none !important; }
    [class~="fixed"],[class~="sticky"]{display:none!important} html{scroll-behavior:auto!important} *{animation:none!important;transition:none!important}`,
  });
  await page.waitForTimeout(400);
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.waitForTimeout(300);
  await page.evaluate(async () => { await document.fonts.ready; });
}

async function shot(page, locator, file) {
  const el = locator.first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(120);
  const b = await el.boundingBox();
  if (!b) throw new Error("見つからない: " + path.basename(file));
  const vp = page.viewportSize();
  const clip = { x: Math.max(0, b.x - PAD), y: Math.max(0, b.y - PAD), width: Math.min(vp.width, b.width + PAD * 2), height: b.height + PAD * 2 };
  await page.screenshot({ path: file, clip, fullPage: false, omitBackground: true });
  return { w: Math.round(clip.width), h: Math.round(clip.height) };
}

/** u＝export-units.ts の1件（unit, figs[{k,type}]）。撮れたら meta を返す（capDir/<単元id>/meta.json にも書く）。 */
async function capUnit(browser, u, opts) {
  const dir = path.join(opts.capDir, u.unit);
  fs.mkdirSync(dir, { recursive: true });
  // 高さを大きくとって、長い図も1枚で撮れるようにする
  const ctx = await browser.newContext({ viewport: { width: 390, height: 2600 }, deviceScaleFactor: 3, locale: "ja-JP", timezoneId: "Asia/Tokyo" });
  try {
    const page = await ctx.newPage();
    const meta = { unit: u.unit, sizes: {} };
    await route(page, opts.fontDir);
    const res = await page.goto(`${opts.base}/learn/lecture/${u.unit}`, { waitUntil: "domcontentloaded", timeout: 90000 });
    if (!res || !res.ok()) throw new Error(`ページを開けませんでした (HTTP ${res ? res.status() : "?"})`);
    await page.waitForSelector("#lec-try", { timeout: 30000 });
    await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await prep(page, opts.fontDir);
    const tr = page.locator("#lec-try");
    meta.sizes.tryq = await shot(page, tr, path.join(dir, "try-q.png"));
    meta.sizes.points = await shot(page, page.locator('section[aria-label="この単元の要点"]'), path.join(dir, "points.png"));
    meta.figs = [];
    for (const f of u.figs || []) {
      const fig = page.locator(`#lec-s${f.k} figure[aria-describedby]`);
      if (!(await fig.count())) continue;
      const hs = await shot(page, page.locator(`#lec-s${f.k}-h`), path.join(dir, `fig${f.k}-h.png`));
      const fs2 = await shot(page, fig, path.join(dir, `fig${f.k}.png`));
      meta.figs.push({ k: f.k, type: f.type, hw: hs.w, hh: hs.h, w: fs2.w, h: fs2.h });
    }
    const mis = page.locator('section[aria-labelledby="lec-mis"] li');
    const nm = Math.min(2, await mis.count());
    if (nm < 1) throw new Error("「よくあるまちがい」が見つからない");
    for (let i = 0; i < nm; i++) meta.sizes["mis" + (i + 1)] = await shot(page, mis.nth(i), path.join(dir, `mis${i + 1}.png`));
    // ためす（1問め：答えを見たあと）。「できた」「まだ」の2つのボタンが出たら、答えが開いている
    let opened = false;
    for (let k = 0; k < 5 && !opened; k++) {
      const see = tr.getByRole("button").first();
      await see.scrollIntoViewIfNeeded().catch(() => {});
      await see.click({ timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(700);
      opened = (await tr.getByRole("button").count()) >= 2;
      if (!opened) await page.waitForTimeout(1500);
    }
    meta.tryOpened = opened;
    if (!opened) throw new Error("「ためす」の答えが開かなかった");
    meta.sizes.trya = await shot(page, tr, path.join(dir, "try-a.png"));
    fs.writeFileSync(path.join(dir, "meta.json"), JSON.stringify(meta));
    return meta;
  } finally {
    await ctx.close().catch(() => {});
  }
}

module.exports = { capUnit };

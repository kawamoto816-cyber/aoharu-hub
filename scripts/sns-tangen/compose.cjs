/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS のまま node で動かすスクリプト */
// 撮った画面（capDir/<単元id>/*.png）を、投稿の画像に組み立てる。
//   ほかのスクリプトから：await composeUnit(browser, u, { capDir, outDir, fontDir, formats })
// できるもの（outDir/<単元id>/）：
//   ig-1.jpg〜（1080×1350。Instagram。6枚まで）／x-1.jpg〜（1080×1350。X。4枚まで）／tt-1.jpg〜（1080×1920。TikTok。6枚まで）
//   manifest.json（単元id・枚数・1枚ずつの中身の名前）
// ならび（じゅんさんの指示 2027-01-01：「図解を中心に、パッと見てわかるものを、トップ画面に」）：
//   Instagram・TikTok：図解 → 図解（2つめ）→ 要点 → まず1問 → よくあるまちがい → まず1問の答え
//   X：図解 → 要点 → まず1問 → 答えと、よくあるまちがい（2つならべると字が小さくなりすぎるときは、答えだけ）
// 画面の部品は、アプリが出している絵のまま（大きさを合わせるだけ）。足す文字は、単元名・学年・枚数・下の案内だけ。
const fs = require("fs");
const path = require("path");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const FOOT = "つづきは「アオハルラーン」で。登録なしで始められます（無料。一部の機能は有料）";
// TikTok（9:16）は、下の約300pxと右の約130pxにアプリのボタンや説明文が重なるので、そこに大事なものを置かない。案内は2行に分けて、幅900pxまで。
const FOOT_TALL = ["つづきは「アオハルラーン」で。", "登録なしで始められます（無料。一部の機能は有料）"];
const SITE = "app.bluespring.co.jp/learn";
const FORMATS = { ig: { H: 1350, mode: "full" }, x: { H: 1350, mode: "x" }, tt: { H: 1920, mode: "full" } };

// 図のえらび方：ぱっと見てわかる型（u.figs の順）を先に。たて長すぎる図（高さが幅の1.45倍より大きい）は後ろに回す。
function pickFigs(u, meta) {
  const got = new Map((meta.figs || []).map((f) => [f.k, f]));
  const ranked = (u.figs || []).filter((f) => got.has(f.k)).map((f, i) => ({ ...f, i, tall: got.get(f.k).h / got.get(f.k).w > 1.45 }));
  ranked.sort((a, b) => (a.tall ? 1 : 0) - (b.tall ? 1 : 0) || a.i - b.i);
  return ranked.slice(0, 2);
}

function slides(u, has, mode, meta, xAnswerOnly) {
  const img = (f) => `<img src="/img/${f}" alt="">`;
  const figs = pickFigs(u, meta);
  const figBody = (f) => (has(`fig${f.k}-h.png`) ? img(`fig${f.k}-h.png`) : "") + img(`fig${f.k}.png`);
  const s = [];
  if (figs[0]) s.push({ step: "図解", note: "", body: figBody(figs[0]) });
  if (mode !== "x" && figs[1]) s.push({ step: "図解", note: "", body: figBody(figs[1]) });
  s.push({ step: "要点", note: "", body: img("points.png") });
  s.push({ step: "まず1問", note: "頭の中で答えてから、次へ。答えは最後の1枚にあります。", body: img("try-q.png") });
  if (mode === "x" && xAnswerOnly) {
    s.push({ step: "まず1問の答え", note: "", body: img("try-a.png") });
  } else if (mode === "x") {
    s.push({ step: "答えと、よくあるまちがい", note: "", body: `<p class="lab">まず1問の答え</p>${img("try-a.png")}<p class="lab">よくあるまちがい</p>${img("mis1.png")}` });
  } else {
    s.push({ step: "よくあるまちがい", note: "", body: img("mis1.png") + (has("mis2.png") ? img("mis2.png") : "") });
    s.push({ step: "まず1問の答え", note: "", body: img("try-a.png") });
  }
  return s;
}

function html(u, H, ss) {
  // 右上のふだ：高校は科目名（数学Ⅰ・日本史探究 など）だけ。英語（文法・技能・語彙）は「高校・英語・文法」
  const g = String(u.group || "").replace(/[　 ].*$/, "");
  const tag = u.level === "高校" ? (u.subject === "英語" ? ["高校", "英語", g] : ["高校", g]).join("・") : [u.level, u.subject, u.group].filter(Boolean).join("・");
  const nameSize = u.name.length <= 9 ? 76 : u.name.length <= 13 ? 62 : u.name.length <= 18 ? 50 : 42;
  const tall = H > 1500;
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
${["400", "500", "700", "900"].map((w) => `@import url("http://fonts.local/${w}.css");`).join("\n")}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;background:#fff;font-family:"Zen Kaku Gothic New","Noto Sans CJK JP",sans-serif;color:#15172B}
.page{width:1080px;height:${H}px;position:relative;overflow:hidden;display:flex;flex-direction:column;padding:${tall ? "150px 48px 300px" : "44px 48px 36px"};
  background-color:#F7F6F1;background-image:linear-gradient(#E4E2D8 2px,transparent 2px),linear-gradient(90deg,#E4E2D8 2px,transparent 2px);background-size:74px 74px}
.top{display:flex;align-items:center;gap:16px;flex:none}
.badge{width:62px;height:62px;border-radius:16px;background:#1533B8;color:#fff;font-weight:900;font-size:36px;display:flex;align-items:center;justify-content:center;flex:none}
.brand{font-weight:900;font-size:36px;letter-spacing:.01em}
.tag{margin-left:auto;background:#FFE45C;border:3px solid #15172B;border-radius:999px;padding:8px 24px 10px;font-weight:900;font-size:28px;white-space:nowrap}
.ttl{flex:none;margin-top:30px}
.step{display:inline-flex;align-items:center;gap:12px;font-weight:900;font-size:30px;color:#1533B8}
.step b{background:#15172B;color:#fff;border-radius:12px;padding:3px 16px 5px;font-size:28px}
h1{font-weight:900;font-size:${nameSize}px;line-height:1.18;margin-top:10px;letter-spacing:.005em}
.note{font-weight:700;font-size:28px;color:#3A3D55;margin-top:12px}
.content{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;margin-top:20px${tall ? ";padding-right:84px" : ""}}
.stack{display:flex;flex-direction:column;align-items:stretch;gap:6px}
.stack img{display:block;width:100%;height:auto}
.lab{font-weight:900;font-size:30px;color:#1533B8;margin:10px 0 0 12px}
.foot{flex:none;margin-top:18px;border-top:3px dashed #C9C6B4;padding-top:16px;display:flex;flex-direction:column;gap:4px${tall ? ";max-width:900px" : ""}}
.foot p{font-weight:700;font-size:${tall ? 27 : 24.5}px;color:#3A3D55;line-height:1.4}
.foot b{font-weight:900;font-size:${tall ? 32 : 30}px;color:#15172B}
</style></head><body>
${ss.map((s, i) => `<div class="page" id="p${i + 1}">
<div class="top"><div class="badge">ア</div><div class="brand">アオハルラーン</div><div class="tag">${esc(tag)}</div></div>
<div class="ttl"><div class="step"><b>${i + 1}/${ss.length}</b>${esc(s.step)}</div><h1>${esc(u.name)}</h1>${s.note ? `<p class="note">${esc(s.note)}</p>` : ""}</div>
<div class="content"><div class="stack">${s.body}</div></div>
<div class="foot">${tall ? FOOT_TALL.map((t) => `<p>${esc(t)}</p>`).join("") : `<p>${esc(FOOT)}</p>`}<b>${SITE}</b></div>
</div>`).join("\n")}
<script>
window.fit = async () => {
  await document.fonts.ready;
  await Promise.all(Array.from(document.images).map((im) => im.complete ? 0 : new Promise((r) => { im.onload = r; im.onerror = r; })));
  const out = [];
  for (const c of document.querySelectorAll('.content')) {
    const st = c.querySelector('.stack'); const cs = getComputedStyle(c);
    let w = Math.floor(c.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)); st.style.width = w + 'px';
    for (let k = 0; k < 6; k++) { const h = st.getBoundingClientRect().height, a = c.clientHeight; if (h <= a + 0.5) break; w = Math.max(430, Math.floor(w * a / h) - 2); st.style.width = w + 'px'; }
    const broken = Array.from(c.querySelectorAll('img')).some((im) => !im.naturalWidth);
    out.push({ w, over: st.getBoundingClientRect().height > c.clientHeight + 1, broken });
  }
  return out;
};
</script></body></html>`;
}

/** u＝export-units.ts の1件。できたら { ig, x, tt?, manifest } を返す。はみ出し・絵の欠けがあれば投げる。 */
async function composeUnit(browser, u, opts) {
  const capDir = path.join(opts.capDir, u.unit);
  const has = (f) => fs.existsSync(path.join(capDir, f));
  for (const f of ["try-q.png", "try-a.png", "points.png", "mis1.png"]) if (!has(f)) throw new Error("撮った画面が無い: " + f);
  const meta = JSON.parse(fs.readFileSync(path.join(capDir, "meta.json"), "utf8"));
  const outDir = path.join(opts.outDir, u.unit);
  fs.mkdirSync(outDir, { recursive: true });
  // 前に作った画像は消してから作り直す（枚数が変わることがある）
  for (const f of fs.readdirSync(outDir)) if (/^(ig|x|tt)-\d+\.jpg$/.test(f) || f === "manifest.json") fs.unlinkSync(path.join(outDir, f));
  const res = {};
  // X の4枚め：答えとまちがいを2つならべて、幅が X_MIN_W より小さくなるとき（字が読みにくい）は、答えだけにして作り直す
  const X_MIN_W = 640;
  const jobs = (opts.formats || ["ig", "x"]).map((key) => ({ key, xAnswerOnly: false }));
  for (let j = 0; j < jobs.length; j++) {
    const { key, xAnswerOnly } = jobs[j];
    const { H, mode } = FORMATS[key];
    const ss = slides(u, has, mode, meta, xAnswerOnly);
    const ctx = await browser.newContext({ viewport: { width: 1080, height: H }, deviceScaleFactor: 1 });
    try {
      const page = await ctx.newPage();
      await page.route("http://fonts.local/**", (r) => {
        const f = path.join(opts.fontDir, decodeURIComponent(new URL(r.request().url()).pathname));
        if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: "" });
        r.fulfill({ status: 200, contentType: f.endsWith(".css") ? "text/css" : "font/woff2", headers: { "access-control-allow-origin": "*" }, body: fs.readFileSync(f) });
      });
      await page.route("http://tpl.local/**", (r) => {
        const p = decodeURIComponent(new URL(r.request().url()).pathname);
        if (p === "/") return r.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: html(u, H, ss) });
        const m = p.match(/^\/img\/([^/]+\.png)$/);
        if (m && fs.existsSync(path.join(capDir, m[1]))) return r.fulfill({ status: 200, contentType: "image/png", body: fs.readFileSync(path.join(capDir, m[1])) });
        r.fulfill({ status: 404, body: "" });
      });
      await page.goto("http://tpl.local/", { waitUntil: "load" });
      const fit = await page.evaluate(() => window.fit());
      if (mode === "x" && !xAnswerOnly && fit[fit.length - 1].w < X_MIN_W) {
        jobs.splice(j + 1, 0, { key, xAnswerOnly: true });
        continue;
      }
      if (fit.some((x) => x.over)) throw new Error(`${key}: 中身がはみ出している`);
      if (fit.some((x) => x.broken)) throw new Error(`${key}: 絵が欠けている`);
      await page.waitForTimeout(150);
      for (let i = 1; i <= ss.length; i++) await page.locator("#p" + i).screenshot({ path: path.join(outDir, `${key}-${i}.jpg`), type: "jpeg", quality: 92 });
      res[key] = { n: ss.length, steps: ss.map((s) => s.step) };
    } finally {
      await ctx.close().catch(() => {});
    }
  }
  if (res.ig && res.x) {
    const manifest = { unit: u.unit, v: 1, madeAt: new Date().toISOString(), x: res.x, ig: res.ig };
    fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest));
    res.manifest = manifest;
  }
  return res;
}

module.exports = { composeUnit };

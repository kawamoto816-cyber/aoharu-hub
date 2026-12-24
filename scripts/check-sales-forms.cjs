// 営業のフォーム入力の検査（2026-12-11 S107）。node scripts/check-sales-forms.cjs
// scripts/sales-forms/submit.mjs の fillForm・clickSubmit を取り出して、ためしの画面（ネットにはつながない）で確かめる。
//   お問い合わせの種類・電話のハイフン・学校名の欄・文字数の上限・Google フォーム・名前とふりがな・同意のチェック・確認画面の見分け
// 送信はしない（ためしの画面の中で押すだけ）。
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

// SUBMIT_PATH：GitHub の動き（sales-forms.yml）では submit.mjs を /tmp/pw に写して使うので、その場所を渡す
const src = fs.readFileSync(process.env.SUBMIT_PATH || path.join(__dirname, "sales-forms", "submit.mjs"), "utf8");
const fnOf = (name) => {
  const i = src.indexOf(`function ${name}(`);
  const j = src.indexOf("\n}\n", i);
  return src.slice(i, j + 2);
};
const FILL = fnOf("fillForm");
const CLICK = fnOf("clickSubmit");
const s0 = src.indexOf("const SENDER = {");
const SENDER = eval("(" + src.slice(s0 + 15, src.indexOf("\n};", s0) + 2) + ")");
const P = { ...SENDER, address: null };

let fail = 0;
const eq = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) fail += 1;
  console.log(`${ok ? "OK " : "NG "} ${name}${ok ? "" : ` → ${JSON.stringify(got)}（期待 ${JSON.stringify(want)}）`}`);
};

const row = (th, td) => `<tr><th>${th}</th><td>${td}</td></tr>`;
const form = (rows) => `<form><table>${row("お名前", '<input name="n">')}${row("メール", '<input name="m" type="email">')}${rows}${row("内容", "<textarea name=b></textarea>")}</table></form>`;
const sel = (opts) => form(row("種類 必須", `<select name="k" required><option value="">選択</option>${opts.map((x) => `<option value="${x}">${x}</option>`).join("")}</select>`));
const tel = (x) => form(row("電話番号 必須", x));

(async () => {
  const b = await chromium.launch();
  const fill = async (html, body = "本文", plain) => {
    const p = await b.newPage();
    await p.setContent(html);
    await p.addScriptTag({ content: FILL });
    const r = await p.evaluate((a) => fillForm(a), { P, subject: "件名", body, plain });
    return { p, r };
  };
  const val = async (html, sel2, body) => {
    const { p } = await fill(html, body);
    const v = await p.inputValue(sel2);
    await p.close();
    return v;
  };

  // お問い合わせの種類
  eq("種類：その他を選ぶ", await val(sel(["入塾のご相談", "体験授業", "その他"]), "[name=k]"), "その他");
  eq("種類：ご意見・ご要望", await val(sel(["入塾のご相談", "ご意見・ご要望"]), "[name=k]"), "ご意見・ご要望");
  eq("種類：入塾・体験しかなければ選ばない", await val(sel(["入塾のご相談", "体験授業"]), "[name=k]"), "");

  // 電話のハイフン
  eq("電話：placeholder にハイフン", await val(tel('<input name=t type=tel required placeholder="03-1234-5678">'), "[name=t]"), "090-3659-3315");
  eq("電話：ハイフンなしの指定", await val(tel("<input name=t type=tel required>（ハイフンなし）"), "[name=t]"), "09036593315");
  eq("電話：ハイフン不要", await val(tel('<input name=t type=tel required placeholder="例：03-1234-5678（ハイフン不要）">'), "[name=t]"), "09036593315");

  // 学校名の欄には会社名を入れない
  eq("学校名は入れない", await val(form(row("学校名", '<input name="s">')), "[name=s]"), "");
  eq("会社名は入れる", await val(form(row("会社名", '<input name="c">')), "[name=c]"), SENDER.company);

  // 文字数の上限
  {
    const { p, r } = await fill(form(row("件名", '<input name="sub">')).replace("<textarea name=b></textarea>", '<textarea name=b maxlength="200"></textarea>'), "あ".repeat(300));
    eq("文字数の上限で見送り", r.miss.some((x) => x.startsWith("本文の文字数の上限")), true);
    await p.close();
  }

  // 冬休みの案内を足した文が入らないときは、元の文で送る（2026-12-24）
  for (const [max, want] of [[400, 300], [250, 200], [150, 0]]) {
    const { p, r } = await fill(form(row("件名", '<input name="sub">')).replace("<textarea name=b></textarea>", `<textarea name=b maxlength="${max}"></textarea>`), "あ".repeat(300), "い".repeat(200));
    eq(`上限${max}字：入る文の長さ`, [(await p.inputValue("[name=b]")).length, r.miss.length > 0], [want, want === 0]);
    await p.close();
  }

  // Google フォームの形（name のない欄）
  {
    const q = (h, inner) => `<div role="listitem"><div role="heading">${h}</div>${inner}</div>`;
    const html = `<form>${q("お名前 *", '<input type="text" aria-required="true">')}${q("メールアドレス *", '<input type="email" aria-required="true">')}${q("お問い合わせ内容 *", '<textarea aria-required="true"></textarea>')}</form>`;
    const { p, r } = await fill(html);
    eq("Google フォーム：入力できる", [r.bodyDone, r.miss.length], [true, 0]);
    await p.close();
  }

  // 名前とふりがな（ひらがな指定）
  eq(
    "ふりがな：ひらがな指定",
    await val(`<form><table>${row("お名前", '姓<input name="sei" required> 名<input name="mei" required>')}${row("ふりがな（ひらがな）", 'せい<input name="ks" required> めい<input name="km" required>')}${row("メール", '<input type=email name=m>')}${row("内容", "<textarea name=b></textarea>")}</table></form>`, "[name=ks]"),
    SENDER.seiHira,
  );

  // 同意のチェック
  {
    const base = (x) => `<form><input name="n" placeholder="お名前"><input name="m" type="email"><textarea name=b></textarea>${x}</form>`;
    const a = await fill(base('<label><input type=checkbox name=a>個人情報の取り扱いに同意する</label>'));
    eq("同意：チェックする", a.r.filled.a, "agree");
    await a.p.close();
    const c = await fill(base('<label><input type=checkbox name=news>メルマガの配信を希望する</label>'));
    eq("メルマガ：チェックしない", await c.p.isChecked("[name=news]"), false);
    await c.p.close();
    const d = await fill(base('<label><input type=checkbox name=a disabled>プライバシーポリシーに同意する</label>'));
    eq("同意が押せない：見送り", d.r.miss.some((x) => x.startsWith("同意のチェックが押せない")), true);
    await d.p.close();
  }

  // 確認画面の見分け（入力した値が出ているか）
  {
    const echo = [SENDER.email, SENDER.company, SENDER.tel];
    const click = async (html, arg) => {
      const p = await b.newPage();
      await p.setContent(html);
      await p.addScriptTag({ content: CLICK });
      await p.evaluate(() => document.addEventListener("submit", (e) => e.preventDefault(), true));
      const r = await p.evaluate((a) => clickSubmit(a), arg);
      await p.close();
      return r;
    };
    eq("確認画面：値が出ていれば押す", await click(`<p>${SENDER.email}</p><button>送信する</button>`, { confirm: true, echo }), "clicked:送信する");
    eq("確認画面：値が出ていなければ押さない", await click('<form><input name=q><button>送信</button></form>', { confirm: true, echo }), "no-echo");
    eq("押せない送信ボタンは押さない", await click("<form><button disabled>送信する</button></form>", false), "disabled-button");
  }

  await b.close();
  console.log(fail ? `\n${fail}件 NG` : "\nすべて OK");
  process.exit(fail ? 1 : 0);
})();

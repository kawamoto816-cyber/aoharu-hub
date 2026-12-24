// 法人営業のフォーム宛てを、ヘッドレスブラウザで自動入力・送信する (GitHub Actions の sales-forms ワークフローから実行)。
//
//   1) GET  $BASE_URL/internal/sales/forms?limit=N で、承認済み・未送信のフォーム宛てを受け取る
//   2) 1件ずつページを開き、問い合わせフォームを探して入力する
//   3) 送信 (確認画面があれば確認ボタンも押す) し、完了表示を確かめる
//   4) POST $BASE_URL/internal/sales/forms で結果 (sent / skipped / failed) を書き戻す
//
// 見送るもの (嘘の内容を入れない・迷惑をかけないためのルール):
//   - 「営業お断り」「セールスお断り」等の記載があるページ
//   - CAPTCHA (画像認証) があるフォーム
//   - 学年・お子さまの情報・性別など、こちらが正しく答えられない必須項目があるフォーム
//     (住所・郵便番号は SALES_FORM_ADDRESS=1 のときだけ、公開している会社の所在地を入れる。2026-12-11)
//     (生年月日・年齢が必須の場合は、じゅんさん本人の生年月日 1980年8月16日 と、そこから計算した年齢を入れる)
//   - 体験・見学の予約、入会・入塾の申込、採用応募など、問い合わせ以外が目的のフォーム
//   - ブログのコメント欄
// 失敗・完了画面を確認できなかったものは、二重送信を避けるため自動では再送しない。
//
// 環境変数: CRON_SECRET (必須), BASE_URL (既定 https://app.bluespring.co.jp), LIMIT (既定 30),
//           DRY=1 で送信せず入力までを試す (結果は書き戻さない), OUT_DIR (スクリーンショットの保存先)

import { chromium } from "playwright";
import { mkdirSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";

const BASE_URL = (process.env.BASE_URL || "https://app.bluespring.co.jp").replace(/\/$/, "");
const SECRET = process.env.CRON_SECRET;
const LIMIT = Number(process.env.LIMIT || 30);
const DRY = process.env.DRY === "1";
const OUT_DIR = process.env.OUT_DIR || "out/sales-forms";
const RUN_BUDGET_MS = 25 * 60 * 1000; // ワークフローの制限時間より手前で止める
const ITEM_BUDGET_MS = 180 * 1000;

// 送信者情報 (じゅんさん指定: 担当者名は「川本　潤」、電話番号は必須のフォームにだけ入れる)
const SENDER = {
  company: "株式会社ブルースプリング",
  name: "川本　潤",
  sei: "川本",
  mei: "潤",
  kana: "カワモト ジュン",
  seiKana: "カワモト",
  meiKana: "ジュン",
  hira: "かわもと じゅん",
  seiHira: "かわもと",
  meiHira: "じゅん",
  email: "pr@bluespring.co.jp",
  tel: "09036593315",
  telParts: ["090", "3659", "3315"],
  url: "https://app.bluespring.co.jp",
  // 生年月日・年齢が必須のフォーム用 (じゅんさん本人の生年月日。じゅんさん指定)
  birth: { y: 1980, m: 8, d: 16 },
  // 郵便番号・住所が必須のフォーム用 (2026-12-11)。会社の所在地として「特定商取引法に基づく表記」(app/legal/tokushoho) に
  // 公開しているものだけを使う。SALES_FORM_ADDRESS=1 のときだけ入れる（2026-12-11 じゅんさんOK。sales-forms.yml でオン）
  address:
    process.env.SALES_FORM_ADDRESS === "1"
      ? { zip: "700-0826", zipParts: ["700", "0826"], pref: "岡山県", city: "岡山市北区", street: "磨屋町7-2", full: "岡山県岡山市北区磨屋町7-2" }
      : null,
};

const OPT_OUT =
  /営業(?!時間|日|中|所|部|担当)[^。\n]{0,15}(お断り|ご遠慮|禁止)|勧誘[^。\n]{0,12}(お断り|ご遠慮|禁止)|セールス[^。\n]{0,12}(お断り|ご遠慮|禁止)|売り込み[^。\n]{0,12}(お断り|ご遠慮|禁止)|飛び込み営業/;
const SUCCESS =
  /送信(が|を)?(完了|しました|されました|いたしました|致しました)|ありがとうございま(す|した)|受け付け(ました|いたしました|致しました)|受付(完了|いたしました|致しました|しました)|承りました|受信(しました|いたしました|致しました)|確認メールを(送信|お送り)|thank\s*you|thanks for|successfully|has been sent|was sent/gi;
// 完了ページの URL によくある言葉 (2026-12-10：完了の文が画像だけのサイトでも、URL が変われば送れたと分かる)
const SUCCESS_URL = /(?:^|[\/_\-=.?&])(thanks|thank-?you|complete|completed|finish|finished|done|kanryo|sent|success)(\.html?|\.php|\/|$|\?)/i;
/** Contact Form 7 などが「送れた」状態を、画面の文ではなく印 (class・data-status) で示しているか */
function sentMarker() {
  return Boolean(
    document.querySelector('.wpcf7 form[data-status="sent"], form.wpcf7-form.sent, .wpcf7-mail-sent-ok, .wpforms-confirmation-container, .mw_wp_form_complete, .snow-monkey-form[data-screen="complete"]'),
  );
}
/** フォームの作り (WordPress のプラグインなど) を見分ける。完了を確かめられなかった数を作りごとに数えるため (2026-12-11 S37) */
function formKindOnPage() {
  if (document.querySelector(".wpcf7")) return "cf7";
  if (document.querySelector(".wpforms-form, .wpforms-container")) return "wpforms";
  if (document.querySelector(".mw_wp_form")) return "mwwpform";
  if (document.querySelector(".snow-monkey-form")) return "snowmonkey";
  if (document.querySelector('form[action*="formmailer"], form[action*="formmail"], form[action*=".cgi"]')) return "cgi";
  if (document.querySelector('iframe[src*="docs.google.com/forms"], form[action*="docs.google.com/forms"]')) return "googleforms";
  return "other";
}
/** 本文に「お問い合わせ」などがあるリンクのうち、同じサイトの中の最初のもの (フォームが見当たらないとき、1回だけたどる) */
function contactLinkOnPage() {
  const here = location.origin;
  for (const a of document.querySelectorAll("a[href]")) {
    const t = (a.textContent || "").trim();
    if (!t || t.length > 30) continue;
    if (!/(問い?合|問合|contact|inquiry)/i.test(t)) continue;
    try {
      const u = new URL(a.getAttribute("href"), location.href);
      if (u.origin !== here || !/^https?:$/.test(u.protocol)) continue;
      u.hash = "";
      if (u.toString() === location.href.split("#")[0]) continue;
      return u.toString();
    } catch {
      // 壊れたリンクは飛ばす
    }
  }
  return null;
}
const INPUT_ERROR = /入力してください|入力して下さい|選択してください|必須項目です|必須です|正しく入力|入力内容に(誤り|エラー)|エラーがあります|入力されていません|invalid|is required|required field/gi;
// サイト側で送信を断られたときの表示 (reCAPTCHA v3 でスパム判定された Contact Form 7 など)。この場合は届いていない
const REJECTED = /送信に失敗|失敗しました|スパム|spam|エラーが発生|送信できませんでした|送信中にエラー|failed to send|could not be sent/gi;
const NOT_CONTACT_PURPOSE = /(体験|見学|無料体験|体験レッスン|予約|入会|入塾|入校|申込|申し込み|エントリー|求人|採用|応募|資料請求)/;
const CONTACT_WORD = /(問い?合|問合|contact|inquiry|お問合せ|ご相談|ご意見)/i;

function log(...a) {
  console.log(new Date().toISOString().slice(11, 19), ...a);
}

async function api(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { Authorization: `Bearer ${SECRET}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${method} ${path} ${res.status}: ${JSON.stringify(json).slice(0, 300)}`);
  return json;
}

// ------------------------------------------------------------------
// ページ内で実行する関数 (Playwright がソースごとブラウザに渡すので、外の変数は使えない)
// ------------------------------------------------------------------

/** このフレームの「本命の問い合わせフォーム」の手がかりを返す */
function inspectFrame() {
  const forms = [...document.forms].filter((f) => f.querySelector("textarea"));
  const scored = forms
    .map((f, i) => ({ i, n: f.querySelectorAll("input:not([type=hidden]),textarea,select").length, f }))
    .sort((a, b) => b.n - a.n);
  const best = scored[0];
  if (!best) return { hasForm: false };
  const f = best.f;
  const isComment = f.id === "commentform" || /wp-comments-post|comment/i.test(f.getAttribute("action") || "");
  const headings = [...document.querySelectorAll("h1,h2,h3,title,legend")]
    .map((h) => (h.textContent || "").trim())
    .filter(Boolean)
    .slice(0, 12)
    .join(" / ");
  return { hasForm: true, fields: best.n, isComment, headings, formText: (f.innerText || "").replace(/\s+/g, " ").slice(0, 3000) };
}

/** フォームの中の、画面の文字（innerText）にあらわれない注意書き：placeholder・title・aria-label・画像の alt（2026-12-11 S59） */
function formHiddenNotes() {
  const forms = [...document.forms].filter((f) => f.querySelector("textarea"));
  const out = [];
  for (const f of forms) {
    for (const e of f.querySelectorAll("[placeholder],[title],[aria-label],img[alt]")) {
      out.push(e.getAttribute("placeholder") || "", e.getAttribute("title") || "", e.getAttribute("aria-label") || "", e.getAttribute("alt") || "");
    }
  }
  return out.filter(Boolean).join("\n").slice(0, 5000);
}

/** 画面に固定された「Cookie」「お知らせ」の帯の「閉じる」「×」を押す。同意・承諾・受け入れのボタンは押さない。押した数を返す */
function closeOverlayBanners() {
  const BANNER = /cookie|クッキー|お知らせ|notice|プライバシー|privacy/i;
  const CLOSE = /^(閉じる|とじる|×|✕|✖|x|close|dismiss)$/i;
  const NO = /同意|承諾|受け入れ|許可|accept|agree|allow|ok/i;
  let n = 0;
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if (cs.position !== "fixed" && cs.position !== "sticky") continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const text = (el.innerText || "").slice(0, 400);
    if (!BANNER.test(text)) continue;
    if (el.querySelector("textarea")) continue; // フォームそのものはさわらない
    for (const b of el.querySelectorAll("button,a,[role=button],span,div")) {
      const label = ((b.getAttribute("aria-label") || "") + " " + (b.innerText || "")).trim();
      const short = (b.innerText || "").trim() || (b.getAttribute("aria-label") || "").trim();
      if (!CLOSE.test(short) && !/^(閉じる|close)$/i.test((b.getAttribute("aria-label") || "").trim())) continue;
      if (NO.test(label)) continue;
      b.click();
      n += 1;
      break;
    }
    if (n >= 3) break;
  }
  return n;
}

/** 画面に、見えていて空の必須の入力欄があるか（何ページかに分かれたフォームの2ページ目を見分ける。2026-12-11 S102） */
function hasEmptyRequiredFields() {
  const els = [...document.querySelectorAll("input,textarea,select")].filter((e) => {
    const t = (e.type || "").toLowerCase();
    if (["hidden", "submit", "button", "reset", "image", "checkbox", "radio"].includes(t)) return false;
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && !e.readOnly && !e.disabled;
  });
  return els.some((e) => (e.required || e.getAttribute("aria-required") === "true") && !e.value);
}

/** 本命のフォームに入力する。入れられない必須項目は miss に入れて返す (その場合は送信しない) */
function fillForm(args) {
  const { P, subject, body } = args;
  window.__aoForm = null;
  const forms = [...document.forms].filter((f) => f.querySelector("textarea"));
  const f = forms.sort(
    (a, b) =>
      b.querySelectorAll("input:not([type=hidden]),textarea,select").length -
      a.querySelectorAll("input:not([type=hidden]),textarea,select").length,
  )[0];
  if (!f) return { error: "no-form" };
  window.__aoForm = f;
  const txt = (e) => ((e && e.innerText) || "").replace(/\s+/g, " ").trim();
  const lab = (e) => {
    let s = [e.labels && e.labels[0] && txt(e.labels[0]), e.getAttribute("aria-label"), e.placeholder, e.name, e.id].filter(Boolean).join(" ");
    // 2026-12-11 S74：aria-labelledby の見出し（Google フォームなど、label を使わないフォーム）
    const by = (e.getAttribute("aria-labelledby") || "").split(/\s+/).filter(Boolean);
    for (const id of by) {
      const el = document.getElementById(id);
      if (el) s += " " + txt(el);
    }
    // Google フォーム：質問のまとまり（role=listitem）の見出し（role=heading）
    const item = e.closest('[role="listitem"]');
    const head = item && item.querySelector('[role="heading"]');
    if (head) s += " " + txt(head);
    const tr = e.closest("tr");
    if (tr && tr.querySelector("th")) s += " " + txt(tr.querySelector("th"));
    const dd = e.closest("dd");
    if (dd && dd.previousElementSibling) s += " " + txt(dd.previousElementSibling);
    let p = e.parentElement;
    for (let i = 0; i < 4 && p; i++, p = p.parentElement) {
      const t = txt(p);
      if (t.length > 0 && t.length < 60) {
        s += " " + t;
        break;
      }
    }
    return s;
  };
  // その欄だけのラベル (周りの文字を拾わない)。「お名前 姓 名」のように周りの文字が混ざると、
  // 名の欄に姓を入れる・氏名の欄にフリガナを入れる、といった取り違えが起きるため、こちらを優先して判定する
  const ownLab = (e) => {
    let s = [e.labels && e.labels[0] && txt(e.labels[0]), e.getAttribute("aria-label"), e.placeholder, e.name, e.id].filter(Boolean).join(" ");
    const tr = e.closest("tr");
    if (tr && tr.querySelector("th") && tr.querySelectorAll("input,textarea,select").length === 1) s += " " + txt(tr.querySelector("th"));
    const dd = e.closest("dd");
    if (dd && dd.previousElementSibling && dd.querySelectorAll("input,textarea,select").length === 1) s += " " + txt(dd.previousElementSibling);
    // この欄だけを囲む枠 (入力欄が1つだけ入っている一番外側の要素) の文字も、その欄の見出しとして使う
    let box = null;
    for (let p = e.parentElement, i = 0; p && i < 5; p = p.parentElement, i++) {
      if (p.querySelectorAll("input:not([type=hidden]),textarea,select").length !== 1) break;
      if (txt(p).length <= 80) box = p;
    }
    if (box) s += " " + txt(box);
    return s;
  };
  const short = (s) => s.replace(/\s+/g, " ").trim().slice(0, 14);
  // ふりがな欄に「ひらがな」と「カタカナ」のどちらを入れるか（2026-12-11 S51）。
  //   入力例（placeholder）の文字の種類をいちばんに見る。つぎに「カタカナ」「全角カナ」「フリガナ」の注意書き。
  //   「ふりがな」「ひらがな」とだけあれば、ひらがな。どれもなければカタカナ（いままでどおり）。
  const wantsHira = (e, text) => {
    const ph = (e.placeholder || "").replace(/[\s　]/g, "");
    if (/^[\u3041-\u309Fー]+$/.test(ph)) return true;
    if (/^[\u30A1-\u30FFー]+$/.test(ph)) return false;
    if (/カタカナ|全角カナ|全角カタカナ|フリガナ/.test(text)) return false;
    return /ふりがな|ひらがな/.test(text);
  };
  const KANA = /カナ|かな|フリガナ|ふりがな|kana|furigana|ruby|yomi/;
  const SEI = /姓|せい|セイ|sei_?kana|namesei|(^|[^a-z])sei([^a-z]|$)|last.?name|family|lname/;
  const MEI = /(^|[\s（(【])名([\s)）】]|$)|めい|メイ|mei_?kana|namemei|(^|[^a-z])mei([^a-z]|$)|first.?name|given|fname/;
  /** 文字の欄の種類を判定する (該当なしは null) */
  const classify = (s, t) => {
    if (/お子|生徒|児童|学年|保護者|性別|gender|郵便|〒|zip|住所|address|生年月日|誕生|birth|年齢/.test(s)) return null;
    // 2026-12-11 S65：「学校名」「教室名」「塾名」「校舎」「志望校」などは、先方（塾・教室）や保護者・生徒むけの欄。こちらの会社名は入れない
    if (/学校名|在籍校|志望校|教室名|塾名|校舎|希望.{0,3}教室|ご希望の(校|教室)|school.?name|classroom/i.test(s)) return null;
    if (t === "email" || /mail|メール/.test(s)) return "email";
    if (/fax/.test(s)) return "fax";
    if (t === "tel" || /tel|phone|電話|携帯/.test(s)) return "tel";
    if (t === "url" || /url|ホームページ|website|サイト/.test(s)) return "url";
    if (KANA.test(s)) return SEI.test(s) ? "seiKana" : MEI.test(s) ? "meiKana" : "kana";
    if (/部署|部門|department|division|dept/.test(s)) return "dept";
    if (/役職|肩書|position|job.?title/.test(s)) return "position";
    if (/会社|法人|団体|組織|所属|company|organization|corp|貴社|御社|屋号|店名/.test(s)) return "company";
    if (isSubject(s)) return "subject";
    if (/氏名|名前|お名|ご芳名|担当者|full.?name/.test(s)) return SEI.test(s) && !/氏名/.test(s) ? "sei" : MEI.test(s) && !/氏名|名前/.test(s) ? "mei" : "name";
    if (SEI.test(s)) return "sei";
    if (MEI.test(s)) return "mei";
    if (/name/.test(s)) return "name";
    return null;
  };
  const isVisible = (e) => {
    const r = e.getBoundingClientRect();
    const cs = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none";
  };
  const set = (e, v) => {
    const proto = e.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(e, v);
    for (const ev of ["input", "change", "blur"]) e.dispatchEvent(new Event(ev, { bubbles: true }));
  };
  const OK = /その他|お問い?合わ?せ|問合|ご相談|other|一般|提案|営業|取材|法人|企業/i;
  // 「お問い合わせの種類」の選び方（2026-12-11 S61）。上から順に探す。保護者・生徒・求職者むけの選択肢（KIND_NG）は選ばない
  const KIND_PRIORITY = [
    /法人|企業|会社|団体/,
    /営業|提案|取材|ご案内|業者/,
    /その他|other/i,
    /ご意見|ご要望|ご感想/,
    /サービス(について|に関する)|サービス全般/,
    /お問い?合わ?せ|問合|ご質問/,
  ];
  const KIND_NG = /個人|入会|入塾|入学|体験|資料請求|求人|採用|応募|見学|予約|講習|申し?込|保護者|生徒|お子/;
  // 生年月日・年齢 (じゅんさん本人の値)
  const B = P.birth;
  const nowD = new Date();
  const age = nowD.getFullYear() - B.y - (nowD.getMonth() + 1 < B.m || (nowD.getMonth() + 1 === B.m && nowD.getDate() < B.d) ? 1 : 0);
  const isBirth = (l) => /生年月日|誕生日|birth|dob/.test(l);
  const isAge = (l) => /年齢|\bage\b/.test(l) && !isBirth(l);
  // 年・月・日に分かれた欄のどれかを、name/id/placeholder/直後の文字から判定する
  const birthPart = (e) => {
    const s = `${e.name || ""} ${e.id || ""} ${e.placeholder || ""}`.toLowerCase();
    if (/year|yyyy|(^|[_\-\[\s])y([_\-\]\s]|$)/.test(s)) return "y";
    if (/month|(^|[^a-z])mm([^a-z]|$)|(^|[_\-\[\s])m([_\-\]\s]|$)/.test(s)) return "m";
    if (/day|(^|[^a-z])dd([^a-z]|$)|(^|[_\-\[\s])d([_\-\]\s]|$)/.test(s)) return "d";
    const next = ((e.nextSibling && e.nextSibling.textContent) || "").trim().charAt(0);
    if (next === "年") return "y";
    if (next === "月") return "m";
    if (next === "日") return "d";
    return null;
  };
  const partValue = (part) => (part === "y" ? B.y : part === "m" ? B.m : B.d);
  const pad = (n) => String(n).padStart(2, "0");
  const els = [...f.elements].filter((e) => {
    const t = (e.type || "").toLowerCase();
    // 2026-12-11 S74：name・id のない欄も、見出しにひもづいていれば（aria-labelledby・Google フォームの質問）入れる
    return !["hidden", "submit", "button", "reset", "image", "file", "password"].includes(t) && (e.name || e.id || e.getAttribute("aria-labelledby") || e.closest('[role="listitem"]'));
  });
  const keyOf = (e) => e.name || e.id || e.getAttribute("aria-labelledby") || "q" + els.indexOf(e);
  const reqOf = (e, L) => e.required || e.getAttribute("aria-required") === "true" || /必須|※|\*|required/i.test(L);
  const isSubject = (l) => /件名|subject|題名|タイトル|title|用件/.test(l) && !/種別|種類|区分/.test(l);
  const hasSubject = els.some((e) => e.tagName === "INPUT" && isSubject(lab(e).toLowerCase()));
  const hasCo = els.some((x) => /会社|法人|団体|組織|所属|company|organization|貴社|御社|屋号/i.test(lab(x)));
  const filled = {};
  const miss = [];
  const tels = [];
  const zips = [];
  // 都道府県の欄が別にあるフォームでは、住所の欄に都道府県を重ねて入れない
  const hasPrefField = els.some((x) => /都道府県|pref/i.test((x.name || "") + " " + (x.id || "") + " " + lab(x).slice(0, 20)) && !/mail|メール/i.test(x.name || ""));
  const textFields = [];
  const done = new Set();
  let bodyDone = false;
  for (const e of els) {
    const t = (e.type || "").toLowerCase();
    const L = lab(e);
    const l = L.toLowerCase();
    const req = reqOf(e, L);
    const key = keyOf(e);
    const put = (k, v) => {
      set(e, v);
      filled[key] = k;
    };
    if (e.tagName === "TEXTAREA") {
      if (!bodyDone) {
        const withTitle = (b) => (hasSubject ? b : `【件名】${subject}\n\n${b}`);
        let text = withTitle(body);
        // 2026-12-11 S66：本文欄の文字数の上限（maxlength や「〇〇文字以内」）が本文より短いときは、切って入れずに見送る（文面を勝手に変えない）
        const near = txt(e.closest("tr,dl,li,.form-group,.form-item") || e.parentElement || e).slice(0, 300) + " " + (e.placeholder || "");
        const mNote = near.normalize("NFKC").match(/(\d{2,5})\s*(文字|字)\s*(以内|まで|以下)/);
        const maxLen = Math.min(e.maxLength > 0 ? e.maxLength : Infinity, mNote ? Number(mNote[1]) : Infinity);
        // 2026-12-24：冬休みの案内を足した文が入らないときは、足す前の元の文（plain）で送る
        if (text.length > maxLen && args.plain) text = withTitle(args.plain);
        if (text.length > maxLen) {
          miss.push(`本文の文字数の上限 ${maxLen}字（本文は ${text.length}字）`);
          bodyDone = true;
          continue;
        }
        put("body", text);
        bodyDone = true;
      } else if (req) miss.push("textarea:" + L.slice(0, 30));
      continue;
    }
    if (e.tagName === "SELECT" && (isBirth(l) || isAge(l))) {
      const part = isBirth(l) ? birthPart(e) : null;
      const want = isAge(l) ? age : part ? partValue(part) : null;
      const opts = [...e.options].filter((x) => x.value);
      const opt =
        want === null
          ? null
          : isAge(l)
            ? opts.find((x) => parseInt(x.text, 10) === age || parseInt(x.value, 10) === age) ||
              opts.find((x) => new RegExp(`${Math.floor(age / 10) * 10}代`).test(x.text))
            : opts.find((x) => parseInt(x.value, 10) === want || parseInt(x.text, 10) === want);
      if (opt) {
        e.value = opt.value;
        e.dispatchEvent(new Event("change", { bubbles: true }));
        filled[key] = isAge(l) ? "age" : "birth-" + part;
      } else if (req) miss.push("生年月日/年齢の選択肢:" + L.slice(0, 20));
      continue;
    }
    if (e.tagName === "SELECT" && P.address && /都道府県|pref/.test(ownLab(e) + " " + (e.name || ""))) {
      const opt = [...e.options].find((x) => x.value && x.text.trim().replace(/県$/, "") === P.address.pref.replace(/県$/, ""));
      if (opt) {
        e.value = opt.value;
        e.dispatchEvent(new Event("change", { bubbles: true }));
        filled[key] = "select:都道府県";
      } else if (req) miss.push("select:都道府県");
      continue;
    }
    if (e.tagName === "SELECT" && /学年|生徒|お子|児童|保護者|校舎|教室を選|性別|gender|都道府県|pref/.test(ownLab(e) + " " + (e.name || ""))) {
      if (req) miss.push("select:" + ownLab(e).slice(0, 30));
      continue;
    }
    if (e.tagName === "SELECT") {
      // 2026-12-11 S61：選ぶ順番を決める（「入塾のご相談」などを先に選ばないように）。「その他」がなければ「ご意見・ご要望」「サービスについて」も
      let opt = null;
      for (const re of KIND_PRIORITY) {
        opt = [...e.options].find((x) => x.value && re.test(x.text) && !KIND_NG.test(x.text));
        if (opt) break;
      }
      if (!opt) opt = [...e.options].find((x) => OK.test(x.text) && x.value && !KIND_NG.test(x.text));
      if (opt) {
        e.value = opt.value;
        e.dispatchEvent(new Event("change", { bubbles: true }));
        filled[key] = "select:" + opt.text;
      } else if (req) miss.push("select:" + L.slice(0, 30) + " [" + [...e.options].map((x) => x.text).slice(0, 6).join("/") + "]");
      continue;
    }
    if (t === "radio" || t === "checkbox") {
      if (done.has(e.name)) continue;
      done.add(e.name);
      const grp = e.name ? [...f.querySelectorAll(`[name="${CSS.escape(e.name)}"]`)] : [e];
      // 同意のチェック（2026-12-11 S52：「上記に同意」「規約を確認しました」「了承」なども。メルマガ・お知らせの配信の申込にはチェックしない）
      const AGREE = /同意|承諾|了承|agree|accept|プライバシー|個人情報|確認しました|確認の上|規約|policy|privacy/i;
      const NEWS = /メルマガ|メールマガジン|ニュースレター|newsletter|お知らせ.{0,6}(受け取|希望|配信)|配信を希望|案内を希望/i;
      if (t === "checkbox" && grp.length === 1 && AGREE.test(L) && !NEWS.test(L)) {
        if (!e.checked && !e.disabled) e.click();
        // 2026-12-11 S86：規約のページを開かないとチェックできない作り（押せない・押しても外れる）は、開かずに見送る
        if (!e.checked) {
          miss.push("同意のチェックが押せない（規約などのページを開く作り）");
          continue;
        }
        filled[key] = "agree";
        continue;
      }
      if (t === "checkbox" && grp.length > 1) {
        const cbText = (r) => [r.labels && r.labels[0] && txt(r.labels[0]), r.value, r.nextSibling && r.nextSibling.textContent].filter(Boolean).join(" ");
        const ag = grp.filter((r) => AGREE.test(cbText(r)) && !NEWS.test(cbText(r)) && !/同意しない|disagree/i.test(cbText(r)));
        if (ag.length === 1) {
          if (!ag[0].checked && !ag[0].disabled) ag[0].click();
          if (!ag[0].checked) {
            miss.push("同意のチェックが押せない（規約などのページを開く作り）");
            continue;
          }
          filled[key] = "agree";
          continue;
        }
      }
      const grpReq = grp.some((r) => r.required) || /必須|※|\*/.test(L);
      if (grp.some((r) => r.checked)) continue;
      // 選択肢そのものの文字 (ラベル・値・直後の文字) だけで選ぶ。周りの文字で選ぶと「個人・法人」の「個人」を選ぶ等の誤りが起きる。
      // 「一般」はクラス名 (例:「月曜Girls一般」) にも使われるため、選択肢の決め手にしない
      const optText = (r) => [r.labels && r.labels[0] && txt(r.labels[0]), r.value, r.nextSibling && r.nextSibling.textContent].filter(Boolean).join(" ");
      let pick = null;
      for (const re of KIND_PRIORITY) {
        pick = grp.find((r) => re.test(optText(r)) && !KIND_NG.test(optText(r)));
        if (pick) break;
      }
      if (pick) {
        pick.click();
        filled[key] = t + ":" + pick.value;
      } else if (grpReq) miss.push(t + ":" + (e.name || "") + " [" + grp.map((r) => r.value).slice(0, 6).join("/") + "]");
      continue;
    }
    const ownFull = ownLab(e);
    // 生徒・お子さま・学年の欄 (保護者向けの入会・体験フォーム) には、こちらの情報を入れない
    if (/お子|生徒|児童|学年|保護者/.test(ownFull)) {
      if (req) miss.push("個人情報:" + short(ownFull));
      continue;
    }
    // 欄そのもののラベル・名前 → 欄を囲む枠の文字 の順に判定する
    const core = [e.labels && e.labels[0] && txt(e.labels[0]), e.getAttribute("aria-label"), e.placeholder, e.name, e.id].filter(Boolean).join(" ").toLowerCase();
    const ownKind = classify(core, t) || classify(ownFull.toLowerCase(), t);
    if (ownKind) {
      textFields.push({ e, kind: ownKind, own: ownFull, req, hira: wantsHira(e, ownFull + " " + L) });
      continue;
    }
    if (/郵便|〒|zip|postal/.test(l)) {
      if (P.address) zips.push(e);
      else if (req) miss.push("郵便番号");
      continue;
    }
    if (/住所|address|都道府県|市区町村|番地|pref/.test(l) && !/mail|メール/.test(l)) {
      // 会社の所在地 (公開している表記) を、欄の種類 (都道府県・市区町村・番地・まとめて) に合わせて入れる。建物名の欄は空のまま
      const own = (ownLab(e) + " " + (e.name || "") + " " + (e.id || "")).toLowerCase();
      const v = !P.address
        ? null
        : /建物|building|マンション|ビル|apartment/.test(own)
          ? null
          : /都道府県|pref/.test(own)
            ? P.address.pref
            : /市区町村|市町村|city/.test(own)
              ? P.address.city
              : /番地|丁目|street|addr(ess)?_?2|line2/.test(own)
                ? P.address.street
                : hasPrefField
                  ? P.address.city + P.address.street
                  : P.address.full;
      if (v) put("address", v);
      else if (req && !/建物|building|マンション|ビル|apartment/.test(own)) miss.push("住所");
      continue;
    }
    if (isBirth(l)) {
      if (t === "date") put("birth", `${B.y}-${pad(B.m)}-${pad(B.d)}`);
      else {
        const part = birthPart(e);
        put("birth", part ? String(partValue(part)) : `${B.y}/${pad(B.m)}/${pad(B.d)}`);
      }
      continue;
    }
    if (isAge(l)) {
      put("age", String(age));
      continue;
    }
    // 学年・お子さま・生徒の情報は、こちらに該当者がいないため入れない (嘘の内容になる)
    if (/性別|gender|学年|お子様|お子さま|生徒名|保護者/.test(l)) {
      if (req) miss.push("個人情報:" + L.slice(0, 20));
      continue;
    }
    const own = ownLab(e).toLowerCase();
    const kind = classify(own, t) || classify(l, t);
    if (kind) {
      textFields.push({ e, kind, own: ownLab(e), req, hira: wantsHira(e, own + " " + L) });
      continue;
    }
    if (req && !e.value) miss.push((t || e.tagName) + ":" + L.slice(0, 40));
  }
  // 同じ行に「お名前」欄が2つ並んでいたら、1つ目を姓・2つ目を名にする (フリガナも同様)
  const rowOf = (e) => e.closest("tr,dd,li") || e.parentElement;
  for (const [base, a, b] of [["name", "sei", "mei"], ["kana", "seiKana", "meiKana"]]) {
    const same = textFields.filter((x) => x.kind === base);
    for (let i = 0; i + 1 < same.length; i++) {
      if (rowOf(same[i].e) === rowOf(same[i + 1].e)) {
        same[i].kind = a;
        same[i + 1].kind = b;
        i++;
      }
    }
  }
  const valueOf = (x) => {
    switch (x.kind) {
      case "email": return P.email;
      case "url": return P.url;
      case "company": return P.company;
      case "dept": return x.req ? "アオハルOS担当" : null;
      case "position": return x.req ? "担当" : null;
      case "subject": return subject;
      case "sei": return P.sei;
      case "mei": return P.mei;
      case "name": return hasCo ? P.name : `${P.company} ${P.name}`;
      case "kana": return x.hira ? P.hira : P.kana;
      case "seiKana": return x.hira ? P.seiHira : P.seiKana;
      case "meiKana": return x.hira ? P.meiHira : P.meiKana;
      default: return null;
    }
  };
  for (const x of textFields) {
    if (x.kind === "fax") continue;
    if (x.kind === "tel") {
      tels.push({ e: x.e, req: x.req });
      continue;
    }
    const v = valueOf(x);
    if (v === null) continue;
    set(x.e, v);
    filled[keyOf(x.e)] = `${x.kind}「${short(x.own)}」`;
  }
  // 電話番号の「ハイフンあり・なし」の指定を、placeholder・pattern・近くの注意書きから読む（2026-12-11 S62）。指定がなければハイフンなし（これまでどおり）
  const wantsTelHyphen = (e) => {
    const near = txt(e.closest("tr,dl,li,p,.form-group,.form-item") || e.parentElement || e).slice(0, 300);
    const notes = `${e.placeholder || ""} ${e.title || ""} ${near}`;
    if (/ハイフン(なし|無し|不要|を?入れない|を?入れず|を?除|は?いりません)|ハイフン.{0,4}(不要|なし)|-?なしで|数字のみ/.test(notes)) return false;
    if (/ハイフン(あり|有り|付き|つき|を?入れて|を?含め)/.test(notes)) return true;
    if (/\d{2,4}-\d{2,4}-\d{3,4}/.test(e.placeholder || "")) return true;
    const pat = e.getAttribute("pattern") || "";
    if (/-/.test(pat.replace(/\[[^\]]*\]/g, (m) => m.replace("-", ""))) && /\\d|\[0-9\]/.test(pat)) return true;
    return false;
  };
  // 電話番号は必須のときだけ入れる (3分割の欄にも対応)
  const telReq = tels.some((x) => x.req);
  if (tels.length && telReq) {
    if (tels.length === 3) tels.forEach((x, i) => set(x.e, P.telParts[i]));
    else set(tels[0].e, wantsTelHyphen(tels[0].e) ? P.telParts.join("-") : P.tel);
    filled.tel = "tel";
  }
  // 郵便番号 (3けた・4けたに分かれた欄にも対応)
  if (P.address && zips.length) {
    if (zips.length === 2) zips.forEach((e, i) => set(e, P.address.zipParts[i]));
    else zips.forEach((e) => set(e, e.maxLength === 7 ? P.address.zip.replace("-", "") : P.address.zip));
    filled.zip = "zip";
  }
  // ブラウザ標準の入力チェックで引っかかる項目 (必須なのに空など) も拾う
  const invalid = [...f.elements]
    .filter((e) => e.willValidate && !e.checkValidity() && isVisible(e))
    .map((e) => "invalid:" + lab(e).slice(0, 30));
  for (const x of invalid) if (!miss.includes(x)) miss.push(x);
  return { filled, miss, bodyDone, hasSubject };
}

/** 送信ボタン (または確認画面の「送信する」) を押す */
function clickSubmit(arg) {
  // arg は false（はじめの送信）/ true（確認画面）/ { confirm: true, echo: [入力した値] }（確認画面・2026-12-11 S55）
  const confirmStep = arg === true || Boolean(arg && arg.confirm);
  const echo = (arg && Array.isArray(arg.echo) ? arg.echo : []).filter(Boolean);
  // 入力した値がページに出ているか（本文の文字、または入力欄・隠し欄の値）。確認画面なら、ふつうは入力した値が表示される
  const norm = (x) => String(x || "").normalize("NFKC").replace(/\s+/g, "").toLowerCase();
  const digits = (x) => String(x || "").replace(/\D/g, "");
  const echoed = () => {
    if (!echo.length) return true;
    const vals = [...document.querySelectorAll("input,textarea")].map((e) => e.value || "").join(" ");
    const hay = norm((document.body ? document.body.innerText : "") + " " + vals);
    const hayDigits = digits(hay);
    return echo.some((v) => (/^[\d-]+$/.test(v) ? digits(v).length >= 8 && hayDigits.includes(digits(v)) : norm(v).length >= 4 && hay.includes(norm(v))));
  };
  // 確認画面の「送信」を押すのは、元の入力フォームが消えたとき (確認画面に切り替わったとき) だけ。
  // 同じページのまま (送信中・送信済み・拒否) で「送信」を押し直すと、二重送信になるおそれがあるため
  if (confirmStep && window.__aoForm && document.contains(window.__aoForm)) {
    const ta = window.__aoForm.querySelector("textarea");
    if (ta && ta.offsetParent !== null && !ta.readOnly && !ta.disabled) return "form-still-visible";
  }
  // 確認画面のはずなのに、入力した値がどこにも出ていないときは、確認画面とは限らないので押さない（2026-12-11 S55）
  if (confirmStep && echo.length && !echoed()) return "no-echo";
  const scope = (!confirmStep && window.__aoForm && document.contains(window.__aoForm) ? window.__aoForm : document);
  const cands = [...scope.querySelectorAll("button,input[type=submit],input[type=image],input[type=button],a[role=button],div[role=button],span[role=button]")];
  const label = (b) => (b.value || b.innerText || b.alt || b.getAttribute("aria-label") || "").trim();
  const visible = (b) => {
    const r = b.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  // 2026-12-11 S50：「上記の内容で」「申し込む」「同意して」などの言い方も送信ボタンとみなす
  const re = confirmStep
    ? /送信|この内容|上記の内容|submit|send|確定|完了|申し?込/i
    : /送信|確認|submit|send|次へ|進む|問い?合わ?せ|上記の内容|同意して|申し?込/i;
  const NG = /戻|修正|back|リセット|クリア|reset|検索|search|ログイン|login|閉じる|close/i;
  const b = cands.find((b) => visible(b) && re.test(label(b)) && !NG.test(label(b)));
  // 2026-12-11 S69：送信ボタンが押せない（disabled）ままなら押さない（入力の不足かもしれない。押したつもりで「完了が確認できない」にしない）
  if (b && (b.disabled || b.getAttribute("aria-disabled") === "true")) return "disabled-button";
  if (b) {
    b.click();
    return "clicked:" + label(b).slice(0, 20);
  }
  // 文字のない送信ボタン（画像だけ・value なし）：その範囲に type=submit のボタンが1つだけなら、それを押す
  const subs = [...scope.querySelectorAll("button[type=submit],input[type=submit],input[type=image]")].filter((b) => visible(b) && !NG.test(label(b)));
  if (subs.length === 1) {
    subs[0].click();
    return "clicked:submit-only";
  }
  if (!confirmStep && window.__aoForm && window.__aoForm.requestSubmit) {
    window.__aoForm.requestSubmit();
    return "requestSubmit";
  }
  return "no-button";
}

// ------------------------------------------------------------------
// 1件の処理
// ------------------------------------------------------------------
async function pageText(page) {
  const parts = [];
  for (const fr of page.frames()) {
    try {
      parts.push(await fr.evaluate(() => (document.body ? document.body.innerText : "")));
    } catch {
      /* 読めないフレームは無視 */
    }
  }
  return parts.join("\n");
}

function count(re, s) {
  return (s.match(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g")) || []).length;
}

function hasVisibleCaptcha(page) {
  return page
    .frames()
    .some((fr) => {
      const u = fr.url();
      return (/recaptcha\/(api2|enterprise)\/anchor/.test(u) && !/size=invisible/.test(u)) || /hcaptcha\.com/.test(u) || /challenges\.cloudflare\.com/.test(u);
    });
}

async function settle(page) {
  await page.waitForLoadState("domcontentloaded", { timeout: 15000 }).catch(() => undefined);
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => undefined);
  await page.waitForTimeout(1500);
}

async function processItem(context, item, idx) {
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const shot = async (tag) => {
    const name = `${String(idx + 1).padStart(3, "0")}_${tag}.png`;
    await page.screenshot({ path: join(OUT_DIR, name), fullPage: false }).catch(() => undefined);
  };
  try {
    // 読み込みが遅いサイト (画像や外部スクリプト待ちで止まる等) があるため、
    // 1回目は本文の読み込み完了まで、だめなら2回目は「応答が返り始めた」時点で次に進む
    let res = await page.goto(item.url, { waitUntil: "domcontentloaded", timeout: 30000 }).catch((e) => ({ err: e }));
    if (res && res.err) {
      res = await page.goto(item.url, { waitUntil: "commit", timeout: 45000 }).catch((e) => ({ err: e }));
      if (!(res && res.err)) await page.waitForTimeout(8000);
    }
    if (res && res.err) return { status: "failed", note: `ページを開けない: ${String(res.err.message || res.err).slice(0, 120)}` };
    if (res && typeof res.status === "function" && res.status() >= 400) return { status: "failed", note: `ページを開けない (HTTP ${res.status()})` };
    await settle(page);

    let before = await pageText(page);
    if (OPT_OUT.test(before)) return { status: "skipped", note: "ページに「営業お断り」等の記載あり" };

    // 本命のフォームがあるフレームを探す (埋め込みフォームにも対応)
    const findTarget = async () => {
      let t = null;
      for (const fr of page.frames()) {
        const info = await fr.evaluate(inspectFrame).catch(() => null);
        if (info && info.hasForm && (!t || info.fields > t.info.fields)) t = { fr, info };
      }
      return t;
    };
    // 2026-12-11 S101：「Cookie」「お知らせ」の帯がフォームをかくしているときは、帯の「閉じる」「×」だけ押す（同意のボタンは押さない）
    const closed = await page.evaluate(closeOverlayBanners).catch(() => 0);
    if (closed) await page.waitForTimeout(500);
    let target = await findTarget();
    // 見当たらないときは、そのページの「お問い合わせ」リンクを1回だけたどる (2026-12-10。トップや教室ページが登録されている先が多い)
    if (!target) {
      const link = await page.evaluate(contactLinkOnPage).catch(() => null);
      if (link) {
        const r2 = await page.goto(link, { waitUntil: "domcontentloaded", timeout: 30000 }).catch((e) => ({ err: e }));
        if (!(r2 && r2.err) && !(r2 && typeof r2.status === "function" && r2.status() >= 400)) {
          await settle(page);
          before = await pageText(page);
          if (OPT_OUT.test(before)) return { status: "skipped", note: "お問い合わせページに「営業お断り」等の記載あり" };
          target = await findTarget();
        }
      }
    }
    if (!target) {
      await shot("noform");
      // 2026-12-11 S83：「LINE で」「お電話で」とだけ書かれたページは、理由を分ける（フォームを探しなおしても見つからない先）
      const t = await pageText(page);
      const line = /LINE.{0,12}(友だち|友達|追加|お問い?合わ?せ|ご相談|ご連絡)|公式LINE|LINE公式/i.test(t);
      const tel = /(お電話|電話|TEL|ＴＥＬ).{0,12}(お問い?合わ?せ|ご相談|ご連絡|受付)|(お問い?合わ?せ|ご相談).{0,12}(お電話|電話)/i.test(t);
      if (line || tel) return { status: "skipped", note: `フォームなし・${line && tel ? "LINE・電話" : line ? "LINE" : "電話"}での問い合わせのみ` };
      return { status: "skipped", note: "問い合わせフォームが見つからない (メール・電話・LINEのみ等)" };
    }
    if (target.info.isComment) return { status: "skipped", note: "ブログのコメント欄 (問い合わせフォームではない)" };
    const purposeText = `${target.info.headings} ${target.info.formText.slice(0, 400)}`;
    if (NOT_CONTACT_PURPOSE.test(target.info.headings) && !CONTACT_WORD.test(purposeText)) {
      return { status: "skipped", note: `問い合わせ以外が目的のフォーム (${target.info.headings.slice(0, 60)})` };
    }
    if (hasVisibleCaptcha(page)) {
      await shot("captcha");
      return { status: "skipped", note: "CAPTCHA (画像認証) あり" };
    }

    // 入力の前に、フォームのページそのものに「営業お断り」がないか、もう一度確かめる（2026-12-11 S59）。
    //   あとから読みこまれたフレームの文字や、入力欄の placeholder・注意書きの画像の alt だけに書いてあるサイトがあるため
    const formNotes = await target.fr.evaluate(formHiddenNotes).catch(() => "");
    if (OPT_OUT.test(await pageText(page)) || OPT_OUT.test(formNotes)) {
      await shot("optout");
      return { status: "skipped", note: "フォームのページに「営業お断り」等の記載あり" };
    }

    const r = await target.fr.evaluate(fillForm, { P: SENDER, subject: item.subject, body: item.body, plain: item.plain });
    if (r.error) return { status: "skipped", note: "フォームに入力できない" };
    if (!r.bodyDone) return { status: "skipped", note: "本文欄が見つからない" };
    if (r.miss.length) {
      await shot("miss");
      return { status: "skipped", note: `正しく答えられない必須項目あり: ${[...new Set(r.miss)].join(", ").slice(0, 200)}` };
    }
    await shot("filled");
    if (DRY) return { status: "dry", note: `入力OK (${Object.values(r.filled).join(",")})` };

    // 送信 → (確認画面なら) もう一度送信 → 完了表示を確かめる
    const beforeOk = count(SUCCESS, before);
    const startUrl = page.url();
    const beforeErr = count(INPUT_ERROR, before);
    const kind = await target.fr.evaluate(formKindOnPage).catch(() => "other");
    let clicked = await target.fr.evaluate(clickSubmit, false);
    if (clicked === "no-button") return { status: "skipped", note: "送信ボタンが見つからない" };
    if (clicked === "disabled-button") {
      await shot("disabled");
      return { status: "skipped", note: "送信ボタンが押せない（入力の不足かも。届いていない）" };
    }
    await settle(page);
    const beforeRej = count(REJECTED, before);
    const judge = async () => {
      const t = await pageText(page);
      if (count(SUCCESS, t) > beforeOk) return { status: "sent", note: `完了表示を確認 (${clicked})` };
      const nowUrl = page.url();
      if (nowUrl !== startUrl && SUCCESS_URL.test(new URL(nowUrl).pathname + new URL(nowUrl).search)) {
        return { status: "sent", note: `完了ページへ移動したのを確認 (${new URL(nowUrl).pathname.slice(0, 60)})` };
      }
      for (const fr of page.frames()) {
        if (await fr.evaluate(sentMarker).catch(() => false)) return { status: "sent", note: `フォームの「送信済み」の印を確認 (${clicked})` };
      }
      if (count(REJECTED, t) > beforeRej) {
        const m = t.match(new RegExp(`.{0,20}(${REJECTED.source}).{0,40}`, "i"));
        return { status: "skipped", note: `サイト側で送信を拒否された (届いていない。手動送信の候補): ${(m ? m[0] : "").replace(/\s+/g, " ").slice(0, 100)}` };
      }
      if (count(INPUT_ERROR, t) > beforeErr) {
        const m = t.match(new RegExp(`.{0,30}(${INPUT_ERROR.source}).{0,30}`, "i"));
        return { status: "failed", note: `入力エラー (届いていない): ${(m ? m[0] : "").replace(/\s+/g, " ").slice(0, 120)}` };
      }
      if (hasVisibleCaptcha(page)) return { status: "failed", note: "送信後に画像認証が出た (届いていない)" };
      return null;
    };
    // 確認画面で「入力した値が出ているか」を見るための値（2026-12-11 S55）
    const ECHO = [SENDER.email, SENDER.company, SENDER.tel, String(item.body || "").replace(/\s+/g, "").slice(0, 15)];
    let lastConfirm = "";
    for (let step = 0; step < 3; step++) {
      const r = await judge();
      if (r) {
        await shot(r.status);
        return r;
      }
      // 確認画面なら「送信」を押す (元のフォームが残っている間は押し直さない)
      let c = "no-button";
      for (const fr of page.frames()) {
        c = await fr.evaluate(clickSubmit, { confirm: true, echo: ECHO }).catch(() => "no-button");
        if (c !== "no-button" && c !== "no-echo" && c !== "disabled-button") break;
      }
      if (c === "form-still-visible") {
        // 同じページで送信処理中 (Contact Form 7 等)。結果が出るまで最大15秒待つ
        for (let i = 0; i < 5; i++) {
          await page.waitForTimeout(3000);
          const r2 = await judge();
          if (r2) {
            await shot(r2.status);
            return r2;
          }
        }
        break;
      }
      if (c === "no-button" || c === "no-echo" || c === "disabled-button") {
        lastConfirm = c;
        // 2026-12-11 S102：次の画面に、まだ空の入力欄（必須）があるなら、何ページかに分かれたフォーム。2ページ目は入れずに、理由を分けて残す
        if (c === "no-echo") {
          for (const fr of page.frames()) {
            if (await fr.evaluate(hasEmptyRequiredFields).catch(() => false)) {
              lastConfirm = "multistep";
              break;
            }
          }
        }
        break;
      }
      clicked = c;
      await settle(page);
    }
    const last = await judge();
    if (last) {
      await shot(last.status);
      return last;
    }
    await shot("unknown");
    const tail = (await pageText(page)).replace(/\s+/g, " ").slice(0, 80);
    return { status: "failed", note: `送信ボタンは押したが完了表示を確認できない [${kind}]${lastConfirm === "no-echo" ? " (次の画面に入力した値が出ていないので、確認画面とみなさず押していない)" : lastConfirm === "multistep" ? " (何ページかに分かれたフォームで、次のページに空の必須欄がある。2ページ目は入れていない)" : ""} (二重送信を避けるため再送しない)。画面: ${tail}` };
  } finally {
    await page.close().catch(() => undefined);
  }
}

// ------------------------------------------------------------------
async function main() {
  if (!SECRET) throw new Error("CRON_SECRET が未設定です");
  mkdirSync(OUT_DIR, { recursive: true });
  const { items } = await api("GET", `/internal/sales/forms?limit=${LIMIT}`);
  log(`未処理のフォーム宛て: ${items.length}件${DRY ? " (DRY: 送信しない)" : ""}`);
  if (!items.length) return;

  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined });
  // 「HeadlessChrome」を名乗ると門前払い (403) するサイトがあるため、通常の Chrome と同じ名乗りにする
  const ua = (await browser.newPage().then(async (p) => { const u = await p.evaluate(() => navigator.userAgent); await p.close(); return u; })).replace("HeadlessChrome", "Chrome");
  const context = await browser.newContext({ locale: "ja-JP", timezoneId: "Asia/Tokyo", viewport: { width: 1280, height: 900 }, userAgent: ua, ignoreHTTPSErrors: true });
  context.on("dialog", (d) => d.accept().catch(() => undefined)); // 「送信してよろしいですか？」の確認ダイアログ
  const started = Date.now();
  const rows = [];
  // 2026-12-11 S93：この回で同じドメイン（チェーン塾の教室ごとのフォームなど）へ送れたら、そのドメインの残りは次の回に回す（記録は書かない）
  const hostOf = (u) => {
    try {
      return new URL(u).hostname.replace(/^www\./, "").toLowerCase();
    } catch {
      return "";
    }
  };
  const sentHosts = new Set();
  let laterSameHost = 0;
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (Date.now() - started > RUN_BUDGET_MS) {
      log("時間切れのため残りは次回に回します");
      break;
    }
    const host = hostOf(item.url);
    if (host && sentHosts.has(host)) {
      laterSameHost += 1;
      log(`[${i + 1}/${items.length}] あとまわし ${item.company} — 同じドメイン（${host}）へこの回でもう送った`);
      continue;
    }
    let result;
    try {
      result = await Promise.race([
        processItem(context, item, i),
        new Promise((_, rej) => setTimeout(() => rej(new Error("1件の処理時間の上限を超えた")), ITEM_BUDGET_MS)),
      ]);
    } catch (e) {
      result = { status: "failed", note: `処理エラー: ${String(e && e.message ? e.message : e).slice(0, 150)}` };
    }
    log(`[${i + 1}/${items.length}] ${result.status.padEnd(7)} ${item.company} — ${result.note}`);
    if (result.status === "sent" && host) sentHosts.add(host);
    rows.push({ ...item, ...result });
    if (!DRY && result.status !== "dry") {
      await api("POST", "/internal/sales/forms", { id: item.id, status: result.status, note: result.note }).catch((e) => log("書き戻し失敗:", e.message));
    }
  }
  await browser.close();

  const tally = rows.reduce((a, r) => ((a[r.status] = (a[r.status] || 0) + 1), a), {});
  log("集計:", JSON.stringify(tally));
  if (laterSameHost) log(`同じドメインへこの回で送り済みのため、次の回に回した: ${laterSameHost}件`);
  // 2026-12-11 S77：送れなかった理由ごとの件数（朝に何がつまったか一目でわかるように）。理由は備考の最初の「:」「(」「（」「[」の前まで
  const reasonOf = (note) => String(note || "").split(/[:：(（\[]/)[0].trim().slice(0, 40) || "（理由なし）";
  const reasons = new Map();
  for (const r of rows) {
    if (r.status === "sent" || r.status === "dry") continue;
    const k = `${r.status}：${reasonOf(r.note)}`;
    reasons.set(k, (reasons.get(k) || 0) + 1);
  }
  const reasonLines = [...reasons.entries()].sort((a, b) => b[1] - a[1]);
  if (reasonLines.length) log("理由ごと:", reasonLines.map(([k, n]) => `${k} ${n}件`).join(" / "));
  writeFileSync(join(OUT_DIR, "summary.tsv"), ["法人名\tURL\t結果\t備考", ...rows.map((r) => [r.company, r.url, r.status, r.note].join("\t"))].join("\n"));
  if (process.env.GITHUB_STEP_SUMMARY) {
    const md = [
      `### 法人営業 フォーム自動送信${DRY ? " (DRY)" : ""}`,
      "",
      `送信 ${tally.sent || 0} / 見送り ${tally.skipped || 0} / 失敗 ${tally.failed || 0}${DRY ? ` / 入力OK ${tally.dry || 0}` : ""}${laterSameHost ? ` / 同じドメインで次の回へ ${laterSameHost}` : ""}`,
      "",
      ...(reasonLines.length ? ["**送れなかった理由ごと**", "", "| 理由 | 件数 |", "|---|---|", ...reasonLines.map(([k, n]) => `| ${k.replace(/\|/g, "／")} | ${n} |`), ""] : []),
      "| 法人名 | 結果 | 備考 |",
      "|---|---|---|",
      ...rows.map((r) => `| ${r.company.replace(/\|/g, "／")} | ${r.status} | ${r.note.replace(/\|/g, "／")} |`),
    ].join("\n");
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, md + "\n");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

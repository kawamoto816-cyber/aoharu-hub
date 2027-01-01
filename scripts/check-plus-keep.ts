// 画面の「記録は、この端末に保存されます」の文（lib/plus/keep-note.ts・components/plus/KeepNote.tsx）の点検。
//   npx tsx scripts/check-plus-keep.ts
//   ・公開の前は、前の文のまま／プラスルームの人／切りかえの前とあと／期限のある記録（冬期講習）
//   ・文が変わる時刻が、端末で記録を消す時刻（lib/plus/save.ts の wipeList）と合っているか
//   ・画面の <KeepNote> が、「セーブ」の一覧にある記録だけを指しているか
//   ・「この端末に保存」と書いた所が、ほかに増えていないか（増やすときは、KeepNote を使うか、下の一覧に理由を書く）
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { PLUS } from "../lib/plus/config";
import { dayLabel, keepByDay, keepFaq, keepHow, keepStatic, keepText, wipeAtOf } from "../lib/plus/keep-note";
import { KEEP_UNTIL, SAVE_KEYS, dayKeyJst, isSaveKey, wipeList, wipeStart } from "../lib/plus/save";
import { TERM_SET_KEYS } from "../lib/terms";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};
const eq = (a: string, b: string, msg: string) => ok(a === b, `${msg}\n      出た文：${a}\n      あるはずの文：${b}`);
const DAY = 86_400_000;

// ---- 文 ----
const base = { what: "記録", before: "記録はこの端末に保存されます" };
eq(keepText({ ...base, live: false, plus: false, now: 0 }), "記録はこの端末に保存されます。", "公開の前は、前の文のまま");
eq(keepText({ ...base, live: false, plus: true, now: wipeStart() + DAY }), "記録はこの端末に保存されます。", "公開の前は、プラスルームの印があっても、前の文のまま");
eq(keepText({ ...base, live: true, plus: true, now: 0 }), "記録は、アカウントに保存されます（ほかの端末でも、続きから使えます）。", "プラスルームの人");
const label = dayLabel(wipeStart());
eq(label, `${Number(PLUS.wipeFrom.slice(5, 7))}月${Number(PLUS.wipeFrom.slice(8, 10))}日`, "切りかえの日の書き方");
eq(keepText({ ...base, live: true, plus: false, now: 0 }), `記録はこの端末に保存されます（${label}からは、その日かぎりになります）。`, "はじめの表示（時刻 0）は、切りかえの前の文");
eq(keepText({ ...base, live: true, plus: false, now: wipeStart() - 1 }), `記録はこの端末に保存されます（${label}からは、その日かぎりになります）。`, "切りかえの直前");
eq(keepText({ ...base, live: true, plus: false, now: wipeStart() }), "記録は、その日かぎりです（朝4時に消えます）。", "切りかえの時刻から");
eq(
  keepText({ live: true, plus: false, now: 0, what: "進み具合", before: "登録なし・無料、進み具合はこの端末に保存されます", lead: "登録なし・無料。", base: "進み具合は、この端末に保存されます", after: "あと。", tail: "おわり。" }),
  `登録なし・無料。進み具合は、この端末に保存されます（${label}からは、その日かぎりになります）。おわり。`,
  "lead・base・tail（切りかえの前）",
);
eq(
  keepText({ live: true, plus: false, now: wipeStart() + DAY, what: "進み具合", before: "x", lead: "登録なし・無料。", after: "あと。", tail: "おわり。" }),
  "登録なし・無料。進み具合は、その日かぎりです（朝4時に消えます）。あと。おわり。",
  "lead・after・tail（切りかえのあと）",
);
eq(keepText({ live: true, plus: true, now: 0, what: "進み具合", before: "x", lead: "登録なし・無料。", after: "あと。", tail: "おわり。" }), "登録なし・無料。進み具合は、アカウントに保存されます（ほかの端末でも、続きから使えます）。おわり。", "プラスルームの人には after を出さない");
ok(!/円|申し込|有料|料金/.test(keepText({ ...base, live: true, plus: false, now: 0 }) + keepText({ ...base, live: true, plus: false, now: wipeStart() }) + keepText({ ...base, live: true, plus: true, now: 0 })), "生徒が読む文に、値段・申し込みを書かない");

// ---- 期限のある記録（冬期講習・学年末テスト対策の時間割） ----
const fuyu = "aoharu_fuyu_v1" as const;
const until = KEEP_UNTIL[fuyu];
ok(!!until, "冬期講習の期限がある");
if (until) {
  const at = wipeAtOf(fuyu);
  ok(at > wipeStart(), "冬期講習は、切りかえの日より後まで残る");
  eq(dayKeyJst(at), new Date(Date.parse(`${until}T00:00:00Z`) + DAY).toISOString().slice(0, 10), "冬期講習：文が変わるのは、期限の次の日");
  eq(keepText({ what: "時間割とスタンプ", before: "時間割とスタンプは、この端末にだけ保存されます", live: true, plus: false, now: wipeStart() + 60_000, key: fuyu }), `時間割とスタンプは、この端末にだけ保存されます（${dayLabel(at)}からは、その日かぎりになります）。`, "冬期講習：切りかえの日のあとも、期限までは前の文");
  eq(keepText({ what: "時間割とスタンプ", before: "x", live: true, plus: false, now: at, key: fuyu }), "時間割とスタンプは、その日かぎりです（朝4時に消えます）。", "冬期講習：期限の次の日の朝4時から");
}

// ---- 文が変わる時刻と、端末で消す時刻が合っているか ----
for (const k of SAVE_KEYS) {
  const at = wipeAtOf(k);
  const yesterday = dayKeyJst(at - DAY);
  ok(!wipeList(at - 1, dayKeyJst(at - 1 - DAY), true).includes(k), `${k}：文が変わる前に、消している`);
  ok(wipeList(at, yesterday, true).includes(k), `${k}：文が「その日かぎり」になったのに、消していない`);
}
ok(wipeList(wipeStart() + 400 * DAY, null, false).length === 0, "公開の前は、何も消さない");

// ---- 人によって変えられない所 ----
eq(keepStatic(false, "前", "後"), "前", "説明文：公開の前");
eq(keepStatic(true, "前", "後"), "後", "説明文：公開のあと");
eq(keepFaq({ live: false, before: "前の答え" }), "前の答え", "質問の答え：公開の前");
const faq = keepFaq({ live: true, before: "前", key: fuyu, tail: "名前や学校は聞きません。" });
ok(faq.includes(dayLabel(wipeAtOf(fuyu))) && faq.includes("アカウントに保存") && faq.endsWith("名前や学校は聞きません。") && !/だけ残ります/.test(faq), `質問の答え：公開のあと（${faq}）`);

// ---- 「残すには」の1文（KeepNote のとなり。components/plus/KeepHow.tsx） ----
const H = { live: true, loaded: true, signedIn: false, state: "" as const };
ok(keepHow({ ...H, live: false }) === null, "残すには：公開の前は出さない");
ok(keepHow({ ...H, loaded: false }) === null, "残すには：ログインの状態が分かるまで出さない");
ok(keepHow({ ...H, state: "plus" }) === null && keepHow({ ...H, signedIn: true, state: "plus" }) === null, "残すには：プラスルームの人には出さない");
ok(keepHow({ ...H, signedIn: true }) === null, "残すには：ログイン中で、まだ分からないあいだは出さない");
const how = keepHow(H);
ok(!!how && how.text.includes(`お試し（${PLUS.trialDays}日）`) && how.link.length > 0, `残すには：登録していない人には、お試しの日数を書く（${how?.text}）`);
const how2 = keepHow({ ...H, signedIn: true, state: "no" });
ok(!!how2 && how2.text === "" && how2.link.length > 0, "残すには：お試しが終わった人には、リンクだけ");
ok(!/円|申し込|有料|料金/.test(`${how?.text}${how?.link}${how2?.link}`), "残すには：値段・申し込みを書かない");

// ---- 学年末テスト対策（時間割とスタンプは、2月1日から、プラスルームでない人は「その日かぎり」）：「登録はいりません」と言い切る文は、公開の前とあとで分ける ----
for (const f of ["app/learn/gakunenmatsu/page.tsx", "app/learn/gakunenmatsu/[grade]/page.tsx"]) {
  const src = readFileSync(f, "utf8");
  src.split("\n").forEach((line, i) => {
    const t = line.trim();
    if (t.startsWith("//") || t.startsWith("{/*")) return;
    if (/登録(は|も)いりません|登録なし/.test(t)) ok(t.includes("keepStatic("), `${f}:${i + 1} 「登録はいりません」が、公開の前とあとで分かれていない：${t.slice(0, 70)}`);
  });
  ok(src.includes("<KeepNote") && src.includes("<KeepHow"), `${f}：時間割とスタンプの残り方（KeepNote と KeepHow）が無い`);
}

// ---- 冬期講習（時間割とスタンプが登録なしで残るのは 1月31日まで）：「登録もいりません」「スタンプは消えません」は、2月1日の朝4時から自動で切りかわる ----
{
  const at = wipeAtOf(fuyu);
  const D = { live: true, key: fuyu, before: "前", after: "後" };
  eq(dayLabel(at), "2月1日", "冬期講習：切りかわる日");
  eq(keepByDay({ ...D, now: at - 1 }), "前", "冬期講習：1月31日までは、前の文");
  eq(keepByDay({ ...D, now: at }), "後", "冬期講習：2月1日の朝4時から、あとの文");
  eq(keepByDay({ ...D, now: at + 400 * DAY, live: false }), "前", "冬期講習：公開の前は、いつも前の文");
  for (const f of ["app/learn/toki-koshu/page.tsx", "app/learn/toki-koshu/[grade]/page.tsx"]) {
    const src = readFileSync(f, "utf8");
    ok(/export const revalidate = 3600;/.test(src), `${f}：1時間ごとに作り直す設定（revalidate）が無い`);
    ok(!/export const metadata\b/.test(src), `${f}：説明文が、作ったときの時刻で止まる（generateMetadata にする）`);
    src.split("\n").forEach((line, i) => {
      const t = line.trim();
      if (t.startsWith("//") || t.startsWith("{/*")) return;
      if (/登録もいりません|スタンプは消えません|そのまま続けられます/.test(t)) ok(/byDay\(|keepByDay\(/.test(t), `${f}:${i + 1} 2月1日から言えなくなる文が、日付で分かれていない：${t.slice(0, 70)}`);
    });
  }
}

// ---- 画面：<KeepNote> の k が、一覧にある記録か ----
function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.tsx?$/.test(name)) out.push(p);
  }
  return out;
}
const files = [...walk("app"), ...walk("components"), ...walk("lib")];
let notes = 0;
for (const f of files) {
  const src = readFileSync(f, "utf8");
  for (const m of src.matchAll(/<KeepNote\b[^>]*>/g)) {
    notes++;
    const k = /\bk="([^"]+)"/.exec(m[0])?.[1];
    if (!k && m[0].includes("k={`aoharu_deck_terms-${setKey}_v1`}")) {
      // 用語カード：束（セット）の名前から作る。どのセットの鍵も、一覧にあること
      for (const t of TERM_SET_KEYS) ok(isSaveKey(`aoharu_deck_terms-${t}_v1`), `${f}：用語カード「${t}」の記録が、「セーブ」の一覧に無い`);
    } else ok(!!k && isSaveKey(k), `${f}：<KeepNote> の k が、「セーブ」の一覧に無い（${k ?? "なし"}）`);
    ok(/\bwhat=/.test(m[0]) && /\bbefore=/.test(m[0]), `${f}：<KeepNote> に what と before が無い`);
  }
}
ok(notes >= 20, `<KeepNote> の数が少ない（${notes}）`);

// ---- カードの記録（lib/deck/store.ts の aoharu_deck_<束>_v1）：どの束も、「セーブ」の一覧にあるか（束を足したときの、足し忘れを見つける） ----
const decks = new Set<string>(TERM_SET_KEYS.map((t) => `terms-${t}`));
for (const f of files) {
  if (!f.startsWith("components/")) continue;
  const src = readFileSync(f, "utf8");
  for (const m of src.matchAll(/\bdeckKey="([^"]+)"/g)) decks.add(m[1]);
  // 束の定義（DeckDef）の key
  if (/:\s*DeckDef\s*=\s*\{/.test(src)) for (const m of src.matchAll(/^\s{2}key: "([^"]+)",$/gm)) decks.add(m[1]);
}
ok(decks.size >= 14, `カードの束が見つからない（${decks.size}）`);
for (const d of decks) ok(isSaveKey(`aoharu_deck_${d}_v1`), `カードの束「${d}」の記録（aoharu_deck_${d}_v1）が、「セーブ」の一覧に無い`);
const deckKeys = SAVE_KEYS.filter((k) => k.startsWith("aoharu_deck_"));
for (const k of deckKeys) ok(decks.has(k.replace(/^aoharu_deck_|_v1$/g, "")), `「セーブ」の一覧の ${k} に当たるカードの束が、コードに無い`);

// ---- 画面：「この端末に保存」と言い切っている所（KeepNote を通っていないもの） ----
// ここに無い所で見つかったら止める。理由：一覧に無い記録（いまも端末に残る）か、書いた文（消さない）か、先生・保護者の画面。
const ALLOW: Record<string, string> = {
  "components/kanji/KanjiParkEntry.tsx": "漢字パーク（一覧に無い）",
  "components/eiga/RecordBar.tsx": "映画の記録（一覧に無い）",
  "components/niji/NijiChallenge.tsx": "入れかけの答え（一覧に無い）",
  "components/testmaker/Maker.tsx": "自分で書いた題（消さない）",
  "components/tokubetsu/ShoinSeries.tsx": "自分で書いた文（消さない）",
  "components/myjuku/MyJuku.tsx": "自分で書いた文（消さない）",
  "components/unizeb/AssetsPage.tsx": "大学入試の資料（一覧に無い）",
  "components/juku/CourseCheck.tsx": "先生の画面の印",
  "components/station/StationShell.tsx": "見本の画面",
  "components/parents/Sections.tsx": "公開の前だけ出る文（公開のあとは、別の文に入れかわる）",
  "components/start/FreeTable.tsx": "料金の表（切りかえの日を書いてある）",
  "components/learn/LearnSync.tsx": "KeepNote のとなりの文",
  "components/kyoto/KyotoStampBook.tsx": "KeepNote のとなりの文",
};
const CLAIM = /この端末(の中|のブラウザ)?(に|だけ|にだけ|だけに)(保存|残)|端末のブラウザに(だけ)?(保存|残)|サーバーに(は)?(送られません|送りません)|ブラウザにだけ残|この\s*たんまつ\s*(の\s*なか)?\s*(だけ)?に\s*(のこ|ほぞん)|サーバーには?\s*おくらない/;
for (const f of files) {
  if (/^components\/plus\/|^app\/plus\/|^app\/api\/|^app\/admin\/|^app\/legal\/|^lib\/plus\//.test(f)) continue;
  const lines = readFileSync(f, "utf8").split("\n");
  lines.forEach((line, i) => {
    const t = line.trim();
    if (t.startsWith("//") || t.startsWith("*") || t.startsWith("/*") || t.startsWith("{/*")) return;
    const code = t.replace(/\s\/\/.*$/, "");
    if (!CLAIM.test(code)) return;
    // 同じ行か、すぐ上の3行に KeepNote・keepStatic・keepFaq があれば、通っている（引数を行に分けて書いた所）
    if (/KeepNote|keepStatic|keepFaq|keep:/.test(lines.slice(Math.max(0, i - 3), i + 1).join("\n"))) return;
    ok(f in ALLOW, `${f}:${i + 1} 「この端末に保存」と言い切っている（KeepNote を使うか、点検の一覧に理由を書く）：${t.slice(0, 80)}`);
  });
}

console.log(`<KeepNote> ${notes}か所・カードの束 ${decks.size}・切りかえ ${label}・冬期講習は ${until ? dayLabel(wipeAtOf(fuyu)) : "—"} から`);
console.log(errors.length ? `✕ エラー ${errors.length}\n${errors.map((e) => "  " + e).join("\n")}` : "✓ 問題ありません");
process.exit(errors.length ? 1 : 0);

// 「1投稿＝1単元」（X・Instagram。lib/social/tangen.ts）の点検
//   npx tsx scripts/check-sns-tangen.ts
//   ・順番の表（lib/social/tangen-order.ts）が、授業のある単元をちょうど1回ずつ含んでいるか
//   ・全単元の文：X は280までに収まるか／リンク・あて先・銘柄に見える文字が無いか／ハッシュタグは最後の行だけか
//     Instagram は2200字まで・ハッシュタグ5つまでか
//   ・こちらが足した文（単元の中身をのぞいた残り）に、使わない言葉・値段・URL が無いか。「無料」に「一部の機能は有料」が添えてあるか
//   ・1日の本数（週ごとに上げる）と、時間帯の中のならべ方の計算
//   ・失敗したときの進め方：どの単元も出せないあいだは、あきらめない／その単元だけ出せない日が3日あったら、あきらめる／後回し・待つ長さ
//   ・Vercel Cron（vercel.json）と GitHub Actions（sns-tangen.yml）の設定があるか
import { readFileSync } from "node:fs";
import { LECTURES } from "../lib/lecture";
import {
  TANGEN_ORDER,
  TANGEN_RAMP,
  TANGEN_WINDOW,
  X_MAX,
  backoffMs,
  captionInstagram,
  captionX,
  coolingUnits,
  dueCount,
  gaveUpUnits,
  nextUnits,
  parseManifest,
  perDayFor,
  tangenAlt,
  tangenLabel,
  tangenUnit,
  tryOrder,
  xLength,
  xRisky,
  type TangenLog,
  type TangenUnit,
} from "../lib/social/tangen";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

// ---- 順番の表 ----
const lectureUnits = new Set(LECTURES.map((l) => l.unit));
ok(new Set(TANGEN_ORDER).size === TANGEN_ORDER.length, "順番の表に、同じ単元が2回ある");
const missing = [...lectureUnits].filter((u) => !TANGEN_ORDER.includes(u));
const extra = TANGEN_ORDER.filter((u) => !lectureUnits.has(u));
ok(missing.length === 0, `順番の表に無い単元（表の最後に足すか、scripts/sns-tangen/order.py で作り直す）：${missing.slice(0, 8).join(", ")}${missing.length > 8 ? ` ほか${missing.length - 8}` : ""}`);
ok(extra.length === 0, `順番の表にあるが、授業のデータに無い単元：${extra.slice(0, 8).join(", ")}`);

// ---- 文 ----
// 外に出す文で使わない言葉（会社の決まり）
const BAD = ["No.1", "ナンバーワン", "合格率", "成績が上が", "成績アップ", "最短", "最速", "日本一", "塾レベル", "塾と同じ", "個別指導", "出席になる", "出席認定", "ラーニングパスポート", "ラーニングステーション", "オンライン自習室", "冒険の書", "Pomodoro"];
/** 文から、単元の中身（アプリの文）を取りのぞいた残り＝こちらが足した文。決まりの点検は、ここにだけかける。 */
function added(u: TangenUnit, s: string): string {
  const parts = [u.name, u.title, ...(u.points ?? []), u.q].filter(Boolean).sort((a, b) => b.length - a.length);
  for (const p of parts) s = s.split(p).join("");
  return s;
}
let xMax = 0;
let checked = 0;
for (const id of TANGEN_ORDER) {
  const u = tangenUnit(id);
  if (!u) continue;
  checked += 1;
  ok(!!u.name && !!u.level && !!u.subject, `${id}：単元名・学校段階・教科が取れない`);
  // 数学の式の { } は、そのまま（強調の印は {{ }}、ルビは 《 》）
  ok(!/《|》|\{\{|\}\}/.test([u.name, u.title, ...(u.points ?? []), u.q].join("\n")), `${id}：ルビや強調の記号が残っている`);
  const x = captionX(u);
  const ig = captionInstagram(u);
  const xl = xLength(x);
  xMax = Math.max(xMax, xl);
  ok(xl <= X_MAX, `${id}：X の文が長い（${xl}）`);
  ok(xRisky(x) === null, `${id}：X の文に ${xRisky(x)}`);
  const xLines = x.split("\n");
  ok(!/[#＃]/.test(xLines.slice(0, -1).join("\n")), `${id}：X の文の中（最後の行より前）に # がある`);
  const xTags = xLines[xLines.length - 1].split(" ");
  ok(xTags.length >= 1 && xTags.length <= 3 && xTags.every((t) => /^#[^\s#・（）()「」、。/／ⅠⅡⅢ]+$/.test(t)), `${id}：X のハッシュタグの形：${xLines[xLines.length - 1]}`);
  ok(x.startsWith(`【${tangenLabel(u)}】${u.name}`), `${id}：X の文が、学年教科と単元名で始まっていない`);
  ok([...ig].length <= 2200, `${id}：Instagram の文が長い`);
  const igTags = ig.split("\n").pop()!.split(" ");
  ok(igTags.length <= 5 && igTags.every((t) => /^#[^\s#・（）()「」、。/／ⅠⅡⅢ]+$/.test(t)), `${id}：Instagram のハッシュタグの形：${igTags.join(" ")}`);
  ok(igTags.includes("#アオハルラーン"), `${id}：Instagram のタグに #アオハルラーン が無い`);
  for (const [k, s0] of [["x", x], ["instagram", ig]] as const) {
    const s = added(u, s0);
    for (const b of BAD) ok(!s.includes(b), `${id}（${k}）：使わない言葉「${b}」`);
    ok(!(s.includes("無料") || s.includes("0円")) || s.includes("一部の機能は有料"), `${id}（${k}）：「無料」に「一部の機能は有料」が無い`);
    ok(!/\d[\d,]*円/.test(s), `${id}（${k}）：こちらが足した文に、値段らしい数字`);
    ok(!/https?:\/\//.test(s0), `${id}（${k}）：URL が入っている`);
  }
  ok(tangenAlt(u, "図解", 1, 6).length <= 1000, `${id}：画像の代わりの文が長い`);
}
ok(checked === lectureUnits.size, `文を作れた単元 ${checked} ≠ 授業のある単元 ${lectureUnits.size}`);

// X の数え方（全角は2・半角は1）
ok(xLength("abc") === 3 && xLength("あいう") === 6 && xLength("a°×²") === 4 && xLength("、。「」") === 8, "X の文字数の数え方がちがう");
// リンク・あて先・銘柄に見える文字
ok(xRisky("くわしくは example.com へ") !== null && xRisky("https://a.jp") !== null && xRisky("@aoharu に聞く") !== null && xRisky("$AAPL の株") !== null, "危ない文字を見のがしている");
ok(xRisky("A: OK. B: Sorry, I have a lesson. 3.14 と No.1 と a.m.") === null, "ふつうの文を、危ない文字とまちがえている");

// ---- 本数と時間帯 ----
// X・Instagram は、じゅんさんの OK（2027-01-01）の数のまま。Threads・Facebook ページ・Bluesky（2027-01-02 に足した）は scripts/check-sns-tangen-more.ts が見る
ok(JSON.stringify(TANGEN_RAMP.x) === JSON.stringify([12, 24, 40]) && JSON.stringify(TANGEN_RAMP.instagram) === JSON.stringify([4, 8, 12]), "1日の本数の表が、じゅんさんの OK（X 12→24→40・Instagram 4→8→12）とちがう");
ok(perDayFor("x", null, "2027-01-05") === 12 && perDayFor("x", "2027-01-05", "2027-01-11") === 12, "X：1週めは12本");
ok(perDayFor("x", "2027-01-05", "2027-01-12") === 24 && perDayFor("x", "2027-01-05", "2027-01-19") === 40 && perDayFor("x", "2027-01-05", "2027-06-01") === 40, "X：2週めは24本、3週めからは40本");
ok(perDayFor("instagram", null, "2027-01-05") === 4 && perDayFor("instagram", "2027-01-05", "2027-01-12") === 8 && perDayFor("instagram", "2027-01-05", "2027-02-01") === 12, "Instagram：4 → 8 → 12");
ok(perDayFor("x", "2027-01-05", "2027-01-20", "0") === 0 && perDayFor("x", null, "2027-01-05", "999") === 40 && perDayFor("instagram", null, "2027-01-05", "999") === 12 && perDayFor("x", null, "2027-01-05", "") === 12, "環境変数での本数の指定（0で止まる・上限をこえない・空なら表のとおり）");
ok(perDayFor("x", null, "2027-01-05", "6") === 6, "環境変数での本数の指定（6）");
const { startMin, endMin } = TANGEN_WINDOW;
ok(startMin === 7 * 60 && endMin === 22 * 60 + 40, "出す時間帯が 7:00〜22:40 でない");
ok(dueCount(12, startMin - 1) === 0 && dueCount(12, endMin + 1) === 0 && dueCount(0, 600) === 0, "時間帯の外・0本のとき");
ok(dueCount(12, startMin) === 1 && dueCount(12, endMin) === 12 && dueCount(40, endMin) === 40, "時間帯のはじめは1本め、終わりまでに全部");
for (const n of [4, 8, 12, 24, 40]) {
  let prev = 0;
  let maxJump = 0;
  // Vercel Cron は20分おき（毎時 3・23・43分）。1回に進むのは、1本まで（40本のときも）
  for (let m = 7 * 60 + 3; m <= 22 * 60 + 23; m += 20) {
    const d = dueCount(n, m);
    maxJump = Math.max(maxJump, d - prev);
    ok(d >= prev, `本数が、時刻とともに減っている（${n}本・${m}分）`);
    prev = d;
  }
  ok(maxJump <= 1, `${n}本：20分おきの呼び出しで、1回に2本以上たまる（${maxJump}）`);
  ok(prev === n, `${n}本：22:23 の呼び出しまでに、きょうの分が出しきれない（${prev}）`);
}
// 次に出す単元
const order = ["a", "b", "c", "d", "e"];
ok(JSON.stringify(nextUnits(new Set(["a", "c"]), new Set(["b"]), 2, order)) === JSON.stringify(["d", "e"]), "次に出す単元のえらび方（出した単元・あきらめた単元は飛ばす）");
ok(nextUnits(new Set(order), new Set(), 3, order).length === 0, "全部出したら、次は無い");

// ---- 失敗したときの進め方 ----
const T0 = Date.parse("2027-01-05T07:03:00+09:00");
const H = 3600 * 1000;
const ng = (unit: string, h: number): TangenLog => ({ unit, ok: false, at: T0 + h * H });
const good = (unit: string, h: number): TangenLog => ({ unit, ok: true, at: T0 + h * H });
// (1) どの単元も出せない（残高切れ・認証切れ・こちらの不具合）が5日つづく → どの単元もあきらめない
const outage = Array.from({ length: 30 }, (_, i) => ng(i % 2 ? "a" : "b", i * 4));
ok(gaveUpUnits(outage).size === 0, "どの単元も出せないあいだは、どの単元もあきらめない");
ok(gaveUpUnits([...outage, good("c", 120)]).size === 0, "直ったあとも、止まっていたあいだの失敗では、あきらめない");
// (2) その単元だけ出せない：べつの3日に失敗し、そのたびに、あとでほかの単元が出せている → あきらめる
const only = [ng("a", 0), good("b", 1), ng("a", 24), good("c", 25), ng("a", 48)];
ok(gaveUpUnits(only).size === 0, "3日めの失敗のあと、ほかの単元が出せるまでは、あきらめない");
ok([...gaveUpUnits([...only, good("d", 49)])].join() === "a", "その単元だけ出せない日が3日あったら、あきらめる");
ok(gaveUpUnits([ng("a", 0), ng("a", 6), ng("a", 12), good("b", 13)]).size === 0, "同じ日に何回失敗しても、1日と数える");
ok(gaveUpUnits([...only, good("d", 49), good("a", 50)]).size === 0, "あとで出せた単元は、あきらめた単元に入れない");
ok(gaveUpUnits([ng("a", 0), ng("a", 24), ng("a", 48), good("b", 48 + 25)]).size === 0, "失敗から24時間より後の成功は、証拠にしない");
ok(gaveUpUnits([ng("a", 0), good("a", 1), ng("a", 24), ng("a", 48)]).size === 0, "出せた単元は入れない（そのあとに失敗の行があっても）");
// (3) 後回し（6時間以内に失敗した単元）と、ためす順
const nowMs = T0 + 10 * H;
const cool = coolingUnits([ng("a", 1), ng("b", 5), ng("b", 7), good("c", 8), ng("d", 9.5)], nowMs);
ok(!cool.has("a") && cool.get("b") === T0 + 7 * H && !cool.has("c") && cool.has("d"), "後回しにする単元（6時間以内の失敗。値は最後に失敗した時刻）");
ok(JSON.stringify(tryOrder(["a", "b", "c", "d", "e"], cool)) === JSON.stringify(["a", "c", "e", "b", "d"]), "ためす順：後回しの単元は後ろ（失敗が古い順）");
ok(JSON.stringify(tryOrder(["d", "b"], cool)) === JSON.stringify(["b", "d"]), "後回しの単元しか無いときは、失敗が古い単元から");
// (4) 失敗のあとに待つ長さ
ok(backoffMs([]) === 0 && backoffMs([ng("a", 0), good("b", 1)]) === 0, "直前が成功なら、待たない");
ok(backoffMs([good("b", 0), ng("a", 1)]) === H && backoffMs([good("b", 0), ng("a", 1), ng("c", 2)]) === H, "失敗のあとは1時間");
ok(backoffMs([good("b", 0), ng("a", 1), ng("c", 2), ng("d", 3)]) === 3 * H && backoffMs([ng("d", 3), ng("a", 1), ng("c", 2)]) === 3 * H, "3回つづけて失敗したら3時間（行の順によらない）");

// 画像の一覧（manifest.json）
const m = { unit: "a", v: 1, madeAt: "2027-01-01T00:00:00Z", x: { n: 4, steps: ["図解", "要点", "まず1問", "まず1問の答え"] }, ig: { n: 6, steps: ["図解", "図解", "要点", "まず1問", "よくあるまちがい", "まず1問の答え"] } };
ok(parseManifest(m, "a") !== null && parseManifest(m, "b") === null, "manifest：単元がちがうものは使わない");
ok(parseManifest({ ...m, x: { n: 5, steps: ["", "", "", "", ""] } }, "a") === null && parseManifest({ ...m, ig: { n: 1, steps: [""] } }, "a") === null && parseManifest({ ...m, x: { n: 4, steps: [""] } }, "a") === null, "manifest：枚数がおかしいものは使わない");

// ---- 設定 ----
const vercel = JSON.parse(readFileSync("vercel.json", "utf8")) as { crons: { path: string; schedule: string }[] };
const cron = vercel.crons.filter((c) => c.path === "/internal/social/tangen");
ok(cron.length === 1 && cron[0].schedule === "3,23,43 22-23,0-13 * * *", "vercel.json：/internal/social/tangen の定時実行（日本時間 7:03〜22:43 の20分おき）が無い");
const wf = readFileSync(".github/workflows/sns-tangen.yml", "utf8");
ok(wf.includes("scripts/sns-tangen/run.sh") && wf.includes("scripts/sns-tangen/todo.mjs") && wf.includes("SUPABASE_SERVICE_ROLE_KEY"), "sns-tangen.yml：画像づくりの手順が無い");
const route = readFileSync("app/internal/social/tangen/route.ts", "utf8");
ok(route.includes("isAdminToken(req)") && route.includes("isCron(req)") && route.includes('status: 403'), "投稿のルートに、鍵の確かめが無い");
const run = readFileSync("lib/social/tangen-run.ts", "utf8");
ok(run.includes("source: `tangen:${unit}`") && run.includes("findRecentDuplicate"), "同じ単元を2回出さないための記録・確かめが無い");
ok(run.includes("gaveUpUnits(") && run.includes("tryOrder(") && run.includes("backoffMs(") && run.includes('st.code === "PUBLISHED"') && run.includes("duplicate content"), "失敗したときの進め方（あきらめ方・後回し・待つ長さ・二重に出さない歯止め）が、出す処理に入っていない");
const cap = readFileSync("scripts/sns-tangen/capture.cjs", "utf8");
ok(cap.includes("googletagmanager") && cap.includes("google-analytics"), "撮影のとき、計測を止めていない");
const compose = readFileSync("scripts/sns-tangen/compose.cjs", "utf8");
ok(compose.includes("（無料。一部の機能は有料）") && !/\d[\d,]*円/.test(compose.replace(/^\s*\/\/.*$/gm, "")), "画像の下の案内：「無料」に「一部の機能は有料」が無い、または値段が入っている");

if (errors.length) {
  console.error(`✗ ${errors.length} 件`);
  for (const e of errors.slice(0, 40)) console.error("  - " + e);
  process.exit(1);
}
console.log(`✓ 「1投稿＝1単元」の点検：問題なし（単元 ${checked}・X の文の長さ 最大 ${xMax}／${X_MAX}）`);

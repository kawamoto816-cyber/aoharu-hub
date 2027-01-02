// 教室版「下書きを先生に見せる」の点検（2027-01-02。決まりは lib/juku/kou.ts・docs/juku-kou.md）。
//   npx tsx scripts/check-juku-kou.ts
// 見るもの：文章のそろえ方と長さ・連絡先の見つけ方・期限の計算・画面の文（値段や席の名前が無い）・入口の確かめ（スイッチ3つ）・
//   全体のスイッチと、プライバシーポリシーの改定日のそろい。DB を使う通しは、画面の通し（偽の DB）で確かめる。
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  cleanKou,
  hasContact,
  KOU_BODY_MAX,
  KOU_KEEP_DAYS,
  KOU_MAX,
  KOU_ON,
  KOU_PARENT,
  KOU_PRIVACY,
  KOU_PROBLEM_TEXT,
  KOU_STUDENT,
  KOU_TEACHER_AGREE,
  kouCutoff,
  kouDay,
  kouExpired,
  kouLength,
  kouUntil,
} from "../lib/juku/kou";
import { PLUS } from "../lib/plus/config";
import { TOC_LIVE } from "../lib/toc/flags";

let ng = 0;
const ok = (cond: unknown, label: string, info?: unknown) => {
  if (cond) return;
  ng++;
  console.error(`NG  ${label}${info === undefined ? "" : ` → ${JSON.stringify(info)}`}`);
};
const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

// ---- 1. 文章のそろえ方と長さ ----
{
  const a = cleanKou("  私は、地域の祭りの運営に3年間かかわりました。\r\n\r\n\r\n\r\n\r\nその中で、\tお年寄りの声を聞きました。  \n");
  ok(a.ok && a.text === "私は、地域の祭りの運営に3年間かかわりました。\n\n\nその中で、  お年寄りの声を聞きました。", "そろえ方：改行・空行・タブ・前後の空白", a);
  ok(a.ok && a.n === kouLength(a.text), "字数は、そろえたあとの数");
  const hidden = cleanKou("あ\u200bい\u202eう\ufeffえ\u0007お");
  ok(hidden.ok && hidden.text === "あいうえお", "見えない文字・制御文字を落とす", hidden);
  for (const v of [undefined, null, 12, {}, "", "   \n　\n "]) {
    const r = cleanKou(v);
    ok(!r.ok && r.why === "empty", "空・文字でないものは、預からない", v);
  }
  const just = cleanKou("あ".repeat(KOU_MAX));
  ok(just.ok && just.n === KOU_MAX, "ちょうど上限は、預かれる");
  const over = cleanKou("あ".repeat(KOU_MAX + 1));
  ok(!over.ok && over.why === "long", "上限を1字こえたら、預からない");
  const emoji = cleanKou("😀".repeat(KOU_MAX));
  ok(emoji.ok && emoji.n === KOU_MAX, "絵文字も1字と数える", emoji.ok ? emoji.n : emoji);
  const huge = cleanKou("a".repeat(KOU_MAX * 4 + 1));
  ok(!huge.ok && huge.why === "long", "とても長いものは、そろえる前に止める");
  ok(KOU_BODY_MAX >= KOU_MAX * 4 + 2000, "受け取る大きさの上限は、4,000字（1字4バイトまで）が入る大きさ", KOU_BODY_MAX);
  const tag = cleanKou('<script>alert(1)</script><b>太字</b>');
  ok(tag.ok && tag.text === '<script>alert(1)</script><b>太字</b>', "タグは、ただの文字として預かる（先生の画面でも、文字として出る）");
}

// ---- 2. 連絡先のように見える文字 ----
{
  const yes = [
    "連絡は 090-1234-5678 まで",
    "０９０ー１２３４ー５６７８",
    "電話0312345678です",
    "03(1234)5678",
    "080 1234 5678",
    "0120-123-456",
    "メールは taro.yamada@example.ac.jp です",
    "ｔａｒｏ＠ｅｘａｍｐｌｅ．ｃｏｍ",
    "〒100-0001 東京都",
    "〒１００００１４",
  ];
  for (const t of yes) {
    ok(hasContact(t), "連絡先として見つける", t);
    const r = cleanKou(t);
    ok(!r.ok && r.why === "contact", "連絡先が入っているものは、預からない", t);
  }
  const no = [
    "2026年1月15日に出願しました。",
    "第01回の模試で100点中85点でした。",
    "円周率は3.14159265358979です。",
    "参加者は1234567890人ではなく、120人でした。",
    "2024-2025年度の活動",
    "本校の生徒会で、0から企画を立ち上げました。",
    "SDGs の目標4「質の高い教育をみんなに」",
    "志望する学部は @ マークのつくSNSで情報を発信しています",
    "3年間で延べ1,200人が来場しました",
  ];
  for (const t of no) ok(!hasContact(t), "ふつうの文を、連絡先とまちがえない", t);
}

// ---- 3. 期限の計算 ----
{
  const DAY = 86_400_000;
  const now = Date.parse("2027-04-10T03:00:00.000Z");
  ok(kouCutoff(now) === new Date(now - KOU_KEEP_DAYS * DAY).toISOString(), "区切りの時刻は、90日前");
  ok(!kouExpired(new Date(now - KOU_KEEP_DAYS * DAY + 1000).toISOString(), now), "90日たつ1秒前は、まだ残る");
  ok(kouExpired(new Date(now - KOU_KEEP_DAYS * DAY).toISOString(), now), "ちょうど90日で、消える");
  ok(kouExpired("こわれた日付", now), "読めない時刻は、期限切れとして扱う");
  ok(kouDay("2027-01-02T14:59:59.000Z") === "2027-01-02" && kouDay("2027-01-02T15:00:00.000Z") === "2027-01-03", "見せた日は、日本時間の日付");
  ok(kouUntil("2027-01-02T04:00:00.000Z") === "2027-04-02", "消える日は、見せた日から90日め", kouUntil("2027-01-02T04:00:00.000Z"));
  ok(KOU_KEEP_DAYS === PLUS.keepDays, "預かる日数は、プラスルームの記録の保管（90日）と同じ数にそろえる", [KOU_KEEP_DAYS, PLUS.keepDays]);
}

// ---- 4. 画面の文 ----
{
  const student = [KOU_STUDENT.title, KOU_STUDENT.lead, ...KOU_STUDENT.notes, KOU_STUDENT.send, KOU_STUDENT.resend, KOU_STUDENT.stop, KOU_STUDENT.stopAsk, ...Object.values(KOU_PROBLEM_TEXT)].join("\n");
  ok(!/\d円|税込|席|プラン|有料|無料/.test(student), "生徒の画面の文に、値段・席の名前・有料の話が無い");
  ok(student.includes(`${KOU_KEEP_DAYS}日`) && student.includes("先生だけ") && student.includes("AIには送りません") && student.includes("押さなければ"), "生徒の画面の文：だれが読むか・いつ消えるか・AIに送らないこと・押さなければ送られないこと");
  ok(/名前・住所・電話番号・メールアドレス/.test(student), "生徒の画面の文：書かないもの");
  const all = [student, ...KOU_TEACHER_AGREE, KOU_PARENT.title, KOU_PARENT.lead, ...KOU_PARENT.items.flatMap((x) => [x.h, x.b]), KOU_PARENT.keep, ...Object.values(KOU_PRIVACY)].join("\n");
  ok(!/No\.?1|合格率|成績が上が|最短|最速|絶対|必ず|安全です|安心です|個別指導|塾レベル/.test(all), "どの文にも、約束・言い切り・使わない言葉が無い");
  ok(!/\d円|税込/.test(all), "どの文にも、値段が無い");
  ok(KOU_TEACHER_AGREE.length === 3, "先生の確かめは3つ");
  ok(KOU_PARENT.items.some((x) => x.b.includes(`${KOU_KEEP_DAYS}日`)) && KOU_PARENT.items.some((x) => x.b.includes("AIには送りません")) && KOU_PARENT.items.some((x) => x.b.includes("取り消せます")), "保護者の方への文：消える時・AIに送らないこと・同意の取り消し");
  ok(KOU_PRIVACY.keep.includes(`${KOU_KEEP_DAYS}日`) && KOU_PRIVACY.provide.includes("保護者の方の同意"), "プライバシーポリシーに足す文：保管の期間・同意");
}

// ---- 5. 入口の確かめ（コードの形） ----
{
  const api = read("app/api/juku/course/kou/route.ts");
  ok(/if \(!KOU_ON\) return null;/.test(api) && api.includes("courseOpen(pass, userId)") && api.includes("book.kou && book.of[userId]?.kouOk"), "生徒の入口：全体のスイッチ・名簿に出る人・教室のスイッチ・同意、の全部を見る");
  ok(api.includes("KOU_BODY_MAX") && api.includes("cleanKou(b.text)"), "生徒の入口：大きさを先に見て、文章をそろえてから預かる");
  ok(!/console\.(log|info|debug)/.test(api) && !/console\.error\([^)]*\b(text|raw|b)\b/.test(api), "生徒の入口：本文をログに出さない");
  ok(api.includes('"Cache-Control": "no-store"'), "生徒の入口：答えを、とちゅうに残さない");

  const store = read("lib/team-pass/kou-store.ts");
  ok(store.includes("`${PREFIX}${code}:${userId}:`") && store.includes('.gte("updated_at", kouCutoff(now))'), "置き場：鍵に招待コードが入る・読むときに期限で落とす");
  ok(!/anthropic|openai|gemini|lib\/ai|lib\/llm/i.test(store + api), "置き場と入口：AIの部品を読みこんでいない");

  const course = read("app/api/juku/course/route.ts");
  ok(course.includes("KOU_ON && course && book?.kou && e.kouOk"), "進み具合のAPI：開いている人にだけ kou を付ける");
  ok(!/text:/.test(course.slice(course.indexOf("let kou"), course.indexOf("return NextResponse.json", course.indexOf("let kou")))), "進み具合のAPI：一覧には、本文を入れない");

  const teacher = read("app/api/juku/dashboard-course/route.ts");
  ok(/case "kou": \{\s*if \(!KOU_ON\)[\s\S]*?role !== "owner"/.test(teacher), "先生の入口：教室のスイッチは、全体のスイッチが入っていて、管理用のURLのときだけ");
  ok(/case "kouOk": \{\s*if \(!KOU_ON\)/.test(teacher), "先生の入口：同意の入・切は、全体のスイッチが入っているときだけ");

  const cs = read("lib/team-pass/course-store.ts");
  ok(cs.includes("agree.every((x) => x === true)") && cs.includes("dropKouOfCode(pass.code)") && cs.includes("dropKouOfUser(pass.code, u)"), "決まり：3つの確かめ・切ったら消す（教室ぜんぶ／その生徒）");
  ok((cs.match(/(saveBook\(pass\.code|writeBook\(pass\.code, course), \{ \.\.\.book,/g) ?? []).length >= 5, "決まり：方式・チェックを保存するときに、下書きの設定を落とさない");

  const ui = read("components/juku/CourseKou.tsx");
  ok(ui.includes("if (!on) return null;"), "生徒の部品：開いていない人には、何も出さない");
  ok(!/localStorage|sessionStorage/.test(ui), "生徒の部品：文章を、端末に残さない");
  ok(!/\d円|税込|席/.test(ui.replace(/\/\/.*$/gm, "")), "生徒の部品：値段・席の名前が無い");

  const meibo = read("app/juku/course/meibo/page.tsx");
  ok(meibo.includes("KOU_ON ? listKouOfCode") && meibo.includes("allowed.has(u)") && meibo.includes("Date.parse(pass.endsAt) > now"), "名簿：全体のスイッチ・見せられる人・招待コードの期限を見てから出す");
  ok(meibo.includes("whitespace-pre-wrap break-words") && !meibo.includes("dangerouslySetInnerHTML"), "名簿：下書きは、文字として出す");

  const doui = read("app/juku/course/kou-doui/page.tsx");
  ok(doui.includes("if (!KOU_ON) notFound();") && doui.includes("index: false"), "同意書のページ：スイッチが切れているあいだは無い・検索に出さない");

  const privacy = read("app/legal/privacy/page.tsx");
  for (const k of ["collect", "purpose", "provide", "keep"]) ok(new RegExp(`KOU_ON && <[a-z]+[^>]*>\\{KOU_PRIVACY\\.${k}\\}`).test(privacy), `プライバシーポリシー：${k} の行は、スイッチが入っているときだけ`);

  const cron = read("app/internal/jishu/run/route.ts");
  ok(cron.includes("if (KOU_ON && ") && cron.includes("sweepKou(Date.now())"), "定時の処理：90日すぎた下書きを消す");
  const monthly = read("lib/team-pass/monthly.ts");
  ok(monthly.includes("dropKouOfUser(code, userId)") && monthly.includes('KOU_ON && mail === "ended"') && monthly.includes("pruneKou(pass)"), "教室から外れた・契約が終わった・席を入れかえた、のときに消す");
}

// ---- 6. 全体のスイッチと、ポリシーの改定日 ----
{
  ok(KOU_ON === TOC_LIVE.jukuKou, "KOU_ON は、TOC_LIVE.jukuKou と同じ");
  if (KOU_ON) ok(/^20\d\d年\d{1,2}月\d{1,2}日$/.test(KOU_PRIVACY.revised), "スイッチを入れるときは、KOU_PRIVACY.revised に改定日を入れる（例：2027年1月10日）", KOU_PRIVACY.revised);
  else ok(KOU_PRIVACY.revised === "", "スイッチを入れる前は、改定日は空のまま");
}

if (ng) {
  console.error(`\n✗ 下書きを先生に見せる：${ng}件の問題`);
  process.exit(1);
}
console.log(`✓ 下書きを先生に見せる：問題なし（上限 ${KOU_MAX.toLocaleString("ja-JP")}字・${KOU_KEEP_DAYS}日・全体のスイッチ ${KOU_ON ? "入" : "切"}）`);

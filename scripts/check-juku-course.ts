// 総合型選抜・推薦対策コース（2027-01-02 に足した、枝の10回・方式ごとの型・先生カード・進み具合）の点検。外には何も送らない。
//   npx tsx scripts/check-juku-course.ts
//   ・回：第1〜35回が1つずつあるか。題・ねらい・できあがるもの・先生が見ること が入っているか
//   ・枝の回の「読むもの」：リンク先（図解の教科書・カード・記事・教科のページ）が、ほんとうにあるか
//   ・先生カード：35回ぶんそろっているか。チェック表3つ・聞くこと2つ・つまずき2つ・次に直す1点3つ。長すぎないか。使わない言葉が入っていないか
//   ・方式ごとの型：回の数（30・32・21・9）・同じ回が2回入っていないか・方式に合わない枝が入っていないか
//   ・出願の締切からの逆算：書類までの回は締切の7日前まで・話す回は締切のあと（試験の2日前まで）・あとの回は試験のあと
//   ・印の合わせ方（端末とサーバー）：形のおかしいもの・先の日付を入れない。同じ回は早いほうの日付
process.env.SUPABASE_URL = process.env.SUPABASE_URL ?? "http://fake.supabase";
process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "fake-role";

import { readFileSync } from "node:fs";
import { APL_LECTURES } from "../lib/apply-lec";
import { GUIDE_ARTICLES } from "../lib/guide";
import { AIS, COURSE_NAME, COURSE_TOTAL, SOGO_BRANCHES, SOGO_TELL, SOGO_TOTAL } from "../lib/juku/course";
import { addDays, buildPlan, COURSE_TYPE_KEYS, COURSE_TYPES, dayLabel, daysBetween, DEFAULT_ORDER, doneCount, isDay, jstToday, lateCount, nextRow, phaseOf } from "../lib/juku/course-plan";
import { MARKS, TEACHER_CARDS, TEACHER_DONT, teacherCard } from "../lib/juku/course-teacher";
import { COURSE_SESSIONS, courseSession, courseTitles } from "../lib/juku/course-topics";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

const BAD = ["No.1", "ナンバーワン", "合格率", "成績が上が", "成績アップ", "最短", "最速", "必ず合格", "合格でき", "合格を保証", "絶対", "個別指導", "塾"];

async function main() {
  // ---- 回 ----
  ok(COURSE_TOTAL === 35 && SOGO_TOTAL === 25, `回の数：幹 ${SOGO_TOTAL}・合わせて ${COURSE_TOTAL}（25・35 のはず）`);
  ok(COURSE_SESSIONS.length === COURSE_TOTAL, `COURSE_SESSIONS の数 ${COURSE_SESSIONS.length}`);
  for (let n = 1; n <= COURSE_TOTAL; n++) {
    const s = courseSession(n);
    ok(!!s, `第${n}回が無い`);
    if (!s) continue;
    ok(COURSE_SESSIONS.filter((x) => x.no === n).length === 1, `第${n}回が2つある`);
    ok(!!s.title && !!s.summary && !!s.make && !!s.teacher && !!s.aiDo, `第${n}回：題・ねらい・ためすこと・できあがるもの・先生が見ること のどれかが空`);
    ok(s.ai.every((k) => !!AIS[k]), `第${n}回：知らないAI`);
    ok(n <= SOGO_TOTAL ? s.kind === "trunk" && !!s.deck && !!s.chapter : s.kind === "branch" && !!s.read && s.read.length >= 2, `第${n}回：幹・枝の形がおかしい`);
  }
  ok(courseTitles().length === COURSE_TOTAL && courseTitles().every((t) => !!t.title && !!t.group), "courseTitles：数か中身がおかしい");
  ok(COURSE_NAME === "総合型選抜・推薦対策コース", "コースの名前が変わっている（変えるときは、docs/juku-dashboard.md と先生向けの資料もいっしょに）");

  // ---- 枝の回の「読むもの」のリンク先 ----
  const lecIds = new Set(APL_LECTURES.map((l) => l.unit));
  const slugs = new Set(GUIDE_ARTICLES.map((a) => a.slug));
  const DECK = new Set(["jibun", "daigaku", "shiboriyusho", "shoronbun", "mensetsu", "kyoyo"]);
  const PAGES = new Set(["/learn/test-maker", "/learn/school", "/learn/gakunen"]);
  for (const b of SOGO_BRANCHES)
    for (const s of b.sessions) {
      ok(s.branch === b.key, `第${s.no}回：枝の名前がちがう`);
      for (const r of s.read) {
        const lec = r.href.match(/^\/learn\/apply\/lec\/([a-z0-9-]+)$/);
        const card = r.href.match(/^\/learn\/([a-z]+)\/(\d+)$/);
        const guide = r.href.match(/^\/guide\/([a-z0-9-]+)$/);
        const found = lec ? lecIds.has(lec[1]) : card ? DECK.has(card[1]) && Number(card[2]) >= 1 && Number(card[2]) <= 20 : guide ? slugs.has(guide[1]) : PAGES.has(r.href);
        ok(found, `第${s.no}回：読むもののリンク先が無い ${r.href}`);
        ok(!!r.label, `第${s.no}回：読むものの名前が空`);
      }
      for (const t of [s.title, s.summary, s.aiDo, s.make, s.teacher, ...s.read.map((r) => r.label)]) for (const w of BAD) ok(!t.includes(w), `第${s.no}回：使わない言葉「${w}」：${t}`);
    }
  // 枝の回で名前を出している教材の題が、じっさいの題と合っているか（図解の教科書）
  const lecTitle = readFileSync("lib/apply-lec/units.ts", "utf8");
  for (const b of SOGO_BRANCHES) for (const s of b.sessions) for (const r of s.read) {
    const m = r.label.match(/^図解の教科書「(.+)」$/);
    if (m) ok(lecTitle.includes(`"${m[1]}"`), `第${s.no}回：図解の教科書の題が、単元の一覧に無い「${m[1]}」`);
  }

  // ---- 先生カード ----
  ok(Object.keys(TEACHER_CARDS).length === COURSE_TOTAL, `先生カードの数 ${Object.keys(TEACHER_CARDS).length}（${COURSE_TOTAL} のはず）`);
  for (let n = 1; n <= COURSE_TOTAL; n++) {
    const c = teacherCard(n);
    ok(!!c, `先生カード：第${n}回が無い`);
    if (!c) continue;
    ok(c.checks.length === 3 && c.ask.length === 2 && c.stuck.length === 2 && c.next.length === 3, `先生カード 第${n}回：数がちがう`);
    ok(new Set(c.checks).size === 3 && new Set(c.next).size === 3, `先生カード 第${n}回：同じ文が2つある`);
    ok(!!c.aim && c.aim.length <= 60, `先生カード 第${n}回：ねらいが空か、長い（${c.aim.length}字）`);
    for (const t of c.checks) ok(t.length >= 6 && t.length <= 70, `先生カード 第${n}回：チェック表の文の長さ（${t.length}字）：${t}`);
    for (const t of c.next) ok(t.length >= 4 && t.length <= 40, `先生カード 第${n}回：次に直す1点の長さ（${t.length}字）：${t}`);
    for (const t of c.ask) ok(t.startsWith("「") && t.length <= 60, `先生カード 第${n}回：聞くことは「」で始め、60字まで：${t}`);
    for (const x of c.stuck) ok(!!x.sign && !!x.say && x.sign.length <= 50 && x.say.length <= 80, `先生カード 第${n}回：つまずきの文が空か、長い：${x.sign}`);
    const all = [c.aim, ...c.checks, ...c.ask, ...c.next, ...c.stuck.flatMap((x) => [x.sign, x.say]), c.dont ?? "", c.human ?? ""];
    for (const t of all) for (const w of BAD) ok(!t.includes(w), `先生カード 第${n}回：使わない言葉「${w}」：${t}`);
    // 入試の事実（日付）を、カードに書かない
    for (const t of all) ok(!/\d{1,2}月\d{1,2}日/.test(t), `先生カード 第${n}回：日付が書いてある（入試の日付は、募集要項で確かめてもらう）：${t}`);
  }
  ok(TEACHER_DONT.length === 2 && TEACHER_DONT.some((t) => t.includes("代わりに書かない")) && TEACHER_DONT.some((t) => t.includes("見こみ")), "先生カード：共通の「しないこと」（代わりに書かない・見こみを言わない）が無い");
  ok(MARKS.map((m) => m.v).join() === "2,1,0", "チェックの印の並びが変わっている");
  ok(SOGO_TELL.some((t) => t.includes("先生のページに出る")), "生徒に伝えること：印とチェックが先生のページに出ること、が無い");

  // ---- 方式ごとの型 ----
  const want: Record<string, number> = { sogo: 30, kobo: 32, shitei: 21, tanki: 9 };
  for (const k of COURSE_TYPE_KEYS) {
    const o = COURSE_TYPES[k].order;
    ok(o.length === want[k], `型 ${k}：回の数 ${o.length}（${want[k]} のはず）`);
    ok(new Set(o).size === o.length, `型 ${k}：同じ回が2回入っている`);
    ok(o.every((n) => !!courseSession(n)), `型 ${k}：無い回が入っている`);
    ok(!!COURSE_TYPES[k].name && !!COURSE_TYPES[k].who, `型 ${k}：名前か説明が空`);
  }
  const has = (k: "sogo" | "kobo" | "shitei" | "tanki", from: number, to: number) => COURSE_TYPES[k].order.some((n) => n >= from && n <= to);
  ok(!has("sogo", 26, 30), "型 sogo：推薦の枝が入っている");
  ok(!has("kobo", 31, 33) && !has("shitei", 31, 33), "型 kobo・shitei：活動の枝が入っている");
  ok([26, 27, 28, 29, 30].every((n) => COURSE_TYPES.kobo.order.includes(n) && COURSE_TYPES.shitei.order.includes(n)), "型 kobo・shitei：推薦の枝の5回がそろっていない");
  ok(COURSE_TYPE_KEYS.every((k) => COURSE_TYPES[k].order.includes(34)), "どの型にも、出願書類の最終点検（第34回）が入っているはず");
  ok(DEFAULT_ORDER.length === 25 && DEFAULT_ORDER[0] === 1 && DEFAULT_ORDER[24] === 25, "型を決めていないときの並び（幹の25回）がおかしい");

  // ---- 出願の締切からの逆算 ----
  ok(isDay("2027-09-01") && !isDay("2027-02-30") && !isDay("2027-9-1") && !isDay(20270901) && !isDay(""), "isDay：日付の形の確かめ");
  ok(addDays("2027-08-30", 3) === "2027-09-02" && daysBetween("2027-08-30", "2027-09-02") === 3, "addDays・daysBetween");
  ok(dayLabel("2027-01-09") === "1月9日（土）", `dayLabel：${dayLabel("2027-01-09")}`);
  ok(jstToday(Date.parse("2027-01-01T20:00:00Z")) === "2027-01-02", "jstToday：日本時間のきょう");
  for (const k of COURSE_TYPE_KEYS) {
    const start = "2027-04-05";
    const apply = "2027-09-06";
    const exam = "2027-10-10";
    const rows = buildPlan({ type: k, start, apply, exam });
    ok(rows.map((r) => r.no).join() === COURSE_TYPES[k].order.join(), `逆算 ${k}：並びが型とちがう`);
    ok(rows.every((r) => r.due !== null && isDay(r.due)), `逆算 ${k}：目安の日が無い回がある`);
    const pre = rows.filter((r) => r.phase === "pre");
    const talk = rows.filter((r) => r.phase === "talk");
    const after = rows.filter((r) => r.phase === "after");
    ok(pre.every((r) => r.due! >= start && r.due! <= addDays(apply, -7)), `逆算 ${k}：書類までの回が、締切の7日前までに入っていない`);
    ok(pre.at(-1)!.due === addDays(apply, -7), `逆算 ${k}：書類までの最後の回は、締切の7日前のはず（${pre.at(-1)!.due}）`);
    ok(talk.every((r) => r.due! > apply && r.due! <= addDays(exam, -2)), `逆算 ${k}：話す回が、締切のあと・試験の2日前までに入っていない`);
    ok(after.every((r) => r.due! > exam), `逆算 ${k}：あとの回が、試験のあとになっていない`);
    for (const g of [pre, talk, after]) ok(g.every((r, i) => i === 0 || g[i - 1].due! <= r.due!), `逆算 ${k}：同じ種類の回の目安の日が、前後している`);
    // 試験の日なし：話す回は、締切のあと1週間ごと
    const rows2 = buildPlan({ type: k, start, apply, exam: null });
    const talk2 = rows2.filter((r) => r.phase === "talk");
    ok(talk2.every((r, i) => r.due === addDays(apply, 7 * (i + 1))), `逆算 ${k}：試験の日なしのとき、話す回は締切のあと1週間ごとのはず`);
    // 締切がもう近い：書類までの回は、全部「きょうまで」
    const rows3 = buildPlan({ type: k, start: "2027-09-03", apply, exam: null });
    ok(rows3.filter((r) => r.phase === "pre").every((r) => r.due === "2027-09-03"), `逆算 ${k}：締切まで7日を切っているとき、書類までの回は全部きょう`);
    // 締切なし：目安の日は出さない
    ok(buildPlan({ type: k, start, apply: null, exam: null }).every((r) => r.due === null), `逆算 ${k}：締切なしのとき、目安の日は出さない`);
    // 試験の日が締切より前（入れまちがい）：無いものとしてあつかう
    ok(buildPlan({ type: k, start, apply, exam: "2027-09-01" }).filter((r) => r.phase === "talk").every((r, i) => r.due === addDays(apply, 7 * (i + 1))), `逆算 ${k}：試験の日が締切より前のときは、使わない`);
  }
  ok(buildPlan({ type: null, start: "2027-04-05", apply: null, exam: null }).map((r) => r.no).join() === DEFAULT_ORDER.join(), "逆算：型なしは、幹の25回");
  ok(phaseOf(21) === "talk" && phaseOf(29) === "talk" && phaseOf(33) === "talk" && phaseOf(35) === "after" && phaseOf(30) === "after" && phaseOf(34) === "pre" && phaseOf(1) === "pre", "phaseOf：回の種類");
  {
    const rows = buildPlan({ type: "tanki", start: "2027-08-01", apply: "2027-09-06", exam: null });
    const done = { "11": "2027-08-05", "12": "2027-08-10" };
    ok(doneCount(rows, done) === 2 && nextRow(rows, done)?.no === 13, "doneCount・nextRow");
    ok(lateCount(rows, done, "2027-08-02") === 0, "lateCount：目安の日の前は、おくれ0");
    ok(lateCount(rows, done, "2027-09-07") === 4, `lateCount：締切のあとは、書類までの残り（13・14・15・34）がおくれ（${lateCount(rows, done, "2027-09-07")}）`);
    ok(doneCount(rows, { ...done, "1": "2027-08-01" }) === 2, "doneCount：並びに入っていない回は数えない");
    ok(nextRow(rows, Object.fromEntries(rows.map((r) => [String(r.no), "2027-08-01"]))) === null, "nextRow：全部終わっていれば null");
  }

  // ---- 印の合わせ方 ----
  const { cleanDone, mergeDone, isSessionNo } = await import("../lib/team-pass/course-store");
  ok(isSessionNo(1) && isSessionNo(35) && !isSessionNo(0) && !isSessionNo(36) && !isSessionNo(1.5) && !isSessionNo("1"), "isSessionNo");
  const cleaned = cleanDone({ "1": "2027-01-02", "36": "2027-01-02", x: "2027-01-02", "2": "きのう", "3": "2027-12-31", "04": "2027-01-01" }, "2027-01-05");
  ok(JSON.stringify(cleaned) === JSON.stringify({ "1": "2027-01-02", "3": "2027-01-05", "4": "2027-01-01" }), `cleanDone：${JSON.stringify(cleaned)}`);
  ok(JSON.stringify(cleanDone(null, "2027-01-05")) === "{}" && JSON.stringify(cleanDone("a", "2027-01-05")) === "{}", "cleanDone：形のおかしいものは空");
  const merged = mergeDone({ "1": "2027-01-03", "2": "2027-01-04" }, { "1": "2027-01-02", "5": "2027-01-04" });
  ok(JSON.stringify(merged) === JSON.stringify({ "1": "2027-01-02", "2": "2027-01-04", "5": "2027-01-04" }), `mergeDone：${JSON.stringify(merged)}`);

  // ---- 画面とAPIの決まり（ファイルの中身を見る）----
  const api = readFileSync("app/api/juku/course/route.ts", "utf8");
  // 2027-01-02：公立高校対策コース（c=koko）・共通テスト対策コース（c=kyotsu）を足した。総合型は総合型選抜の記録が出る席・試験の日から逆算するコースは教科の記録が出る席、を1つの関数 member で確かめる
  ok(api.includes("teamPassOf(userId)") && api.includes("(isExamCourse(c) ? coversKyoka(role) : coversSogo(role)) ? pass : null") && api.includes("await member(userId, c)") && api.includes('reason: "unauthenticated"'), "生徒のAPI：本人・招待コード・席の確かめが無い");
  // 先生が決めた方式・締切・チェックを返すのは、コースのしくみを使える人だけ（案B）。印そのものは、総合型選抜の記録が出る席なら残す
  ok(api.includes("const course = courseOpen(pass, userId);") && api.includes("course ? getCourseBook(pass.code) : null") && /member: true, course,/.test(api), "生徒のAPI：コースの名簿に入っていない人に、先生の方式・チェックを返している");
  const cc = readFileSync("components/juku/CourseCheck.tsx", "utf8");
  ok(cc.includes('s.course ? "印は、先生のページにも出ます" : "印は、あなたのアカウントに残ります"') && cc.includes('"印は、この端末にだけ残ります"'), "生徒の画面：印がどこに残るかの文が、席に合っていない");
  const tapi = readFileSync("app/api/juku/dashboard-course/route.ts", "utf8");
  ok(tapi.includes("getTeamAccess(b.k)") && tapi.includes('status: 404'), "先生のAPI：鍵の確かめが無い");
  const store = readFileSync("lib/team-pass/course-store.ts", "utf8");
  ok(store.includes("juku_course:") && store.includes("team_pass_course:") && !/essay|answer|本文を保存/.test(store), "保存するもの：回の番号・日付・型・印だけのはず");
  const studentPage = readFileSync("app/juku/home/sogo/[no]/page.tsx", "utf8") + readFileSync("app/juku/home/sogo/page.tsx", "utf8") + readFileSync("components/juku/CourseCheck.tsx", "utf8");
  ok(!/\d[\d,]*円/.test(studentPage.replace(/^\s*\/\/.*$/gm, "")) && !studentPage.includes("席の"), "生徒の画面に、値段か席の名前が入っている");
  const meibo = readFileSync("app/juku/course/meibo/page.tsx", "utf8");
  ok(meibo.includes('robots: { index: false, follow: false }') && meibo.includes("getTeamAccess(k)"), "コースの名簿：検索に出さない設定か、鍵の確かめが無い");

  // ---- コースの席（2027-01-02 案B）：コースのしくみを使えるのは、コースの席と、席の種類がないコードだけ ----
  const { SEAT_KEYS, SEATS, monthlyPrice, emptySeats, fullSeats, seatTotal, cleanSeats, seatsLabel } = await import("../lib/team-pass/pricing");
  const { coversCourse, coversKyoka, coversSogo, pickSeat, countRoles, ROLE_NAME } = await import("../lib/team-pass/seats");
  const { courseOpen } = await import("../lib/team-pass/store");
  const { courseMembers } = await import("../lib/team-pass/course-store");
  const { seatsFromQuery, seatsQuery } = await import("../lib/team-pass/estimate");
  ok(SEAT_KEYS.length === 4 && SEAT_KEYS[3] === "course" && SEATS.course.price === 1980 && SEATS.course.name === "コースの席", "コースの席：4つめの席・1,980円 のはず");
  ok(SEATS.kyoka.price === 480 && SEATS.sogo.price === 880 && SEATS.both.price === 980, "前からの3つの席の値段が変わっている（出してある値段を守る）");
  ok(coversCourse("course") && !coversCourse("both") && !coversCourse("sogo") && !coversCourse("kyoka") && !coversCourse("teacher"), "coversCourse：コースの席だけ");
  ok(coversSogo("course") && coversKyoka("course") && ROLE_NAME.course === "コースの席", "コースの席は、両方の席の中身をふくむ");
  ok(monthlyPrice({ kyoka: 2, sogo: 1, both: 1, course: 3 }) === 2 * 480 + 880 + 980 + 3 * 1980 && seatTotal({ kyoka: 2, sogo: 1, both: 1, course: 3 }) === 7, "月額・人数の計算に、コースの席が入っていない");
  ok(JSON.stringify(fullSeats({ kyoka: 3, both: 2 })) === JSON.stringify({ kyoka: 3, sogo: 0, both: 2, course: 0 }), "fullSeats：前に保存した席の数（course なし）を、いまの形にそろえる");
  ok(cleanSeats({ course: 5 })?.course === 5 && cleanSeats({ kyoka: 1, course: -1 }) === null && seatsLabel({ ...emptySeats(), course: 2 }) === "コースの席 2人", "cleanSeats・seatsLabel：コースの席");
  ok(seatsQuery({ kyoka: 1, sogo: 0, both: 0, course: 0 }) === "kyoka=1&sogo=0&both=0" && seatsQuery({ kyoka: 0, sogo: 0, both: 0, course: 4 }) === "kyoka=0&sogo=0&both=0&course=4", "seatsQuery：コースの席が0のときは前の形のまま");
  ok(seatsFromQuery({ course: "4" })?.course === 4 && seatsFromQuery({ n: "6" })?.both === 6 && seatsFromQuery({}) === null, "seatsFromQuery：?course= を読む・前の ?n= は両方の席");
  ok(pickSeat({ kyoka: 0, sogo: 0, both: 0, course: 1 }, countRoles([])) === "course" && pickSeat({ kyoka: 0, sogo: 0, both: 0, course: 1 }, countRoles(["course"])) === "teacher", "pickSeat：空いている席に安い順（コースの席 → 先生）");
  const basePass = { code: "JUKU-TEST-0001", plan: "monthly" as const, seats: 5, users: ["u1", "u2", "u3", "u4"], endsAt: "2099-01-01T00:00:00Z", sessionId: "", email: null, createdAt: "2027-01-01T00:00:00Z" };
  const seatPass = { ...basePass, seatPlan: { kyoka: 1, sogo: 0, both: 1, course: 1 }, seatOf: { u1: "kyoka" as const, u2: "both" as const, u3: "course" as const, u4: "teacher" as const } };
  ok(!courseOpen(seatPass, "u1") && !courseOpen(seatPass, "u2") && courseOpen(seatPass, "u3") && !courseOpen(seatPass, "u4"), "courseOpen：席の種類があるコードは、コースの席の人だけ");
  ok(courseMembers(seatPass).map((m) => m.userId).join() === "u3" && courseMembers(seatPass)[0].no === 3, "コースの名簿：コースの席の人だけ（番号は、コードを入れた順のまま）");
  const trialPass = { ...basePass, plan: "trial" as const };
  ok(["u1", "u2", "u3", "u4"].every((u) => courseOpen(trialPass, u)) && courseMembers(trialPass).length === 4, "courseOpen：席の種類がないコード（無料お試し）は、全員");
  const before = { ...seatPass, monthly: { status: "trialing" } as never };
  ok(courseOpen(before, "u1") && courseMembers(before).length === 4, "courseOpen：開始日の前（お試しの続き）は、全員");
  const shiori = readFileSync("app/juku/course/sogo/page.tsx", "utf8");
  ok(shiori.includes("SAMPLE_CARDS.includes(no)") && /SAMPLE_CARDS = \[1, 13, 21\]/.test(shiori), "しおり：先生カードは、見本の3回ぶんだけのはず");
  const sessionPage = readFileSync("app/juku/home/sogo/[no]/page.tsx", "utf8");
  ok(!sessionPage.includes("TeacherCardView"), "生徒の回ごとのページ：先生カードの全部は出さないはず（先生用のコースの名簿にだけ出す）");
  ok(meibo.includes("TeacherCardView") && meibo.includes("courseMembers(pass)"), "コースの名簿：先生カードと、名簿に出す人のしぼりこみが無い");
  const monthlySrc = readFileSync("lib/team-pass/monthly.ts", "utf8");
  ok(monthlySrc.includes("course: `juku_seat_course_${SEATS.course.price}`"), "Stripe の品目の鍵（juku_seat_course_1980）が無い");

  // ---- コースの進み表（保護者の方にわたす1枚。lib/juku/course-sheet.ts・app/juku/course/sheet/page.tsx）----
  {
    const { sheetRows, sheetZoom } = await import("../lib/juku/course-sheet");
    const kobo = buildPlan({ type: "kobo", start: "2027-01-02", apply: "2027-03-01", exam: null });
    const sessionOf = (n: number) => {
      const x = courseSession(n);
      return x ? { title: x.title, group: x.group.name, color: x.group.color, make: x.make } : null;
    };
    const out = kobo.map((r) => r.no);
    const outside = COURSE_SESSIONS.map((x) => x.no).find((n) => !out.includes(n)) ?? 0;
    const sh = sheetRows(kobo, { "1": "2027-01-03", [String(outside)]: "2027-01-04", "99": "2027-01-04" }, { "1": { at: "2027-01-05" } }, sessionOf);
    ok(sh.rows.length === kobo.length && sh.rows.every((r, i) => r.index === i + 1 && r.title && r.make), "進み表：並びの回が、全部そろっていない");
    ok(sh.rows[0].no === kobo[0].no && sh.rows.find((r) => r.no === 1)?.doneAt === "2027-01-03" && sh.rows.find((r) => r.no === 1)?.checkedAt === "2027-01-05" && sh.rows.filter((r) => r.doneAt).length === 1, "進み表：終わった日・先生が確かめた日がちがう");
    ok(outside > 0 && sh.extra.length === 1 && sh.extra[0].no === outside && sh.extra[0].index === null, `進み表：並びの外で終わった回（知らない番号は出さない）がちがう：${JSON.stringify(sh.extra.map((r) => r.no))}`);
    const zs = [1, 9, 12, 23, 32, 35, 60].map(sheetZoom);
    ok(zs.every((z, i) => z >= 0.5 && z <= 0.92 && (i === 0 || z <= zs[i - 1])), `進み表：印刷のはじめの縮め方が、行が多いほど小さくなっていない：${zs.join()}`);
    const sheetPage = readFileSync("app/juku/course/sheet/page.tsx", "utf8").replace(/\/\/.*$/gm, "");
    ok(!/\d円|税込|SEATS|の席/.test(sheetPage) && sheetPage.includes("index: false") && sheetPage.includes("合格や成績を約束するものではありません") && sheetPage.includes("<ReportPrintFit />"), "進み表のページ：値段や席の名前が出ている・検索に出さない設定が無い・約束しない注が無い");
    ok(!/check\.m|markShort|exams|moshi/.test(readFileSync("lib/juku/course-sheet.ts", "utf8").replace(/\/\/.*$/gm, "")), "進み表：先生の印の中身や、模試の点を読んでいる");
    ok(meibo.includes("/juku/course/sheet?k=") && readFileSync("app/juku/course/meibo/exam-view.tsx", "utf8").includes("/juku/course/sheet?k="), "コースの名簿：進み表への道が無い");
  }

  if (errors.length) {
    console.error(`✗ ${errors.length} 件`);
    for (const e of errors.slice(0, 60)) console.error("  - " + e);
    process.exit(1);
  }
  console.log(`✓ 総合型選抜・推薦対策コースの点検：問題なし（回 ${COURSE_TOTAL}・先生カード ${Object.keys(TEACHER_CARDS).length}・型 ${COURSE_TYPE_KEYS.length}）`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

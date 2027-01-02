// 教室版「共通テスト対策コース」の点検（2027-01-02。中身は lib/juku/kyotsu-course.ts・kyotsu-plan.ts・kyotsu-teacher.ts・kyotsu-units.ts・exam-kit.ts）。
//   npx tsx scripts/check-juku-kyotsu.ts
// 見るもの：回が23そろっているか・先生カードが23枚そろっているか・型の並び・試験の日からの逆算・リンク先があるか・
//   模試の型（名前・時間）が、模試の本体（lib/exam/modes.ts）と同じか・単元のまとまりが高校の地図にあるか・
//   コースの一覧（lib/juku/courses.ts）と中身が同じか・使わない言葉・生徒のページに値段や席の名前が無いか・席の決まり。
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { examSpecOf, MODES } from "../lib/exam/modes";
import { SERIES } from "../lib/exam/series";
import { addDays } from "../lib/juku/course-plan";
import { COURSE_KEYS, COURSES, courseKeyOf, isExamCourse } from "../lib/juku/courses";
import { EXAM_KITS } from "../lib/juku/exam-kit";
import { diffOf, mockScores, readKyotsuTitle, totalOf, unitMarks } from "../lib/juku/exam-record";
import { KYOTSU_LESSON, KYOTSU_MOSHI, KYOTSU_NAME, KYOTSU_SCORE_NOTE, KYOTSU_SESSIONS, KYOTSU_STAGES, KYOTSU_TOTAL, kyotsuHref, kyotsuSession, kyotsuTitles } from "../lib/juku/kyotsu-course";
import { buildKyotsuPlan, isKyotsuType, KYOTSU_DEFAULT_ORDER, KYOTSU_TYPE_KEYS, KYOTSU_TYPES, kyotsuAutoType } from "../lib/juku/kyotsu-plan";
import { KYOTSU_CARDS, KYOTSU_DONT, kyotsuCard } from "../lib/juku/kyotsu-teacher";
import { kyotsuGroup } from "../lib/juku/kyotsu-units";
import { hasLecture } from "../lib/lecture";
import { LEVELS } from "../lib/school";

let ng = 0;
const ok = (cond: unknown, label: string, info?: unknown) => {
  if (cond) return;
  ng++;
  console.error(`NG  ${label}${info === undefined ? "" : ` → ${JSON.stringify(info)}`}`);
};
const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
const has = (p: string) => existsSync(join(process.cwd(), p));

// ---- 1. 回 ----
ok(KYOTSU_TOTAL === 23 && KYOTSU_SESSIONS.length === 23, "回は23", KYOTSU_SESSIONS.length);
ok(KYOTSU_SESSIONS.every((s, i) => s.no === i + 1), "回の番号は、1から順");
ok(KYOTSU_STAGES.length === 5 && KYOTSU_STAGES.every((st, i) => st.no === i + 1 && st.sessions.length > 0 && /^#[0-9A-F]{6}$/.test(st.color)), "段階は5つ");
for (const s of KYOTSU_SESSIONS) {
  ok(s.title.length >= 3 && s.title.length <= 26, `第${s.no}回：題の長さ`, s.title);
  ok(s.summary.length >= 12 && s.summary.length <= 80, `第${s.no}回：まとめの長さ`, s.summary.length);
  ok(s.read.length >= 1 && s.read.length <= 4, `第${s.no}回：読むものは1〜4つ`, s.read.length);
  ok(s.doText.length >= 30 && s.doText.length <= 220, `第${s.no}回：することの長さ`, s.doText.length);
  ok(s.make.length >= 6 && s.make.length <= 40, `第${s.no}回：残るものの長さ`, s.make);
  ok(s.teacher.length >= 20 && s.teacher.length <= 90, `第${s.no}回：先生が見ることの長さ`, s.teacher.length);
  ok(kyotsuSession(s.no)?.title === s.title && kyotsuHref(s.no) === `/juku/home/kyotsu/${s.no}`, `第${s.no}回：番号から引ける`);
}
ok(kyotsuSession(0) === null && kyotsuSession(24) === null, "無い回は、null");
ok(kyotsuTitles().length === 23 && kyotsuTitles().every((t) => t.title && t.color.startsWith("#") && t.group.startsWith("段階")), "ブラウザへ渡す題の一覧");
ok(KYOTSU_LESSON.length === 3, "1回分の進め方は3つ");

// ---- 2. 模試の型（名前・時間）が、模試の本体と同じ ----
const mode = MODES.find((m) => m.id === "kyotsu");
const modeKeys = new Set((mode?.subjects ?? []).map((x) => x.key));
ok(mode && KYOTSU_MOSHI.length === 22 && modeKeys.size === 22 && KYOTSU_MOSHI.every((m) => modeKeys.has(m.key)), "模試の型は22で、鍵が模試の本体と同じ", [KYOTSU_MOSHI.length, modeKeys.size]);
for (const m of KYOTSU_MOSHI) {
  const spec = examSpecOf("kyotsu", { subject: m.key }, () => undefined);
  ok(spec && spec.subjectName === `${m.name}型` && spec.minutes === m.minutes, `模試の型 ${m.key}：名前と時間が、模試の本体と同じ`, spec ? [spec.subjectName, spec.minutes] : null);
  const cat = (mode?.subjects ?? []).find((x) => x.key === m.key) as { category?: string } | undefined;
  const want = m.kind === "rika" ? "理科" : m.kind === "chikou" ? "地理歴史・公民" : "国語・数学・英語・情報";
  ok(cat?.category === want, `模試の型 ${m.key}：分け方（国数英情／理科／地歴公民）が同じ`, cat?.category);
}
ok(KYOTSU_MOSHI.filter((m) => m.kind === "main").length === 6 && KYOTSU_MOSHI.filter((m) => m.kind === "rika").length === 8 && KYOTSU_MOSHI.filter((m) => m.kind === "chikou").length === 8, "模試の型：国数英情6・理科8・地歴公民8");

// ---- 3. リンク先 ----
const seeds = new Set(Array.from({ length: SERIES.kyotsu.rounds }, (_, i) => String(SERIES.kyotsu.seedOf(i + 1))));
ok(SERIES.kyotsu.rounds >= 3, "共通テスト模試は、3回ぶん以上ある", SERIES.kyotsu.rounds);
const linksOf = (s: (typeof KYOTSU_SESSIONS)[number]) => [...s.read, ...s.doLinks, ...(s.picks ?? []).flatMap((p) => p.links)];
for (const s of KYOTSU_SESSIONS)
  for (const l of linksOf(s)) {
    const [path, query = ""] = l.href.split("?");
    if (path === "/learn/exam/kyotsu/play") {
      const q = new URLSearchParams(query);
      ok(has("app/learn/exam/[mode]/play/page.tsx"), "模試を解くページがある");
      ok(modeKeys.has(q.get("s") ?? "") && seeds.has(q.get("seed") ?? ""), `第${s.no}回：模試のリンクの型と回`, l.href);
    } else if (path.startsWith("/guide/")) {
      ok(has(`lib/guide/articles/${path.slice("/guide/".length)}.ts`), `第${s.no}回：記事がある`, l.href);
    } else {
      ok(path.startsWith("/learn") && has(`app${path}/page.tsx`), `第${s.no}回：リンク先のページがある`, l.href);
    }
    ok(!path.startsWith("/station") && !path.startsWith("/plus") && !path.startsWith("/season") && !path.startsWith("/pricing"), `第${s.no}回：有料の案内が出るページへ、つないでいない`, l.href);
    ok(l.label.length >= 4 && l.label.length <= 44, `第${s.no}回：リンクの名前の長さ`, l.label);
  }
// 模試の回：第2・3回＝第1回、第14回＝第2回、第18回＝第3回。理科と地歴公民は、受ける科目だけをえらぶ
{
  const keysOf = (ls: { href: string }[]) => ls.map((l) => new URLSearchParams(l.href.split("?")[1]).get("s"));
  const roundOf = (ls: { href: string; label: string }[], n: number) => ls.every((l) => l.href.includes(`seed=${SERIES.kyotsu.seedOf(n)}`) && l.label.startsWith(`第${n}回`));
  const s2 = KYOTSU_SESSIONS[1];
  const s3 = KYOTSU_SESSIONS[2];
  ok(keysOf(s2.doLinks).join() === "kokugo,math1a,math2bc" && roundOf(s2.doLinks, 1) && !s2.picks, "第2回：模試の第1回の、国語・数学", keysOf(s2.doLinks));
  ok(keysOf(s3.doLinks).join() === "eng-r,eng-l,joho1" && roundOf(s3.doLinks, 1), "第3回：模試の第1回の、英語・情報Ⅰ", keysOf(s3.doLinks));
  for (const [no, round] of [
    [3, 1],
    [14, 2],
    [18, 3],
  ] as const) {
    const s = KYOTSU_SESSIONS[no - 1];
    const p = s.picks ?? [];
    ok(p.length === 2 && p[0].links.length === 8 && p[1].links.length === 8 && p.every((x) => roundOf(x.links, round) && x.label.includes("受ける科目だけ")), `第${no}回：理科8・地歴公民8を、受ける科目だけえらぶ形（第${round}回）`);
    ok(keysOf(p[0]?.links ?? []).join() === KYOTSU_MOSHI.filter((m) => m.kind === "rika").map((m) => m.key).join() && keysOf(p[1]?.links ?? []).join() === KYOTSU_MOSHI.filter((m) => m.kind === "chikou").map((m) => m.key).join(), `第${no}回：えらぶ科目の並び`);
  }
  for (const [no, round] of [
    [14, 2],
    [18, 3],
  ] as const) {
    const s = KYOTSU_SESSIONS[no - 1];
    ok(keysOf(s.doLinks).join() === "kokugo,math1a,math2bc,eng-r,eng-l,joho1" && roundOf(s.doLinks, round), `第${no}回：模試の第${round}回の、国語・数学・英語・情報Ⅰ`, keysOf(s.doLinks));
  }
  ok(KYOTSU_SESSIONS.filter((s) => s.picks).map((s) => s.no).join() === "3,14,18", "えらぶ科目があるのは、第3・14・18回");
}

// ---- 4. 単元のまとまり（土台の回） ----
const dodai = KYOTSU_SESSIONS.filter((s) => s.groups);
ok(dodai.length === 9 && dodai.every((s) => s.no >= 5 && s.no <= 13), "土台の回は、第5〜13回の9回", dodai.map((s) => s.no));
const usedGroups = dodai.flatMap((s) => s.groups ?? []);
ok(new Set(usedGroups).size === usedGroups.length && usedGroups.length === 30, "単元のまとまりは、どれも1回ずつ使う（30こ）", usedGroups.length);
let unitCount = 0;
for (const g of usedGroups) {
  const x = kyotsuGroup(g);
  ok(x && x.units.length >= 3 && x.label.length >= 2, `まとまり ${g}：地図にあり、単元が3つ以上`, x?.units.length);
  for (const u of x?.units ?? []) {
    unitCount++;
    ok(hasLecture(u.id) && u.name && u.href === `/learn/lecture/${u.id}`, `単元 ${u.id}：授業のページがある`);
  }
}
ok(kyotsuGroup("math:無いまとまり") === null && kyotsuGroup("nai:数学Ⅰ") === null, "地図に無いまとまりは、null");
{
  // 高校の地図のまとまりのうち、使っていないのは、共通テストに出ない「数学Ⅲ」と、特別授業だけ
  const ko = LEVELS.find((l) => l.key === "ko");
  const all = (ko?.subjects ?? []).flatMap((s) => s.groups.map((g) => `${s.key}:${g.title}`));
  const unused = all.filter((k) => !usedGroups.includes(k));
  ok(unused.length === 2 && unused.includes("math:数学Ⅲ") && unused.some((k) => k.startsWith("civics:特別授業")), "高校の地図で使っていないのは、数学Ⅲと特別授業だけ", unused);
  ok(kyotsuGroup("english:文法")?.label === "英語：文法" && kyotsuGroup("math:数学Ⅰ")?.label === "数学Ⅰ", "まとまりの名前（英語だけ、教科の名前を頭につける）");
}

// ---- 5. 先生カード ----
ok(Object.keys(KYOTSU_CARDS).length === 23 && KYOTSU_SESSIONS.every((s) => KYOTSU_CARDS[s.no] && kyotsuCard(s.no) === KYOTSU_CARDS[s.no]), "先生カードは23枚");
ok(kyotsuCard(0) === null && kyotsuCard(24) === null, "無い回の先生カードは、null");
ok(KYOTSU_DONT.length === 3, "共通の「しないこと」は3つ");
for (const [no, c] of Object.entries(KYOTSU_CARDS)) {
  ok(c.aim.length >= 12 && c.aim.length <= 60, `カード${no}：ねらいの長さ`, c.aim.length);
  ok(c.checks.length === 3 && c.checks.every((x) => x.length >= 8 && x.length <= 60), `カード${no}：チェック表は3つ`, c.checks.map((x) => x.length));
  ok(c.ask.length === 2 && c.ask.every((x) => x.startsWith("「") && x.endsWith("」")), `カード${no}：聞くことは2つ（そのまま読める形）`);
  ok(c.stuck.length === 2 && c.stuck.every((x) => x.sign.length >= 6 && x.say.length >= 12), `カード${no}：つまずきと声かけは2つ`);
  ok(c.next.length === 3 && new Set(c.next).size === 3, `カード${no}：次に直す1点は3つ`);
}

// ---- 6. 型と逆算 ----
ok(KYOTSU_TYPE_KEYS.length === 3 && KYOTSU_TYPE_KEYS.every(isKyotsuType) && !isKyotsuType("sogo") && !isKyotsuType(null), "型は3つ");
ok(KYOTSU_TYPES.jikkuri.order.length === 23 && KYOTSU_TYPES.hyojun.order.length === 19 && KYOTSU_TYPES.chokuzen.order.length === 12, "型の回の数（23・19・12）");
for (const k of KYOTSU_TYPE_KEYS) {
  const o = KYOTSU_TYPES[k].order;
  ok(new Set(o).size === o.length && o.every((n) => n >= 1 && n <= 23) && o.every((n, i) => i === 0 || n > o[i - 1]), `型 ${k}：回の番号が正しく、重なりが無く、小さい順`);
  ok(o.slice(-2).join() === "22,23" && [1, 2, 3, 4, 15, 16, 19, 20, 21].every((n) => o.includes(n)), `型 ${k}：はじめの4回・解き直し・過去問・直前・試験のあとの2回が入っている`);
}
ok(KYOTSU_TYPES.hyojun.order.filter((n) => n >= 5 && n <= 13).join() === "5,6,7,8,9", "標準：土台は、英語・数学・国語の5回");
ok(KYOTSU_TYPES.chokuzen.order.every((n) => n < 5 || n > 14) && !KYOTSU_TYPES.chokuzen.order.includes(18), "直前：土台の回と、模試の2回め・3回めは入れない");
ok(KYOTSU_DEFAULT_ORDER === KYOTSU_TYPES.jikkuri.order, "型を決めていないときの並びは、じっくり");
{
  const start = "2027-01-02";
  ok(kyotsuAutoType(start, addDays(start, 119)) === "jikkuri" && kyotsuAutoType(start, addDays(start, 118)) === "hyojun", "おまかせ：17週以上はじっくり");
  ok(kyotsuAutoType(start, addDays(start, 56)) === "hyojun" && kyotsuAutoType(start, addDays(start, 55)) === "chokuzen", "おまかせ：8週以上は標準・8週未満は直前");
  const none = buildKyotsuPlan({ type: null, start, exam: null });
  ok(none.type === null && none.rows.length === 23 && none.rows.every((r) => r.due === null), "試験の日が無いとき：並びだけ（じっくり・目安の日なし）");
  const exam = addDays(start, 61);
  const p = buildKyotsuPlan({ type: null, start, exam });
  ok(p.type === "hyojun" && p.rows.length === 19, "試験まで61日：おまかせで標準（19回）", p.type);
  const pre = p.rows.filter((r) => r.phase === "pre");
  const after = p.rows.filter((r) => r.phase === "after");
  ok(pre.length === 17 && after.length === 2 && after.map((r) => r.no).join() === "22,23", "試験の前17回・あと2回");
  ok(pre.every((r, i) => r.due !== null && (i === 0 || r.due >= (pre[i - 1].due ?? ""))) && pre.at(-1)?.due === addDays(exam, -1) && (pre[0].due ?? "") > start, "試験の前の回：きょうから試験の前の日まで、順にならぶ", pre.map((r) => r.due));
  ok(after[0].due === addDays(exam, 7) && after[1].due === addDays(exam, 14), "試験のあとの回：1週間ごと");
  const picked = buildKyotsuPlan({ type: "chokuzen", start, exam });
  ok(picked.type === "chokuzen" && picked.rows.length === 12, "先生が型をえらんだら、その型");
  const soon = buildKyotsuPlan({ type: null, start, exam: addDays(start, 14) });
  ok(soon.type === "chokuzen" && soon.rows.filter((r) => r.phase === "pre").at(-1)?.due === addDays(start, 13), "試験まで14日：直前の型で、前の日までに並ぶ");
  const past = buildKyotsuPlan({ type: null, start, exam: addDays(start, -3) });
  ok(past.type === "chokuzen" && past.rows.filter((r) => r.phase === "pre").every((r) => r.due === start), "試験の日を過ぎているとき：試験の前の回は、全部「きょうまで」");
}

// ---- 7. コースの一覧・ひとそろいと、中身が同じか ----
ok(COURSE_KEYS.includes("kyotsu") && courseKeyOf("kyotsu") === "kyotsu" && courseKeyOf("nai") === "sogo" && isExamCourse("kyotsu") && isExamCourse("koko") && !isExamCourse("sogo"), "コースの鍵：kyotsu がある（知らない鍵は、総合型）");
ok(COURSES.kyotsu.name === KYOTSU_NAME && COURSES.kyotsu.total === KYOTSU_TOTAL && COURSES.kyotsu.defaultOrder === KYOTSU_DEFAULT_ORDER, "一覧の共通テスト：名前・回の数・並びが、中身と同じ");
ok(COURSES.kyotsu.home === "/juku/home/kyotsu" && COURSES.kyotsu.shiori === "/juku/course/kyotsu" && has("app/juku/home/kyotsu/page.tsx") && has("app/juku/home/kyotsu/[no]/page.tsx") && has("app/juku/course/kyotsu/page.tsx"), "一覧の共通テスト：生徒のページとしおりがある");
ok(COURSES.kyotsu.typeName("hyojun") === "標準" && COURSES.kyotsu.typeName("sogo") === null && COURSES.kyotsu.typeName(null) === null, "型の名前は、コースごと");
{
  const keys = COURSE_KEYS.flatMap((c) => [COURSES[c].localKey, COURSES[c].cachePrefix, COURSES[c].askedPrefix]);
  ok(new Set(keys).size === COURSE_KEYS.length * 3 && COURSE_KEYS.length === 3, "端末の鍵は、コースごとに別（3コース×3）", keys);
}
{
  const kit = EXAM_KITS.kyotsu;
  ok(kit.key === "kyotsu" && kit.name === KYOTSU_NAME && kit.scoreNote === KYOTSU_SCORE_NOTE && kit.dont === KYOTSU_DONT && kit.shiori === COURSES.kyotsu.shiori && kit.dateWord === COURSES.kyotsu.dateWord, "ひとそろい（共通テスト）：名前・注意・しおり・日の呼び方");
  ok(kit.fallback.n === 23 && kit.fallback.name === "じっくり" && kit.typeName("chokuzen") === "直前" && kit.typeName("x") === null, "ひとそろい：型を決めていないときは、じっくりの23回");
  ok(kit.session(16)?.title === KYOTSU_SESSIONS[15].title && kit.card(16) === KYOTSU_CARDS[16] && kit.href(16) === "/juku/home/kyotsu/16" && kit.session(24) === null, "ひとそろい：回・先生カード・生徒のページ");
  const a = kit.plan({ type: "x", start: "2027-01-02", exam: addDays("2027-01-02", 61) });
  ok(a.type === "hyojun" && a.rows.length === 19, "ひとそろい：知らない型は、おまかせで計算する");
  ok(EXAM_KITS.koko.key === "koko" && EXAM_KITS.koko.fallback.n === 23 && EXAM_KITS.koko.plan({ type: null, start: "2027-01-02", exam: null }).rows.length === 23, "ひとそろい（公立高校）は、前と同じ");
}

// ---- 8. 言葉 ----
{
  const student =
    KYOTSU_SESSIONS.flatMap((s) => [s.title, s.summary, s.doText, s.make, s.time ?? "", ...linksOf(s).map((l) => l.label), ...(s.picks ?? []).map((p) => p.label)]).join("\n") +
    KYOTSU_SCORE_NOTE +
    KYOTSU_STAGES.map((st) => st.name + st.aim).join("\n") +
    KYOTSU_LESSON.map((x) => x.title + x.text).join("\n");
  ok(!/\d円|税込|の席|有料|プラン|月額|パス/.test(student), "生徒の画面の文に、値段・席の名前・有料の話が無い");
  const cards = Object.values(KYOTSU_CARDS).flatMap((c) => [c.aim, ...c.checks, ...c.ask, ...c.stuck.flatMap((x) => [x.sign, x.say]), ...c.next, c.dont ?? "", c.human ?? ""]).join("\n");
  const all = student + KYOTSU_SESSIONS.map((s) => s.teacher).join("\n") + cards + KYOTSU_DONT.join("\n") + KYOTSU_TYPE_KEYS.map((k) => KYOTSU_TYPES[k].who).join("\n");
  ok(!/No\.?1|合格率|成績が上が|点が上がります|最短|最速|絶対|必ず合格|個別指導|塾レベル|塾と同じ|ラーニング|出席認定/.test(all), "約束・言い切り・使わない言葉が無い");
  // 「合格」は、約束しない・見こみを言わない・目安を出さない、の文にだけ出る
  const gokaku = all.split(/[。\n]/).filter((x) => x.includes("合格"));
  ok(gokaku.length >= 2 && gokaku.every((x) => /同じではありません|言わない|出しません|示すものではありません/.test(x)), "「合格」は、約束しない文にだけ出る", gokaku);
  // 大学別模試の結果には A〜E の判定が出るので、「合格の目安を出さない」とは書かない。A〜E の読み方を、回と先生カードに書く
  ok(!all.includes("合格の目安を出しません") && KYOTSU_SESSIONS[22].doText.includes("A〜E は、その型での得点率の目安") && (KYOTSU_CARDS[23].human ?? "").includes("A〜E は、その型での得点率の目安"), "大学別模試の A〜E の読み方を書いてある（「合格の目安を出さない」とは書かない）");
  // 試験の事実（日にち・時間割・配点）を、決めつけて書いていない。年度が出るのは、記事の題（共通テスト2027）だけ
  ok(!/\d+月\d+日|\d{4}年度|令和\d|配点は\d|\d+点満点|\d+割以上で/.test(all), "試験の日にち・年度・配点の数字を書いていない");
  const nen = all.split("\n").filter((x) => /20[2-3]\d/.test(x));
  ok(nen.every((x) => x.startsWith("記事：共通テスト2027")), "年が出るのは、記事の題だけ", nen);
  // 予備校・他社の名前を書いていない
  ok(!/河合|駿台|東進|代ゼミ|ベネッセ|スタディサプリ|進研/.test(all), "他社の名前が無い");
  // 大学入試センターの名前は、「確かめる先」と「過去問の公開元」としてだけ出る
  ok(all.includes("大学入試センター") && all.includes("募集要項"), "確かめる先（大学入試センターの発表・募集要項）を書いてある");
}

// ---- 9. 席の決まり・入口（コードの形） ----
{
  const api = read("app/api/juku/course/route.ts");
  ok(api.includes("isExamCourse(c) ? coversKyoka(role) : coversSogo(role)"), "生徒の入口：共通テストは、教科の記録が出る席の人の印を残す");
  ok(api.includes("course ? getExamBook(pass.code, c) : null") && api.includes('(c === "koko" ? buildKokoPlan : buildKyotsuPlan)'), "生徒の入口：先生が決めたものを返すのは、コースの名簿に入っている人だけ");
  const teacher = read("app/api/juku/dashboard-course/route.ts");
  ok(teacher.includes("if (isExamCourse(c))") && teacher.includes("setExamPlan(pass,") && teacher.includes("setExamPlanAll(pass,") && /setCourseCheck\(pass, \{[^}]*\}, today, c\)/.test(teacher) && /clearCourseCheck\(pass, \{[^}]*\}, c\)/.test(teacher), "先生の入口：共通テストの計画（生徒ごと・まとめて）と、チェック");
  const store = read("lib/team-pass/course-store.ts");
  ok(store.includes('kyotsu: "juku_course_kyotsu:"') && store.includes('kyotsu: "team_pass_course_kyotsu:"'), "置き場：共通テストの鍵は、ほかのコースと別");
  ok(store.includes('course === "koko" ? isKokoType(v) : isKyotsuType(v)'), "置き場：型の確かめは、コースごと");
  ok(/export async function setExamPlan\([\s\S]*?const u = userOf\(pass, input\.no, input\.name\);/.test(store) && /export async function setExamPlanAll\([\s\S]*?for \(const m of courseMembers\(pass\)\)/.test(store), "置き場：先生が計画を入れられるのは、コースの名簿の人だけ");
  const forms = read("components/juku/CourseTeacherForms.tsx");
  ok(forms.includes("EXAM_FORM") && forms.includes("c: course") && /kyotsu: \{[\s\S]*?共通テストの日/.test(forms), "先生の部品：共通テストの日を入れる形（c を付けて送る）");
  const view = read("app/juku/course/meibo/exam-view.tsx");
  ok(view.includes("const kit = EXAM_KITS[course];") && view.includes("const members = courseMembers(pass);") && view.includes("const ids = members.map((m) => m.userId);") && view.includes("loadCourseDone(ids, today, course)"), "名簿：出るのは、コースの名簿の人（コースの席・席の種類がないコード）");
  const page = read("app/juku/course/meibo/page.tsx");
  ok(page.includes("if (isExamCourse(course))") && page.includes("COURSE_KEYS"), "名簿のページ：3つのコースを、タブで切りかえる");
  for (const p of ["app/juku/home/kyotsu/page.tsx", "app/juku/home/kyotsu/[no]/page.tsx", "components/juku/KyotsuMine.tsx"]) {
    const src = read(p).replace(/\/\/.*$/gm, "");
    ok(!/\d円|税込|の席|SEATS|pricing/.test(src), `生徒のページ ${p}：値段・席の名前が無い`);
    ok(src.includes("index: false") || p.endsWith("KyotsuMine.tsx"), `生徒のページ ${p}：検索に出さない`);
    ok(!/\/station|\/plus|\/season/.test(src), `生徒のページ ${p}：有料の案内が出るページへ、つないでいない`);
  }
  const list = read("app/juku/home/kyotsu/page.tsx");
  const one = read("app/juku/home/kyotsu/[no]/page.tsx");
  ok(list.includes('course="kyotsu"') && one.includes('course="kyotsu"') && !list.includes('course="koko"') && !one.includes('course="koko"'), "生徒のページ：部品に渡すコースは、共通テスト");
  ok(one.includes("KYOTSU_SCORE_NOTE") || list.includes("KYOTSU_SCORE_NOTE"), "生徒のページ：模試の点の読み方を出す");
  const home = read("components/juku/JukuHomeView.tsx");
  ok(/\{kyoka && \(\s*<section id="kyotsu"/.test(home) && home.includes('<CourseStarted\n          course="kyotsu"'), "ホーム：共通テスト対策コースの帯は、教科の記録が出る席の人に出す（始めていない人には、1行の入口）");
  const shiori = read("app/juku/course/kyotsu/page.tsx").replace(/\/\/.*$/gm, "");
  ok(!/\d円|税込/.test(shiori) && shiori.includes("対面での指導は行っていません") && shiori.includes("const SAMPLE_CARDS = [2, 6, 16];") && shiori.includes("自己採点から、合格の見こみを出すことはしません") && shiori.includes("合格の可能性を示すものではありません"), "しおり：値段を書かない・対面での指導は行っていない・先生カードは見本3枚");
  ok(shiori.includes('query="c=kyotsu"') && shiori.includes("index: false"), "しおり：コースの名簿（共通テストのタブ）へつなぐ・検索に出さない");
  const pricing = read("lib/team-pass/pricing.ts");
  ok(pricing.includes("共通テスト対策コース（全23回）"), "席の説明：コースの席に、共通テスト対策コース（全23回）");
  for (const p of ["app/juku/course/page.tsx", "app/juku/page.tsx", "app/juku/dashboard/page.tsx"]) ok(read(p).includes("/juku/course/kyotsu"), `${p}：共通テスト対策コースのしおりへの入口がある`);
  ok(read("public/llms.txt").includes("共通テスト対策コース（全23回）"), "llms.txt：共通テスト対策コース（全23回）");
}

// ---- 10. 名簿に出す「模試の点」と「単元模試の記録」（lib/juku/exam-record.ts。もとは、前から届いている得点） ----
{
  const kit = EXAM_KITS.kyotsu;
  ok(kit.subjects.length === 22 && kit.sumLabel === null, "模試の科目は22（受ける科目が人ごとにちがうので、合計は出さない）");
  for (const m of KYOTSU_MOSHI) {
    const spec = examSpecOf("kyotsu", { subject: m.key }, () => undefined);
    const r = spec ? readKyotsuTitle(spec.title) : null;
    ok(spec && r && r.name === m.name, `模試の題を読める：${m.key}`, spec?.title);
  }
  ok(readKyotsuTitle("公立高校入試型　数学") === null && readKyotsuTitle("東京大学型　英語") === null, "ほかの模試の題は、読まない");
  const exams = [
    { title: "共通テスト型　国語型", at: "2027-01-20T03:00:00.000Z", score: 131, total: 200 },
    { title: "共通テスト型　国語型", at: "2027-01-05T03:00:00.000Z", score: 120, total: 200 },
    { title: "共通テスト型　物理基礎型", at: "2027-01-06T03:00:00.000Z", score: 31, total: 50 },
    { title: "共通テスト型　地理総合＋公共型", at: "2027-01-07T03:00:00.000Z", score: 55, total: 100 },
    { title: "東京大学型　英語", at: "2027-01-08T03:00:00.000Z", score: 60, total: 120 },
    { title: "共通テスト型　国語型", at: "", score: 1, total: 200 },
  ];
  const ms = mockScores(kit.subjects, kit.readTitle, exams);
  ok(ms.map((s) => s.key).join() === "kokugo,phyb,sogo-geo-kokyo" && ms[0].tries.map((t) => t.score).join() === "120,131" && diffOf(ms[0]) === 11 && diffOf(ms[1]) === null, "模試の点：コースの科目の順・解いた順（ほかの模試・日付の無いものは入れない）", ms);
  ok(totalOf(kit.subjects, ms) === null, "合計は出さない（科目がそろうことが無い）");
  ok(kit.mockKeys(2).join() === "kokugo,math1a,math2bc" && kit.mockKeys(3).length === 19 && kit.mockKeys(14).length === 22 && kit.mockKeys(18).length === 22 && kit.mockKeys(5).length === 0 && kit.mockKeys(16).length === 0, "模試の回（第2・3・14・18回）の、科目の鍵");
  ok(kit.units(6).length === 20 && kit.units(11).length === 109 && kit.units(2).length === 0 && kit.allUnits().length === unitCount && new Set(kit.allUnits().map((u) => u.id)).size === unitCount, "土台の回の単元と、コースの単元の全部（377・重なりなし）", [kit.units(6).length, kit.units(11).length, kit.allUnits().length]);
  const u6 = kit.units(6);
  const marks = unitMarks(u6, { [u6[0].id]: { c: 1, best: 59, last: 59, at: "2027-01-10T00:00:00.000Z" }, [u6[1].id]: { c: 2, best: 60, last: 40, at: "2027-01-11T00:00:00.000Z" } });
  ok(marks.tried === 2 && marks.over.length === 1 && marks.over[0].id === u6[1].id && marks.under.length === 1 && marks.under[0].id === u6[0].id, "単元模試：最高が6割以上と、6割にとどかないに分ける", marks);
}

if (ng) {
  console.error(`\n✗ 共通テスト対策コースの点検：${ng}件の問題`);
  process.exit(1);
}
console.log(`✓ 共通テスト対策コースの点検：問題なし（回 ${KYOTSU_TOTAL}・先生カード ${Object.keys(KYOTSU_CARDS).length}・型 ${KYOTSU_TYPE_KEYS.length}・模試の型 ${KYOTSU_MOSHI.length}・単元のまとまり ${usedGroups.length}・単元 ${unitCount}）`);

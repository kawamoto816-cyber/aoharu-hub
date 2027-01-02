// 教室版「公立高校対策コース」の点検（2027-01-02。中身は lib/juku/koko-course.ts・koko-plan.ts・koko-teacher.ts）。
//   npx tsx scripts/check-juku-koko.ts
// 見るもの：回が24そろっているか・先生カードが24枚そろっているか・型の並び・入試の日からの逆算・リンク先があるか・
//   単元のまとまりが地図にあるか・コースの一覧（lib/juku/courses.ts）と中身が同じか・使わない言葉・生徒のページに値段や席の名前が無いか・席の決まり。
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { KOKO_PREFS, KOKO_SUBJECTS as EXAM_SUBJECTS } from "../lib/exam/koko";
import { examSpecOf } from "../lib/exam/modes";
import { SERIES } from "../lib/exam/series";
import { COURSE_NAME, COURSE_TOTAL } from "../lib/juku/course";
import { addDays, DEFAULT_ORDER } from "../lib/juku/course-plan";
import { COURSES } from "../lib/juku/courses";
import { EXAM_KITS } from "../lib/juku/exam-kit";
import { diffOf, lastTry, mockScores, readKokoTitle, totalOf, unitMarks } from "../lib/juku/exam-record";
import { KOKO_LESSON, KOKO_NAME, KOKO_SCORE_NOTE, KOKO_SESSIONS, KOKO_STAGES, KOKO_SUBJECTS, KOKO_TOTAL, kokoTitles } from "../lib/juku/koko-course";
import { buildKokoPlan, KOKO_DEFAULT_ORDER, KOKO_TYPE_KEYS, KOKO_TYPES, kokoAutoType } from "../lib/juku/koko-plan";
import { kokoPrefList } from "../lib/juku/koko-prefs";
import { KOKO_CARDS, KOKO_DONT } from "../lib/juku/koko-teacher";
import { KOKO_GROUP_LABEL, kokoUnits } from "../lib/juku/koko-units";
import { KOKO_GUIDES } from "../lib/koko/guide";
import { hasLecture } from "../lib/lecture";

let ng = 0;
const ok = (cond: unknown, label: string, info?: unknown) => {
  if (cond) return;
  ng++;
  console.error(`NG  ${label}${info === undefined ? "" : ` → ${JSON.stringify(info)}`}`);
};
const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");
const has = (p: string) => existsSync(join(process.cwd(), p));

// ---- 1. 回 ----
ok(KOKO_TOTAL === 24 && KOKO_SESSIONS.length === 24, "回は24", KOKO_SESSIONS.length);
ok(KOKO_SESSIONS.every((s, i) => s.no === i + 1), "回の番号は、1から順");
ok(KOKO_STAGES.length === 5 && KOKO_STAGES.every((st, i) => st.no === i + 1 && st.sessions.length > 0), "段階は5つ");
for (const s of KOKO_SESSIONS) {
  ok(s.title.length >= 4 && s.title.length <= 26, `第${s.no}回：題の長さ`, s.title);
  ok(s.summary.length >= 12 && s.summary.length <= 80, `第${s.no}回：まとめの長さ`, s.summary.length);
  ok(s.read.length >= 1 && s.read.length <= 4, `第${s.no}回：読むものは1〜4つ`, s.read.length);
  ok(s.doText.length >= 30 && s.doText.length <= 220, `第${s.no}回：することの長さ`, s.doText.length);
  ok(s.make.length >= 6 && s.make.length <= 40, `第${s.no}回：残るものの長さ`, s.make);
  ok(s.teacher.length >= 20 && s.teacher.length <= 90, `第${s.no}回：先生が見ることの長さ`, s.teacher.length);
}
ok(kokoTitles().length === 24 && kokoTitles().every((t) => t.title && t.color.startsWith("#")), "ブラウザへ渡す題の一覧");
ok(KOKO_LESSON.length === 3, "1回分の進め方は3つ");

// ---- 2. リンク先 ----
const seeds = new Set(Array.from({ length: SERIES.koko.rounds }, (_, i) => String(SERIES.koko.seedOf(i + 1))));
const subjectKeys = new Set(EXAM_SUBJECTS.map(([k]) => k as string));
ok(KOKO_SUBJECTS.length === 5 && KOKO_SUBJECTS.every(([k]) => subjectKeys.has(k)), "5教科の鍵が、模試の教科の鍵と同じ", KOKO_SUBJECTS);
for (const s of KOKO_SESSIONS)
  for (const l of [...s.read, ...s.doLinks]) {
    const [path, query = ""] = l.href.split("?");
    if (path === "/learn/exam/koritsu/play") {
      const q = new URLSearchParams(query);
      ok(has("app/learn/exam/[mode]/play/page.tsx"), "模試を解くページがある");
      ok(subjectKeys.has(q.get("s") ?? "") && seeds.has(q.get("seed") ?? ""), `第${s.no}回：模試のリンクの教科と回`, l.href);
    } else if (path.startsWith("/guide/")) {
      ok(has(`lib/guide/articles/${path.slice("/guide/".length)}.ts`), `第${s.no}回：記事がある`, l.href);
    } else {
      ok(path.startsWith("/learn") && has(`app${path}/page.tsx`), `第${s.no}回：リンク先のページがある`, l.href);
    }
    ok(l.label.length >= 4 && l.label.length <= 40, `第${s.no}回：リンクの名前の長さ`, l.label);
  }
// 模試の回：第2・14・19回が、第1・2・3回の5教科
for (const [no, round] of [
  [2, 1],
  [14, 2],
  [19, 3],
] as const) {
  const s = KOKO_SESSIONS[no - 1];
  ok(s.doLinks.length === 5 && s.doLinks.every((l) => l.href.includes(`seed=${SERIES.koko.seedOf(round)}`) && l.label.startsWith(`第${round}回`)), `第${no}回：模試の第${round}回の5教科`, s.doLinks.map((l) => l.href));
}

// ---- 3. 単元のまとまり（土台の回） ----
const dodai = KOKO_SESSIONS.filter((s) => s.groups);
ok(dodai.length === 10 && dodai.every((s) => s.no >= 4 && s.no <= 13), "土台の回は、第4〜13回の10回", dodai.map((s) => s.no));
const usedGroups = dodai.flatMap((s) => s.groups ?? []);
ok(new Set(usedGroups).size === usedGroups.length && usedGroups.length === Object.keys(KOKO_GROUP_LABEL).length, "単元のまとまりは、どれも1回ずつ使う（22こ）", usedGroups.length);
for (const g of usedGroups) {
  const units = kokoUnits(g);
  ok(KOKO_GROUP_LABEL[g] && units.length >= 3, `まとまり ${g}：名前があり、単元が3つ以上`, units.length);
  for (const u of units) ok(hasLecture(u.id) && u.name && u.href === `/learn/lecture/${u.id}`, `単元 ${u.id}：授業のページがある`);
}

// ---- 4. 先生カード ----
ok(Object.keys(KOKO_CARDS).length === 24 && KOKO_SESSIONS.every((s) => KOKO_CARDS[s.no]), "先生カードは24枚");
ok(KOKO_DONT.length === 3, "共通の「しないこと」は3つ");
for (const [no, c] of Object.entries(KOKO_CARDS)) {
  ok(c.aim.length >= 12 && c.aim.length <= 60, `カード${no}：ねらいの長さ`, c.aim.length);
  ok(c.checks.length === 3 && c.checks.every((x) => x.length >= 8 && x.length <= 60), `カード${no}：チェック表は3つ`, c.checks.map((x) => x.length));
  ok(c.ask.length === 2 && c.ask.every((x) => x.startsWith("「") && x.endsWith("」")), `カード${no}：聞くことは2つ（そのまま読める形）`);
  ok(c.stuck.length === 2 && c.stuck.every((x) => x.sign.length >= 6 && x.say.length >= 12), `カード${no}：つまずきと声かけは2つ`);
  ok(c.next.length === 3 && new Set(c.next).size === 3, `カード${no}：次に直す1点は3つ`);
}

// ---- 5. 型と逆算 ----
ok(KOKO_TYPE_KEYS.length === 3, "型は3つ");
ok(KOKO_TYPES.jikkuri.order.length === 23 && KOKO_TYPES.hyojun.order.length === 17 && KOKO_TYPES.chokuzen.order.length === 11, "型の回の数（23・17・11）");
for (const k of KOKO_TYPE_KEYS) {
  const o = KOKO_TYPES[k].order;
  ok(new Set(o).size === o.length && o.every((n) => n >= 1 && n <= 24), `型 ${k}：回の番号が正しく、重なりが無い`);
  ok(!o.includes(21), `型 ${k}：第21回（必要な人だけ）は、型に入れない`);
  ok(o.slice(-2).join() === "23,24" && o.includes(1) && o.includes(22), `型 ${k}：第1回・前日と当日・入試のあとの2回が入っている`);
}
ok(KOKO_DEFAULT_ORDER === KOKO_TYPES.jikkuri.order, "型を決めていないときの並びは、じっくり");
{
  const start = "2027-01-02";
  ok(kokoAutoType(start, addDays(start, 119)) === "jikkuri" && kokoAutoType(start, addDays(start, 118)) === "hyojun", "おまかせ：17週以上はじっくり");
  ok(kokoAutoType(start, addDays(start, 56)) === "hyojun" && kokoAutoType(start, addDays(start, 55)) === "chokuzen", "おまかせ：8週以上は標準・8週未満は直前");
  const none = buildKokoPlan({ type: null, start, exam: null });
  ok(none.type === null && none.rows.length === 23 && none.rows.every((r) => r.due === null), "入試の日が無いとき：並びだけ（じっくり・目安の日なし）");
  const exam = addDays(start, 61);
  const p = buildKokoPlan({ type: null, start, exam });
  ok(p.type === "hyojun" && p.rows.length === 17, "入試まで61日：おまかせで標準（17回）", p.type);
  const pre = p.rows.filter((r) => r.phase === "pre");
  const after = p.rows.filter((r) => r.phase === "after");
  ok(pre.length === 15 && after.length === 2, "入試の前15回・あと2回");
  ok(pre.every((r, i) => r.due !== null && (i === 0 || r.due >= (pre[i - 1].due ?? ""))) && pre.at(-1)?.due === addDays(exam, -1) && (pre[0].due ?? "") > start, "入試の前の回：きょうから入試の前の日まで、順にならぶ", pre.map((r) => r.due));
  ok(after[0].due === addDays(exam, 7) && after[1].due === addDays(exam, 14), "入試のあとの回：1週間ごと");
  const picked = buildKokoPlan({ type: "chokuzen", start, exam });
  ok(picked.type === "chokuzen" && picked.rows.length === 11, "先生が型をえらんだら、その型");
  const past = buildKokoPlan({ type: null, start, exam: addDays(start, -3) });
  ok(past.type === "chokuzen" && past.rows.filter((r) => r.phase === "pre").every((r) => r.due === start), "入試の日を過ぎているとき：入試の前の回は、全部「きょうまで」");
}

// ---- 6. コースの一覧と、中身が同じか ----
ok(COURSES.sogo.name === COURSE_NAME && COURSES.sogo.total === COURSE_TOTAL && COURSES.sogo.defaultOrder === DEFAULT_ORDER, "一覧の総合型：名前・回の数・並びが、中身と同じ");
ok(COURSES.koko.name === KOKO_NAME && COURSES.koko.total === KOKO_TOTAL && COURSES.koko.defaultOrder === KOKO_DEFAULT_ORDER, "一覧の公立高校：名前・回の数・並びが、中身と同じ");
ok(COURSES.koko.typeName("hyojun") === "標準" && COURSES.koko.typeName("sogo") === null && COURSES.sogo.typeName("kobo") !== null && COURSES.sogo.typeName("hyojun") === null, "型の名前は、コースごと");
ok(new Set([COURSES.sogo.localKey, COURSES.koko.localKey, COURSES.sogo.cachePrefix, COURSES.koko.cachePrefix, COURSES.sogo.askedPrefix, COURSES.koko.askedPrefix]).size === 6, "端末の鍵は、コースごとに別");
ok(COURSES.sogo.localKey === "juku_course_sogo_v1" && COURSES.sogo.cachePrefix === "juku_course_v2." && COURSES.sogo.askedPrefix === "juku_course_v1_asked.", "総合型の端末の鍵は、前からのもの");

// ---- 7. 都道府県 ----
{
  const list = kokoPrefList();
  ok(list.length === 47 && list.length === KOKO_PREFS.length, "都道府県は47", list.length);
  ok(list.every((p) => /^[a-z]{3,12}$/.test(p.slug) && p.name.length >= 3), "都道府県の鍵の形（保存するときの確かめと同じ）", list.filter((p) => !/^[a-z]{3,12}$/.test(p.slug)).map((p) => p.slug));
  ok(list.filter((p) => p.guide).length === KOKO_GUIDES.length, "県別ガイドがある県の数が、県別ガイドの数と同じ", [list.filter((p) => p.guide).length, KOKO_GUIDES.length]);
  ok(has("app/learn/koko-moshi/[pref]/page.tsx") && has("app/learn/koko-guide/[pref]/page.tsx"), "県の型の模試・県別ガイドのページがある");
}

// ---- 8. 言葉 ----
{
  const student = KOKO_SESSIONS.flatMap((s) => [s.title, s.summary, s.doText, s.make, ...s.read.map((l) => l.label), ...s.doLinks.map((l) => l.label)]).join("\n") + KOKO_SCORE_NOTE + KOKO_STAGES.map((st) => st.name + st.aim).join("\n");
  ok(!/\d円|税込|の席|有料|プラン|月額/.test(student), "生徒の画面の文に、値段・席の名前・有料の話が無い");
  const all = student + KOKO_SESSIONS.map((s) => s.teacher).join("\n") + Object.values(KOKO_CARDS).flatMap((c) => [c.aim, ...c.checks, ...c.ask, ...c.stuck.flatMap((x) => [x.sign, x.say]), ...c.next, c.dont ?? "", c.human ?? ""]).join("\n") + KOKO_DONT.join("\n") + KOKO_TYPE_KEYS.map((k) => KOKO_TYPES[k].who).join("\n");
  ok(!/No\.?1|合格率|成績が上が|点が上がります|最短|最速|絶対|必ず合格|個別指導|塾レベル|塾と同じ/.test(all), "約束・言い切り・使わない言葉が無い");
  // 「合格」は、約束しない・見こみを言わない、の文にだけ出る
  const gokaku = all.split(/[。\n]/).filter((x) => x.includes("合格"));
  ok(gokaku.every((x) => /同じではありません|言わない/.test(x)), "「合格」は、約束しない文にだけ出る", gokaku);
  // 入試の事実（日にち・配点）を、決めつけて書いていない
  ok(!/\d+月\d+日|\d{4}年度|配点は\d|内申は\d/.test(all), "入試の日にち・年度・配点の数字を書いていない");
}

// ---- 9. 席の決まり・入口（コードの形） ----
{
  const api = read("app/api/juku/course/route.ts");
  ok(api.includes("isExamCourse(c) ? coversKyoka(role) : coversSogo(role)"), "生徒の入口：公立高校（と共通テスト）は、教科の記録が出る席の人の印を残す");
  ok(api.includes("course ? getExamBook(pass.code, c) : null"), "生徒の入口：先生が決めたものを返すのは、コースの名簿に入っている人だけ");
  ok(api.includes('(c === "koko" ? buildKokoPlan : buildKyotsuPlan)'), "生徒の入口：逆算は、コースごとの型で計算する");
  const teacher = read("app/api/juku/dashboard-course/route.ts");
  ok(teacher.includes("if (isExamCourse(c))") && teacher.includes('c === "koko" && typeof b.pref === "string"') && teacher.includes("getKokoPref(b.pref)") && teacher.includes("setExamPlanAll(pass,") && teacher.includes("setExamPlan(pass,"), "先生の入口：公立高校の計画（生徒ごと・まとめて）と、都道府県の確かめ（都道府県は、公立高校だけ）");
  const store = read("lib/team-pass/course-store.ts");
  ok(store.includes('sogo: "juku_course:", koko: "juku_course_koko:"') && store.includes('sogo: "team_pass_course:", koko: "team_pass_course_koko:"'), "置き場：鍵は、コースごとに別（総合型は前からの鍵）");
  ok(/export async function setExamPlan\([\s\S]*?const u = userOf\(pass, input\.no, input\.name\);/.test(store) && store.includes("for (const m of courseMembers(pass))"), "置き場：先生が計画を入れられるのは、コースの名簿の人だけ");
  ok(store.includes('=> setExamPlan(pass, input, today, "koko")') && store.includes('=> setExamPlanAll(pass, input, today, "koko")') && store.includes('=> getExamBook(code, "koko")'), "置き場：前からの名前（setKokoPlan など）は、公立高校の入口として残す");
  const view = read("app/juku/course/meibo/exam-view.tsx");
  ok(view.includes("const members = courseMembers(pass);") && view.includes("const ids = members.map((m) => m.userId);") && view.includes("loadCourseDone(ids, today, course)"), "名簿：出るのは、コースの名簿の人（コースの席・席の種類がないコード）");
  ok(view.includes('course === "koko" ? kokoPrefList()') || /const prefs = course === "koko"/.test(view), "名簿：都道府県の欄は、公立高校だけ");
  const page = read("app/juku/course/meibo/page.tsx");
  ok(page.includes("if (isExamCourse(course))") && page.includes("<ExamMeibo"), "名簿のページ：試験の日から逆算するコースは、同じ画面で出す");
  for (const p of ["app/juku/home/koko/page.tsx", "app/juku/home/koko/[no]/page.tsx", "components/juku/KokoMine.tsx"]) {
    const src = read(p).replace(/\/\/.*$/gm, "");
    ok(!/\d円|税込|の席|SEATS/.test(src), `生徒のページ ${p}：値段・席の名前が無い`);
    ok(src.includes("index: false") || p.endsWith("KokoMine.tsx"), `生徒のページ ${p}：検索に出さない`);
  }
  const home = read("components/juku/JukuHomeView.tsx");
  ok(/\{kyoka && \(\s*<section id="koko"/.test(home), "ホーム：公立高校対策コースの帯は、教科の記録が出る席の人に出す");
  const shiori = read("app/juku/course/koko/page.tsx").replace(/\/\/.*$/gm, "");
  ok(!/\d円|税込/.test(shiori) && shiori.includes("対面での指導は行っていません") && shiori.includes("const SAMPLE_CARDS = [2, 4, 17];"), "しおり：値段を書かない・対面での指導は行っていない・先生カードは見本3枚");
}

// ---- 10. 名簿に出す「模試の点」と「単元模試の記録」（lib/juku/exam-record.ts。もとは、前から届いている得点） ----
{
  const kit = EXAM_KITS.koko;
  ok(kit.subjects.length === 5 && kit.sumLabel === "5教科の合計", "模試の科目は5教科（合計を出す）");
  // 模試の本体がつける題を、名簿が読めるか（題が変わったら、ここで気づく）
  for (const [key, name] of KOKO_SUBJECTS) {
    const spec = examSpecOf("koritsu", { subject: key }, () => undefined);
    const r = spec ? readKokoTitle(spec.title) : null;
    ok(spec && r && r.name === name && r.pref === undefined, `模試の題を読める：${key}`, spec?.title);
  }
  {
    const spec = examSpecOf("koritsu", { subject: "tokyo-math" }, () => undefined);
    const r = spec ? readKokoTitle(spec.title) : null;
    ok(spec && r && r.name === "数学" && r.pref === "東京都", "県の型の題を読める（都道府県の名前つき）", spec?.title);
  }
  ok(readKokoTitle("共通テスト型　国語型") === null && readKokoTitle("定期テスト型　数学") === null, "ほかの模試の題は、読まない");
  const exams = [
    { title: "公立高校入試型　数学", at: "2027-01-20T03:00:00.000Z", score: 61, total: 100 },
    { title: "公立高校入試型　数学", at: "2027-01-05T03:00:00.000Z", score: 52, total: 100 },
    { title: "東京都の公立高校入試型　数学", at: "2027-02-01T03:00:00.000Z", score: 70, total: 100 },
    { title: "公立高校入試型　国語", at: "2027-01-05T04:00:00.000Z", score: 66, total: 100 },
    { title: "共通テスト型　国語型", at: "2027-01-06T04:00:00.000Z", score: 120, total: 200 },
    { title: "公立高校入試型　音楽", at: "2027-01-06T04:00:00.000Z", score: 10, total: 100 },
  ];
  const ms = mockScores(kit.subjects, kit.readTitle, exams);
  ok(ms.map((s) => s.key).join() === "kokugo,math" && ms[1].tries.map((t) => t.score).join() === "52,61,70" && ms[1].tries[2].pref === "東京都" && !ms[1].tries[0].pref, "模試の点：コースの科目の順・解いた順（ほかの模試は入れない）", ms);
  ok(lastTry(ms[1]).score === 70 && diffOf(ms[1]) === 9 && diffOf(ms[0]) === null, "模試の点：いちばん新しい点と、前の回からの動き");
  ok(totalOf(kit.subjects, ms) === null, "5教科がそろっていないときは、合計を出さない");
  const all5 = mockScores(kit.subjects, kit.readTitle, KOKO_SUBJECTS.map(([, name], i) => ({ title: `公立高校入試型　${name}`, at: `2027-01-0${i + 1}T03:00:00.000Z`, score: 50 + i, total: 100 })));
  ok(JSON.stringify(totalOf(kit.subjects, all5)) === JSON.stringify({ score: 260, total: 500 }), "5教科がそろったら、合計を出す", totalOf(kit.subjects, all5));
  // 回と、模試の科目・単元
  ok([2, 14, 19].every((no) => kit.mockKeys(no).join() === "kokugo,math,eigo,rika,shakai") && kit.mockKeys(4).length === 0 && kit.mockKeys(99).length === 0, "模試の回（第2・14・19回）は、5教科の鍵");
  const u4 = kit.units(4);
  ok(u4.length === kokoUnits("M_KAZU").length && u4.every((u) => u.href === `/learn/lecture/${u.id}`) && kit.units(2).length === 0 && kit.units(99).length === 0, "土台の回は、その回の単元");
  const allU = kit.allUnits();
  ok(new Set(allU.map((u) => u.id)).size === allU.length && allU.length === new Set(Object.keys(KOKO_GROUP_LABEL).flatMap((g) => kokoUnits(g).map((u) => u.id))).size, "コースの単元の全部（重なりなし）", allU.length);
  // 単元模試の記録を、6割で分ける
  const [a, b, c] = u4;
  const marks = unitMarks(u4, {
    [a.id]: { c: 2, best: 80, last: 70, at: "2027-01-10T00:00:00.000Z" },
    [b.id]: { c: 1, best: 60, last: 60, at: "2027-01-12T00:00:00.000Z" },
    [c.id]: { c: 3, best: 40, last: 30, at: "2027-01-11T00:00:00.000Z" },
    "nai-unit": { c: 1, best: 10, last: 10, at: "2027-01-11T00:00:00.000Z" },
  });
  ok(marks.tried === 3 && marks.over.map((u) => u.id).join() === [b.id, a.id].join() && marks.under.length === 1 && marks.under[0].id === c.id && marks.under[0].best === 40, "単元模試：6割以上（新しい順）と、6割にとどかない（コースの単元だけ）", marks);
  ok(unitMarks(u4, {}).tried === 0 && unitMarks([a, a], { [a.id]: { c: 1, best: 90, last: 90, at: "" } }).tried === 1, "単元模試：記録が無いときは0・同じ単元は1回だけ数える");
  const view2 = read("app/juku/course/meibo/exam-view.tsx");
  ok(view2.includes("loadScores(ids).catch(") && view2.includes("mockScores(kit.subjects, kit.readTitle, snap?.exams ?? [])") && view2.includes("<KadaiQuick") && !/順位|平均点|偏差値/.test(view2.replace(/\/\/.*$/gm, "")), "名簿：得点を読めなくても名簿は出す・ほかの生徒とくらべる数字は出さない");
  const forms = read("components/juku/CourseTeacherForms.tsx");
  ok(forms.includes('"/api/juku/dashboard-kadai"') && forms.includes('to: [{ no, name }], due, rule: "m60"'), "課題に出す：相手はその生徒だけ・基準は単元模試で6割以上");
}

if (ng) {
  console.error(`\n✗ 公立高校対策コースの点検：${ng}件の問題`);
  process.exit(1);
}
console.log(`✓ 公立高校対策コースの点検：問題なし（回 ${KOKO_TOTAL}・先生カード ${Object.keys(KOKO_CARDS).length}・型 ${KOKO_TYPE_KEYS.length}・単元のまとまり ${Object.keys(KOKO_GROUP_LABEL).length}・都道府県 ${kokoPrefList().length}）`);

import { activities, addDays, parseAttendance, parseExam, parseMoshi, weekday, type DashData, type Records } from "@/lib/gakko/dashboard";
import { jstDateKey } from "@/lib/gakko/timetable";
import { PREF_TILES } from "@/lib/learn/japan-tiles";
import { daysBetween, levelOf, reviewGapDays, teikiStage } from "@/lib/myjuku/demo";
import { LEVEL_RULE } from "@/lib/station/mimamori-report";
import { parseSave as parseTsukkomi } from "@/lib/tsukkomi/storage";
import { LAST_STAGE, dayNo, dueCards, type ReviewLog, type ZukanCard } from "@/lib/zukan/schedule";
import { suggestGoal, type FocusState, type GoalState } from "./goal";

// プラスルームの部屋（ダッシュボード）の中身を、本物の記録から組み立てる（2026-12-31。docs/plus-room.md の「部屋」）。
// 純粋な関数だけ：端末の記録（localStorage の生の文字列）と単元の一覧を受け取り、画面に出す形（RoomModel）を返す。
// 画面は components/plus/PlusRoom.tsx、点検は scripts/check-plus-room.ts。
// 決まり：
//   ・習得＝単元模試の最高が8割以上（見守りの報告の「よくできた」と同じ線。LEVEL_RULE.good）。単元模試のない単元は、授業を読んだら習得。
//   ・学習中＝授業を読んだ、または単元模試を受けた（まだ8割にとどいていない）。
//   ・学習した日＝授業を読んだ・模試を受けた・ツッコミ・復習・まちがい・教えた・集中タイマーの、どれかの記録がある日。
//   ・くらべる相手は、前の自分だけ（順位・偏差値・合格の見こみは出さない）。

export const PASS = LEVEL_RULE.good;

export interface RoomUnit {
  id: string;
  name: string;
  state: "done" | "doing" | "todo";
  /** 単元模試の最高（%）。受けていなければ null */
  pct: number | null;
}
export interface RoomSubject {
  name: string;
  /** 丸の中の1文字 */
  ch: string;
  color: string;
  pale: string;
  units: RoomUnit[];
  total: number;
  done: number;
  doing: number;
  /** 直近のテスト（単元模試のいちばん新しい点）の平均（%）。記録がなければ null */
  now: number | null;
}
export interface RoomAttempt {
  at: number;
  /** 月/日 */
  date: string;
  kind: "模試" | "過去問" | "単元模試" | "定期テスト";
  name: string;
  subject: string | null;
  score: number;
  total: number;
  pct: number;
  best: boolean;
  /** ぬりかえ：前の自分の最高をこえた。上がった点（%）。単元模試は前の点を残していないので true */
  nurikae: number | true | null;
  /** もう一度まち：いちばん新しい挑戦が、まだ8割にとどいていない */
  wait: boolean;
  href: string | null;
}
export interface RoomQuest {
  id: string;
  kind: "omoidasu" | "atarashii" | "mazeru" | "oshieru";
  label: string;
  title: string;
  note: string;
  subject: string | null;
  minutes: number;
  href: string;
  /** 記録から「きょう済んだ」と分かる形（manual＝自分でチェックする） */
  check: { t: "read" | "moshi" | "oshieru"; unit: string } | { t: "zukan" } | { t: "teiki" } | { t: "manual" };
}
export interface RoomTitle {
  id: string;
  name: string;
  how: string;
  got: boolean;
}
export interface RoomPower {
  name: "おぼえる力" | "とく力" | "つづける力";
  value: number | null;
  how: string;
}
export interface RoomTeikiRow {
  subject: string;
  range: string[];
  rangeNames: string[];
  units: number;
  done: number;
  last: number | null;
  goal: number | null;
  /** 目標点のおすすめ（前回の点があるときだけ） */
  hint: number | null;
}
export interface RoomModel {
  today: string;
  grade: string;
  subjects: RoomSubject[];
  done: number;
  total: number;
  level: { lv: number; next: number; ratio: number };
  /** 今週（月〜日）に学習した日。todayDow＝きょうの曜日（月＝0） */
  week: boolean[];
  todayDow: number;
  /** これまでに学習した日の数 */
  learnedDays: number;
  /** 12週間（84日）の学習の量。-1＝まだ来ていない日 */
  heat: number[];
  powers: RoomPower[];
  attempts: RoomAttempt[];
  counts: { tries: number; best: number; nurikae: number };
  trend: { title: string; values: number[] } | null;
  prefs: string[];
  /** plan＝これから14日の、復習の日が来るカードの数（[0]＝きょうまでに来ている分） */
  tsumazuki: { met: number; cleared: number; due: number; plan: number[]; cards: { id: string; name: string; subject: string; cleared: boolean; note: string }[] };
  mistakes: number;
  titles: RoomTitle[];
  /** 付けている称号（まだ1つも無ければ null） */
  title: RoomTitle | null;
  quests: RoomQuest[];
  /** めあて */
  goal: {
    teikiName: string | null;
    teikiLeft: number | null;
    examLeft: number | null;
    /** カードに出すほう（どちらも無ければ null） */
    shown: "teiki" | "exam" | null;
    left: number | null;
    name: string | null;
    rows: RoomTeikiRow[];
    stage: { name: string; what: string } | null;
    /** 多めにする教科（目標と前回の差がいちばん大きい） */
    focus: string | null;
    /** 復習の間隔（日） */
    gap: number;
  };
  focus: { today: number; week: number; total: number };
  /** 今週（月曜からきょうまで）のまとめ。おうちの人に届く報告と同じ中身 */
  report: { from: string; to: string; days: number; minutes: number; read: string[]; readN: number; tests: number };
  /** 教えた（オシエルでマスターした）単元の数 */
  taught: number;
}

export interface RoomInput {
  data: DashData;
  /** オシエル（ハルに教える）がある単元 */
  oshieru: string[];
  now: number;
  /** 学年（"" のときは、記録から決める） */
  grade: string;
  raw: {
    attendance: string | null;
    read: string | null;
    moshi: string | null;
    exam: string | null;
    tsukkomi: string | null;
    zukan: string | null;
    mistakes: string | null;
    oshieru: string | null;
  };
  goal: GoalState;
  focus: FocusState;
}

function json(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const ms = (iso: unknown): number => {
  const t = typeof iso === "string" ? Date.parse(iso) : NaN;
  return Number.isFinite(t) ? t : 0;
};
const pctOf = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);
const mdOf = (key: string) => `${Number(key.slice(5, 7))}/${Number(key.slice(8, 10))}`;

/** うすい色（もとの色に、白を多くまぜる） */
export function paleOf(hex: string): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return "#F1EFE6";
  const n = parseInt(m[1], 16);
  const mix = (c: number) => Math.round(c + (255 - c) * 0.8);
  return `#${[n >> 16, (n >> 8) & 255, n & 255].map((c) => mix(c).toString(16).padStart(2, "0")).join("")}`;
}

function parseRead(raw: string | null): Record<string, number> {
  const v = json(raw);
  const out: Record<string, number> = {};
  if (isObj(v) && isObj(v.read)) for (const [k, t] of Object.entries(v.read)) if (typeof t === "number" && t > 0) out[k] = t;
  return out;
}
function parseZukan(raw: string | null): { cards: ZukanCard[]; logs: ReviewLog[] } {
  const v = json(raw);
  if (!isObj(v)) return { cards: [], logs: [] };
  const cards = isObj(v.cards) ? Object.values(v.cards).filter((c): c is ZukanCard => isObj(c) && typeof c.u === "string" && typeof c.due === "number" && typeof c.stage === "number") : [];
  const logs = Array.isArray(v.logs) ? v.logs.filter((l): l is ReviewLog => isObj(l) && typeof l.at === "number" && typeof l.ok === "boolean") : [];
  return { cards, logs };
}
function parseMistakes(raw: string | null): { n: number; ats: number[] } {
  const v = json(raw);
  if (!isObj(v) || !isObj(v.items)) return { n: 0, ats: [] };
  const items = Object.values(v.items).filter(isObj);
  return { n: items.length, ats: items.map((m) => (typeof m.at === "number" ? m.at : 0)).filter((t) => t > 0) };
}
function parseOshieru(raw: string | null): { mastered: string[]; log: { unit: string; at: number }[] } {
  const v = json(raw);
  if (!isObj(v)) return { mastered: [], log: [] };
  return {
    mastered: isObj(v.mastered) ? Object.keys(v.mastered) : [],
    log: Array.isArray(v.log) ? v.log.filter(isObj).map((l) => ({ unit: typeof l.unit === "string" ? l.unit : "", at: typeof l.at === "number" ? l.at : 0 })).filter((l) => l.unit && l.at > 0) : [],
  };
}

/** 学年。えらんでいなければ、読んだ・受けた単元がいちばん多い学年（記録が無ければ 中1） */
export function pickGrade(data: DashData, grade: string, touched: Set<string>): string {
  if (grade && data.byGrade[grade]?.length) return grade;
  let best = "";
  let n = 0;
  for (const [g, ids] of Object.entries(data.byGrade)) {
    const c = ids.filter((id) => touched.has(id)).length;
    if (c > n) [best, n] = [g, c];
  }
  return best || (data.byGrade["中1"]?.length ? "中1" : (Object.keys(data.byGrade)[0] ?? ""));
}

export function buildRoom(input: RoomInput): RoomModel {
  const { data, now, goal, focus } = input;
  const today = jstDateKey(now);
  const tk = parseTsukkomi(input.raw.tsukkomi);
  const rec: Records = { attendance: parseAttendance(input.raw.attendance), read: parseRead(input.raw.read), moshi: parseMoshi(input.raw.moshi), exam: parseExam(input.raw.exam), tsukkomi: tk.log, tsukkomiBest: tk.best };
  const zukan = parseZukan(input.raw.zukan);
  const mistakes = parseMistakes(input.raw.mistakes);
  const oshieru = parseOshieru(input.raw.oshieru);
  const moshiSet = new Set(data.moshi);
  const oshieruSet = new Set(input.oshieru);
  const name = (id: string) => data.units[id]?.n ?? id;

  // ---- 教科と単元
  const grade = pickGrade(data, input.grade, new Set([...Object.keys(rec.read), ...Object.keys(rec.moshi)]));
  const ids = data.byGrade[grade] ?? [];
  const stateOf = (id: string): RoomUnit["state"] => {
    const m = rec.moshi[id];
    const done = moshiSet.has(id) ? (m?.bestPct ?? -1) >= PASS : !!rec.read[id];
    return done ? "done" : rec.read[id] || m ? "doing" : "todo";
  };
  const order: string[] = [];
  for (const id of ids) {
    const s = data.units[id]?.s;
    if (s && !order.includes(s)) order.push(s);
  }
  const subjects: RoomSubject[] = order.map((s) => {
    const own = ids.filter((id) => data.units[id]?.s === s);
    const units: RoomUnit[] = own.map((id) => ({ id, name: name(id), state: stateOf(id), pct: rec.moshi[id] ? rec.moshi[id].bestPct : null }));
    const last = own.filter((id) => rec.moshi[id]).map((id) => rec.moshi[id].lastPct);
    const color = data.units[own[0]]?.c ?? "#6E7084";
    return {
      name: s,
      ch: s.slice(0, 1),
      color,
      pale: paleOf(color),
      units,
      total: units.length,
      done: units.filter((u) => u.state === "done").length,
      doing: units.filter((u) => u.state === "doing").length,
      now: last.length ? Math.round(last.reduce((a, b) => a + b, 0) / last.length) : null,
    };
  });
  const done = subjects.reduce((a, s) => a + s.done, 0);
  const total = subjects.reduce((a, s) => a + s.total, 0);

  // ---- 学習した日
  const amount = new Map<string, number>();
  const hit = (at: number, w = 10) => {
    if (at > 0) amount.set(jstDateKey(at), (amount.get(jstDateKey(at)) ?? 0) + w);
  };
  for (const a of activities(data, rec)) hit(a.at);
  for (const k of Object.keys(rec.attendance)) if (!amount.has(k)) amount.set(k, 10);
  for (const t of mistakes.ats) hit(t, 3);
  for (const l of zukan.logs) hit(l.at, 3);
  for (const l of oshieru.log) hit(l.at);
  for (const [k, m] of Object.entries(focus.days)) amount.set(k, (amount.get(k) ?? 0) + m);
  const todayDow = (weekday(today) + 6) % 7;
  const monday = addDays(today, -todayDow);
  const week = Array.from({ length: 7 }, (_, i) => amount.has(addDays(monday, i)));
  const heatStart = addDays(monday, -77);
  const heat = Array.from({ length: 84 }, (_, i) => {
    const k = addDays(heatStart, i);
    return k > today ? -1 : (amount.get(k) ?? 0);
  });
  const from28 = addDays(today, -27);
  const d28 = [...amount.keys()].filter((k) => k >= from28 && k <= today).length;

  // ---- 3つのちから
  const logs = zukan.logs.slice(-30);
  const remember = logs.length >= 3 ? pctOf(logs.filter((l) => l.ok).length, logs.length) : null;
  const tests = [
    ...Object.values(rec.moshi).map((m) => ({ at: ms(m.lastAt), pct: m.lastPct })),
    ...rec.exam.filter((a) => a.total > 0).map((a) => ({ at: ms(a.at), pct: pctOf(a.score, a.total) })),
  ]
    .filter((t) => t.at > 0)
    .sort((a, b) => b.at - a.at)
    .slice(0, 10);
  const solve = tests.length ? Math.round(tests.reduce((a, t) => a + t.pct, 0) / tests.length) : null;
  const powers: RoomPower[] = [
    { name: "おぼえる力", value: remember, how: remember === null ? "つまずき図鑑の復習を3回すると出ます" : `つまずき図鑑の復習の正解 ${remember}%（直近${logs.length}回）` },
    { name: "とく力", value: solve, how: solve === null ? "単元模試や模試を受けると出ます" : `直近${tests.length}回のテストの平均 ${solve}%` },
    { name: "つづける力", value: Math.min(100, Math.round((d28 / 20) * 100)), how: `この4週間で学習した日 ${d28}日（20日で100）` },
  ];

  // ---- 学習歴
  const attempts: RoomAttempt[] = [];
  const bySpec = new Map<string, { at: number; a: (typeof rec.exam)[number] }[]>();
  for (const a of rec.exam) {
    const at = ms(a.at);
    if (!at || !(a.total > 0)) continue;
    bySpec.set(a.spec, [...(bySpec.get(a.spec) ?? []), { at, a }]);
  }
  let trend: RoomModel["trend"] = null;
  let trendAt = 0;
  for (const list of bySpec.values()) {
    list.sort((x, y) => x.at - y.at);
    const pcts = list.map((x) => pctOf(x.a.score, x.a.total));
    const top = Math.max(...pcts);
    const topAt = pcts.lastIndexOf(top);
    let best = -1;
    list.forEach(({ at, a }, i) => {
      const pct = pcts[i];
      const up = i > 0 && pct > best ? pct - best : null;
      best = Math.max(best, pct);
      attempts.push({
        at,
        date: mdOf(jstDateKey(at)),
        kind: a.title.includes("過去問") ? "過去問" : "模試",
        name: a.title,
        subject: null,
        score: a.score,
        total: a.total,
        pct,
        best: list.length >= 2 && i === topAt,
        nurikae: up,
        wait: i === list.length - 1 && up === null && pct < PASS,
        href: null,
      });
    });
    const lastAt = list[list.length - 1].at;
    if (list.length >= 2 && lastAt > trendAt) {
      trendAt = lastAt;
      trend = { title: list[list.length - 1].a.title, values: pcts.slice(-6) };
    }
  }
  for (const [id, m] of Object.entries(rec.moshi)) {
    const at = ms(m.lastAt);
    if (!at) continue;
    const isBest = m.count >= 2 && m.lastAt === m.bestAt;
    attempts.push({
      at,
      date: mdOf(jstDateKey(at)),
      kind: "単元模試",
      name: name(id),
      subject: data.units[id]?.s ?? null,
      score: m.lastPct,
      total: 100,
      pct: m.lastPct,
      best: isBest,
      nurikae: isBest ? true : null,
      wait: !isBest && m.lastPct < PASS,
      href: moshiSet.has(id) ? `/learn/moshi/${id}` : null,
    });
  }
  for (const d of goal.done) {
    const scores = Object.values(d.scores);
    const sum = scores.reduce((a, b) => a + b, 0);
    attempts.push({ at: Date.parse(`${d.day}T12:00:00+09:00`), date: mdOf(d.day), kind: "定期テスト", name: `${d.name}（${Object.keys(d.scores).join("・")}）`, subject: null, score: sum, total: scores.length * 100, pct: pctOf(sum, scores.length * 100), best: false, nurikae: null, wait: false, href: null });
  }
  attempts.sort((a, b) => b.at - a.at);
  if (!trend && goal.done.length >= 2) trend = { title: "定期テスト（入れた教科の平均）", values: goal.done.slice(-6).map((d) => pctOf(Object.values(d.scores).reduce((a, b) => a + b, 0), Object.keys(d.scores).length * 100)) };
  const counts = {
    tries: Object.values(rec.moshi).reduce((a, m) => a + m.count, 0) + [...bySpec.values()].reduce((a, l) => a + l.length, 0) + goal.done.length,
    best: attempts.filter((a) => a.best).length,
    nurikae: attempts.filter((a) => a.nurikae !== null).length,
  };

  // ---- 図鑑
  const prefs = [...new Set(rec.exam.map((a) => PREF_TILES.find((p) => a.title.includes(p.name))?.name).filter((p): p is string => !!p))];
  const dn = dayNo(now);
  const cleared = zukan.cards.filter((c) => c.grad);
  const open = zukan.cards.filter((c) => !c.grad).sort((a, b) => b.lapses - a.lapses || a.due - b.due);
  const cardName = (c: ZukanCard) => (c.head ? `${c.name}：${c.head}` : c.name);
  const tsumazuki = {
    met: zukan.cards.length,
    cleared: cleared.length,
    due: dueCards(zukan.cards, dn, 99).length,
    plan: Array.from({ length: 14 }, (_, i) => open.filter((c) => (i === 0 ? c.due <= dn : c.due === dn + i)).length),
    cards: [
      ...open.slice(0, 4).map((c) => ({ id: `${c.u}|${c.d}|${c.q}`, name: cardName(c), subject: c.subj, cleared: false, note: `つまずき${c.lapses}回。あと${LAST_STAGE - Math.min(c.stage, LAST_STAGE) + 1}回の復習で、のりこえる（次は${c.due <= dn ? "きょう" : `${c.due - dn}日後`}）` })),
      ...cleared
        .sort((a, b) => (b.grad ?? 0) - (a.grad ?? 0))
        .slice(0, 4)
        .map((c) => ({ id: `${c.u}|${c.d}|${c.q}`, name: cardName(c), subject: c.subj, cleared: true, note: `${mdOf(jstDateKey(c.grad ?? now))}に、のりこえた` })),
    ],
  };

  // ---- 称号（記録から決まる。ならび順は、取りやすい順）
  const readN = Object.keys(rec.read).length;
  const titles: RoomTitle[] = [
    { id: "ippo", name: "はじめの一歩", how: "授業を1つ読む", got: readN >= 1 },
    { id: "d3", name: "3日のあしあと", how: "学習した日が3日", got: amount.size >= 3 },
    { id: "d7", name: "7日のあしあと", how: "学習した日が7日", got: amount.size >= 7 },
    { id: "try5", name: "5回の挑戦", how: "模試・単元模試に5回挑戦", got: counts.tries >= 5 },
    { id: "nurikae3", name: "ぬりかえ名人", how: "自分の点を3回ぬりかえる", got: counts.nurikae >= 3 },
    { id: "u10", name: "10単元マスター", how: "単元を10こ習得", got: done >= 10 },
    { id: "norikoe3", name: "のりこえた人", how: "つまずきを3こ のりこえる", got: cleared.length >= 3 },
    { id: "ken3", name: "3つの県の旅人", how: "都道府県の模試・過去問を3つの県で解く", got: prefs.length >= 3 },
    { id: "oshieru1", name: "先生役", how: "オシエルで、ハルに教えてマスター", got: oshieru.mastered.length >= 1 },
    { id: "d21", name: "21日のあしあと", how: "学習した日が21日", got: amount.size >= 21 },
    { id: "u30", name: "30単元マスター", how: "単元を30こ習得", got: done >= 30 },
    { id: "d66", name: "66日の地図", how: "学習した日が66日", got: amount.size >= 66 },
  ];
  const gotTitles = titles.filter((t) => t.got);
  const title = gotTitles.find((t) => t.id === goal.title) ?? gotTitles[gotTitles.length - 1] ?? null;

  // ---- めあて
  const teikiLeft = goal.teiki ? daysBetween(today, goal.teiki.day) : null;
  const examLeft = goal.examDay ? daysBetween(today, goal.examDay) : null;
  // 終わっためあて（日が過ぎた）は、カードに出さない。どちらもあるときは、えらんだほう。えらんでいなければ、近いほう
  const tl = teikiLeft !== null && teikiLeft >= 0 ? teikiLeft : Infinity;
  const el = examLeft !== null && examLeft >= 0 ? examLeft : Infinity;
  const shown: "teiki" | "exam" | null = goal.picked === "teiki" && tl !== Infinity ? "teiki" : goal.picked === "exam" && el !== Infinity ? "exam" : tl === Infinity && el === Infinity ? null : tl <= el ? "teiki" : "exam";
  const left = shown === "teiki" ? tl : shown === "exam" ? el : null;
  const gap = reviewGapDays(left ?? 30);
  const stateById = new Map(subjects.flatMap((s) => s.units.map((u) => [u.id, u.state] as const)));
  const rows: RoomTeikiRow[] = subjects.map((s) => {
    const g = goal.teiki?.subjects[s.name];
    const range = (g?.range ?? []).filter((id) => stateById.has(id));
    return { subject: s.name, range, rangeNames: range.map(name), units: range.length, done: range.filter((id) => stateById.get(id) === "done").length, last: g?.last ?? null, goal: g?.goal ?? null, hint: g && g.last !== null ? suggestGoal(g.last) : null };
  });
  const gapOf = (r: RoomTeikiRow) => (r.last === null ? -1 : (r.goal ?? r.hint ?? r.last) - r.last);
  const focusRow = goal.teiki ? [...rows].filter((r) => r.units > 0 || r.last !== null).sort((a, b) => gapOf(b) - gapOf(a) || b.units - b.done - (a.units - a.done))[0] : undefined;

  // ---- きょうのクエスト
  const rangeSet = new Set(rows.flatMap((r) => r.range));
  const inRange = (id: string) => rangeSet.size === 0 || rangeSet.has(id);
  const subjectOf = (id: string) => data.units[id]?.s ?? null;
  const focusSubject = focusRow?.subject ?? [...subjects].filter((s) => s.done + s.doing > 0 && s.done < s.total).sort((a, b) => a.done / a.total - b.done / b.total)[0]?.name ?? subjects[0]?.name ?? null;
  const quests: RoomQuest[] = [];
  const lastTouch = (id: string) => Math.max(rec.read[id] ?? 0, ms(rec.moshi[id]?.lastAt));
  // 1) 思い出し：復習の日が来たつまずき → 忘れかけた単元 → まちがいノート
  if (tsumazuki.due > 0) {
    const n = Math.min(tsumazuki.due, 10);
    quests.push({ id: "q-zukan", kind: "omoidasu", label: "思い出しクエスト", title: `つまずき図鑑の復習　${n}枚`, note: "忘れかけたころに、もう一度。", subject: null, minutes: Math.max(3, n), href: "/learn/zukan", check: { t: "zukan" } });
  } else {
    const old = ids
      .filter((id) => moshiSet.has(id) && lastTouch(id) > 0 && inRange(id))
      .map((id) => ({ id, days: Math.floor((now - lastTouch(id)) / 86_400_000) }))
      .filter((x) => x.days >= gap)
      .sort((a, b) => a.days - b.days)[0];
    if (old) quests.push({ id: `q-omoidasu-${old.id}`, kind: "omoidasu", label: "思い出しクエスト", title: `「${name(old.id)}」の単元模試`, note: `${old.days}日前に学んだ単元。忘れかけたころに、もう一度。`, subject: subjectOf(old.id), minutes: 10, href: `/learn/moshi/${old.id}`, check: { t: "moshi", unit: old.id } });
    else if (mistakes.n > 0) quests.push({ id: "q-note", kind: "omoidasu", label: "思い出しクエスト", title: `まちがいノートの解き直し　${Math.min(mistakes.n, 5)}問`, note: "まちがえた問題を、もう一度。", subject: null, minutes: 5, href: "/learn/note", check: { t: "manual" } });
  }
  // 2) あたらしい単元：範囲（なければ学年）の、まだの単元。多めにする教科から
  const todo = ids.filter((id) => stateById.get(id) === "todo" && inRange(id));
  const fresh = todo.find((id) => subjectOf(id) === focusSubject) ?? todo[0] ?? ids.find((id) => stateById.get(id) === "todo");
  if (fresh) quests.push({ id: `q-new-${fresh}`, kind: "atarashii", label: "あたらしい単元", title: `「${name(fresh)}」`, note: "図解の授業を読む。", subject: subjectOf(fresh), minutes: 15, href: `/learn/lecture/${fresh}`, check: { t: "read", unit: fresh } });
  // 3) ぬりかえ：学習中で、単元模試がまだ8割にとどいていない単元（範囲の中から、点の低い順）
  const weak = ids
    .filter((id) => moshiSet.has(id) && stateById.get(id) === "doing" && inRange(id) && !quests.some((q) => q.id.endsWith(id)))
    .sort((a, b) => (rec.moshi[a]?.lastPct ?? -1) - (rec.moshi[b]?.lastPct ?? -1))[0];
  if (weak) {
    const m = rec.moshi[weak];
    quests.push({ id: `q-nurikae-${weak}`, kind: "mazeru", label: m ? "ぬりかえに挑戦" : "たしかめ", title: `「${name(weak)}」の単元模試`, note: m ? `前は${m.lastPct}%。8割で「習得」に変わる。` : "授業を読んだ単元。8割で「習得」に変わる。", subject: subjectOf(weak), minutes: 10, href: `/learn/moshi/${weak}`, check: { t: "moshi", unit: weak } });
  }
  // 4) 教える（週に1度）：習得した単元を、ハルに教える。この7日に教えていなければ出す
  const taughtLately = oshieru.log.some((l) => now - l.at < 7 * 86_400_000);
  const teach = taughtLately ? undefined : ids.filter((id) => oshieruSet.has(id) && stateById.get(id) !== "todo" && !oshieru.mastered.includes(id)).sort((a, b) => lastTouch(b) - lastTouch(a))[0];
  if (teach) quests.push({ id: `q-oshieru-${teach}`, kind: "oshieru", label: "教えるクエスト（週に1度）", title: `「${name(teach)}」を、ハルに教える`, note: "説明できたら、わかっている。", subject: subjectOf(teach), minutes: 10, href: `/learn/oshieru/${teach}`, check: { t: "oshieru", unit: teach } });

  // テストの前の3日（しあげ）：あたらしい単元と「教える」は出さず、定期テスト型の模試（/learn/exam/teiki。範囲の単元をえらんで作る）をいちばん上に出す
  if (goal.teiki && teikiLeft !== null && teikiLeft >= 0 && teikiLeft <= 3) {
    for (let i = quests.length - 1; i >= 0; i--) if (quests[i].kind === "atarashii" || quests[i].kind === "oshieru") quests.splice(i, 1);
    quests.unshift({ id: "q-teiki", kind: "mazeru", label: "しあげ", title: `定期テスト型の模試${focusSubject ? `（${focusSubject}）` : ""}`, note: "範囲の単元をえらんで、テストの形で解く。", subject: focusSubject, minutes: 20, href: "/learn/exam/teiki", check: { t: "teiki" } });
  }

  // ---- 今週のまとめ
  const inWeek = (at: number) => {
    const k = jstDateKey(at);
    return k >= monday && k <= today;
  };
  const readWeek = Object.entries(rec.read)
    .filter(([, at]) => inWeek(at))
    .sort((a, b) => a[1] - b[1])
    .map(([id]) => name(id));
  const focusOf = (keys: string[]) => keys.reduce((a, k) => a + (focus.days[k] ?? 0), 0);
  const weekKeys = Array.from({ length: todayDow + 1 }, (_, i) => addDays(monday, i));

  return {
    today,
    grade,
    subjects,
    done,
    total,
    level: levelOf(done),
    week,
    todayDow,
    learnedDays: amount.size,
    heat,
    powers,
    attempts,
    counts,
    trend,
    prefs,
    tsumazuki,
    mistakes: mistakes.n,
    titles,
    title,
    quests,
    goal: {
      teikiName: goal.teiki?.name ?? null,
      teikiLeft,
      examLeft,
      shown,
      left,
      name: shown === "teiki" ? (goal.teiki?.name ?? null) : shown === "exam" ? "入試" : null,
      rows,
      stage: teikiLeft === null ? null : teikiStage(teikiLeft),
      focus: focusRow && gapOf(focusRow) > 0 ? focusRow.subject : null,
      gap,
    },
    focus: { today: focus.days[today] ?? 0, week: focusOf(weekKeys), total: Object.values(focus.days).reduce((a, b) => a + b, 0) },
    report: { from: monday, to: today, days: week.filter(Boolean).length, minutes: focusOf(weekKeys), read: readWeek.slice(0, 5), readN: readWeek.length, tests: attempts.filter((a) => inWeek(a.at)).length },
    taught: oshieru.mastered.length,
  };
}

/** クエストが、記録から「きょう済んだ」と分かるか（manual は、いつも false） */
export function questDone(q: RoomQuest, input: Pick<RoomInput, "raw" | "now">): boolean {
  const today = jstDateKey(input.now);
  const on = (at: number) => at > 0 && jstDateKey(at) === today;
  if (q.check.t === "read") return on(parseRead(input.raw.read)[q.check.unit] ?? 0);
  if (q.check.t === "moshi") return on(ms(parseMoshi(input.raw.moshi)[q.check.unit]?.lastAt));
  if (q.check.t === "zukan") return parseZukan(input.raw.zukan).logs.some((l) => on(l.at));
  if (q.check.t === "teiki") return parseExam(input.raw.exam).some((a) => a.mode === "teiki" && on(ms(a.at)));
  if (q.check.t === "oshieru") {
    const unit = q.check.unit;
    return parseOshieru(input.raw.oshieru).log.some((l) => l.unit === unit && on(l.at));
  }
  return false;
}

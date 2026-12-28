import { castCredit, choiceOrder, jugyoAudio } from "@/lib/jugyo/audio";
import { getLesson, hasJugyo, jugyoHref, UNITS as JUGYO_UNITS } from "@/lib/jugyo";
import type { Look, TalkScene } from "@/lib/jugyo/types";
import { LECTURES, getLecture, lectureHref, lectureUnitInfo } from "@/lib/lecture";
import type { Figure } from "@/lib/lecture/types";
import { hasUnitMoshi, unitMoshiHref } from "@/lib/moshi/unit";
import { oshieruHref } from "@/lib/oshieru";
import { teachPickOf } from "@/lib/oshieru/pick";
import { needsOf, SAKANOBORI_HOME } from "@/lib/sakanobori";
import { subjectColor } from "@/lib/sphere";
import { hasTsukkomi, tsukkomiHref } from "@/lib/tsukkomi";
import { PICKER_GRADES, pickerData } from "./picker";

// アオハルラーンの表紙の新しい形「開いている本棚」（2026-12-28 じゅんさんの依頼：/learn の UI/UX の見直し）のデータ。
// 確認用：/learn/v2。OK が出たら、lib/toc/flags.ts の TOC_LIVE.learnTop で /learn を切りかえる。
//
// 考え方：「これまでお金を払って使っていたような学びが、はじめから全部ひらいている」ことを、言葉ではなく、形で見せる。
//   1. 本棚：全単元を1冊ずつの背表紙にして、学年ごとの棚にならべる。棚そのものが、学年をえらぶボタン。鍵の絵は、どこにも無い（無いものは描かない）。
//   2. 1冊ひらいてみる：本物の図・本物の声・本物の問題・本物の「さかのぼる道」を、このページの上で動かす。
//   3. ほかの棚：模試・プリント・大人の読みもの などを、本の表紙としてならべる（説明の文は書かない）。
// 数字と中身は、すべて教材のデータから引く（つくらない）。サーバーだけで読む（教材の全文を、画面に送らない）。

export interface TopUnit {
  id: string;
  name: string;
}
export interface TopGroup {
  title: string;
  units: TopUnit[];
}
export interface TopSubject {
  name: string;
  color: string;
  n: number;
  groups: TopGroup[];
}
export interface TopShelf {
  grade: string;
  n: number;
  subjects: TopSubject[];
  /** きょうの1冊（日付で変わる。授業の声と単元模試がそろっている単元から） */
  today: (TopUnit & { subject: string }) | null;
}

/** 教科の色（学びの地図・球体と同じ。美術だけ、ここで足す） */
export const topColor = (subject: string) => (/美術/.test(subject) ? "#B83280" : subjectColor(subject));

const dayNo = (now: number) => Math.floor((now + 9 * 3_600_000) / 86_400_000);

/** 学年ごとの棚（10段）。now は、きょうの1冊を決めるための時刻 */
export function topShelves(now: number = Date.now()): TopShelf[] {
  const all = pickerData();
  const d = dayNo(now);
  return PICKER_GRADES.map((grade, gi) => {
    const subjects: TopSubject[] = [];
    for (const e of all.filter((x) => x.grade === grade)) {
      let s = subjects.find((x) => x.name === e.subject);
      if (!s) subjects.push((s = { name: e.subject, color: topColor(e.subject), n: 0, groups: [] }));
      s.groups.push({ title: e.group, units: e.units });
      s.n += e.units.length;
    }
    const pool = subjects.flatMap((s) => s.groups.flatMap((g) => g.units.map((u) => ({ ...u, subject: s.name })))).filter((u) => hasJugyo(u.id) && hasUnitMoshi(u.id));
    return { grade, n: subjects.reduce((a, s) => a + s.n, 0), subjects, today: pool.length ? pool[((d + gi * 31) * 7919) % pool.length] : null };
  });
}

/** 蔵書の数（ちがう学年にまたがる単元も、1つと数える） */
export const topCounts = () => ({
  units: LECTURES.length,
  voice: JUGYO_UNITS.length,
  moshi: LECTURES.filter((l) => hasUnitMoshi(l.unit)).length,
  recite: LECTURES.reduce((n, l) => n + l.sections.reduce((m, s) => m + (s.recite?.length ?? 0), 0), 0),
});

// ---------- 1冊ひらいてみる（本物の教材から） ----------

export interface TopLine {
  name: string;
  look: Look;
  text: string;
  src: string;
}
export interface TopStep {
  unit: string;
  name: string;
  /** 小5・中2・高校 */
  grade: string;
  why: string;
}
export interface TopBook {
  level: "sho" | "chu" | "ko";
  levelName: string;
  unit: string;
  name: string;
  grade: string;
  subject: string;
  color: string;
  figure: Figure;
  figureNo: number;
  lines: TopLine[];
  credit: string;
  question: { q: string; choices: string[]; answer: string; why: string };
  /** さかのぼる道：この単元から、前の学年へ1段ずつ（はじめの1つは、この単元） */
  path: TopStep[];
  teach: string;
  href: string;
  parts: { label: string; href: string }[];
}

/** 見本の3冊（小・中・高）。どれも、図・声・問題・さかのぼる道がそろっている単元。scenes は、声で聞かせるせりふの場所（台本の何番目か） */
const BOOKS: { level: TopBook["level"]; levelName: string; unit: string; cast: string; section: number; talk: number; lines: number; pause: string }[] = [
  { level: "sho", levelName: "小学校", unit: "e-math-5-wariai", cast: "e-pop", section: 0, talk: 2, lines: 4, pause: "mistake:2" },
  { level: "chu", levelName: "中学校", unit: "j-math-2-ichiji-kansu", cast: "j-kisaku", section: 0, talk: 0, lines: 5, pause: "check:2" },
  { level: "ko", levelName: "高校", unit: "h-math-1-nijikansu", cast: "h-kyoju", section: 1, talk: 0, lines: 3, pause: "mistake:0" },
];

/** 単元IDの学年（小1〜中3・高校） */
export function gradeOfUnit(id: string): string {
  const m = /^(e|j|h)-[a-z]+-(\d)/.exec(id);
  if (!m) return id.startsWith("h-") ? "高校" : "";
  return m[1] === "e" ? `小${m[2]}` : m[1] === "j" ? `中${m[2]}` : "高校";
}
const order = (g: string) => PICKER_GRADES.indexOf(g);

/** この単元から、前の学年の単元へ1段ずつ下りる道（いちばん近い前提をたどる。学年が下がるものだけ） */
export function downPath(unit: string, max = 5): TopStep[] {
  const nm = (u: string) => (lectureUnitInfo(u)?.name ?? u).replace(/《[^》]*》/g, "");
  const out: TopStep[] = [{ unit, name: nm(unit), grade: gradeOfUnit(unit), why: "" }];
  while (out.length < max) {
    const cur = out[out.length - 1];
    const next = needsOf(cur.unit).find((n) => order(gradeOfUnit(n.unit)) >= 0 && order(gradeOfUnit(n.unit)) < order(cur.grade));
    if (!next) break;
    out.push({ unit: next.unit, name: nm(next.unit), grade: gradeOfUnit(next.unit), why: next.why });
  }
  return out;
}

export function topBooks(): TopBook[] {
  return BOOKS.flatMap((b) => {
    const lec = getLecture(b.unit);
    const info = lectureUnitInfo(b.unit);
    const lesson = getLesson(b.unit, b.cast);
    const fig = lec?.sections[b.section]?.figure;
    const pause = lesson?.scenes.find((s) => s.kind === "pause" && s.source === b.pause);
    if (!lec || !info || !lesson || !fig || !pause || pause.kind !== "pause" || !pause.choices) return [];
    const talks = lesson.scenes.filter((s): s is TalkScene => s.kind === "talk").slice(b.talk, b.talk + b.lines);
    const seito = lesson.cast.members.seito.name;
    return [
      {
        level: b.level,
        levelName: b.levelName,
        unit: b.unit,
        name: info.name.replace(/《[^》]*》/g, ""),
        grade: gradeOfUnit(b.unit),
        subject: info.subject,
        color: topColor(info.subject),
        figure: fig,
        figureNo: lec.sections.slice(0, b.section + 1).filter((s) => s.figure).length,
        lines: talks.map((t) => {
          const m = lesson.cast.members[t.who];
          return { name: m.name, look: m.look, text: t.text, src: jugyoAudio(t, lesson.cast).src };
        }),
        credit: castCredit(lesson.cast),
        question: { q: pause.question.replace(/\{seito\}/g, seito), choices: choiceOrder(pause.choices, pause.question), answer: pause.answer, why: pause.why },
        path: downPath(b.unit),
        teach: (teachPickOf(b.unit)?.opener ?? "").replace(/《[^》]*》/g, ""),
        href: lectureHref(b.unit),
        parts: [
          { label: "図解の授業", href: lectureHref(b.unit) },
          { label: "声の授業", href: jugyoHref(b.unit) },
          ...(hasTsukkomi(b.unit) ? [{ label: "ツッコミ道場", href: tsukkomiHref(b.unit) }] : []),
          { label: "単元模試", href: unitMoshiHref(b.unit) },
          { label: "さかのぼり", href: `${SAKANOBORI_HOME}?u=${encodeURIComponent(b.unit)}` },
          { label: "AIの生徒に教える", href: oshieruHref(b.unit) },
          { label: "穴うめプリント", href: `/learn/worksheet/${b.unit}` },
        ],
      },
    ];
  });
}

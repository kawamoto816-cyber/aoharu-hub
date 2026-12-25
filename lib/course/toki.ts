import { interleave } from "./haru";

// アオハル冬期講習（2026-12-24 じゅんさんのOK「今夜の6つを作る」）。/learn/toki-koshu。
// 塾の冬期講習の型（募集要項・時間割・出席・修了証）を借りて、中身は無料の教材（図解の授業・プリント・確認の問い・えらんで教える）で組む。
// 決まり：
//   ・講習で必ず使うものは、無料・登録なしで使えるものだけ。AIを呼ぶ機能は必須にしない。
//   ・先生のライブの授業ではない、と必ず書く。成績や合格の約束はしない。生徒の画面に有料の案内は出さない。
//   ・時間割・スタンプはこの端末だけに保存する。名前・学校は聞かない（修了証の名前は、印刷して手で書く）。

export const TOKI_NAME = "アオハル冬期講習";
export const TOKI_HOME = "/learn/toki-koshu";
export const tokiHref = (key: string) => `${TOKI_HOME}/${key}`;
export const tokiTestHref = (key: string, t: 1 | 2) => `${TOKI_HOME}/${key}/test?t=${t}`;
/** わたしの時間割（いまの学習計画メーカーと同じページ） */
export const TOKI_PLAN = "/learn/fuyu";
export const TOKI_DAYS = 14;
/** ページの上の案内を出す最後の日（この日のあとは自動で消える。講習のページそのものは残る） */
export const TOKI_BAND_UNTIL = "2027-01-07";
/** 学年末テスト対策の案内を、冬期講習の案内のかわりに出す期間（2026-12-25 作成。出すのは GAKUNENMATSU_PUBLIC が true のときだけ） */
export const MATSU_BAND_FROM = "2027-01-08";
export const MATSU_BAND_UNTIL = "2027-02-28";

export interface TokiUnit {
  id: string;
  name: string;
  kyoka: string;
  /** 「えらんで教える」が無い単元 */
  noTeach?: boolean;
}

/** unit＝授業（読む→3問）／ sheet＝プリント／ teach＝ハルに教える／ test＝たしかめテスト */
export interface TokiStep {
  id: string;
  kind: "unit" | "sheet" | "teach" | "test";
  unit?: string;
  name: string;
  kyoka?: string;
  /** たしかめテストの番号（1＝前半、2＝まとめ） */
  t?: 1 | 2;
}
export interface TokiDay {
  day: number;
  date: string;
  steps: TokiStep[];
}

const DAY = 86_400_000;
const addDays = (d: string, n: number) => new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) + n * DAY).toISOString().slice(0, 10);

/**
 * 14日の時間割。6日学ぶ → たしかめ → 6日学ぶ → まとめのたしかめ＋教える日。
 * 単元が12より少ないときは、1つの単元を「授業 → プリント → 教える」と2〜3日に分ける。
 * first＝単元ページから始めたときの、1日目にする単元。
 * len=3 は「残り3日コース」：2日学ぶ → まとめのたしかめ＋教える日。
 * len=4〜13 は、テストの日から逆算した時間割（学年末テスト対策）：最後の日はまとめのたしかめ。8日以上なら、まん中にもたしかめを入れる。
 */
export function tokiPlan(units: TokiUnit[], start: string, len: number = TOKI_DAYS, first?: string): TokiDay[] {
  if (!units.length || !/^\d{4}-\d{2}-\d{2}$/.test(start)) return [];
  const order = interleave(units) as TokiUnit[];
  // first：単元ページから始めた時間割。その単元を1日目の最初にする
  const k = first ? order.findIndex((u) => u.id === first) : -1;
  if (k > 0) order.unshift(...order.splice(k, 1));
  const n = order.length;
  const step = (kind: "unit" | "sheet" | "teach", u: TokiUnit, p: string): TokiStep => ({ id: `${p}:${u.id}`, kind, unit: u.id, name: u.name, kyoka: u.kyoka });
  if (len === 3) {
    const half = Math.ceil(n / 2);
    const t = [...order].reverse().find((u) => !u.noTeach);
    return [order.slice(0, half).map((u) => step("unit", u, "u")), order.slice(half).map((u) => step("unit", u, "u")), [{ id: "t:2", kind: "test" as const, name: "まとめのたしかめテスト", t: 2 as const }, ...(t ? [step("teach", t, "f")] : [])]]
      .filter((s) => s.length)
      .map((steps, i) => ({ day: i + 1, date: addDays(start, i), steps }));
  }
  if (len > 3 && len < TOKI_DAYS) {
    const mid = len >= 8;
    const L = len - (mid ? 2 : 1);
    const st: TokiStep[][] = [];
    if (n >= L) {
      for (let i = 0, a = 0; i < L; i++) {
        const m = Math.floor(n / L) + (i < n % L ? 1 : 0);
        st.push(order.slice(a, a + m).map((u) => step("unit", u, "u")));
        a += m;
      }
    } else {
      const seen = new Map<string, number>();
      for (let i = 0; i < L; i++) {
        const u = order[Math.floor((i * n) / L)];
        const c = seen.get(u.id) ?? 0;
        seen.set(u.id, c + 1);
        st.push(c === 0 ? [step("unit", u, "u")] : c === 1 ? [step("sheet", u, "w")] : c === 2 && !u.noTeach ? [step("teach", u, "h")] : []);
      }
    }
    const t = [...order].reverse().find((u) => !u.noTeach);
    const half = Math.ceil(L / 2);
    return [
      ...st.slice(0, half),
      ...(mid ? [[{ id: "t:1", kind: "test" as const, name: "前半のたしかめテスト", t: 1 as const }]] : []),
      ...st.slice(half),
      [{ id: "t:2", kind: "test" as const, name: "まとめのたしかめテスト", t: 2 as const }, ...(t ? [step("teach", t, "f")] : [])],
    ]
      .filter((s) => s.length)
      .map((steps, i) => ({ day: i + 1, date: addDays(start, i), steps }));
  }
  const study: TokiStep[][] = Array.from({ length: 12 }, () => []);
  if (n >= 12) {
    const half = Math.ceil(n / 2);
    [order.slice(0, half), order.slice(half)].forEach((part, w) => {
      let k = 0;
      for (let i = 0; i < 6; i++) {
        const m = Math.floor(part.length / 6) + (i < part.length % 6 ? 1 : 0);
        study[w * 6 + i] = part.slice(k, k + m).map((u) => step("unit", u, "u"));
        k += m;
      }
    });
  } else {
    const seen = new Map<string, number>();
    for (let i = 0; i < 12; i++) {
      const u = order[Math.floor((i * n) / 12)];
      const c = seen.get(u.id) ?? 0;
      seen.set(u.id, c + 1);
      if (c === 0) study[i] = [step("unit", u, "u")];
      else if (c === 1) study[i] = [step("sheet", u, "w")];
      else if (c === 2 && !u.noTeach) study[i] = [step("teach", u, "h")];
    }
  }
  const last = [...order].reverse().find((u) => !u.noTeach);
  const days: TokiStep[][] = [
    ...study.slice(0, 6),
    [{ id: "t:1", kind: "test", name: "前半のたしかめテスト", t: 1 }],
    ...study.slice(6),
    [{ id: "t:2", kind: "test", name: "まとめのたしかめテスト", t: 2 }, ...(last ? [step("teach", last, "f")] : [])],
  ];
  return days.filter((s) => s.length).map((steps, i) => ({ day: i + 1, date: addDays(start, i), steps }));
}

/** テストの日までの日数（きょうをふくみ、テストの当日はふくまない） */
export const daysUntil = (today: string, exam: string) => Math.round((Date.parse(`${exam}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / DAY);
/** テストの日から逆算した、時間割の日数。3日より短いときは null（時間割にしない）。14日より長いときは14日 */
export const examLen = (left: number): number | null => (left < 3 ? null : Math.min(TOKI_DAYS, left));
/** その日数の時間割で、1日に学ぶ単元の数のいちばん多い日 */
export const unitsPerDay = (units: number, len: number) => Math.ceil(units / (len >= TOKI_DAYS ? 12 : len === 3 ? 2 : len - (len >= 8 ? 2 : 1)));

/** 1回おすだけで始められるコース */
export interface TokiCourse {
  key: string;
  name: string;
  /** 学習計画メーカーの学年（e5・j2・h） */
  grade: string;
  sets: string[];
  from: Record<string, number>;
  upto: Record<string, number>;
  /** 使う単元の数 */
  units: number;
  /** 1日のコマ数の目安（例：1〜2） */
  perDay: string;
  /** 時間割（単元idの順。保存用） */
  days: string[][];
  /** 3＝残り3日コース。ふつうは書かない（14日） */
  len?: 3;
  /** matsu＝学年末テスト対策のコース */
  kind?: "matsu";
}

// ---- 修了証（中身はリンクの中だけ。サーバーには保存しない） ----
export interface TokiCert {
  grade: string;
  sets: string[];
  units: number;
  start: string;
  end: string;
}
const ymd = (d: string) => d.replace(/-/g, "");
const dash = (s: string) => `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6)}`;
export const encodeCert = (c: TokiCert) => `1_${c.grade}_${c.sets.join(".")}_${c.units}_${ymd(c.start)}_${ymd(c.end)}`;
export function decodeCert(code: string): TokiCert | null {
  const m = /^1_([ejh][1-6]?)_([a-z0-9.-]{1,300})_(\d{1,3})_(20\d{6})_(20\d{6})$/.exec(code);
  if (!m) return null;
  const start = dash(m[4]);
  const end = dash(m[5]);
  const real = (d: string) => !Number.isNaN(Date.parse(`${d}T00:00:00Z`)) && new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10) === d;
  if (!real(start) || !real(end) || end < start) return null;
  return { grade: m[1], sets: m[2].split("."), units: +m[3], start, end };
}
export const certHref = (c: TokiCert) => `${TOKI_HOME}/shuryo/${encodeCert(c)}`;

/** 先生・塾向けの冬休みの宿題セット */
export const shukudaiHref = (key: string) => `${TOKI_HOME}/${key}/shukudai`;

import { GAKUNEN_GRADES, type GakunenGrade } from "@/lib/gakunen";
import { getLecture } from "@/lib/lecture";

// 日めくりカウントダウンメーカー（2026-12-20 第5便 K4）。/learn/himekuri。
// 入試や卒業の日まで「あと何日」を、1日1枚の日めくりにして印刷する。1日1問は、えらんだ学年の単元の確認の問い（新しい問題は作らない）。
// 祝日は、内閣府「国民の祝日について」（https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html）で 2026-12-20 に確かめた分だけ。

export interface HimekuriEvent {
  key: string;
  /** カードの上に出す文（例：卒業まで） */
  label: string;
  /** その日のカードに出す文（例：卒業の日） */
  day0: string;
}
export const HIMEKURI_EVENTS: HimekuriEvent[] = [
  { key: "sotsugyo", label: "卒業まで", day0: "卒業の日" },
  { key: "nyushi", label: "入試まで", day0: "入試の日" },
  { key: "kyotsu", label: "共通テストまで", day0: "共通テストの日" },
  { key: "gakunenmatsu", label: "学年末テストまで", day0: "テストの日" },
  { key: "shuryo", label: "修了式まで", day0: "修了式の日" },
  { key: "custom", label: "", day0: "いよいよ当日" },
];

/** 国民の祝日・休日（YYYY-MM-DD）。内閣府の表にある 2026年11月〜2027年5月の分 */
export const HIMEKURI_HOLIDAYS: Record<string, string> = {
  "2026-11-03": "文化の日",
  "2026-11-23": "勤労感謝の日",
  "2027-01-01": "元日",
  "2027-01-11": "成人の日",
  "2027-02-11": "建国記念の日",
  "2027-02-23": "天皇誕生日",
  "2027-03-21": "春分の日",
  "2027-03-22": "休日",
  "2027-04-29": "昭和の日",
  "2027-05-03": "憲法記念日",
  "2027-05-04": "みどりの日",
  "2027-05-05": "こどもの日",
};
/** 祝日が入っている最後の日（これより先の祝日は入っていない） */
export const HIMEKURI_HOLIDAYS_UNTIL = "2027-05-31";

export interface HimekuriQ {
  unit: string;
  /** 教科と単元（例：小6理科・てこのはたらき）。ルビの記法つき */
  from: string;
  q: string;
  a: string;
}

const RUBY = /《[^》]*》/g;
const len = (s: string) => [...s.replace(RUBY, "").replace(/\{\{|\}\}/g, "")].length;
/** カードに入る長さの問いだけ使う */
export const HIMEKURI_Q_MAX = 56;
export const HIMEKURI_A_MAX = 28;
/** 1学年あたりの問いの数（100日ぶん＋予備） */
export const HIMEKURI_PER_GRADE = 110;

/**
 * その学年の「1日1問」。教科（セット）を順番に回しながら、単元を前から拾う。1まわり目は各単元の1問目、足りなければ2問目・3問目。
 * 毎回同じ並びになる（乱数は使わない）。
 */
export function himekuriQuestions(g: GakunenGrade, max: number = HIMEKURI_PER_GRADE): HimekuriQ[] {
  const out: HimekuriQ[] = [];
  for (let ci = 0; ci < 3 && out.length < max; ci++) {
    // セットごとの列を作って、1つずつ交互に取る
    const lines = g.sets.map((set) =>
      set.units
        .map((u) => {
          const lec = getLecture(u.id);
          const c = lec?.check[ci];
          if (!lec || !c || len(c.q) > HIMEKURI_Q_MAX || len(c.a) > HIMEKURI_A_MAX) return null;
          return { unit: u.id, from: `${set.nameRuby ?? set.name}・${lec.nameRuby ?? u.name}`, q: c.q, a: c.a } satisfies HimekuriQ;
        })
        .filter((x): x is HimekuriQ => x !== null),
    );
    const longest = Math.max(0, ...lines.map((l) => l.length));
    for (let i = 0; i < longest && out.length < max; i++) for (const l of lines) if (l[i] && out.length < max) out.push(l[i]);
  }
  return out;
}

export const HIMEKURI_GRADES = GAKUNEN_GRADES;

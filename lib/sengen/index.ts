// 年始の宣言カード（2026-12-19 流入づくり 第2便 G7）。/learn/sengen。
// 学び方の最初の一歩「宣言」を、2027年の目標としてカードにし、家の人に送れるようにする。
// 名前や自由な文は入れない。4つをえらぶだけ。えらんだ番号はリンクの中にだけ入り、サーバーには保存しない。
export const SENGEN_YEAR = 2027;

export const SENGEN_LEVELS = ["小学生", "中学生", "高校生"] as const;
export const SENGEN_GOALS = [
  { label: "毎日の学習をつづける", card: "毎日の学習をつづける" },
  { label: "定期テストにそなえる", card: "定期テストにそなえる" },
  { label: "受験にそなえる", card: "受験にそなえる" },
  { label: "苦手な単元をなくす", card: "苦手な単元をなくす" },
  { label: "検定（漢検・英検・数検）にそなえる", card: "検定にそなえる" },
] as const;
export const SENGEN_SUBJECTS = ["国語", "算数・数学", "英語", "理科", "社会", "5教科ぜんぶ"] as const;
export const SENGEN_PACES = ["毎日1単元", "週に3日", "週末にまとめて"] as const;

export interface Sengen {
  level: number;
  goal: number;
  subject: number;
  pace: number;
}

/** リンクに入れる形（例：1-1-0-2-0）。先頭の 1 は形の版 */
export const encodeSengen = (s: Sengen) => `1-${s.level}-${s.goal}-${s.subject}-${s.pace}`;

export function decodeSengen(code: string): Sengen | null {
  const m = /^1-(\d)-(\d)-(\d)-(\d)$/.exec(code);
  if (!m) return null;
  const [level, goal, subject, pace] = m.slice(1).map(Number);
  if (level >= SENGEN_LEVELS.length || goal >= SENGEN_GOALS.length || subject >= SENGEN_SUBJECTS.length || pace >= SENGEN_PACES.length) return null;
  return { level, goal, subject, pace };
}

/** カードの文（えらんだ言葉をつなぐだけ） */
export const sengenText = (s: Sengen) => `${SENGEN_YEAR}年、わたしは「${SENGEN_GOALS[s.goal].card}」ために、${SENGEN_SUBJECTS[s.subject]}を、${SENGEN_PACES[s.pace]}のペースで学びます。`;
export const sengenHref = (s: Sengen) => `/learn/sengen/c/${encodeSengen(s)}`;

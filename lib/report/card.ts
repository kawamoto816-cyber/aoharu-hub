// 成果カード（2026-12-16 戦略キュー S20）。
// 単元ページで学んだ「きょうの成果」を、家の人に見せるための1枚のページにする。/report/<data>。
// 中身はリンクの中（data）にだけ入れる。サーバーには保存しない。名前・学校・メールなどの個人の情報は入れない。
//   入れるもの：日付、単元id、ためす（読む前・読んだあと）のできた数と問いの数、ハルに教えた結果
// data の形（これを base64url にしたもの）：
//   1|20261216|<単元id>:<読む前>:<読んだあと>:<問いの数>:<教える>|<単元id>:…
//     読む前・読んだあと … できた数。していなければ「-」
//     教える … 2文字（教え方 1/0、言い直しを見ぬく 1/0）。していなければ「-」
// だれでも作れるリンクなので、成績の証明にはならない（本人が送る、学習の記録）。

export const REPORT_HOME = "/report";
/** 1枚に入れる単元の数（多い日は、新しいものから） */
export const REPORT_MAX_UNITS = 6;

export interface ReportItem {
  unit: string;
  /** 読む前の「ためす」でできた数（していなければ null） */
  pre: number | null;
  /** 読んだあとの「もう一度ためす」でできた数（していなければ null） */
  post: number | null;
  /** 問いの数 */
  total: number;
  /** ハルに教えた結果（していなければ null） */
  teach: { pick: boolean; judge: boolean } | null;
}

export interface ReportCard {
  /** YYYY-MM-DD（日本時間） */
  date: string;
  items: ReportItem[];
}

const UNIT = /^[a-z0-9]+(?:-[a-z0-9]+)+$/;

/** 日本時間のきょう（YYYY-MM-DD） */
export const todayJst = (now: number = Date.now()) => new Date(now + 9 * 3_600_000).toISOString().slice(0, 10);

/** 時刻 (ms) が、日本時間のその日かどうか */
export const isOnJstDay = (at: number | undefined, day: string) => at !== undefined && todayJst(at) === day;

function toBase64Url(s: string): string {
  // 中身は半角の英数字と記号だけなので、btoa でそのまま変えられる（ブラウザでもサーバーでも使える）
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(s: string): string | null {
  if (!/^[A-Za-z0-9_-]+$/.test(s)) return null;
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4);
  try {
    return atob(b64);
  } catch {
    return null;
  }
}

/** カードをリンクの中に入れる形にする（半角の英数字と記号だけ） */
export function encodeReport(card: ReportCard): string {
  const items = card.items.slice(0, REPORT_MAX_UNITS).map((it) => {
    const n = (v: number | null) => (v === null ? "-" : String(v));
    const t = it.teach ? `${it.teach.pick ? 1 : 0}${it.teach.judge ? 1 : 0}` : "-";
    return `${it.unit}:${n(it.pre)}:${n(it.post)}:${it.total}:${t}`;
  });
  return toBase64Url(["1", card.date.replace(/-/g, ""), ...items].join("|"));
}

/** リンクの中の形からカードにもどす。形がちがうもの・ありえない数は null（ページは「開けません」にする） */
export function decodeReport(data: string): ReportCard | null {
  if (data.length > 1200) return null;
  const raw = fromBase64Url(data);
  if (!raw) return null;
  const [ver, ymd, ...rest] = raw.split("|");
  if (ver !== "1" || !/^20\d{6}$/.test(ymd ?? "") || rest.length === 0 || rest.length > REPORT_MAX_UNITS) return null;
  const date = `${ymd.slice(0, 4)}-${ymd.slice(4, 6)}-${ymd.slice(6, 8)}`;
  if (Number.isNaN(Date.parse(date))) return null;
  const items: ReportItem[] = [];
  const seen = new Set<string>();
  for (const part of rest) {
    const f = part.split(":");
    if (f.length !== 5) return null;
    const [unit, p, q, n, t] = f;
    if (!UNIT.test(unit) || seen.has(unit)) return null;
    seen.add(unit);
    const total = Number(n);
    if (!/^\d$/.test(n) || total < 1 || total > 6) return null;
    const num = (v: string): number | null | undefined => (v === "-" ? null : /^\d$/.test(v) && Number(v) <= total ? Number(v) : undefined);
    const pre = num(p);
    const post = num(q);
    if (pre === undefined || post === undefined) return null;
    if (t !== "-" && !/^[01]{2}$/.test(t)) return null;
    const teach = t === "-" ? null : { pick: t[0] === "1", judge: t[1] === "1" };
    if (pre === null && post === null && teach === null) return null;
    items.push({ unit, pre, post, total, teach });
  }
  return { date, items };
}

export const reportHref = (card: ReportCard) => `${REPORT_HOME}/${encodeReport(card)}`;

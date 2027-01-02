import { LECTURES, lectureUnitInfo } from "@/lib/lecture";
import { pointsOf } from "@/lib/lecture/points";
import { plain } from "@/components/lecture/Rich";
import { TANGEN_ORDER } from "./tangen-order";

// 「1投稿＝1単元」（2027-01-01 じゅんさんの指示）。
//   SNS を見るだけで勉強の助けになる投稿にする。1つの投稿に1つの単元。アプリの画面（図解・要点・まず1問・よくあるまちがい・答え）を画像にして出す。
//   画像は GitHub Actions（.github/workflows/sns-tangen.yml → scripts/sns-tangen/run.sh）が本番のページを撮って作り、
//   Supabase Storage（shorts/tangen/<単元id>/）に置く。投稿は /internal/social/tangen（Vercel Cron）が公式 API で出す。
// このファイルは、文と順番と「いま何本出すか」の計算だけ（DB や外の API は lib/social/tangen-run.ts）。
//
// 文の決まり：単元の中身（単元名・ひとこと・要点・問い）は、アプリの文をそのまま使う（書きかえない）。
//   こちらが足すのは、学年教科のふだ・案内の1文・ハッシュタグだけ。値段は書かない。「無料」には「一部の機能は有料」を添える。
//   X は、リンクを入れない（公式 API は、リンク入りの投稿の単価が高い。2027-01-01 時点）。
// 2027-01-02 じゅんさん：「同じ内容で投稿できるもので無料のものは、どんどん自動投稿してください」
//   → Threads・Facebook ページ・Bluesky を足した（どれも公式 API。投稿に料金は書かれていない。決まりは docs/sns-tangen.md）。
//   この3つは、リンクが押せるので、単元のページへのリンクを1つ入れる。

export type TangenChannel = "x" | "instagram" | "threads" | "facebook" | "bluesky";
/** 出す順（早く終わるものを先に）。X は、ルート（app/internal/social/tangen）で外してある */
export const TANGEN_CHANNELS: readonly TangenChannel[] = ["x", "bluesky", "facebook", "threads", "instagram"];
export const isTangenChannel = (v: unknown): v is TangenChannel => typeof v === "string" && (TANGEN_CHANNELS as readonly string[]).includes(v);
/** 画面に出す名前 */
export const TANGEN_CHANNEL_NAME: Record<TangenChannel, string> = { x: "X", instagram: "Instagram", threads: "Threads", facebook: "Facebook ページ", bluesky: "Bluesky" };
/** どの画像の組を使うか（x＝4枚まで／ig＝6枚まで。どちらも 1080×1350） */
export const TANGEN_MEDIA: Record<TangenChannel, "x" | "ig"> = { x: "x", bluesky: "x", instagram: "ig", threads: "ig", facebook: "ig" };

export interface TangenUnit {
  unit: string;
  name: string;
  level: string;
  subject: string;
  group: string;
  /** 授業のひとこと（レクチャーの title） */
  title: string;
  points: [string, string, string] | null;
  /** まず1問（「ためす」の1問め） */
  q: string;
}

const BY_LECTURE = new Map(LECTURES.map((l) => [l.unit, l]));

export function tangenUnit(unit: string): TangenUnit | null {
  const l = BY_LECTURE.get(unit);
  if (!l) return null;
  const i = lectureUnitInfo(unit);
  const pts = pointsOf(unit);
  return {
    unit,
    name: plain(i?.name ?? unit),
    level: i?.level ?? "",
    subject: i?.subject ?? "",
    group: i?.group ?? "",
    title: plain(l.title),
    points: pts ? [plain(pts[0]), plain(pts[1]), plain(pts[2])] : null,
    q: l.check[0] ? plain(l.check[0].q) : "",
  };
}

// ---- 文（X・Instagram） ----

export const TANGEN_FREE_NOTE = "無料・一部の機能は有料";
export const X_MAX = 280;

/**
 * X の文字数の数え方（twitter-text の設定 v3）：下の範囲の文字は1、それ以外（かな・漢字・全角の記号・絵文字）は2。上限は280。
 * 範囲：U+0000–U+10FF、U+2000–U+200D、U+2010–U+201F、U+2032–U+2037。
 */
export function xLength(s: string): number {
  let n = 0;
  for (const ch of s.normalize("NFC")) {
    const c = ch.codePointAt(0) ?? 0;
    const light = c <= 0x10ff || (c >= 0x2000 && c <= 0x200d) || (c >= 0x2010 && c <= 0x201f) || (c >= 0x2032 && c <= 0x2037);
    n += light ? 1 : 2;
  }
  return n;
}

const first = (g: string) => g.replace(/[　 ].*$/, "");

/** 検索されやすい「学年＋教科」。例：中3英語／小5算数／高校数学／中学歴史 */
export function gradeTag(u: TangenUnit): string {
  const { level: lv, subject: sub, group: g } = u;
  if (lv === "中学校") {
    if (/^中[123]$/.test(g)) return g + sub;
    if (sub === "社会") return "中学" + g.replace("的分野", "");
    return "中学" + sub;
  }
  if (lv === "小学校") {
    if (/^小[1-6]$/.test(g)) return g + sub;
    return "小学" + (g.includes("外国語") ? "英語" : sub);
  }
  if (lv === "高校") {
    if (sub === "数学") return "高校数学";
    if (["理科", "地理歴史", "公民", "国語", "英語", "情報"].includes(sub)) {
      const g2 = first(g);
      if (sub === "英語") return "高校英語";
      if (g.includes("特別授業")) return "高校日本史";
      const short = [...g2].length <= 5;
      if ((sub === "理科" || sub === "地理歴史") && short) return "高校" + g2.replace(/(探究|総合|基礎)$/, "");
      return "高校" + (short ? g2 : sub);
    }
  }
  return lv + sub;
}

/** 単元名をハッシュタグにできる形に（かっこの中は外す。記号は外す。長すぎるときは付けない）。 */
export function nameTag(u: TangenUnit): string {
  const n = u.name
    .replace(/[（(].*?[）)]/g, "")
    .trim()
    .replace(/[\s・,，、。「」『』/／=＝²\-−+＋~〜]/g, "");
  const len = [...n].length;
  return len >= 2 && len <= 12 ? n : "";
}

/** 【中3英語】のような頭のことば。高校は科目名（数学Ⅰ など）を出す。 */
export function tangenLabel(u: TangenUnit): string {
  if (u.level === "高校") {
    const g = first(u.group);
    return ["文法", "技能", "語彙"].includes(g) ? "高校英語 " + g : "高校 " + g;
  }
  return gradeTag(u);
}

const cleanTag = (t: string) => t.replace(/[・（）()「」、。/／ⅠⅡⅢ\s]/g, "");

export function tangenTags(u: TangenUnit, extra: string[] = []): string[] {
  const t = [cleanTag(gradeTag(u))];
  const nt = nameTag(u);
  if (nt && nt !== t[0]) t.push(nt);
  for (const e of extra) if (!t.includes(e)) t.push(e);
  return t;
}

/** 時期のことば：中3は高校入試、高校は大学受験。ほかは付けない。 */
export function seasonTags(u: TangenUnit): string[] {
  if (u.level === "中学校" && u.group === "中3") return ["高校入試"];
  if (u.level === "高校") return ["大学受験"];
  return [];
}

const hash = (tags: string[]) => tags.map((t) => "#" + t).join(" ");

/**
 * X が「リンク・あて先・銘柄」として扱いそうな文字のならびがあるか。
 * あると、リンク入りの投稿として数えられたり、自動の投稿の決まり（あて先つきの自動投稿）にふれたりするので、その文は使わない。
 */
export function xRisky(s: string): string | null {
  if (/https?:\/\//i.test(s)) return "URL";
  if (/(^|[^A-Za-z0-9@.])([A-Za-z0-9-]{1,63}\.)+[A-Za-z]{2,}(?![A-Za-z0-9])/.test(s)) return "ドメインに見える文字";
  if (/[@＠][A-Za-z0-9_]/.test(s)) return "@ のあて先";
  if (/[$＄][A-Za-z]{1,6}(?![A-Za-z])/.test(s)) return "$ の銘柄";
  return null;
}

/** X の文。長いとき・危ない文字があるときは、短い形に落とす（単元の文は書きかえず、入れる行を減らす）。 */
export function captionX(u: TangenUnit): string {
  const head = `【${tangenLabel(u)}】${u.name}`;
  const tags = hash(tangenTags(u));
  const variants: string[][] = [];
  if (u.q) {
    variants.push([head, u.title, `まず1問：${u.q}`, "答えは最後の画像にあります。", tags]);
    variants.push([head, `まず1問：${u.q}`, "答えは最後の画像にあります。", tags]);
  }
  if (u.points) variants.push([head, u.points[0], "図解と、まず1問は画像に。", tags]);
  variants.push([head, "要点・図解・まず1問を、4枚の画像に。", tags]);
  for (const v of variants) {
    const s = v.join("\n");
    // ハッシュタグは最後の行だけ（単元の文の中の # は、意図しないタグになる）
    const body = v.slice(0, -1).join("\n");
    if (xLength(s) <= X_MAX && !xRisky(s) && !/[#＃]/.test(body)) return s;
  }
  return variants[variants.length - 1].join("\n");
}

/** Instagram の文（要点3行＋まず1問＋案内＋タグ。2200字まで。リンクは押せないので書かない）。 */
export function captionInstagram(u: TangenUnit): string {
  const lines = [`【${tangenLabel(u)}】${u.name}`, u.title, ""];
  if (u.points) lines.push("この単元の要点", `1. ${u.points[0]}`, `2. ${u.points[1]}`, `3. ${u.points[2]}`, "");
  if (u.q) lines.push(`まず1問：${u.q}`, "→ 答えは最後の画像にあります。", "");
  lines.push(
    `図解の授業のつづきは、プロフィールのリンクから「アオハルラーン」へ。「${u.name}」でさがせます。登録なしで始められます（${TANGEN_FREE_NOTE}）。`,
    "",
    hash(tangenTags(u, [...seasonTags(u), "アオハルラーン"])),
  );
  return lines.join("\n");
}

// ---- 文（Threads・Facebook ページ・Bluesky）。リンクが押せるので、単元のページへのリンクを1つ入れる ----

const SITE = "https://app.bluespring.co.jp";
/** 単元のページ（どの SNS から来たかが分かるように from を付ける） */
export const tangenUrl = (unit: string, from: string) => `${SITE}/learn/lecture/${unit}?from=${from}`;

/** Threads の文字数の上限（公式の案内は500字。余裕をみる。絵文字は使わない） */
export const THREADS_MAX = 480;
const charLen = (s: string) => [...s.normalize("NFC")].length;

/**
 * Threads の文。ハッシュタグは本文に書かない（Threads は、1つの投稿に話題のふだが1つだけ。ふだは topic_tag で渡す → threadsTopic）。
 * 長いときは、入れる行を減らす（単元の文は書きかえない）。
 */
export function captionThreads(u: TangenUnit): string {
  const head = `【${tangenLabel(u)}】${u.name}`;
  const tail = [`図解の授業のつづきは、ここから。登録なしで始められます（${TANGEN_FREE_NOTE}）。`, tangenUrl(u.unit, "threads")];
  const pts = u.points ? ["この単元の要点", `1. ${u.points[0]}`, `2. ${u.points[1]}`, `3. ${u.points[2]}`, ""] : [];
  const q = u.q ? [`まず1問：${u.q}`, "→ 答えは最後の画像にあります。", ""] : [];
  const variants = [
    [head, u.title, "", ...pts, ...q, ...tail],
    [head, "", ...pts, ...q, ...tail],
    [head, u.title, "", ...q, ...tail],
    [head, "", ...q, ...tail],
    [head, "", ...tail],
  ];
  for (const v of variants) {
    const s = v.join("\n");
    if (charLen(s) <= THREADS_MAX) return s;
  }
  return variants[variants.length - 1].join("\n");
}

/** Threads の話題のふだ（1〜50字。ピリオドと & は使えない）。例：中3英語 */
export function threadsTopic(u: TangenUnit): string {
  const t = cleanTag(gradeTag(u)).replace(/[.&．＆]/g, "");
  const n = charLen(t);
  return n >= 1 && n <= 50 ? t : "";
}

/** Facebook ページの文（要点3行＋まず1問＋リンク＋タグ3つまで）。 */
export function captionFacebook(u: TangenUnit): string {
  const lines = [`【${tangenLabel(u)}】${u.name}`, u.title, ""];
  if (u.points) lines.push("この単元の要点", `1. ${u.points[0]}`, `2. ${u.points[1]}`, `3. ${u.points[2]}`, "");
  if (u.q) lines.push(`まず1問：${u.q}`, "→ 答えは最後の画像にあります。", "");
  lines.push(`図解の授業のつづきは、ここから。登録なしで始められます（${TANGEN_FREE_NOTE}）。`, tangenUrl(u.unit, "facebook"), "", hash(tangenTags(u, ["アオハルラーン"]).slice(0, 3)));
  return lines.join("\n");
}

/** Bluesky の文字数の上限（300字。書記素で数える） */
export const BLUESKY_MAX = 300;
/** 書記素の数（Bluesky の数え方）。数える道具がない環境では、コードポイントの数（多めに出るので安全） */
export function graphemes(s: string): number {
  const Seg = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: "grapheme" }) => { segment(x: string): Iterable<unknown> } }).Segmenter;
  if (!Seg) return charLen(s);
  return [...new Seg("ja", { granularity: "grapheme" }).segment(s.normalize("NFC"))].length;
}

export interface BlueskyPost {
  text: string;
  /** 押せるようにするリンク（文の中に、この文字のとおりに入っている） */
  link: string;
  /** 押せるようにするタグ（# なし。文の中に「#タグ」の形で入っている） */
  tags: string[];
}

/**
 * Bluesky の文。リンクとタグは、文の中の場所を「facet」で知らせると押せるようになる（lib/social/bluesky.ts）。
 * 長いときは、入れる行を減らす（単元の文は書きかえない）。値段も「無料」も書かない。
 */
export function blueskyPost(u: TangenUnit): BlueskyPost {
  const head = `【${tangenLabel(u)}】${u.name}`;
  const link = tangenUrl(u.unit, "bluesky");
  const tags = tangenTags(u).slice(0, 2);
  const tagLine = hash(tags);
  const more = ["図解の授業のつづき（登録なしで始められます）", link];
  const variants: { lines: string[]; tags: string[] }[] = [];
  if (u.q) {
    variants.push({ lines: [head, u.title, `まず1問：${u.q}`, "答えは最後の画像に。", ...more, tagLine], tags });
    variants.push({ lines: [head, `まず1問：${u.q}`, "答えは最後の画像に。", ...more, tagLine], tags });
    variants.push({ lines: [head, `まず1問：${u.q}`, "答えは最後の画像に。", ...more], tags: [] });
  }
  if (u.points) variants.push({ lines: [head, u.points[0], ...more, tagLine], tags });
  variants.push({ lines: [head, "要点・図解・まず1問を、4枚の画像に。", ...more, tagLine], tags });
  variants.push({ lines: [head, ...more], tags: [] });
  for (const v of variants) {
    const text = v.lines.join("\n");
    // タグは最後の行だけ（単元の文の中の # は、意図しないタグになる）
    const body = v.tags.length ? v.lines.slice(0, -1).join("\n") : text;
    if (graphemes(text) <= BLUESKY_MAX && !/[#＃]/.test(body)) return { text, link, tags: v.tags };
  }
  const last = variants[variants.length - 1];
  return { text: last.lines.join("\n"), link, tags: [] };
}
export const captionBluesky = (u: TangenUnit) => blueskyPost(u).text;

export function tangenCaption(channel: TangenChannel, u: TangenUnit): string {
  switch (channel) {
    case "x":
      return captionX(u);
    case "threads":
      return captionThreads(u);
    case "facebook":
      return captionFacebook(u);
    case "bluesky":
      return captionBluesky(u);
    default:
      return captionInstagram(u);
  }
}

/** 画像の代わりの文（Instagram の alt_text）。例：「【中3英語】リスニング：図解（1/6）」 */
export function tangenAlt(u: TangenUnit, step: string, i: number, n: number): string {
  return `【${tangenLabel(u)}】${u.name}：${step}（${i}/${n}）`;
}

// ---- いつ・何本出すか ----

/** 出す時間帯（日本時間）。7:00〜22:40。 */
export const TANGEN_WINDOW = { startMin: 7 * 60, endMin: 22 * 60 + 40 } as const;

/**
 * 1日の本数（じゅんさんの OK 2027-01-01：少なく始めて、1週間ごとに上げる）。
 *   X：12 → 24 → 40（未認証のアカウントは、1日50本まで）
 *   Instagram：4 → 8 → 12（公式 API は、24時間に50本まで。カルーセルは1本と数える）
 *   Threads：8 → 16 → 24（公式 API は、24時間に250本まで。カルーセルは1本と数える。2027-01-02 に公式ページで確かめた）
 *   Facebook ページ：4 → 6 → 8（本数の上限は書かれていない。ひかえめにする）
 *   Bluesky：8 → 16 → 24（自動の投稿は歓迎されている。上限はずっと上）
 * 環境変数（TANGEN_PER_DAY_ENV）を入れると、その数に固定する（0 で止まる）。
 */
export const TANGEN_RAMP: Record<TangenChannel, readonly number[]> = { x: [12, 24, 40], instagram: [4, 8, 12], threads: [8, 16, 24], facebook: [4, 6, 8], bluesky: [8, 16, 24] };
const HARD_MAX: Record<TangenChannel, number> = { x: 40, instagram: 12, threads: 24, facebook: 8, bluesky: 24 };
/** 本数を固定する環境変数の名前（0 で止まる） */
export const TANGEN_PER_DAY_ENV: Record<TangenChannel, string> = {
  x: "TANGEN_X_PER_DAY",
  instagram: "TANGEN_IG_PER_DAY",
  threads: "TANGEN_THREADS_PER_DAY",
  facebook: "TANGEN_FB_PER_DAY",
  bluesky: "TANGEN_BSKY_PER_DAY",
};

export function jstParts(now = new Date()): { date: string; minutes: number } {
  const j = new Date(now.getTime() + 9 * 3600 * 1000);
  return { date: j.toISOString().slice(0, 10), minutes: j.getUTCHours() * 60 + j.getUTCMinutes() };
}

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

/** その日の本数。start＝最初に出した日（日本時間）。まだ出していないときは null（最初の週の数）。 */
export function perDayFor(channel: TangenChannel, start: string | null, today: string, override?: string | null): number {
  if (override !== undefined && override !== null && override.trim() !== "") {
    const n = Number(override);
    if (Number.isFinite(n)) return Math.max(0, Math.min(Math.floor(n), HARD_MAX[channel]));
  }
  const ramp = TANGEN_RAMP[channel];
  const week = start ? Math.max(0, Math.floor(daysBetween(start, today) / 7)) : 0;
  return ramp[Math.min(week, ramp.length - 1)];
}

/** いまの時刻までに、きょう出しているはずの本数（時間帯の中に、同じ間隔でならべる。1本めは時間帯のはじめ）。 */
export function dueCount(perDay: number, minutes: number): number {
  if (perDay <= 0 || minutes < TANGEN_WINDOW.startMin || minutes > TANGEN_WINDOW.endMin) return 0;
  const frac = (minutes - TANGEN_WINDOW.startMin) / (TANGEN_WINDOW.endMin - TANGEN_WINDOW.startMin);
  return Math.min(perDay, Math.floor(frac * perDay) + 1);
}

// ---- 失敗したときの進め方 ----
//   失敗には2つある。(a) その単元だけの不具合（画像がこわれている・文が受けつけられない）。(b) どの単元も出せない不具合（残高切れ・認証切れ・こちらの作りの誤り）。
//   エラーの文からは見分けきれないので、「ほかの単元が出せているか」で見分ける。
//   ・失敗した単元は、6時間は後回しにして、次の単元をためす（1つの単元で列が止まらない）。
//   ・ほかの単元は出せているのに、その単元だけ出せない日が3日あったときだけ、あきらめる。
//   ・どの単元も出せないあいだは、どの単元もあきらめない（直ったあと、順番どおりに出す）。

/** 投稿の記録1行（social_posts の source = "tangen:<単元id>" の行）。 */
export interface TangenLog {
  unit: string;
  ok: boolean;
  /** 記録した時刻（エポックミリ秒） */
  at: number;
}

/** あきらめるまでの日数（失敗した日が、日本時間で3日）。 */
export const TANGEN_GIVE_UP = 3;
/** 失敗した単元を後回しにする長さ（ほかに出せる単元があるとき）。 */
export const TANGEN_COOL_MS = 6 * 3600 * 1000;
const DAY_MS = 24 * 3600 * 1000;
const HOUR_MS = 3600 * 1000;
const jstDay = (ms: number) => new Date(ms + 9 * HOUR_MS).toISOString().slice(0, 10);

/**
 * あきらめる単元：失敗した日（日本時間）が3日あり、そのどの日も、失敗のあと24時間のうちに、ほかの単元が出せている。
 * 出せた単元は入れない。
 */
export function gaveUpUnits(logs: readonly TangenLog[]): Set<string> {
  const oks = logs.filter((l) => l.ok);
  const posted = new Set(oks.map((l) => l.unit));
  const days = new Map<string, Set<string>>();
  for (const l of logs) {
    if (l.ok || posted.has(l.unit)) continue;
    if (!oks.some((o) => o.unit !== l.unit && o.at > l.at && o.at - l.at <= DAY_MS)) continue;
    const d = days.get(l.unit) ?? new Set<string>();
    d.add(jstDay(l.at));
    days.set(l.unit, d);
  }
  return new Set([...days].filter(([, d]) => d.size >= TANGEN_GIVE_UP).map(([u]) => u));
}

/** いま後回しにする単元（6時間以内に失敗した単元）。値は、最後に失敗した時刻。 */
export function coolingUnits(logs: readonly TangenLog[], nowMs: number): Map<string, number> {
  const m = new Map<string, number>();
  for (const l of logs) {
    if (l.ok || nowMs - l.at >= TANGEN_COOL_MS) continue;
    if (l.at > (m.get(l.unit) ?? 0)) m.set(l.unit, l.at);
  }
  return m;
}

/** 失敗のあと、次にためすまでの長さ：1時間。3回つづけて失敗しているときは3時間（直前が成功なら0）。 */
export function backoffMs(logs: readonly TangenLog[]): number {
  let streak = 0;
  for (const l of [...logs].sort((a, b) => b.at - a.at)) {
    if (l.ok) break;
    streak += 1;
  }
  return streak === 0 ? 0 : streak >= 3 ? 3 * HOUR_MS : HOUR_MS;
}

/** ためす順：後回しでない単元を先に（順番の表の順）。後回しの単元は、失敗が古い順に後ろへ。 */
export function tryOrder(units: readonly string[], cooling: ReadonlyMap<string, number>): string[] {
  const hot = units.filter((u) => !cooling.has(u));
  const cold = units.filter((u) => cooling.has(u)).sort((a, b) => (cooling.get(a) ?? 0) - (cooling.get(b) ?? 0));
  return [...hot, ...cold];
}

/** 順番の表から、まだ出していない単元を n 個（あきらめた単元は飛ばす）。 */
export function nextUnits(posted: ReadonlySet<string>, gaveUp: ReadonlySet<string>, n: number, order: readonly string[] = TANGEN_ORDER): string[] {
  const out: string[] = [];
  for (const u of order) {
    if (posted.has(u) || gaveUp.has(u)) continue;
    out.push(u);
    if (out.length >= n) break;
  }
  return out;
}

// ---- 画像（GitHub Actions が置く） ----

export interface TangenManifest {
  unit: string;
  v: number;
  madeAt: string;
  /** X 用（1080×1350・4枚まで）：x-1.jpg〜 */
  x: { n: number; steps: string[] };
  /** Instagram 用（1080×1350・6枚まで）：ig-1.jpg〜 */
  ig: { n: number; steps: string[] };
}

export const tangenPath = (unit: string, file: string) => `tangen/${unit}/${file}`;

export function parseManifest(raw: unknown, unit: string): TangenManifest | null {
  const m = raw as Partial<TangenManifest> | null;
  if (!m || m.unit !== unit) return null;
  const ok = (p: unknown, max: number): p is { n: number; steps: string[] } => {
    const q = p as { n?: unknown; steps?: unknown } | null;
    return !!q && typeof q.n === "number" && Number.isInteger(q.n) && q.n >= 2 && q.n <= max && Array.isArray(q.steps) && q.steps.length === q.n;
  };
  if (!ok(m.x, 4) || !ok(m.ig, 10)) return null;
  return { unit, v: Number(m.v ?? 1), madeAt: String(m.madeAt ?? ""), x: m.x, ig: m.ig };
}

export { TANGEN_ORDER };

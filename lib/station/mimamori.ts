import { TOC_LIVE } from "@/lib/toc/flags";
import { addDays, dowOf, jstDate, jstHm, mdwLabel, mondayOf } from "./bin";

// アオハル自習室「見守りコース」の決まり（2026-12-28 じゅんさん決定：人は同席しない自動の形を先に・月額980円・小学生〜高校生）。
// ここは純粋な関数と値だけ（DBにも画面にも触らない）。画面とサーバーの両方から読む。
//   保存と定時の処理：mimamori-store.ts ／ 月額の契約（Stripe）：mimamori-stripe.ts ／ 定時の入口：app/internal/jishu/run
//
// 中身：
//   1. ご家庭で、自習の曜日と時刻・1回の長さ・報告の送り先（保護者の方のメールアドレス）を決める
//   2. その時刻に、お子さんが自由席（無料の自習室。/station/room）で集中を始めると「入室」と数える
//   3. 予定の時刻から10分たっても入室がなければ、保護者の方に「未着のお知らせ」
//   4. 予定の終わりの10分後に「当日の報告」（入室の時刻・集中した時間・解いた数・学んだ単元）
//   5. 月曜の朝7時に「週の報告」（前の週の月曜〜日曜）。メールから「図でみる1枚レポート」を開ける（lib/station/mimamori-report.ts）
// 約束しないこと：人は同席しない／教科は教えない／成績の向上は約束しない。メールに書くのは事実と数字だけ（評価や指導の言葉は入れない）。
// 個人情報：お子さんはニックネームと学年だけ（本名・学校名は持たない）。メールアドレスは保護者の方のもの。
// 値段を変えるときは、ここ（priceJpy）と、特定商取引法に基づく表記（lib/station/mimamori-legal.ts）を合わせる。

/**
 * 見守りコースの新しいお申し込みを、いま受けつけているか。
 * アオハル プラスルームを公開したあと（TOC_LIVE.plusRoom）は、受けつけない（2026-12-31 じゅんさん決定：見守りコースは、プラスルームにまとめる）。
 * もう使っている人の設定ページ・報告は、そのまま続く。
 */
export const mimamoriOpen = (): boolean => MIMAMORI.open && !TOC_LIVE.plusRoom;
/** プラスルームにまとめたので、受付を終えた（「準備中」とは別の文を出す） */
export const mimamoriMoved = (): boolean => MIMAMORI.open && TOC_LIVE.plusRoom;

export const MIMAMORI = {
  name: "見守りコース",
  /**
   * 申し込みを受けつけるか。2026-12-30 に true にした（じゅんさん：通しの確かめは Claude が役になって行い、規約も Claude が法律に照らして点検すれば、それでよい）。
   * この場で確かめたのは、にせの決済・にせのDBでの通し（_jugyo-tools/jishu-test.ts open・jishu-act.py apply）。本物の Stripe・メールの到着は、本番でしか確かめられない。
   * false にもどすと、申し込みのボタンが消えて「準備中」にもどる（もう使っている人の報告は、そのまま続く）。
   */
  open: true,
  /** 月額・税込（毎月自動で更新。いつでも解約できる） */
  priceJpy: 980,
  /** Stripe の metadata.kind（Webhook で、Pro・Max の契約と見分ける） */
  metadataKind: "mimamori",
  /** 予定の時刻の何分前から、入室と数えるか */
  earlyMin: 15,
  /** 予定の時刻から、未着のお知らせまで */
  lateMin: 10,
  /** 予定の終わりから、当日の報告まで */
  reportAfterMin: 10,
  /** 週の報告：月曜の朝7時（日本時間）。前の週の月曜〜日曜のまとめ */
  weeklyDow: 1,
  weeklyHm: "07:00",
  /** 予定に入れられる時刻：朝6時から。夜は、当日の報告が22時までに届くように 21:45 までに終わること */
  earliest: "06:00",
  latestEnd: "21:45",
  /** 支払いに失敗してから、報告を止めるまでの日数 */
  graceDays: 7,
  mailFrom: "アオハル自習室（株式会社ブルースプリング） <pr@bluespring.co.jp>",
  replyTo: "pr@bluespring.co.jp",
  site: "https://app.bluespring.co.jp",
  path: "/station/mimamori",
  /** 保護者の方の設定ページを開いているあいだの印（クッキーの名前。2時間で切れる） */
  cookie: "aoharu_mimamori_k",
  cookieMaxAgeSec: 2 * 60 * 60,
} as const;

/**
 * 保護者の方の設定ページへのリンク（鍵つき）。メールに入れる。
 * 鍵は、URLの「?」のあとには置かない（アクセス解析に、ページのURLごと送られてしまうため）。
 * このリンクを開くと、鍵を2時間だけクッキーに入れて、鍵の無いURL（/station/mimamori?m=1）に移す（app/station/mimamori/k/[key]/route.ts）。
 */
export const manageUrl = (key: string) => `${MIMAMORI.site}${MIMAMORI.path}/k/${encodeURIComponent(key)}`;

/** はじめ方の1枚（チュートリアルのフライヤー。public/docs。作り方は docs/jishushitsu.md） */
export const FLYER_PDF = "/docs/aoharu-jishushitsu-mimamori-hajimekata.pdf";

/** 図でみる1枚レポート（/station/mimamori/report）へのリンク（鍵つき）。monday は、その週の月曜。鍵の扱いは manageUrl と同じ */
export const reportUrl = (key: string, monday: string) => `${manageUrl(key)}?r=${monday}`;

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
export const DOW = ["日", "月", "火", "水", "木", "金", "土"] as const;
/** 画面にならべる曜日の順（月曜から） */
export const DOW_ORDER = [1, 2, 3, 4, 5, 6, 0] as const;

/** 1回の長さ（分） */
export const LENGTHS = [
  { min: 30, label: "30分" },
  { min: 60, label: "60分" },
  { min: 90, label: "90分" },
] as const;
export type LengthMin = (typeof LENGTHS)[number]["min"];
export const isLength = (v: unknown): v is LengthMin => v === 30 || v === 60 || v === 90;

export interface MimamoriConfig {
  /** 曜日（0=日 … 6=土）ごとの始める時刻（HH:MM・日本時間）。無い曜日は休み */
  days: Partial<Record<number, string>>;
  length: LengthMin;
  /** 報告の送り先（保護者の方のメールアドレス） */
  email: string;
  /** 報告を止めている（契約はそのまま） */
  paused: boolean;
}

export const EMPTY_CONFIG: MimamoriConfig = { days: {}, length: 60, email: "", paused: false };

export type Checked<T> = { ok: true; value: T } | { ok: false; error: string };

const isHm = (v: unknown): v is string => typeof v === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const hmMin = (hm: string) => Number(hm.slice(0, 2)) * 60 + Number(hm.slice(3, 5));
const minHm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
/** 「19:00」→「19:00」、「09:00」→「9:00」 */
export const hmLabel = (hm: string) => `${Number(hm.slice(0, 2))}:${hm.slice(3, 5)}`;
/** 始める時刻と長さから、終わる時刻（HH:MM） */
export const endHm = (start: string, length: number) => minHm(hmMin(start) + length);
/** メールアドレスの形（厳密には見ない。届くかどうかは、申し込みのあとの控えのメールで確かめる） */
export const isEmail = (v: unknown): v is string => typeof v === "string" && v.length <= 120 && /^[^\s@<>"',;:\\()[\]]+@[^\s@<>"',;:\\()[\]]+\.[A-Za-z]{2,}$/.test(v);

/** その長さで、いちばんおそく始められる時刻 */
export const latestStart = (length: LengthMin) => minHm(hmMin(MIMAMORI.latestEnd) - length);

/** 予定に入れられる時刻の一覧（15分きざみ） */
export function startOptions(length: LengthMin): string[] {
  const out: string[] = [];
  for (let m = hmMin(MIMAMORI.earliest); m <= hmMin(MIMAMORI.latestEnd) - length; m += 15) out.push(minHm(m));
  return out;
}

/** 画面から届いた設定の検証。strict：申し込み・保存のとき（送り先と、曜日が1つ以上、要る） */
export function checkConfig(input: unknown, strict = false): Checked<MimamoriConfig> {
  const b = (input && typeof input === "object" && !Array.isArray(input) ? input : {}) as Record<string, unknown>;
  if (!isLength(b.length)) return { ok: false, error: "1回の長さをえらんでください。" };
  const length = b.length;
  const raw = (b.days && typeof b.days === "object" && !Array.isArray(b.days) ? b.days : {}) as Record<string, unknown>;
  const days: Partial<Record<number, string>> = {};
  for (let d = 0; d < 7; d++) {
    const v = raw[String(d)];
    if (v === undefined || v === null || v === "") continue;
    if (!isHm(v)) return { ok: false, error: `${DOW[d]}曜日の時刻の形がちがいます。` };
    if (hmMin(v) < hmMin(MIMAMORI.earliest)) return { ok: false, error: `始める時刻は、朝${Number(MIMAMORI.earliest.slice(0, 2))}時からにしてください。` };
    if (hmMin(v) + length > hmMin(MIMAMORI.latestEnd))
      return { ok: false, error: `${DOW[d]}曜日は、${hmLabel(latestStart(length))}までに始める時刻にしてください（当日の報告を、22時までにお届けするためです）。` };
    days[d] = v;
  }
  const email = typeof b.email === "string" ? b.email.trim() : "";
  if (email && !isEmail(email)) return { ok: false, error: "メールアドレスの形を確かめてください。" };
  if (strict && !email) return { ok: false, error: "報告の送り先のメールアドレスを入れてください。" };
  if (strict && !Object.keys(days).length) return { ok: false, error: "自習する曜日を、1つ以上えらんでください。" };
  return { ok: true, value: { days, length, email, paused: b.paused === true } };
}

/** 1週間に予定している回数 */
export const daysPerWeek = (c: MimamoriConfig) => Object.keys(c.days).length;

/** 「月・水・金 19:00〜20:00／日 9:00〜10:00」の形 */
export function scheduleLabel(c: MimamoriConfig): string {
  const byTime = new Map<string, number[]>();
  for (const d of DOW_ORDER) {
    const t = c.days[d];
    if (!t) continue;
    byTime.set(t, [...(byTime.get(t) ?? []), d]);
  }
  if (!byTime.size) return "まだ決めていません";
  return [...byTime.entries()].map(([t, ds]) => `${ds.map((d) => DOW[d]).join("・")} ${hmLabel(t)}〜${hmLabel(endHm(t, c.length))}`).join("／");
}

// ---------- 1回ぶん（その日の予定） ----------

export interface Session {
  /** 日付（日本時間・YYYY-MM-DD） */
  date: string;
  startMs: number;
  endMs: number;
  length: LengthMin;
}

/** その日の予定（無ければ null） */
export function sessionOn(date: string, c: MimamoriConfig): Session | null {
  const hm = c.days[dowOf(date)];
  if (!hm) return null;
  const startMs = Date.parse(`${date}T${hm}:00+09:00`);
  return { date, startMs, endMs: startMs + c.length * MIN, length: c.length };
}

/** 入室と数える時間の幅（予定の15分前から、予定の終わりまで） */
export const enterWindow = (s: Session) => ({ from: s.startMs - MIMAMORI.earlyMin * MIN, to: s.endMs });
/** 未着のお知らせを出す時刻 */
export const lateAt = (s: Session) => s.startMs + MIMAMORI.lateMin * MIN;
/** 当日の報告を出す時刻 */
export const reportAt = (s: Session) => s.endMs + MIMAMORI.reportAfterMin * MIN;

/** その日の記録（定時の処理が、見たこと・送ったことを残す） */
export interface DayState {
  /** その日の予定（始める時刻と長さ。あとで設定が変わっても、週の報告で数えられるように） */
  plan?: string;
  /** はじめて入室を見た時刻（ミリ秒） */
  enter?: number;
  /** 未着のお知らせを送った */
  late?: boolean;
  /** 当日の報告を送った */
  daily?: boolean;
  /** 未着のお知らせのあとに入室したことを、知らせた（アオハル プラスルームの「見守りの設定」だけ） */
  came?: boolean;
  /**
   * その日に、自習室で集中していた時間（[はじめの知らせ, さいごの知らせ] のミリ秒。画面が1分ごとに知らせるたびに、のばす）。
   * 2026-12-31：入室を、5分ごとの定時の処理が「たまたま見た」ときだけでなく、知らせが届いたその場で残す
   * （集中の記録は、ふり返りを書くまで届かない。予定をあとから変えても、その日に座っていた事実は残る）。
   */
  sit?: [number, number][];
}

/** 知らせがこの時間とぎれたら、別の「座っていた時間」として数える */
const SIT_GAP_MS = 3 * MIN;
/** 1日に残す数（こえたら、古いものから捨てる） */
const SIT_MAX = 40;

/** 集中の知らせが1つ届いたときの、その日の「座っていた時間」 */
export function addSit(sit: [number, number][] | undefined, nowMs: number): [number, number][] {
  const out = (sit ?? []).map(([a, b]) => [a, b] as [number, number]);
  const last = out[out.length - 1];
  if (last && nowMs >= last[1] && nowMs - last[1] <= SIT_GAP_MS) last[1] = nowMs;
  else if (!last || nowMs > last[1]) out.push([nowMs, nowMs]);
  return out.slice(-SIT_MAX);
}

/** 予定の時間（15分前〜終わり）に重なっている「座っていた時間」 */
const sessionSits = (s: Session, sit: [number, number][] | undefined) => {
  const w = enterWindow(s);
  return (sit ?? []).filter(([a, b]) => a <= w.to && b >= w.from);
};

/** 「座っていた時間」から見た入室の時刻（予定の時間に重なるものの、いちばん早いはじまり）。無ければ null */
export function sitEnter(s: Session, sit: [number, number][] | undefined): number | null {
  const xs = sessionSits(s, sit).map(([a]) => a);
  return xs.length ? Math.min(...xs) : null;
}

/** 予定の時間に重なる「座っていた時間」の合計（分。短くても1分と数える） */
export function sitMinutes(s: Session, sit: [number, number][] | undefined): number {
  return sessionSits(s, sit).reduce((sum, [a, b]) => sum + Math.max(1, Math.floor((b - a) / MIN)), 0);
}

export interface CycleFact {
  /** 集中を始めた時刻（ミリ秒） */
  atMs: number;
  focusSec: number;
  completed: boolean;
}

export interface Facts {
  /** いま席にいる人の、座った時刻（いなければ null） */
  presentSince: number | null;
  /** その日に始めた集中（始めた時刻の順でなくてよい） */
  cycles: CycleFact[];
}

/** 予定の時間に重なっている集中（予定の15分前〜予定の終わりに、少しでもかかっているもの） */
export function sessionCycles(s: Session, cycles: CycleFact[]): CycleFact[] {
  const w = enterWindow(s);
  return cycles.filter((c) => c.atMs <= w.to && c.atMs + c.focusSec * 1000 >= w.from);
}

/** 入室の時刻（予定の時間に重なる集中を始めた時刻。いま席にいれば、座った時刻）。まだなら null */
export function enterTime(s: Session, f: Facts): number | null {
  const w = enterWindow(s);
  const xs = sessionCycles(s, f.cycles).map((c) => c.atMs);
  if (f.presentSince !== null && f.presentSince <= w.to) xs.push(f.presentSince);
  return xs.length ? Math.min(...xs) : null;
}

export type Action = "late" | "daily";

/** いま、その日の予定について送るもの（同じものを二度送らない） */
export function dueActions(nowMs: number, s: Session, state: DayState, entered: boolean): Action[] {
  const out: Action[] = [];
  // 未着のお知らせ：予定の10分後から、予定の終わりまで。入室があれば送らない。おそくなりすぎたものは送らない
  if (!entered && state.enter === undefined && !state.late && !state.daily && nowMs >= lateAt(s) && nowMs < s.endMs) out.push("late");
  // 当日の報告：予定の終わりの10分後から3時間。それをすぎたら送らない（夜おそくや、次の日の朝に届かないように）
  if (!state.daily && nowMs >= reportAt(s) && nowMs < reportAt(s) + 3 * HOUR) out.push("daily");
  return out;
}

// ---------- メールの文（事実と数字だけ） ----------

export interface Mail {
  subject: string;
  text: string;
}

const nickOf = (nick: string) => (nick ? `${nick}さん` : "お子さん");
const foot = (key: string) =>
  [
    "",
    "――――――――",
    `予定の変更・報告の停止・解約：${manageUrl(key)}`,
    "このリンクは、保護者の方の設定ページです。ほかの人に送らないでください。",
    "人は同席していません。入室と学習の記録を、システムがお届けしています。",
    "アオハル自習室（株式会社ブルースプリング）　pr@bluespring.co.jp",
  ].join("\n");

/** 未着のお知らせ */
export function lateMail(nick: string, s: Session, nowMs: number, key: string): Mail {
  return {
    subject: `【未着のお知らせ】${nickOf(nick)}・${jstHm(s.startMs)}からの自習`,
    text: [`${nickOf(nick)}は、予定の${jstHm(s.startMs)}からの自習に、まだ入室していません（${jstHm(nowMs)}現在）。`, `${jstHm(s.endMs)}までに入室すると、きょうの記録になります。`, foot(key)].join("\n"),
  };
}

export interface DailyFacts {
  enterMs: number | null;
  /** 集中した分（切りすて） */
  focusMin: number;
  /** 最後までやりきった集中の回数 */
  completed: number;
  solved: number;
  correct: number;
  moshi: number;
  /** 学んだ単元の名前（多いときは、はじめの5つ） */
  units: string[];
  /** 集中の分を「座っていた時間」から出した（やりきった回数は、わからない） */
  rough?: boolean;
}

export interface LogFact {
  atMs: number;
  unitName: string;
  solved: number;
  correct: number;
  moshi: number;
}

/**
 * その日のサイクルと学習ログから、当日の報告の数字を作る。seen：定時の処理が、席にいるのを見た時刻（あれば）。
 * sit：その日の「座っていた時間」。集中の記録がまだ届いていない（ふり返りを書いていない）ときは、ここから集中の分を出す。
 */
export function dailyFacts(s: Session, f: Facts, log: LogFact[], seen?: number, sit?: [number, number][]): DailyFacts {
  const w = enterWindow(s);
  const cycles = sessionCycles(s, f.cycles);
  const first = [enterTime(s, f), seen, sitEnter(s, sit)].filter((x): x is number => typeof x === "number");
  const enterMs = first.length ? Math.min(...first) : null;
  // 学習の記録は、入室（または予定の15分前）から、当日の報告を出す時刻まで
  const from = Math.min(w.from, enterMs ?? w.from);
  const rows = log.filter((l) => l.atMs >= from && l.atMs <= reportAt(s));
  const units: string[] = [];
  for (const l of rows) if (l.unitName && !units.includes(l.unitName)) units.push(l.unitName);
  return {
    enterMs,
    focusMin: Math.max(Math.floor(cycles.reduce((a, c) => a + c.focusSec, 0) / 60), cycles.length ? 0 : sitMinutes(s, sit)),
    completed: cycles.filter((c) => c.completed).length,
    // 集中の記録がまだ届いていない（ふり返りを書いていない）：分は「座っていた時間」から出した。やりきった回数は、わからない
    ...(!cycles.length && sitMinutes(s, sit) > 0 ? { rough: true } : {}),
    solved: rows.reduce((a, l) => a + l.solved, 0),
    correct: rows.reduce((a, l) => a + l.correct, 0),
    moshi: rows.reduce((a, l) => a + l.moshi, 0),
    units: units.slice(0, 5),
  };
}

/** 「予定より5分あと」「予定より3分まえ」「予定どおり」 */
function gapLabel(enterMs: number, startMs: number): string {
  const d = Math.round((enterMs - startMs) / MIN);
  return d > 0 ? `予定より${d}分あと` : d < 0 ? `予定より${-d}分まえ` : "予定どおり";
}

/** 当日の報告 */
export function dailyMail(nick: string, s: Session, d: DailyFacts, key: string): Mail {
  const head = `${mdwLabel(s.date)} ${jstHm(s.startMs)}〜${jstHm(s.endMs)}の自習`;
  if (d.enterMs === null)
    return {
      subject: `【当日の報告】${nickOf(nick)}・${mdwLabel(s.date)}（入室の記録なし）`,
      text: [`${nickOf(nick)}の、${head}：入室の記録がありませんでした。`, foot(key)].join("\n"),
    };
  const lines = [
    `${nickOf(nick)}の、${head}の記録です。`,
    `入室：${jstHm(d.enterMs)}（${gapLabel(d.enterMs, s.startMs)}）`,
    `集中：${d.focusMin}分（最後までやりきった集中 ${d.completed}回）`,
    `問題：${d.solved}問を解き、${d.correct}問正解${d.moshi ? `。単元模試${d.moshi}回` : ""}`,
    `単元：${d.units.length ? d.units.join("、") : "（記録なし）"}`,
  ];
  return { subject: `【当日の報告】${nickOf(nick)}・${mdwLabel(s.date)}`, text: [...lines, foot(key)].join("\n") };
}

export interface WeeklyFacts {
  /** 予定していた回数 */
  planned: number;
  /** 入室した回数 */
  entered: number;
  /** この週に自習室で集中した分（予定の時間の外もふくむ） */
  focusMin: number;
  solved: number;
  correct: number;
  moshi: number;
  units: string[];
}

/** 週の報告（月曜〜日曜） */
export function weeklyMail(nick: string, monday: string, w: WeeklyFacts, key: string): Mail {
  const sunday = addDays(monday, 6);
  const lines = [
    `${nickOf(nick)}の、${mdwLabel(monday)}〜${mdwLabel(sunday)}の記録です。`,
    `予定${w.planned}回のうち、${w.entered}回に入室`,
    `集中：合計${w.focusMin}分（予定の時間の外で、自習室を使った分もふくみます）`,
    `問題：${w.solved}問を解き、${w.correct}問正解${w.moshi ? `。単元模試${w.moshi}回` : ""}`,
    `単元：${w.units.length ? w.units.slice(0, 8).join("、") : "（記録なし）"}`,
    "",
    `図でみる1枚レポート（学んだ単元・理解度の目安・学びの地図）：${reportUrl(key, monday)}`,
  ];
  return { subject: `【週の報告】${nickOf(nick)}・${mdwLabel(monday)}からの週`, text: [...lines, foot(key)].join("\n") };
}

/** 週の報告を出す時刻になったか（月曜の朝7時から、その日の正午まで）。返すのは、報告する週（前の週）の月曜。まだなら null */
export function weeklyDue(nowMs: number): string | null {
  const today = jstDate(nowMs);
  if (dowOf(today) !== MIMAMORI.weeklyDow) return null;
  const at = Date.parse(`${today}T${MIMAMORI.weeklyHm}:00+09:00`);
  if (nowMs < at || nowMs >= at + 5 * HOUR) return null;
  return addDays(mondayOf(today), -7);
}

/** その週（月曜から）の日付 */
export const weekDates = (monday: string): string[] => Array.from({ length: 7 }, (_, i) => addDays(monday, i));

/** 週の報告の「予定◯回のうち◯回に入室」を、日ごとの記録から数える */
export function weekCounts(monday: string, days: Record<string, DayState>): { planned: number; entered: number } {
  let planned = 0;
  let entered = 0;
  for (const d of weekDates(monday)) {
    const st = days[d];
    if (!st?.plan) continue;
    planned++;
    if (st.enter !== undefined) entered++;
  }
  return { planned, entered };
}

/** 日ごとの記録を残す日数（図でみる1枚レポートで、12週前までの「予定の日に入室したか」を出すため） */
export const DAYS_KEPT = 100;

/** 古い日ごとの記録を落とす（100日より前） */
export function pruneDays(days: Record<string, DayState>, today: string): Record<string, DayState> {
  const min = addDays(today, -DAYS_KEPT);
  return Object.fromEntries(Object.entries(days).filter(([d]) => d >= min));
}

// ---------- 契約の状態 ----------

export interface MimamoriSub {
  /** Stripe の契約の状態（active・trialing・past_due・canceled など） */
  status: string;
  subId: string;
  customerId: string;
  /** いまの期間の終わり（ISO 8601） */
  periodEnd: string | null;
  /** 期間の終わりで解約する */
  cancelAtPeriodEnd: boolean;
  /** 支払いの失敗に気づいた時刻（ISO 8601） */
  pastDueAt?: string;
}

/** 終わった契約か（もう一度、申し込める） */
export const subEnded = (sub: MimamoriSub | null) => !sub || ["canceled", "unpaid", "incomplete_expired", "incomplete"].includes(sub.status);

/** 報告を届けてよい契約か。支払いの失敗（past_due）は、気づいてから7日まで待つ */
export function subActive(sub: MimamoriSub | null, nowMs: number): boolean {
  if (!sub) return false;
  if (sub.status === "active" || sub.status === "trialing") return true;
  if (sub.status === "past_due") return nowMs < Date.parse(sub.pastDueAt ?? new Date(nowMs).toISOString()) + MIMAMORI.graceDays * DAY;
  return false;
}

/** 「2027年1月28日」（日本時間） */
export const dateLabel = (iso: string) => {
  const d = jstDate(Date.parse(iso));
  return `${Number(d.slice(0, 4))}年${Number(d.slice(5, 7))}月${Number(d.slice(8, 10))}日`;
};

const yen = (n: number) => n.toLocaleString("ja-JP");

/** 契約の状態を、保護者の方に見せる1行 */
export function subLabel(sub: MimamoriSub | null, nowMs: number): string {
  if (!sub) return "お申し込みは、まだです。";
  const end = sub.periodEnd ? dateLabel(sub.periodEnd) : "";
  if (sub.status === "active" || sub.status === "trialing")
    return sub.cancelAtPeriodEnd ? `解約の手続きずみです。${end}まで使えます（そのあとのお支払いはありません）。` : `ご利用中です。次のお支払いは${end}（月額${yen(MIMAMORI.priceJpy)}円・税込）。`;
  if (sub.status === "past_due")
    return subActive(sub, nowMs)
      ? "お支払いが確認できていません。カードをご確認ください（このままでは、報告が止まります）。"
      : "お支払いが確認できないため、報告を止めています。カードを変えると、再開します。";
  return "ご契約は終わっています。";
}

// ---------- お知らせのメール（申し込み・変更・支払い） ----------

/** 申し込みの控え */
export function welcomeMail(nick: string, c: MimamoriConfig, sub: MimamoriSub, key: string): Mail {
  return {
    subject: "【アオハル自習室】見守りコースのお申し込みを受けつけました",
    text: [
      "見守りコースにお申し込みいただき、ありがとうございます。",
      "",
      `お子さん：${nick || "（ニックネームは、自由席でお子さんが決めます）"}`,
      `自習の予定：${scheduleLabel(c)}`,
      `報告の送り先：${c.email}`,
      `料金：月額${yen(MIMAMORI.priceJpy)}円（税込）。毎月、自動で更新します${sub.periodEnd ? `（次のお支払いは${dateLabel(sub.periodEnd)}）` : ""}。`,
      "",
      "届くメール：",
      `・未着のお知らせ（予定の時刻から${MIMAMORI.lateMin}分たっても、入室がないとき）`,
      `・当日の報告（予定の終わりの${MIMAMORI.reportAfterMin}分後）`,
      "・週の報告（月曜の朝7時。前の週のまとめ。図でみる1枚レポートを、ここから開けます）",
      "",
      "お子さんにしていただくこと：",
      `・予定の時刻に、自由席（${MIMAMORI.site}/station/room）をひらき、お申し込みのときのアカウントでログインして、集中を始める`,
      "・はじめての日は、ニックネームを決める（本名・学校名は入れないでください）",
      "",
      "解約：いつでも、下の設定ページからできます。お支払いずみの1か月の終わりまで使え、そのあとのお支払いはありません。",
      "人は同席しません。教科を教える先生はいません。成績の向上は、お約束していません。",
      `はじめ方の1枚（PDF）：${MIMAMORI.site}${FLYER_PDF}`,
      `見守りコース利用規約：${MIMAMORI.site}${MIMAMORI.path}/terms`,
      `特定商取引法に基づく表記：${MIMAMORI.site}/legal/tokushoho`,
      foot(key),
    ].join("\n"),
  };
}

/** 設定を変えたときの控え */
export function changedMail(c: MimamoriConfig, key: string): Mail {
  return {
    subject: "【アオハル自習室】見守りコースの設定を変更しました",
    text: [`自習の予定：${scheduleLabel(c)}`, `報告の送り先：${c.email}`, `報告：${c.paused ? "止めています（月額は、解約するまでかかります）" : "お届けします"}`, "", "お心あたりがないときは、このメールに返信してお知らせください。", foot(key)].join("\n"),
  };
}

/** 設定ページのリンクの送り直し */
export function linkMail(key: string): Mail {
  return { subject: "【アオハル自習室】見守りコースの設定ページ", text: ["見守りコースの設定ページのリンクを、お送りします。", foot(key)].join("\n") };
}

export type NoticeKind = "past_due" | "ended" | "cancel" | "resume";

/** 支払い・解約のお知らせ */
export function noticeMail(kind: NoticeKind, sub: MimamoriSub, key: string): Mail {
  const end = sub.periodEnd ? dateLabel(sub.periodEnd) : "";
  const body: Record<NoticeKind, { subject: string; lines: string[] }> = {
    past_due: {
      subject: "【アオハル自習室】お支払いが確認できませんでした",
      lines: [
        "見守りコースの今月分のお支払いが、確認できませんでした。",
        `下の設定ページから、カードをご確認ください。${MIMAMORI.graceDays}日のあいだは、報告をお届けします。そのあとは、お支払いが確認できるまで報告を止めます。`,
      ],
    },
    ended: { subject: "【アオハル自習室】見守りコースを終了しました", lines: ["見守りコースのご契約が終わりました。報告のメールは、もう届きません。", "自由席（無料の自習室）は、これまでどおり使えます。もう一度お申し込みいただくこともできます。"] },
    cancel: { subject: "【アオハル自習室】解約の手続きを受けつけました", lines: [`見守りコースの解約を受けつけました。${end}まで、これまでどおり報告をお届けします。そのあとのお支払いはありません。`, `${end}より前なら、設定ページから、解約を取り消せます。`] },
    resume: { subject: "【アオハル自習室】解約を取り消しました", lines: [`見守りコースの解約を取り消しました。次のお支払いは${end}（月額${yen(MIMAMORI.priceJpy)}円・税込）です。`] },
  };
  return { subject: body[kind].subject, text: [...body[kind].lines, foot(key)].join("\n") };
}

// ---------- 見本（ご案内のページに出す。本物のメールと同じ関数で作る） ----------

/** 見本のニックネーム（サイトのキャラクター「ハル」とは別の、架空の名前） */
const SAMPLE_NICK = "ソラ";

/** ご案内に出す、3通の見本（実在のお子さんの記録ではない） */
export function sampleMails(): { label: string; when: string; mail: Mail }[] {
  const c: MimamoriConfig = { days: { 1: "19:00", 3: "19:00", 5: "19:00" }, length: 60, email: "", paused: false };
  const s = sessionOn("2027-01-13", c)!; // 水曜
  const key = "見本";
  // 見本では、鍵つきのリンクの行（と、その前の空行）を出さない
  const strip = (m: Mail): Mail => ({
    subject: m.subject,
    text: m.text
      .split("\n――――――――")[0]
      .split("\n")
      .filter((l) => !l.includes(manageUrl(key)))
      .join("\n")
      .trim(),
  });
  return [
    { label: "未着のお知らせ", when: "予定の10分後（入室がないときだけ）", mail: strip(lateMail(SAMPLE_NICK, s, s.startMs + 10 * MIN, key)) },
    {
      label: "当日の報告",
      when: "予定の終わりの10分後",
      mail: strip(dailyMail(SAMPLE_NICK, s, { enterMs: s.startMs + 2 * MIN, focusMin: 50, completed: 2, solved: 24, correct: 19, moshi: 1, units: ["連立方程式", "一次関数"] }, key)),
    },
    { label: "週の報告", when: "月曜の朝7時（前の週のまとめ）", mail: strip(weeklyMail(SAMPLE_NICK, "2027-01-11", { planned: 3, entered: 3, focusMin: 172, solved: 84, correct: 63, moshi: 2, units: ["連立方程式", "一次関数", "不定詞"] }, key)) },
  ];
}

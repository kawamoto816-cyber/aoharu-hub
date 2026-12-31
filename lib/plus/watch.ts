import { addDays, jstDate, jstHm, mdwLabel } from "@/lib/station/bin";
import { MIMAMORI, checkConfig, scheduleLabel, sessionOn, type Checked, type DailyFacts, type DayState, type LengthMin, type MimamoriConfig, type Session } from "@/lib/station/mimamori";
import { PLUS } from "./config";
import { manageUrl, type Mail } from "./mail";
import { familyCovers, type PlusRecord } from "./rules";
import { SAMPLE_NICK } from "./weekly";

// アオハル プラスルームの「見守りの設定」（2026-12-31 じゅんさん決定：見守りコースは、プラスルームの「見守りの設定」にまとめる）。
// ここは純粋な関数と値だけ（DB にも画面にも触らない）。動かすのは lib/plus/watch-core.ts（入れ物をとおす）と lib/plus/watch-store.ts（本物の DB とメール）。
//
// 中身（時刻のはば・「入室」の数え方は、見守りコース lib/station/mimamori.ts と同じ関数を使う）：
//   1. 保護者の方が、設定ページ（メールのリンクから開く）で、お子さんごとに、自習の曜日と時刻・1回の長さを決める
//   2. その時刻に、お子さんがアオハル自習室の自由席（/station/room）で集中を始めると「入室」と数える（予定の15分前から、予定の終わりまで）
//   3. 予定の時刻から10分たっても入室がなければ、保護者の方に「未着のお知らせ」
//   4. 予定の終わりの10分後に「当日の報告」（入室の時刻・集中した時間・解いた問題の数・単元の名前）
//   5. 月曜の朝の「週のまとめ」（lib/plus/weekly.ts）に、「予定◯回のうち、◯回に入室」の1行が入る
// 見守りコースとちがうところ：
//   - 送り先は、プラスルームの保護者の方の送り先（設定ページの送り先）。見守りのためだけに、べつのアドレスは集めない
//   - メールに、正解の数・点数は入れない（プラスルームのメールは「数だけ。点数は届かない」と、お子さんの画面に書いてあるため）
//   - 図でみる1枚レポート（単元ごとの理解度の目安）は、付けない（同じ理由）
// 使える人：保護者の方の送り先（メールアドレス）があって、お子さんのアカウントがプラスルームを使えていること。
//   送り先は、お申し込み（月払い・家族プラン・1年パス）のときのアドレスか、保護者の方のページで登録したアドレス（lib/plus/parent-mail.ts。お試し中でも登録できる）。
//   家族プランは、つないであるきょうだいの分も、お子さんごとに決められる。
// 約束しないこと：人は同席しない／教科は教えない／成績の向上は約束しない。メールに書くのは事実と数字だけ。
// お子さんにも、予定と、何が届くかを知らせる（自由席の画面の帯 components/station/MimamoriToday.tsx・部屋の「今週のまとめ」）。

export interface WatchConfig {
  /** 曜日（0=日 … 6=土）ごとの始める時刻（HH:MM・日本時間）。無い曜日は休み。1つも無ければ「予定なし」 */
  days: Partial<Record<number, string>>;
  length: LengthMin;
  /** お知らせを止めている（予定は残す） */
  paused: boolean;
}

export const EMPTY_WATCH: WatchConfig = { days: {}, length: 60, paused: false };

/** 保存してある1人ぶん（app_settings の plus_watch:<お子さんのアカウント>） */
export interface WatchRecord {
  /** お子さんのアカウント */
  userId: string;
  /** 送り先と鍵を持っているアカウント（自分自身か、家族プランの契約者） */
  owner: string;
  config: WatchConfig;
  updatedAt: string;
}

/** 見守りコースと同じ形にする（時刻の計算に、同じ関数を使うため。送り先は使わない） */
export const toConfig = (c: WatchConfig): MimamoriConfig => ({ days: c.days, length: c.length, email: "", paused: c.paused });

/** 画面から届いた設定の検証（曜日が1つも無くてもよい＝予定なし） */
export function checkWatch(input: unknown): Checked<WatchConfig> {
  const b = (input && typeof input === "object" && !Array.isArray(input) ? input : {}) as Record<string, unknown>;
  const c = checkConfig({ days: b.days, length: b.length, paused: b.paused, email: "" }, false);
  if (!c.ok) return c;
  return { ok: true, value: { days: c.value.days, length: c.value.length, paused: c.value.paused } };
}

/** 予定が1つ以上あるか */
export const hasPlan = (c: WatchConfig) => Object.keys(c.days).length > 0;
/** お知らせが動いているか（予定があって、止めていない） */
export const watchOn = (c: WatchConfig) => hasPlan(c) && !c.paused;
/** 「月・水・金 19:00〜20:00」の形（予定なしのときは「まだ決めていません」） */
export const watchLabel = (c: WatchConfig) => scheduleLabel(toConfig(c));
/** その日の予定（無ければ null） */
export const watchSession = (date: string, c: WatchConfig): Session | null => sessionOn(date, toConfig(c));

/**
 * この送り先（保護者の方）と、このお子さんが、つながっているか。
 * 送り先と設定ページの鍵があって、お子さんが、そのアカウント本人か、家族プランにつないであるきょうだいであること。
 * お知らせを届けてよいかは、これに加えて「そのアカウントが、いまプラスルームを使えるか」を見る（lib/plus/watch-core.ts の allowedWith。
 * お試し・コード・教室の席・ほかのプランでも、使えていればよい。きょうだいは、家族プランが続いていれば使えている）。
 */
export function watchLinked(owner: PlusRecord | null, kidId: string): owner is PlusRecord & { mail: string; key: string } {
  if (!owner?.mail || !owner.key) return false;
  return owner.userId === kidId || familyCovers(owner, kidId);
}

/** 設定ページでえらべるかもしれないお子さん（そのアカウント本人と、家族プランにつないであるきょうだい）。順番は、いつも同じ。使えるかは、このあと確かめる */
export function watchKidIds(owner: PlusRecord): string[] {
  const ids: string[] = [];
  if (watchLinked(owner, owner.userId)) ids.push(owner.userId);
  for (const k of owner.kids ?? []) if (k !== owner.userId && watchLinked(owner, k) && !ids.includes(k)) ids.push(k);
  return ids;
}

// ---------- メールの文（事実と数字だけ。正解の数・点数は入れない） ----------

const nameOf = (nick: string) => (nick ? `${nick}さん` : "お子さん");

function foot(key: string): string {
  return [
    "",
    "――――――――",
    "このメールは、入室の時刻と数だけをお知らせしています。点数や、お子さんが書いた文は、入れていません。",
    "人は同席していません。入室と学習の記録を、システムがお届けしています。",
    `設定ページ（予定の変更・お知らせを止める・解約）：${manageUrl(key)}`,
    "このリンクは、ほかの人に見せないでください。",
    `お問い合わせ：${PLUS.replyTo}`,
    "株式会社ブルースプリング",
  ].join("\n");
}

/** 自習室（自由席）の場所 */
export const WATCH_ROOM_URL = `${PLUS.site}/station/room`;
/** お子さんの入り方（保護者の方が、そのままお子さんに伝えられるように、ボタンの名前で書く。2026-12-31） */
export const WATCH_HOW_IN = `入り方：お子さんのアカウントでログイン →「自習室に入る」→ やることを書いて「集中をはじめる」を押す（自習室：${WATCH_ROOM_URL}）`;
/** 何を「入室」と数えるか（入室の記録がなかった日の報告に添える） */
export const WATCH_WHAT_COUNTS = "入室と数えるのは、予定の時間に、自習室で「集中をはじめる」を押したときです（自習室のページを開いただけでは、入室になりません）。";

/**
 * 保護者の方が、お子さんに伝える文（設定ページで、コピーして LINE などで送れる。2026-12-31）。
 * 予定を決めても、お子さんが知らなければ、入室は起きない。伝える手間を、できるだけ小さくする。値段は書かない。
 */
export function watchTellKid(c: WatchConfig): string {
  return [`${watchLabel(c)}は、自習の時間にしよう。`, `アオハルにログインして、「あなたの部屋」→「自習室に入る」→ やることを書いて「集中をはじめる」を押してね。`, `自習室：${WATCH_ROOM_URL}`].join("\n");
}

/** 未着のお知らせ */
export function watchLateMail(nick: string, s: Session, nowMs: number, key: string): Mail {
  return {
    subject: `【${PLUS.full}】未着のお知らせ：${nameOf(nick)}・${jstHm(s.startMs)}からの自習`,
    text: [`${nameOf(nick)}は、予定の${jstHm(s.startMs)}からの自習に、まだ入室していません（${jstHm(nowMs)}現在）。`, `${jstHm(s.endMs)}までに入室すると、きょうの記録になります。`, WATCH_HOW_IN, foot(key)].join("\n"),
  };
}

/**
 * 入室のお知らせ（未着のお知らせを送ったあとに、入室があったとき。2026-12-31：未着のお知らせを受け取った保護者の方が、
 * 当日の報告まで、入室したかどうかを知る方法が無かった）
 */
export function watchCameMail(nick: string, s: Session, enterMs: number, key: string): Mail {
  return {
    subject: `【${PLUS.full}】入室のお知らせ：${nameOf(nick)}・${jstHm(enterMs)}に入室`,
    text: [
      `${nameOf(nick)}が、${jstHm(enterMs)}に、自習室に入室しました（予定は ${jstHm(s.startMs)}〜${jstHm(s.endMs)}）。`,
      `先ほどの「未着のお知らせ」のあとの、入室です。当日の報告は、${jstHm(s.endMs + MIMAMORI.reportAfterMin * 60_000)}ごろにお届けします。`,
      foot(key),
    ].join("\n"),
  };
}

/** 「予定より5分あと」「予定より3分まえ」「予定どおり」 */
function gapLabel(enterMs: number, startMs: number): string {
  const d = Math.round((enterMs - startMs) / 60_000);
  return d > 0 ? `予定より${d}分あと` : d < 0 ? `予定より${-d}分まえ` : "予定どおり";
}

/** 当日の報告（正解の数は書かない） */
export function watchDailyMail(nick: string, s: Session, d: DailyFacts, key: string): Mail {
  const head = `${mdwLabel(s.date)} ${jstHm(s.startMs)}〜${jstHm(s.endMs)}の自習`;
  if (d.enterMs === null)
    return {
      subject: `【${PLUS.full}】当日の報告：${nameOf(nick)}・${mdwLabel(s.date)}（入室の記録なし）`,
      text: [`${nameOf(nick)}の、${head}：入室の記録がありませんでした。`, WATCH_WHAT_COUNTS, foot(key)].join("\n"),
    };
  const lines = [
    `${nameOf(nick)}の、${head}の記録です。`,
    `入室：${jstHm(d.enterMs)}（${gapLabel(d.enterMs, s.startMs)}）`,
    d.rough ? `集中：約${d.focusMin}分` : `集中：${d.focusMin}分（最後までやりきった集中 ${d.completed}回）`,
    // 紙の宿題や、ほかの教材で学習した日に「0問」とだけ届くと、何もしなかったように読めるので、数えられないことを書く
    d.solved > 0 || d.moshi > 0 ? `問題：${d.solved}問を解きました${d.moshi ? `。単元模試${d.moshi}回` : ""}` : "問題：アオハルで解いた問題の記録は、ありません（紙の宿題や、ほかの教材での学習は、数えられません）",
    ...(d.units.length ? [`単元：${d.units.join("、")}`] : []),
  ];
  return { subject: `【${PLUS.full}】当日の報告：${nameOf(nick)}・${mdwLabel(s.date)}`, text: [...lines, foot(key)].join("\n") };
}

/** 入室と数えはじめる時刻（予定の時刻「HH:MM」の15分前。お子さんの画面に「20:45 から」と出すため） */
export function watchFromHm(start: string): string {
  const [h, m] = start.split(":").map(Number);
  const t = Math.max(0, h * 60 + m - MIMAMORI.earlyMin);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}

/** いまより後に始まる、いちばん近い予定（8日先まで。無ければ null） */
export function nextWatchSession(c: WatchConfig, nowMs: number): Session | null {
  if (!watchOn(c)) return null;
  for (let i = 0; i < 8; i++) {
    const s = watchSession(addDays(jstDate(nowMs), i), c);
    if (s && s.startMs > nowMs) return s;
  }
  return null;
}

/** 入室と数える時間の説明（「18:45〜20:00」の形の例つき） */
export const watchWindowLine = (s: Session) =>
  `入室と数える時間：予定の${MIMAMORI.earlyMin}分前から、予定の終わりまで（次の予定なら ${jstHm(s.startMs - MIMAMORI.earlyMin * 60_000)}〜${jstHm(s.endMs)}。このあいだに「集中をはじめる」を押すと、入室です）`;

/** 設定を変えたときの控え（設定ページを開いたままの端末で、ほかの人が変えたときに、保護者の方が気づけるように）。nowMs＝保存した時刻 */
export function watchChangedMail(nick: string, c: WatchConfig, key: string, nowMs: number = Date.now()): Mail {
  const state = !hasPlan(c) ? "予定がないので、お届けしません" : c.paused ? "止めています（予定は、残してあります）" : "お届けします（未着のお知らせ・当日の報告）";
  const next = nextWatchSession(c, nowMs);
  // きょうの予定の時刻を、もうすぎてから決めたとき：きょうの分は数えない（お子さんが知らないうちに「入室の記録なし」と届くのを防ぐ）
  const today = watchOn(c) ? watchSession(jstDate(nowMs), c) : null;
  const missed = today && today.startMs <= nowMs;
  return {
    subject: `【${PLUS.full}】見守りの設定を変更しました`,
    text: [
      `${nameOf(nick)}の、見守りの設定を変更しました。`,
      `自習の予定：${watchLabel(c)}`,
      `お知らせ：${state}`,
      ...(next ? [`次の予定：${mdwLabel(next.date)} ${jstHm(next.startMs)}〜${jstHm(next.endMs)}`, watchWindowLine(next)] : []),
      ...(missed ? [`きょう（${jstHm(today.startMs)}〜）の分は、始まりの時刻をすぎてから決めたので、数えません。お知らせも届きません。`] : []),
      // 予定が動いているときは、お子さんの入り方を添える（保護者の方が、そのまま伝えられるように）
      ...(watchOn(c) ? ["", "お子さんには、予定の時刻に、次のようにしてもらってください。", WATCH_HOW_IN] : []),
      "",
      "お心あたりがないときは、このメールに返信してお知らせください。",
      foot(key),
    ].join("\n"),
  };
}

/** 設定ページに出す「さいきんの記録」の1行 */
export interface WatchRecent {
  /** 「12月31日(木)」 */
  day: string;
  /** 「21:00〜21:30」 */
  span: string;
  /** 入室した・入室の記録なし・これから（まだ終わっていない） */
  state: "in" | "none" | "soon";
  /** 入室の時刻（「20:47」。入室したときだけ） */
  enter?: string;
}

/** 日ごとの記録から、さいきん7日の予定と入室（新しい日が上）。plan＝「19:00/60」の形 */
export function watchRecent(days: Record<string, DayState>, nowMs: number): WatchRecent[] {
  const today = jstDate(nowMs);
  const out: WatchRecent[] = [];
  for (let i = 0; i < 7; i++) {
    const d = addDays(today, -i);
    const st = days[d];
    const m = st?.plan ? /^(\d{2}:\d{2})\/(\d+)$/.exec(st.plan) : null;
    if (!st || !m) continue;
    const startMs = Date.parse(`${d}T${m[1]}:00+09:00`);
    const endMs = startMs + Number(m[2]) * 60_000;
    const base = { day: mdwLabel(d), span: `${m[1]}〜${jstHm(endMs)}` };
    if (st.enter !== undefined) out.push({ ...base, state: "in", enter: jstHm(st.enter) });
    else out.push({ ...base, state: nowMs <= endMs ? "soon" : "none" });
  }
  return out;
}

/** 「予定◯回のうち◯回に入室」を、日ごとの記録から数える（その週の月曜から7日） */
export function watchWeekCounts(dates: string[], days: Record<string, DayState>): { planned: number; entered: number } {
  let planned = 0;
  let entered = 0;
  for (const d of dates) {
    const st = days[d];
    if (!st?.plan) continue;
    planned++;
    if (st.enter !== undefined) entered++;
  }
  return { planned, entered };
}

// ---------- 見本（保護者の方のページに出す。本物のメールと同じ関数で作る。数字は架空） ----------

/** 届くメールの決まり（画面の文に使う） */
export const WATCH = { lateMin: MIMAMORI.lateMin, reportAfterMin: MIMAMORI.reportAfterMin, earlyMin: MIMAMORI.earlyMin, earliest: MIMAMORI.earliest, latestEnd: MIMAMORI.latestEnd } as const;

export function watchSamples(): { label: string; when: string; mail: Mail }[] {
  const c: WatchConfig = { days: { 1: "19:00", 3: "19:00", 5: "19:00" }, length: 60, paused: false };
  const s = watchSession("2027-01-13", c)!; // 水曜
  const key = "x".repeat(32);
  const strip = (m: Mail): Mail => ({ subject: m.subject, text: m.text.split("\n――――――――")[0].trim() });
  return [
    { label: "未着のお知らせ", when: `予定の時刻から${WATCH.lateMin}分たっても、入室がないとき`, mail: strip(watchLateMail(SAMPLE_NICK, s, s.startMs + WATCH.lateMin * 60_000, key)) },
    {
      label: "当日の報告",
      when: `予定の終わりの${WATCH.reportAfterMin}分後`,
      mail: strip(watchDailyMail(SAMPLE_NICK, s, { enterMs: s.startMs + 2 * 60_000, focusMin: 50, completed: 2, solved: 24, correct: 0, moshi: 1, units: ["連立方程式", "一次関数"] }, key)),
    },
  ];
}

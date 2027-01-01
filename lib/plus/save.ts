import { PLUS } from "./config";

// プラスルームの「セーブ」（2026-12-31。docs/plus-room.md の「セーブ」）。
// 学習の記録は、いままでどおり端末（localStorage）に書く。プラスルームの人は、それをサーバーに写して、どの端末でも続きから使えるようにする。
// プラスルームでない人は、切りかえの日（PLUS.wipeFrom）から「その日かぎり」（朝4時に消す）。
// ここは純粋な関数と値だけ（画面にも DB にも触らない）。動かすのは lib/plus/sync-core.ts、画面は components/plus/PlusSync.tsx、サーバーは app/api/plus/save。
//
// 写すのは、下の一覧にあるキーだけ（一覧に無いキーは、写さないし、消さない）。入れていないもの：
//   ・設定と表示（学年・都道府県のえらび方、閉じた帯、チュートリアルを見た印 など）
//   ・自由に書いた文（テストメーカー・日めくりの題、松陰の「志」など。「どこにも送らない」と書いてある）
//   ・自習室の端末の状態（aoharu-room-v1。動いているタイマーをほかの端末に写さないため。集中の記録は、もとからサーバーにある）
//   ・入試モードの「登録なしは端末で1回」の印（aoharu.exam.trial.v1。消すと、毎日1回になってしまう）
//   ・添削の前回の点（別の商品）
// まちがいノートには、記述の問題で自分が書いた答えの文字が入っている（学習の答え。自由に書く欄ではないので、記録として写す）。

/** 写す記録の一覧（key＝端末の localStorage のキー、label＝画面に出す名前） */
export const SAVE_ITEMS = [
  { key: "aoharu_learn_v1", label: "単元の進み具合" },
  { key: "aoharu_unit_flow_v1", label: "単元の流れ（授業・確認・模試）" },
  { key: "aoharu_lecture_read_v1", label: "読んだ授業" },
  { key: "aoharu_drill_v1", label: "ドリル" },
  { key: "aoharu_math_v1", label: "計算" },
  { key: "aoharu_sansu_v1", label: "算数" },
  { key: "aoharu_kousuu_v1", label: "高校数学" },
  { key: "aoharu_words_v1", label: "英単語" },
  { key: "aoharu_words_kitaeru_v1", label: "英単語（きたえる）" },
  { key: "aoharu:mistakes:v1", label: "まちがいノート" },
  { key: "aoharu.zukan.v1", label: "つまずき図鑑" },
  { key: "aoharu.moshi.results.v1", label: "単元模試の結果" },
  { key: "aoharu.exam.results.v1", label: "模試・過去問チャレンジの結果" },
  { key: "aoharu.sakanobori.mastery.v1", label: "さかのぼり" },
  // オシエルは、習得と回ごとの評価だけ（会話の文は入っていない）。ツッコミ学習は、ベストと回ごとの点
  { key: "aoharu:oshieru:v1", label: "オシエル" },
  { key: "aoharu:tsukkomi:v1", label: "ツッコミ学習" },
  { key: "aoharu.gakko.attendance.v1", label: "あたらしいがっこう（通った日）" },
  { key: "aoharu.gakko.plan.v1", label: "あたらしいがっこう（時間割）" },
  { key: "aoharu.gakko.review.v1", label: "あたらしいがっこう（復習）" },
  { key: "aoharu_teiki_v1", label: "定期テストの計画" },
  { key: "aoharu_haru_v1", label: "春の計画" },
  { key: "aoharu_kentei_plan_v1", label: "検定の計画" },
  { key: "aoharu-course-v1", label: "直前コースの計画（大学入試）" },
  { key: "aoharu-course-kyotsu-v1", label: "直前コースの計画（共通テスト）" },
  { key: "aoharu-course-koko-v1", label: "直前コースの計画（公立高校入試）" },
  { key: "aoharu-course-shikoko-v1", label: "直前コースの計画（私立高校入試）" },
  { key: "aoharu-course-today", label: "直前コース（きょうの分）" },
  { key: "aoharu.kyoto.stamp.v1", label: "京都スタンプ" },
  { key: "aoharu_fuyu_v1", label: "冬期講習（スタンプと修了証）" },
  // プラスルームの部屋で決めたもの（lib/plus/goal.ts。えらんだもの・日付・数字だけ。自由に書いた文は入っていない）
  { key: "aoharu.plus.goal.v1", label: "次のテストの目標（日・範囲・目標点）" },
  { key: "aoharu.plus.focus.v1", label: "集中タイマーの記録" },
  // カードの記録（lib/deck/store.ts の aoharu_deck_<束>_v1。カードごとの「箱」と「次に出す日」だけ。2027-01-01 じゅんさん決定で足した）
  // 束を足したら、ここにも足す（scripts/check-plus-keep.ts が、足し忘れを見つける）
  { key: "aoharu_deck_kanji-e_v1", label: "漢字カード（小学校）" },
  { key: "aoharu_deck_todofuken_v1", label: "47都道府県カード" },
  { key: "aoharu_deck_kotowaza_v1", label: "ことわざ・慣用句カード" },
  { key: "aoharu_deck_chu-tango_v1", label: "中学英単語カード" },
  { key: "aoharu_deck_jukugo_v1", label: "英熟語カード" },
  { key: "aoharu_deck_kobun-tango_v1", label: "古文単語カード" },
  { key: "aoharu_deck_terms-rika_v1", label: "用語カード（小学校の理科）" },
  { key: "aoharu_deck_terms-shakai_v1", label: "用語カード（小学校の社会）" },
  { key: "aoharu_deck_terms-chu-rika_v1", label: "用語カード（中学の理科）" },
  { key: "aoharu_deck_terms-chu-shakai_v1", label: "用語カード（中学の社会）" },
  { key: "aoharu_deck_terms-ko-rika_v1", label: "用語カード（高校の理科）" },
  { key: "aoharu_deck_terms-ko-chireki_v1", label: "用語カード（高校の地理歴史）" },
  { key: "aoharu_deck_terms-ko-komin_v1", label: "用語カード（高校の公民）" },
  { key: "aoharu_deck_terms-ko-joho_v1", label: "用語カード（情報Ⅰ）" },
] as const;

export type SaveKey = (typeof SAVE_ITEMS)[number]["key"];
export const SAVE_KEYS: readonly SaveKey[] = SAVE_ITEMS.map((i) => i.key);
const KEY_SET: ReadonlySet<string> = new Set(SAVE_KEYS);
export const isSaveKey = (k: unknown): k is SaveKey => typeof k === "string" && KEY_SET.has(k);

/** 「その日かぎり」にしない期限（この日の終わりまでは、プラスルームでない人の端末でも消さない） */
export const KEEP_UNTIL: Partial<Record<SaveKey, string>> = { aoharu_fuyu_v1: PLUS.fuyuKeepUntil };

/**
 * 学習便のログ（components/station/LearnLogSync.tsx）が「前に送ったときから増えた分」を数えている記録。
 * 同期や「その日かぎり」でまとめて書きかわったら、数え直しの印（GEN_KEY）を進める（受け取った過去の分を、きょうの学習として送らないため）。
 */
export const LOG_KEYS: readonly SaveKey[] = ["aoharu.sakanobori.mastery.v1", "aoharu.moshi.results.v1"];

/** 1つのキーの値の長さの上限（文字）。こえたものは写さない（端末では、そのまま使える） */
export const MAX_VALUE_CHARS = 400_000;
/** 1回の送信にまとめる長さの上限（文字） */
export const MAX_BATCH_CHARS = 700_000;
/** 1回の読みこみで受け取るキーの数の上限 */
export const LOAD_CHUNK = 6;

/** この端末で、さいごに分かった状態（"plus"＝プラスルーム／"no"＝ちがう）。お知らせの帯（components/plus/PlusNotice.tsx）が読む。書くのは PlusSync */
export const STATE_KEY = "aoharu.plus.state";
export const STATE_EVENT = "aoharu-plus-state";

/** 合わせた印（端末の中。だれの記録か＋キーごとに、前に合わせたときのサーバーの時刻と値のハッシュ） */
export const META_KEY = "aoharu.plus.sync.v1";
/** 1日の区切りの印（さいごに見た日。「その日かぎり」で使う） */
export const DAY_KEY = "aoharu.plus.day.v1";
/** サーバーの値に置きかえる前の、まだ写していなかった値の控え（端末の中だけ。キーごとに1つ） */
export const BACKUP_PREFIX = "aoharu.plus.backup.";
/** 公開の前に、管理者の端末でだけ同期をためすための印（/plus を管理者として開くと付く） */
export const PREVIEW_KEY = "aoharu.plus.preview";
/** 記録がまとめて書きかわった回数（LOG_KEYS のどれかを、同期や「その日かぎり」で書きかえたら進む） */
export const GEN_KEY = "aoharu.plus.gen.v1";

export interface Remote {
  /** 値。null＝消した（消したことも、ほかの端末に伝える） */
  v: string | null;
  /** サーバーでの時刻（ms）。キーごとに、書くたびに大きくなる（版の番号をかねる） */
  at: number;
}
/** 端末から送る1つぶん。base＝端末がさいごに見たサーバーの時刻（サーバーに無いと思っているときは 0） */
export interface PushItem extends Remote {
  base: number;
}
export interface MetaEntry {
  /** 前に合わせたときの、サーバーの時刻 */
  at: number;
  /** 前に合わせたときの、値のハッシュ */
  h: string;
  /** 端末で変わったのに、まだ送れていない値のハッシュと、変わったと気づいた時刻 */
  dirtyH?: string;
  dirtyAt?: number;
}
export interface MetaFile {
  /** だれの記録か（ユーザーIDのハッシュ。まだだれも合わせていない端末は ""） */
  u: string;
  k: Record<string, MetaEntry>;
}

/** 値のハッシュ（FNV-1a 32bit＋長さ）。null は "" */
export function hashOf(v: string | null): string {
  if (v === null) return "";
  let h = 0x811c9dc5;
  for (let i = 0; i < v.length; i++) {
    h ^= v.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `${(h >>> 0).toString(36)}.${v.length.toString(36)}`;
}

/**
 * サーバーの時刻だけを見て決められること（純粋な関数）。値を読まないと決められないときは "need"。
 *   local    … この端末の値（無ければ null）
 *   meta     … 前に合わせたときの印（はじめて合わせるキーでは undefined）
 *   remoteAt … サーバーの時刻（サーバーに無ければ undefined）
 */
export function decideHead(local: string | null, meta: MetaEntry | undefined, remoteAt: number | undefined): "none" | "push" | "need" {
  if (remoteAt === undefined) return local !== null ? "push" : "none";
  if (!meta || remoteAt !== meta.at) return "need";
  return hashOf(local) !== meta.h ? "push" : "none";
}

export type Decision = "none" | "push" | "pull";

/**
 * 1つのキーについて、どうするか（純粋な関数）。
 *   ・サーバーに無い → 端末に値があれば送る
 *   ・サーバーが、前に合わせたときから変わっていない → 端末で変わっていれば送る
 *   ・サーバーだけ変わった → 受け取る
 *   ・両方で変わった → 新しいほう（端末で変わったと気づいた時刻と、サーバーの時刻をくらべる。端末の時刻が分からないときは、サーバー）
 *   ・はじめて合わせるキーで、サーバーにも端末にも値がある → サーバーを受け取る（端末の値は、控えに残す。lib/plus/sync-core.ts）
 */
export function decide(local: string | null, meta: MetaEntry | undefined, remote: Remote | undefined): Decision {
  const head = decideHead(local, meta, remote?.at);
  if (head !== "need" || !remote) return head === "need" ? "none" : head;
  const h = hashOf(local);
  if (hashOf(remote.v) === h) return "none";
  if (!meta || h === meta.h) return "pull";
  return (meta.dirtyAt ?? 0) > remote.at ? "push" : "pull";
}

/**
 * サーバーが、送られてきた1つぶんを書くかどうか（純粋な関数）。書くなら新しい時刻、書かないなら null。
 *   cur … いまサーバーにある値の時刻（無ければ 0）
 * 端末が見ていた時刻（base）と、いまの時刻がちがうときは書かない（ほかの端末が先に書いた。端末は、受け取ってから決め直す）。
 * 時刻は、いつも前より大きくする。端末の時計が1日より先に進んでいるときは、いまの時刻にそろえる。
 */
export function acceptAt(cur: number, item: PushItem, now: number): number | null {
  if (item.base !== cur) return null;
  return Math.max(Math.min(item.at, now + 86_400_000), cur + 1);
}

/** 「1日」の名前（日本時間。朝 PLUS.dayStartsAtHour 時に切りかわる）。例 "2027-01-23" */
export function dayKeyJst(now: number): string {
  return new Date(now + (9 - PLUS.dayStartsAtHour) * 3_600_000).toISOString().slice(0, 10);
}

/** 切りかえの時刻（PLUS.wipeFrom の朝4時・日本時間） */
export const wipeStart = () => Date.parse(`${PLUS.wipeFrom}T${String(PLUS.dayStartsAtHour).padStart(2, "0")}:00:00+09:00`);

/**
 * プラスルームでない人の端末で、きょう消すキー（純粋な関数）。
 *   live    … プラスルームを公開している
 *   lastDay … さいごに見た日（DAY_KEY の値。はじめてなら null）
 * 公開の前・切りかえの日（PLUS.wipeFrom の朝4時）より前・同じ日のうちは、何も消さない。
 */
export function wipeList(now: number, lastDay: string | null, live: boolean): SaveKey[] {
  if (!live || now < wipeStart()) return [];
  const today = dayKeyJst(now);
  if (lastDay === today) return [];
  return SAVE_KEYS.filter((k) => {
    const until = KEEP_UNTIL[k];
    return !until || today > until;
  });
}

/** 予告を出す期間か（切りかえの noticeDays 日前から、切りかえまで。公開のあとだけ） */
export function inNotice(now: number, live: boolean): boolean {
  if (!live) return false;
  const wipe = wipeStart();
  return now < wipe && now >= wipe - PLUS.noticeDays * 86_400_000;
}

const okAt = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n) && n >= 0;

/** サーバーに届いた1つぶんの形を確かめる */
export function checkPush(key: unknown, item: unknown): { ok: true; key: SaveKey; value: PushItem } | { ok: false; reason: "key" | "shape" | "size" } {
  if (!isSaveKey(key)) return { ok: false, reason: "key" };
  const it = (item && typeof item === "object" ? item : {}) as { v?: unknown; at?: unknown; base?: unknown };
  if (!(typeof it.v === "string" || it.v === null) || !okAt(it.at) || it.at <= 0 || !okAt(it.base)) return { ok: false, reason: "shape" };
  if (typeof it.v === "string" && it.v.length > MAX_VALUE_CHARS) return { ok: false, reason: "size" };
  return { ok: true, key, value: { v: it.v, at: Math.floor(it.at), base: Math.floor(it.base) } };
}

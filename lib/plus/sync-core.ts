import { BACKUP_PREFIX, DAY_KEY, GEN_KEY, LOAD_CHUNK, LOG_KEYS, MAX_BATCH_CHARS, MAX_VALUE_CHARS, META_KEY, SAVE_KEYS, dayKeyJst, decide, decideHead, hashOf, wipeList, type MetaEntry, type MetaFile, type PushItem, type Remote } from "./save";

// 「セーブ」を動かす中心（画面にも通信にも直接は触らない。入れ物 SyncIO をとおす。点検 scripts/check-plus-save.ts が、にせの端末とにせのサーバーで動かす）。
//   syncPull    … ページを開いたとき・もどってきたとき。サーバーの記録を受け取り、端末だけにある記録を送る
//   syncPush    … 開いているあいだ（10秒ごと）。端末で変わった記録を送る
//   pending     … ページを離れるときに、まとめて送る分
//   wipeDay     … プラスルームでない人の端末で、日付が変わったら「その日かぎり」の記録を消す
//   markDay     … プラスルームの人の端末で、きょうの印だけ付ける（使えなくなった日に、その日の分をすぐには消さないため）
//   clearSynced … ログアウトしたとき、サーバーに写してある記録を端末から消す
// 決まり（どちらを残すか・サーバーが書くかどうか）は lib/plus/save.ts。

export interface SyncIO {
  now(): number;
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
  /** サーバーにある記録の時刻だけを受け取る。通信できない・分からないときは null */
  heads(): Promise<{ plus: boolean; heads: Record<string, number> } | null>;
  /** 値を受け取る（1回に LOAD_CHUNK こまで）。通信できないときは null */
  load(keys: string[]): Promise<Record<string, Remote> | null>;
  /** 送る。書けたキーと、その新しい時刻を返す。通信できないときは null */
  push(items: Record<string, PushItem>): Promise<Record<string, number> | null>;
  /** 書きかえた（消した）キーを、画面に知らせる */
  applied?(keys: string[]): void;
}
type Local = Pick<SyncIO, "now" | "get" | "set" | "remove" | "applied">;

export function readMeta(io: Pick<SyncIO, "get">): MetaFile {
  try {
    const v = JSON.parse(io.get(META_KEY) ?? "null") as Partial<MetaFile> | null;
    if (v && typeof v === "object" && typeof v.u === "string" && v.k && typeof v.k === "object" && !Array.isArray(v.k)) return { u: v.u, k: v.k as Record<string, MetaEntry> };
  } catch {
    // こわれていたら、まだ合わせていない端末として始める
  }
  return { u: "", k: {} };
}

function writeMeta(io: Pick<SyncIO, "set">, meta: MetaFile): boolean {
  try {
    io.set(META_KEY, JSON.stringify(meta));
    return true;
  } catch {
    return false;
  }
}

function getLocal(io: Pick<SyncIO, "get">, k: string): string | null {
  try {
    return io.get(k);
  } catch {
    return null;
  }
}

function put(io: Pick<SyncIO, "set" | "remove">, k: string, v: string | null): boolean {
  try {
    if (v === null) io.remove(k);
    else io.set(k, v);
    return true;
  } catch {
    return false; // 端末に書けなかった（容量など）。印は動かさないので、次の回にもう一度ためす
  }
}

function backup(io: Pick<SyncIO, "set">, k: string, local: string) {
  try {
    io.set(BACKUP_PREFIX + k, local);
  } catch {
    // 控えを書けなくても続ける
  }
}

/** 学習便のログが数えている記録を、まとめて書きかえた：数え直しの印を進める（components/station/LearnLogSync.tsx が見る） */
function bumpGen(io: Pick<SyncIO, "get" | "set">, keys: string[]) {
  if (!keys.some((k) => (LOG_KEYS as readonly string[]).includes(k))) return;
  try {
    io.set(GEN_KEY, String((Number(io.get(GEN_KEY)) || 0) + 1));
  } catch {
    // 書けなくても続ける
  }
}

/** 送る1つぶん。時刻は、端末で変わったと気づいた時刻（分からなければ、いま）。サーバーの時刻より必ず大きくする */
function item(local: string | null, m: MetaEntry | undefined, now: number, base: number): PushItem {
  const dirtyAt = m?.dirtyAt && m.dirtyH === hashOf(local) ? m.dirtyAt : now;
  return { v: local, at: Math.max(dirtyAt, base + 1), base };
}

const size = (it: PushItem) => it.v?.length ?? 0;

/** 長さの上限をこえないように、いくつかに分けて送る。書けたキーの印を付ける */
async function pushAll(io: SyncIO, user: string, items: Record<string, PushItem>): Promise<{ sent: number; stored: number }> {
  const keys = Object.keys(items).filter((k) => size(items[k]) <= MAX_VALUE_CHARS);
  let sent = 0;
  let stored = 0;
  for (let i = 0; i < keys.length; ) {
    const batch: Record<string, PushItem> = {};
    let total = 0;
    let n = 0;
    while (i < keys.length && (n === 0 || total + size(items[keys[i]]) <= MAX_BATCH_CHARS)) {
      batch[keys[i]] = items[keys[i]];
      total += size(items[keys[i]]);
      n++;
      i++;
    }
    const got = await io.push(batch);
    if (!got) break; // 通信できない：ここまで（次の回に、もう一度送る）
    sent += n;
    const meta = readMeta(io);
    if (meta.u !== user) break; // 待っているあいだに、ほかの人に切りかわった（別のタブ）：印を動かさない
    for (const [k, at] of Object.entries(got)) {
      if (!batch[k] || typeof at !== "number") continue;
      meta.k[k] = { at, h: hashOf(batch[k].v) };
      stored++;
    }
    writeMeta(io, meta);
  }
  return { sent, stored };
}

export type PullState = "plus" | "no" | "offline";

export async function syncPull(io: SyncIO, user: string): Promise<PullState> {
  const res = await io.heads();
  if (!res) return "offline";
  if (!res.plus) return "no";
  const first = readMeta(io);
  // ほかの人が合わせていた端末（きょうだいで1台を使う など）：この人のサーバーの記録にそろえる。端末にある記録を、この人のものとして送らない
  const foreign = first.u !== "" && first.u !== user;
  // 値を読まないと決められないキーを、先に受け取る
  const need = SAVE_KEYS.filter((k) => res.heads[k] !== undefined && (foreign || decideHead(getLocal(io, k), first.k[k], res.heads[k]) === "need"));
  const loaded: Record<string, Remote> = {};
  for (let i = 0; i < need.length; i += LOAD_CHUNK) {
    const got = await io.load(need.slice(i, i + LOAD_CHUNK));
    if (!got) break; // 受け取れなかった分は、次の回
    Object.assign(loaded, got);
  }

  // ここからは、待たずに一気に決める（途中で、ほかのタブや画面の書きこみが入らないように）
  const before = readMeta(io);
  if (before.u !== first.u) return "offline"; // 受け取っているあいだに、別のタブが合わせ直した：次の回にまかせる
  const meta: MetaFile = { u: user, k: foreign ? {} : before.k };
  if (!writeMeta(io, meta)) return "offline"; // 印を書けない端末（容量・設定）では、合わせない
  const toPush: Record<string, PushItem> = {};
  const applied: string[] = [];
  const now = io.now();
  for (const k of SAVE_KEYS) {
    const local = getLocal(io, k);
    const old = before.k[k];
    const at = res.heads[k];
    // まだ（だれの）サーバーにも写していない値か。置きかえる前に、控えに残す
    const unsynced = local !== null && (!old || hashOf(local) !== old.h);

    if (foreign) {
      const r: Remote | undefined = at === undefined ? { v: null, at: 0 } : loaded[k];
      if (!r) continue;
      if (hashOf(r.v) !== hashOf(local)) {
        if (unsynced && local !== null) backup(io, k, local);
        if (!put(io, k, r.v)) continue;
        applied.push(k);
      }
      if (at !== undefined) meta.k[k] = { at: r.at, h: hashOf(r.v) };
      continue;
    }

    const head = decideHead(local, old, at);
    if (head === "none") continue;
    if (head === "push") {
      toPush[k] = item(local, old, now, at ?? 0);
      continue;
    }
    const r = loaded[k];
    if (!r) continue;
    const d = decide(local, old, r);
    if (d === "pull") {
      if (unsynced && local !== null) backup(io, k, local);
      if (!put(io, k, r.v)) continue;
      meta.k[k] = { at: r.at, h: hashOf(r.v) };
      applied.push(k);
    } else if (d === "push") {
      toPush[k] = item(local, old, now, r.at);
    } else {
      meta.k[k] = { at: r.at, h: hashOf(local) }; // 中身は同じ：印だけ合わせる
    }
  }
  writeMeta(io, meta);
  bumpGen(io, applied);
  if (applied.length) io.applied?.(applied);
  if (Object.keys(toPush).length) await pushAll(io, user, toPush);
  return "plus";
}

/** この端末で変わった記録を集める。changed＝印を書き直す必要があるか */
function collect(io: Pick<SyncIO, "get" | "now">, meta: MetaFile): { items: Record<string, PushItem>; changed: boolean } {
  const now = io.now();
  const items: Record<string, PushItem> = {};
  let changed = false;
  for (const k of SAVE_KEYS) {
    const local = getLocal(io, k);
    const m = meta.k[k];
    if (!m && local === null) continue;
    const h = hashOf(local);
    if (m && m.h === h) {
      if (m.dirtyH !== undefined) {
        meta.k[k] = { at: m.at, h: m.h }; // もとの値にもどった
        changed = true;
      }
      continue;
    }
    // 変わったと気づいた時刻を、印に残す（送れなかったときも、次に受け取るときに「どちらが新しいか」をくらべられる）
    if (!m || m.dirtyH !== h) {
      meta.k[k] = { at: m?.at ?? 0, h: m?.h ?? "", dirtyH: h, dirtyAt: now };
      changed = true;
    }
    items[k] = item(local, meta.k[k], now, meta.k[k].at);
  }
  return { items, changed };
}

/** 端末で変わった記録を送る。sent＝送った数、stored＝サーバーが書いた数（少ないときは、ほかの端末が先に書いている → 受け取り直す） */
export async function syncPush(io: SyncIO, user: string): Promise<{ sent: number; stored: number }> {
  const meta = readMeta(io);
  if (meta.u !== user) return { sent: 0, stored: 0 }; // まだ受け取っていない端末からは、送らない（サーバーの記録を、知らずに上書きしないため）
  const { items, changed } = collect(io, meta);
  if (changed) writeMeta(io, meta);
  return Object.keys(items).length ? pushAll(io, user, items) : { sent: 0, stored: 0 };
}

/** いま送っていない変更（ページを離れるときに、まとめて送る用。1回ぶんの長さまで）。印は動かさない */
export function pending(io: Pick<SyncIO, "get" | "now">, user: string): Record<string, PushItem> {
  const meta = readMeta(io);
  if (meta.u !== user) return {};
  const out: Record<string, PushItem> = {};
  let total = 0;
  for (const [k, it] of Object.entries(collect(io, meta).items)) {
    if (size(it) > MAX_VALUE_CHARS || total + size(it) > MAX_BATCH_CHARS) continue;
    out[k] = it;
    total += size(it);
  }
  return out;
}

/** プラスルームでない人の端末：日付が変わっていたら、「その日かぎり」の記録を消す。消したキーを返す */
export function wipeDay(io: Local, live: boolean): string[] {
  const now = io.now();
  let last: string | null = null;
  try {
    last = io.get(DAY_KEY);
  } catch {
    return [];
  }
  const list = wipeList(now, last, live);
  const removed: string[] = [];
  for (const k of list) {
    if (getLocal(io, k) !== null && put(io, k, null)) removed.push(k);
  }
  try {
    if (list.length) io.remove(META_KEY);
    io.set(DAY_KEY, dayKeyJst(now));
  } catch {
    // 印を書けなくても続ける
  }
  bumpGen(io, removed);
  if (removed.length) io.applied?.(removed);
  return removed;
}

/** プラスルームの人の端末：きょうの印だけ付ける（使えなくなったその日は、次の朝4時まで端末の記録を消さない） */
export function markDay(io: Pick<SyncIO, "now" | "set">) {
  try {
    io.set(DAY_KEY, dayKeyJst(io.now()));
  } catch {
    // 書けなくても続ける
  }
}

/**
 * ログアウトしたとき：サーバーに写してある記録を、この端末から消す（次にこの端末を使う人に見せないため。ログインすれば、また受け取れる）。
 * まだ写していない値（送る前に変わった・長すぎて写せない）は、消さずに残す。
 */
export function clearSynced(io: Local): string[] {
  const meta = readMeta(io);
  if (meta.u === "") return [];
  const removed: string[] = [];
  for (const k of SAVE_KEYS) {
    const m = meta.k[k];
    const local = getLocal(io, k);
    if (local !== null && m && m.at > 0 && hashOf(local) === m.h && put(io, k, null)) removed.push(k);
  }
  try {
    io.remove(META_KEY);
  } catch {
    // 消せなくても続ける
  }
  bumpGen(io, removed);
  if (removed.length) io.applied?.(removed);
  return removed;
}

// プラスルームの「セーブ」の点検（lib/plus/save.ts・sync-core.ts）。にせの端末と、にせのサーバーで動かす。
//   npx tsx scripts/check-plus-save.ts
import http from "node:http";
import type { AddressInfo } from "node:net";
import { MOSHI_RESULTS_KEY } from "../lib/moshi/results";
import { PLUS } from "../lib/plus/config";
import { BACKUP_PREFIX, DAY_KEY, GEN_KEY, KEEP_UNTIL, LOAD_CHUNK, LOG_KEYS, MAX_BATCH_CHARS, MAX_VALUE_CHARS, META_KEY, SAVE_ITEMS, SAVE_KEYS, acceptAt, checkPush, dayKeyJst, decide, decideHead, hashOf, inNotice, isSaveKey, wipeList, type MetaEntry, type Remote } from "../lib/plus/save";
import { handleSave, rowKey, type SaveDb } from "../lib/plus/save-server";
import { clearSynced, markDay, pending, readMeta, syncPull, syncPush, wipeDay, type SyncIO } from "../lib/plus/sync-core";
import { httpIO } from "../lib/plus/sync-io";
import { MASTERY_KEY } from "../lib/sakanobori/mastery";

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

// ---- 手元のサーバー（本番の窓口と同じ関数 handleSave を、にせの DB で動かす。端末側も、本番と同じ httpIO でつなぐ）
class Server {
  db = new Map<string, { value: string; at: number }>();
  plus = new Set<string>();
  online = true;
  /** 0 でないとき：どの呼び出しにも、この状態で答える（401・404・503 のとき、端末が何もしないことを確かめる） */
  status = 0;
  pushes = 0;
  loads: string[][] = [];
  problems: string[] = [];
  url = "";
  private srv = http.createServer((req, res) => void this.handle(req, res));
  constructor(public clock: { t: number }) {}
  async start() {
    await new Promise<void>((done) => this.srv.listen(0, "127.0.0.1", done));
    this.url = `http://127.0.0.1:${(this.srv.address() as AddressInfo).port}/api/plus/save`;
    return this;
  }
  private saveDb: SaveDb = {
    times: async (keys) => new Map(keys.flatMap((k) => (this.db.has(k) ? [[k, this.db.get(k)!.at] as [string, number]] : []))),
    rows: async (keys) => new Map(keys.flatMap((k) => (this.db.has(k) ? [[k, { ...this.db.get(k)! }] as [string, { value: string; at: number }]] : []))),
    upsert: async (rows) => {
      for (const r of rows) {
        if (r.value.includes("\u0000")) this.problems.push("DB に書く文字列に、NUL の文字がそのまま入っている");
        this.db.set(r.key, { value: r.value, at: r.at });
      }
    },
  };
  private async handle(req: http.IncomingMessage, res: http.ServerResponse) {
    if (!this.online) return void req.socket.destroy();
    const send = (status: number, body: unknown) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    req.setEncoding("utf8");
    let body = "";
    for await (const chunk of req) body += chunk;
    if (this.status) return send(this.status, { plus: false });
    const user = String(req.headers["x-test-user"] ?? "");
    if (!user) return send(401, { plus: false, reason: "auth_required" });
    if (!this.plus.has(user)) return send(200, { plus: false });
    const keys = new URL(req.url ?? "/", "http://x").searchParams.get("keys");
    if (req.method === "GET" && keys !== null) {
      if (keys.split(",").length > LOAD_CHUNK) this.problems.push("1回に受け取るキーが多すぎる");
      this.loads.push(keys.split(","));
    }
    if (req.method === "POST") this.pushes++;
    const out = await handleSave(this.saveDb, user, { method: req.method === "POST" ? "POST" : "GET", keys, body }, this.clock.t);
    send(out.status, out.body);
  }
  /** その人のサーバーの記録（点検用ののぞき窓） */
  of(user: string) {
    const db = this.db;
    return {
      get(k: string): Remote | undefined {
        const row = db.get(rowKey(user, k));
        return row ? { v: (JSON.parse(row.value) as { v: string | null }).v, at: row.at } : undefined;
      },
      has: (k: string) => db.has(rowKey(user, k)),
      set: (k: string, r: Remote) => void db.set(rowKey(user, k), { value: JSON.stringify({ v: r.v }), at: r.at }),
    };
  }
  dump(user: string) {
    return JSON.stringify([...this.db].filter(([k]) => k.startsWith(rowKey(user, ""))));
  }
}

class Device {
  store = new Map<string, string>();
  applied: string[] = [];
  user = "";
  /** この端末の時計のずれ（ms） */
  skew = 0;
  io: SyncIO;
  constructor(
    public server: Server,
    public clock: { t: number },
  ) {
    this.io = httpIO({
      url: server.url,
      fetch: (url, init) => fetch(url, { ...init, headers: { ...((init?.headers as Record<string, string> | undefined) ?? {}), ...(this.user ? { "x-test-user": this.user } : {}) } }),
      store: () => ({ getItem: (k) => this.store.get(k) ?? null, setItem: (k, v) => void this.store.set(k, v), removeItem: (k) => void this.store.delete(k) }),
      now: () => this.clock.t + this.skew,
      applied: (keys) => void this.applied.push(...keys),
    });
  }
  pull() {
    return syncPull(this.io, this.user);
  }
  push() {
    return syncPush(this.io, this.user);
  }
  backupOf(k: string) {
    return this.store.get(BACKUP_PREFIX + k);
  }
}

const T0 = Date.parse("2027-01-10T10:00:00+09:00");
const K1 = "aoharu_learn_v1";
const K2 = "aoharu.zukan.v1";
const K3 = "aoharu_teiki_v1";
const K4 = "aoharu_drill_v1";
const MIN = 60_000;

async function main() {
  // ---- 一覧と、決まりの関数
  ok(new Set(SAVE_KEYS).size === SAVE_KEYS.length, "キーの一覧に、同じものが2つある");
  ok(isSaveKey(K1) && !isSaveKey("aoharu.learn.picker") && !isSaveKey("aoharu_testmaker_v1") && !isSaveKey("aoharu-room-v1") && !isSaveKey("aoharu.exam.trial.v1") && !isSaveKey(META_KEY) && !isSaveKey(GEN_KEY) && !isSaveKey(DAY_KEY), "設定・自由に書いた文・自習室の状態・お試しの印・同期の印は、一覧に入れない");
  ok(Object.keys(KEEP_UNTIL).every(isSaveKey), "消さない期限のキーが、一覧に無い");
  ok([...LOG_KEYS].sort().join() === [MASTERY_KEY, MOSHI_RESULTS_KEY].sort().join() && LOG_KEYS.every(isSaveKey), "学習便のログが数える記録（LOG_KEYS）が、lib/station/room.ts の takeSnap と合っていない");
  ok(hashOf(null) === "" && hashOf("") !== "" && hashOf("a") !== hashOf("b") && hashOf("abc") === hashOf("abc"), "hashOf");

  const r = (v: string | null, at: number): Remote => ({ v, at });
  const m = (at: number, v: string | null, dirty?: [string | null, number]): MetaEntry => ({ at, h: hashOf(v), ...(dirty ? { dirtyH: hashOf(dirty[0]), dirtyAt: dirty[1] } : {}) });
  ok(decide(null, undefined, undefined) === "none" && decide("x", undefined, undefined) === "push", "サーバーに無い：端末に値があれば送る");
  ok(decide(null, undefined, r("x", 5)) === "pull", "端末に無くて、サーバーにある：受け取る");
  ok(decide("x", undefined, r("x", 5)) === "none", "はじめてのキーで、同じ中身：何もしない");
  ok(decide("y", undefined, r("x", 5)) === "pull", "はじめてのキーで、ちがう中身：サーバーを受け取る");
  ok(decide("x", m(5, "x"), r("x", 5)) === "none", "変わっていない");
  ok(decide("y", m(5, "x"), r("x", 5)) === "push", "端末だけ変わった：送る");
  ok(decide("x", m(5, "x"), r("z", 9)) === "pull", "サーバーだけ変わった：受け取る");
  ok(decide("y", m(5, "x", ["y", 12]), r("z", 9)) === "push", "両方で変わった：端末のほうが新しければ送る");
  ok(decide("y", m(5, "x", ["y", 7]), r("z", 9)) === "pull", "両方で変わった：サーバーのほうが新しければ受け取る");
  ok(decide("y", m(5, "x"), r("z", 9)) === "pull", "両方で変わった：端末で変わった時刻が分からなければ、サーバーを受け取る");
  ok(decide("x", m(5, "x"), r(null, 9)) === "pull" && decide(null, m(5, "x"), r("x", 5)) === "push", "消したことも伝わる（受け取る・送る）");
  ok(decide("x", m(9, "x"), r("z", 5)) === "pull", "サーバーの時刻が前と「ちがう」なら、小さくても変わったとみる");
  // 時刻だけで決められるときは、値を読んでも同じ答えになる（値を読まずに決めてよい）
  let same = true;
  for (const local of [null, "x", "y"])
    for (const meta of [undefined, m(5, "x"), m(5, null), m(5, "x", ["y", 8])])
      for (const at of [undefined, 5, 9]) {
        const head = decideHead(local, meta, at);
        if (head === "need") continue;
        for (const v of [null, "x", "y", "z"]) if (decide(local, meta, at === undefined ? undefined : r(v, at)) !== head) same = false;
      }
  ok(same, "decideHead と decide の答えが合わない");

  ok(acceptAt(0, { v: "a", at: 100, base: 0 }, 1000) === 100, "サーバー：無いところに書く");
  ok(acceptAt(100, { v: "a", at: 200, base: 0 }, 1000) === null && acceptAt(100, { v: "a", at: 200, base: 50 }, 1000) === null, "サーバー：端末が見ていた時刻とちがえば書かない");
  ok(acceptAt(100, { v: "a", at: 90, base: 100 }, 1000) === 101, "サーバー：時刻は、いつも前より大きくする");
  ok(acceptAt(100, { v: "a", at: 1000 + 3 * 86_400_000, base: 100 }, 1000) === 1000 + 86_400_000, "サーバー：1日より先の時刻は、そろえる");
  ok(checkPush(K1, { v: "a", at: 1, base: 0 }).ok && checkPush(K1, { v: null, at: 1, base: 5 }).ok, "checkPush：ふつうの値・消した印");
  ok(!checkPush("aoharu.learn.picker", { v: "a", at: 1, base: 0 }).ok && !checkPush(K1, { v: 1, at: 1, base: 0 }).ok && !checkPush(K1, { v: "a", at: 0, base: 0 }).ok && !checkPush(K1, { v: "a", at: 1 }).ok && !checkPush(K1, { v: "a".repeat(MAX_VALUE_CHARS + 1), at: 1, base: 0 }).ok, "checkPush：一覧に無いキー・形のちがい・長すぎる値は受けつけない");
  ok(dayKeyJst(Date.parse("2027-01-23T03:59:00+09:00")) === "2027-01-22" && dayKeyJst(Date.parse("2027-01-23T04:00:00+09:00")) === "2027-01-23", "1日の区切りは、日本時間の朝4時");

  // ---- 1) 端末Aの記録が、サーバーに移る
  const clock = { t: T0 };
  const server = await new Server(clock).start();
  server.plus.add("X");
  const A = new Device(server, clock);
  A.user = "X";
  A.store.set(K1, '{"u1":1}');
  A.store.set(K2, '{"cards":{}}');
  A.store.set("aoharu.learn.picker", "chu2"); // 設定（写さない）
  ok((await A.pull()) === "plus", "A：プラスルーム");
  const X = server.of("X");
  ok(X.get(K1)?.v === '{"u1":1}' && X.get(K2)?.v === '{"cards":{}}' && !X.has("aoharu.learn.picker"), "A の記録がサーバーに移る（設定は移らない）");
  ok(readMeta(A.io).u === "X" && readMeta(A.io).k[K1]?.h === hashOf('{"u1":1}') && readMeta(A.io).k[K1]?.at === X.get(K1)?.at, "A：合わせた印が付く（だれの記録か・時刻・ハッシュ）");
  ok(server.loads.length === 0, "サーバーに何も無いときは、値を読みに行かない");

  // ---- 2) 端末B（新しい端末）が、続きから使える
  const B = new Device(server, clock);
  B.user = "X";
  clock.t += MIN;
  await B.pull();
  ok(B.store.get(K1) === '{"u1":1}' && B.store.get(K2) === '{"cards":{}}' && B.applied.includes(K1), "B：サーバーの記録を受け取る");
  ok(B.backupOf(K1) === undefined, "B：端末に値がなかったので、控えは作らない");
  ok(!B.store.has(GEN_KEY), "学習便のログが数える記録を受け取っていないので、数え直しの印は進まない");

  // ---- 3) Bで進めた分が、Aに届く（変わったキーだけを読む）
  clock.t += MIN;
  B.store.set(K1, '{"u1":1,"u2":1}');
  const p3 = await B.push();
  ok(p3.sent === 1 && p3.stored === 1 && X.get(K1)?.v === '{"u1":1,"u2":1}', "B：変わった分を送る");
  ok((await B.push()).sent === 0, "B：変わっていなければ送らない");
  clock.t += MIN;
  A.applied = [];
  server.loads = [];
  await A.pull();
  ok(A.store.get(K1) === '{"u1":1,"u2":1}' && A.applied.join() === K1, "A：Bで進めた分を受け取る（変わったキーだけ）");
  ok(server.loads.length === 1 && server.loads[0].join() === K1, "A：値を読むのは、変わったキーだけ");
  server.loads = [];
  await A.pull();
  ok(server.loads.length === 0, "何も変わっていなければ、値を読まない");

  // ---- 4) 両方で変わった：新しいほうが残り、古いほうは控えに残る
  server.online = false;
  clock.t += MIN;
  A.store.set(K1, '{"A":1}');
  await A.push(); // 送れない。変わったと気づいた時刻だけ残る
  const dirtyA = readMeta(A.io).k[K1]?.dirtyAt;
  ok(dirtyA === clock.t && X.get(K1)?.v === '{"u1":1,"u2":1}', "A：送れなかったときは、気づいた時刻を残す");
  ok(pending(A.io, "X")[K1]?.at === dirtyA && pending(A.io, "X")[K1]?.base === readMeta(A.io).k[K1]?.at, "A：ページを離れるときに送る分（気づいた時刻・見ていたサーバーの時刻つき）");
  ok(Object.keys(pending(A.io, "Y")).length === 0, "ほかの人としては、何も送らない");
  server.online = true;
  clock.t += MIN;
  B.store.set(K1, '{"B":1}');
  await B.push();
  clock.t += MIN;
  await A.pull();
  ok(A.store.get(K1) === '{"B":1}' && A.backupOf(K1) === '{"A":1}', "A：あとから変わった B の値を受け取り、自分の値は控えに残す");

  // ---- 5) 逆：端末のほうが新しければ、端末の値が残る
  server.online = false;
  clock.t += MIN;
  B.store.set(K2, '{"cards":{"b":1}}');
  await B.push();
  clock.t += MIN;
  A.store.set(K2, '{"cards":{"a":1}}');
  await A.push();
  server.online = true;
  clock.t += MIN;
  await B.pull(); // B が先に送る
  ok(X.get(K2)?.v === '{"cards":{"b":1}}', "B：先につながったので、B の値が入る");
  await A.pull(); // A のほうが、変わった時刻が新しい
  ok(X.get(K2)?.v === '{"cards":{"a":1}}' && A.store.get(K2) === '{"cards":{"a":1}}', "あとから変わった A の値が、サーバーに残る");
  clock.t += MIN;
  await B.pull();
  ok(B.store.get(K2) === '{"cards":{"a":1}}' && B.backupOf(K2) === undefined, "B：もう送ってあった自分の値は、控えにしない（サーバーに一度入った値）");

  // ---- 6) 消したことも伝わる
  clock.t += MIN;
  A.store.set(K3, '{"test":"2027-02-01"}');
  await A.push();
  await B.pull();
  ok(B.store.get(K3) === '{"test":"2027-02-01"}', "B：計画を受け取る");
  clock.t += MIN;
  A.store.delete(K3);
  await A.push();
  ok(X.get(K3)?.v === null, "A：消したことを送る");
  await B.pull();
  ok(!B.store.has(K3), "B：消したことを受け取る");
  clock.t += MIN;
  await A.pull();
  ok(!A.store.has(K3) && X.get(K3)?.v === null, "消したものが、よみがえらない");

  // ---- 7) ほかの端末が先に書いていたら、サーバーは書かない → 受け取り直して決める
  clock.t += MIN;
  A.store.set(K1, '{"A":2}');
  await A.push();
  clock.t += MIN;
  B.store.set(K1, '{"B":2}'); // B は、A が書いたことをまだ知らない
  const p7 = await B.push();
  ok(p7.sent === 1 && p7.stored === 0 && X.get(K1)?.v === '{"A":2}', "B：見ていた時刻とちがうので、サーバーは書かない（知らずに上書きしない）");
  await B.pull();
  ok(X.get(K1)?.v === '{"B":2}' && B.store.get(K1) === '{"B":2}', "B：受け取り直すと、あとから変わった B の値が入る");
  clock.t += MIN;
  await A.pull();
  ok(A.store.get(K1) === '{"B":2}', "A：B の値を受け取る");

  // ---- 8) はじめて合わせる端末に、登録の前の記録があるとき
  const C = new Device(server, clock);
  C.user = "X";
  C.store.set(K1, '{"guest":1}'); // サーバーにもある → サーバーを受け取り、端末の値は控えに
  C.store.set(K4, '{"guest":"drill"}'); // サーバーに無い → 登録の前の記録として、引きつぐ
  await C.pull();
  ok(C.store.get(K1) === '{"B":2}' && C.backupOf(K1) === '{"guest":1}', "C：サーバーの記録に置きかわり、登録の前の記録は控えに残る");
  ok(X.get(K4)?.v === '{"guest":"drill"}', "C：サーバーに無い記録は、引きつぐ");

  // ---- 9) きょうだいで1台：ほかの人の記録を、自分のものとして送らない
  server.plus.add("Y");
  const Y = server.of("Y");
  Y.set(K1, { v: '{"Y":1}', at: T0 - 5000 });
  const before9 = server.dump("Y");
  clock.t += MIN;
  C.store.set(K2, '{"cards":{"x-unsent":1}}'); // X が、まだ送っていない変更
  C.user = "Y"; // ログアウトせずに、Y がログインした
  C.applied = [];
  ok((await C.pull()) === "plus", "C：Y としてプラスルーム");
  ok(server.dump("Y") === before9, "X の記録は、Y のサーバーに1つも入らない");
  ok(C.store.get(K1) === '{"Y":1}' && !C.store.has(K2) && !C.store.has(K4), "C：Y のサーバーの記録だけになる（X の記録は端末から消える）");
  ok(C.backupOf(K2) === '{"cards":{"x-unsent":1}}', "C：X がまだ送っていなかった変更は、控えに残る");
  ok(readMeta(C.io).u === "Y" && Object.keys(readMeta(C.io).k).join() === K1, "C：印は Y のものになる");
  clock.t += MIN;
  C.store.set(K4, '{"Y":"drill"}');
  await C.push();
  ok(Y.get(K4)?.v === '{"Y":"drill"}' && X.get(K4)?.v === '{"guest":"drill"}', "C：Y の学習は Y に入り、X の記録は変わらない");
  C.user = "X";
  await C.pull();
  ok(C.store.get(K1) === '{"B":2}' && C.store.get(K4) === '{"guest":"drill"}' && C.store.get(K2) === '{"cards":{"a":1}}', "C：X にもどると、X の記録にもどる");
  ok(Y.get(K4)?.v === '{"Y":"drill"}' && Y.get(K1)?.v === '{"Y":1}' && !Y.has(K2), "Y のサーバーの記録は、そのまま");

  // ---- 10) まだ受け取っていない端末からは、送らない
  const D = new Device(server, clock);
  D.user = "X";
  D.store.set(K1, '{"D":1}');
  const p10 = await D.push();
  ok(p10.sent === 0 && X.get(K1)?.v === '{"B":2}', "D：受け取る前は、送らない");

  // ---- 11) ログアウト：写してある記録を端末から消す。まだ写していない値は残す
  clock.t += MIN;
  A.user = "X";
  await A.pull();
  A.store.set(K3, '{"test":"unsent"}'); // まだ送っていない
  A.applied = [];
  const cleared = clearSynced(A.io);
  ok(cleared.includes(K1) && cleared.includes(K2) && !A.store.has(K1) && !A.store.has(K2), "A：写してある記録が、端末から消える");
  ok(A.store.get(K3) === '{"test":"unsent"}' && A.store.get("aoharu.learn.picker") === "chu2" && !A.store.has(META_KEY), "A：まだ写していない値と設定は残る。印は消える");
  ok(A.applied.includes(K1), "A：消したことを画面に知らせる");
  ok(clearSynced(A.io).length === 0, "印が無い端末では、何も消さない");
  A.store.delete(K3);
  await A.pull();
  ok(A.store.get(K1) === '{"B":2}' && A.store.get(K2) === '{"cards":{"a":1}}', "A：ログインし直すと、記録がもどる");

  // ---- 12) つながらないとき・プラスルームでないとき
  server.online = false;
  const before12 = JSON.stringify([...A.store]);
  ok((await A.pull()) === "offline" && JSON.stringify([...A.store]) === before12, "つながらないとき：何も変えない");
  server.online = true;
  server.plus.delete("X");
  ok((await A.pull()) === "no" && JSON.stringify([...A.store]) === before12, "プラスルームでないとき：受け取りも送りもしない");
  server.plus.add("X");
  for (const status of [401, 404, 503]) {
    server.status = status;
    ok((await A.pull()) === "offline" && JSON.stringify([...A.store]) === before12, `サーバーが ${status} で答えたとき：「分からない」として、何も変えない（記録を消さない）`);
  }
  server.status = 0;
  const anon = new Device(server, clock);
  anon.store.set(K1, '{"anon":1}');
  ok((await anon.pull()) === "offline" && anon.store.get(K1) === '{"anon":1}', "ログインしていない呼び出し（401）：何もしない");

  // ---- 12b) 記号・日本語・NUL の文字が入った値も、そのまま往復する（まちがいノートのキーは、単元と問題文を NUL でつないでいる）
  clock.t += MIN;
  const nasty = JSON.stringify({ ["u1\u0000光合成で作られる「でんぷん」は?"]: { q: 'a"b\\c\n改行\t😀', mine: "ひかり" } }) + "\u0000raw";
  A.store.set("aoharu:mistakes:v1", nasty);
  await A.push();
  ok(X.get("aoharu:mistakes:v1")?.v === nasty, "記号・日本語・絵文字・NUL が入った値が、サーバーにそのまま入る");
  await B.pull();
  ok(B.store.get("aoharu:mistakes:v1") === nasty, "ほかの端末でも、そのまま受け取れる（コロンや点が入ったキーの名前も）");

  // ---- 13) 長すぎる値は送らない。たくさんあるときは、分けて送る・分けて受け取る
  const c2 = { t: T0 };
  const s2 = await new Server(c2).start();
  s2.plus.add("Z");
  const E = new Device(s2, c2);
  E.user = "Z";
  E.store.set(K1, "x".repeat(MAX_VALUE_CHARS + 1));
  E.store.set(K2, "y".repeat(300_000));
  E.store.set(K3, "z".repeat(300_000));
  E.store.set(K4, "w".repeat(300_000));
  await E.pull();
  const Z = s2.of("Z");
  ok(!Z.has(K1) && Z.has(K2) && Z.has(K3) && Z.has(K4), "長すぎる値は送らず、ほかは送る");
  ok(s2.pushes === 2, `30万字が3つ → 上限 ${MAX_BATCH_CHARS} 字ずつ、2回に分けて送る（${s2.pushes}回）`);
  ok(E.store.get(K1)?.length === MAX_VALUE_CHARS + 1, "長すぎる値も、端末ではそのまま使える");
  ok(!clearSynced(E.io).includes(K1) && E.store.has(K1), "ログアウトしても、写せなかった長い値は消さない");
  for (const k of SAVE_KEYS.slice(0, 8)) Z.set(k, { v: `"${k}"`, at: T0 });
  const F = new Device(s2, c2);
  F.user = "Z";
  await F.pull();
  ok(s2.loads.length === 2 && s2.loads[0].length === LOAD_CHUNK && SAVE_KEYS.slice(0, 8).every((k) => F.store.get(k) === `"${k}"`), `8つの記録を、${LOAD_CHUNK}こずつ2回に分けて受け取る`);

  // ---- 14) 時計が3日進んだ端末：サーバーが時刻をそろえ、端末はその時刻を覚える
  const G = new Device(s2, c2);
  G.user = "Z";
  G.skew = 3 * 86_400_000;
  await G.pull();
  G.store.set(K4, '"from-G"');
  await G.push();
  ok(Z.get(K4)?.v === '"from-G"' && (Z.get(K4)?.at ?? 0) <= c2.t + 86_400_000 && readMeta(G.io).k[K4]?.at === Z.get(K4)?.at, "時計が進んだ端末：サーバーの時刻（1日先まで）で覚える");
  c2.t += MIN;
  F.store.set(K4, '"from-F"');
  await F.pull();
  s2.loads = [];
  await G.pull();
  ok(G.store.get(K4) === Z.get(K4)?.v, "時計が進んだ端末も、あとの変更を受け取れる");

  // ---- 15) 学習便のログの数え直しの印
  const H = new Device(s2, c2);
  H.user = "Z";
  Z.set(MASTERY_KEY, { v: '{"u":{"n":5,"ok":4}}', at: c2.t });
  await H.pull();
  ok(H.store.get(GEN_KEY) === "1", "さかのぼりの記録を受け取ったら、数え直しの印が進む");
  c2.t += MIN;
  Z.set(K3, { v: '"teiki"', at: c2.t });
  await H.pull();
  ok(H.store.get(GEN_KEY) === "1", "ほかの記録だけなら、進まない");

  // ---- 16) 「その日かぎり」（プラスルームでない人）
  const wipeAt = Date.parse(`${PLUS.wipeFrom}T04:00:00+09:00`);
  ok(wipeList(wipeAt + 1000, "2027-01-22", false).length === 0, "公開の前は、消さない");
  ok(wipeList(wipeAt - 1000, "2027-01-21", true).length === 0, "切りかえの日の朝4時より前は、消さない");
  const list = wipeList(wipeAt + 1000, "2027-01-22", true);
  ok(list.includes(K1) && list.includes("aoharu.exam.results.v1") && !list.includes("aoharu_fuyu_v1"), "切りかえの日：記録を消す。冬期講習は 1/31 まで消さない");
  ok(wipeList(wipeAt + 3_600_000, dayKeyJst(wipeAt + 1000), true).length === 0, "同じ日のうちは、消さない（途中経過を使える）");
  ok(wipeList(Date.parse("2027-02-01T04:00:01+09:00"), "2027-01-31", true).includes("aoharu_fuyu_v1"), "2月1日からは、冬期講習の記録も「その日かぎり」");
  ok(inNotice(wipeAt - 86_400_000, true) && !inNotice(wipeAt + 1, true) && !inNotice(wipeAt - 15 * 86_400_000, true) && !inNotice(wipeAt - 86_400_000, false), "予告は、切りかえの14日前から前日まで（公開のあとだけ）");

  const c3 = { t: wipeAt - 3_600_000 };
  const I = new Device(new Server(c3), c3);
  I.store.set(K1, '{"u":1}');
  I.store.set(MASTERY_KEY, '{"u":{"n":1,"ok":1}}');
  I.store.set("aoharu_fuyu_v1", '{"d":3}');
  I.store.set("aoharu.learn.picker", "chu2");
  I.store.set("aoharu_testmaker_v1", '{"title":"じぶんの題"}');
  I.store.set(META_KEY, JSON.stringify({ u: "X", k: {} }));
  ok(wipeDay(I.io, true).length === 0 && I.store.get(K1) === '{"u":1}' && I.store.get(DAY_KEY) === "2027-01-22" && I.store.has(META_KEY), "切りかえの前の日：消さない。日の印だけ付く");
  c3.t = wipeAt + MIN;
  I.applied = [];
  const removed = wipeDay(I.io, true);
  ok(removed.sort().join() === [K1, MASTERY_KEY].sort().join() && !I.store.has(K1), "切りかえの日の朝4時すぎ：記録が消える");
  ok(I.store.get("aoharu_fuyu_v1") === '{"d":3}' && I.store.get("aoharu.learn.picker") === "chu2" && I.store.get("aoharu_testmaker_v1") === '{"title":"じぶんの題"}', "冬期講習・設定・自由に書いた題は、消えない");
  ok(!I.store.has(META_KEY) && I.store.get(GEN_KEY) === "1" && I.applied.includes(K1), "消したら：合わせた印を消し、数え直しの印を進め、画面に知らせる");
  I.store.set(K1, '{"u":2}');
  c3.t += 3_600_000;
  ok(wipeDay(I.io, true).length === 0 && I.store.get(K1) === '{"u":2}', "同じ日に学習した分は、その日のうちは残る");
  c3.t += 86_400_000;
  ok(wipeDay(I.io, true).join() === K1, "次の日の朝4時すぎ：消える");
  I.store.set(K1, '{"u":3}');
  c3.t += 86_400_000;
  ok(wipeDay(I.io, false).length === 0, "公開をやめた（スイッチを切った）ときは、消さない");
  // プラスルームだった人が、きょう使えなくなった：その日の分は、次の朝4時まで残る
  c3.t += 86_400_000;
  markDay(I.io);
  c3.t += 3_600_000;
  ok(wipeDay(I.io, true).length === 0 && I.store.get(K1) === '{"u":3}', "プラスルームだった日は、消さない");
  c3.t += 86_400_000;
  ok(wipeDay(I.io, true).join() === K1, "次の日に消える");

  ok(SAVE_ITEMS.every((i) => i.label.length > 0 && i.label.length <= 24) && new Set(SAVE_ITEMS.map((i) => i.label)).size === SAVE_ITEMS.length, "記録の名前（label）が空・長すぎる・同じものがある");
  for (const p of [...server.problems, ...s2.problems]) errors.push(p);

  if (errors.length) {
    console.error(`✗ ${errors.length}件`);
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }
  console.log(`✓ 問題ありません（写すキー ${SAVE_KEYS.length}こ／無料の記録を止める日 ${PLUS.wipeFrom} 朝${PLUS.dayStartsAtHour}時／冬期講習は ${PLUS.fuyuKeepUntil} まで）`);
}
void main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => process.exit());

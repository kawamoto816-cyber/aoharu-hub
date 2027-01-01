// 「1投稿＝1単元」を出す処理（lib/social/tangen-run.ts）の通しの点検。外には何も送らない。
//   npx tsx scripts/check-sns-tangen-run.ts
// にせものの相手（Supabase の表とストレージ・X の API・Instagram の API）を fetch の差しかえで用意して、次を確かめる：
//   ・時間帯の外では出さない／時間帯に入ると、順番の表の上から1本ずつ出す／同じ単元を2回出さない
//   ・X：画像を1枚ずつアップロードして、その id を付けて投稿する（OAuth 1.0a のヘッダーつき。multipart がだめなら JSON でやり直す）
//   ・Instagram：画像ごとのコンテナ（is_carousel_item・alt_text）→ まとめ（CAROUSEL・children・caption）→ 公開
//   ・Instagram の取り込みが間に合わないときは「待ち」にして、次の回に同じものを公開する（作り直さない）
//   ・画像がまだ無い単元は飛ばして、ある単元を出す。どれも無ければ出さずに知らせる
//   ・失敗したら記録して、1時間は続けて出さない（3回つづいたら3時間）。失敗した単元は6時間あと回しにして、次の単元をためす
//   ・どの単元も出せないあいだ（クレジット切れなど）は、どの単元もあきらめない。その単元だけ出せない日が3日あったら、あきらめて次へ
//   ・二重に出さない歯止め：X が「同じ文がもうある」と断ったとき／Instagram が公開ずみのとき／同じ文を48時間以内に出していたとき
//   ・止める設定（tangen_paused）・出さない確認（dry）・出しなおし（forceUnit）・週ごとの本数
process.env.SUPABASE_URL = "http://fake.supabase";
process.env.SUPABASE_SERVICE_ROLE_KEY = "fake-role";
process.env.X_API_KEY = "ck";
process.env.X_API_SECRET = "cs";
process.env.X_ACCESS_TOKEN = "at";
process.env.X_ACCESS_SECRET = "as";
process.env.INSTAGRAM_ACCESS_TOKEN = "ig-token";
delete process.env.RESEND_API_KEY;
delete process.env.TANGEN_X_PER_DAY;
delete process.env.TANGEN_IG_PER_DAY;
delete process.env.TANGEN_PAUSED;

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

// ---- にせものの相手 ----
interface PostRow {
  channel: string;
  text: string;
  text_hash: string;
  status: string;
  external_id: string | null;
  error: string | null;
  source: string | null;
  created_at: string;
}
const db = { posts: [] as PostRow[], settings: new Map<string, string>() };
let simNow = new Date("2027-01-05T00:00:00+09:00");
const media = new Set<string>(); // 画像のある単元
const calls = { xUpload: [] as { auth: string; kind: string; category: string }[], xTweets: [] as { text: string; media?: { media_ids: string[] } }[], igChildren: [] as URLSearchParams[], igParents: [] as URLSearchParams[], igPublish: [] as string[], igStatus: 0 };
const knobs = { xUploadFirst: 200, xTweet: 200, xBadText: null as string | null, xDedupe: null as Set<string> | null, igStatus: "FINISHED" as string, igPublishLost: false, insertFail: 0 };
const igPublished = new Set<string>(); // 公開ずみのコンテナ（Instagram は、公開したコンテナの状態を PUBLISHED で返す）
const JPEG = new Uint8Array(1200);
JPEG[0] = 0xff;
JPEG[1] = 0xd8;
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const manifestOf = (unit: string) => ({
  unit,
  v: 1,
  madeAt: "2027-01-01T00:00:00Z",
  x: { n: 4, steps: ["図解", "要点", "まず1問", "まず1問の答え"] },
  ig: { n: 6, steps: ["図解", "図解", "要点", "まず1問", "よくあるまちがい", "まず1問の答え"] },
});

async function fake(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const req = new Request(input as RequestInfo, init);
  const url = new URL(req.url);
  const q = url.searchParams;
  // Supabase Storage（公開の URL）
  let m = url.pathname.match(/^\/storage\/v1\/object\/public\/shorts\/tangen\/([^/]+)\/(.+)$/);
  if (url.host === "fake.supabase" && m) {
    if (!media.has(m[1])) return json({ statusCode: "404", error: "not_found" }, 400);
    if (m[2] === "manifest.json") return json(manifestOf(m[1]));
    return new Response(JPEG, { status: 200, headers: { "Content-Type": "image/jpeg" } });
  }
  // Supabase の表（PostgREST）
  if (url.host === "fake.supabase" && url.pathname === "/rest/v1/social_posts") {
    if (req.method === "POST") {
      if (knobs.insertFail > 0) {
        knobs.insertFail -= 1;
        return json({ message: "insert failed (test)" }, 500);
      }
      const body = (await req.json()) as Partial<PostRow> | Partial<PostRow>[];
      for (const r of Array.isArray(body) ? body : [body]) db.posts.push({ channel: "", text: "", text_hash: "", status: "", external_id: null, error: null, source: null, ...r, created_at: simNow.toISOString() });
      return new Response(null, { status: 201 });
    }
    let rows = [...db.posts];
    for (const [k, v] of q) {
      if (k === "select" || k === "order" || k === "offset" || k === "limit") continue;
      if (v.startsWith("eq.")) rows = rows.filter((r) => String((r as unknown as Record<string, unknown>)[k]) === v.slice(3));
      else if (v.startsWith("like.")) {
        const pre = v.slice(5).replace(/%$/, "");
        rows = rows.filter((r) => String((r as unknown as Record<string, unknown>)[k] ?? "").startsWith(pre));
      } else if (v.startsWith("gte.")) rows = rows.filter((r) => String((r as unknown as Record<string, unknown>)[k]) >= v.slice(4));
    }
    if ((q.get("order") ?? "").startsWith("created_at.desc")) rows.sort((a, b) => (a.created_at < b.created_at ? 1 : a.created_at > b.created_at ? -1 : 0));
    const range = req.headers.get("range");
    const from = q.has("offset") ? Number(q.get("offset")) : range ? Number(range.split("-")[0]) : 0;
    const lim = q.has("limit") ? Number(q.get("limit")) : range ? Number(range.split("-")[1]) - from + 1 : 1000;
    return json(rows.slice(from, from + Math.min(lim, 1000)));
  }
  if (url.host === "fake.supabase" && url.pathname === "/rest/v1/app_settings") {
    if (req.method === "POST") {
      const body = (await req.json()) as { key: string; value: string } | { key: string; value: string }[];
      for (const r of Array.isArray(body) ? body : [body]) db.settings.set(r.key, r.value);
      return new Response(null, { status: 201 });
    }
    const key = (q.get("key") ?? "").replace(/^eq\./, "");
    const has = db.settings.has(key);
    if ((req.headers.get("accept") ?? "").includes("vnd.pgrst.object")) {
      return has ? json({ value: db.settings.get(key) }) : json({ code: "PGRST116", details: "The result contains 0 rows", hint: null, message: "JSON object requested, multiple (or no) rows returned" }, 406);
    }
    return json(has ? [{ value: db.settings.get(key) }] : []);
  }
  // X
  if (url.host === "api.x.com" && url.pathname === "/2/media/upload") {
    const type = req.headers.get("content-type") ?? "";
    const auth = req.headers.get("authorization") ?? "";
    if (type.startsWith("multipart/form-data")) {
      const form = await req.formData();
      const file = form.get("media");
      calls.xUpload.push({ auth, kind: "multipart", category: String(form.get("media_category")) });
      if (knobs.xUploadFirst !== 200) return json({ title: "Bad Request", detail: "multipart not accepted (test)" }, knobs.xUploadFirst);
      if (!(file instanceof Blob) || file.size !== JPEG.length) return json({ detail: "no media" }, 400);
    } else {
      const body = (await req.json()) as { media?: string; media_category?: string };
      calls.xUpload.push({ auth, kind: "json", category: String(body.media_category) });
      if (!body.media || Buffer.from(body.media, "base64").length !== JPEG.length) return json({ detail: "no media" }, 400);
    }
    return json({ data: { id: `188000000000000000${calls.xUpload.length % 10}`, media_key: `3_${calls.xUpload.length}` } });
  }
  if (url.host === "api.x.com" && url.pathname === "/2/tweets") {
    const body = (await req.json()) as { text: string; media?: { media_ids: string[] } };
    calls.xTweets.push(body);
    if (knobs.xTweet === 402) return json({ title: "CreditsDepleted", detail: "Your enrolled account does not have any credits to fulfill this request. credits depleted" }, 402);
    if (knobs.xTweet === 4031) return json({ title: "Forbidden", detail: "You are not allowed to create a Tweet with duplicate content." }, 403);
    if (knobs.xBadText !== null && body.text === knobs.xBadText) return json({ title: "Invalid Request", detail: "One or more parameters to your request was invalid. (test)" }, 400);
    // X は、同じ文の投稿を受けつけない
    if (knobs.xDedupe) {
      if (knobs.xDedupe.has(body.text)) return json({ title: "Forbidden", detail: "You are not allowed to create a Tweet with duplicate content." }, 403);
      knobs.xDedupe.add(body.text);
    }
    if (knobs.xTweet !== 200) return json({ title: "Error", detail: "test error" }, knobs.xTweet);
    return json({ data: { id: `tw${calls.xTweets.length}` } }, 201);
  }
  // Instagram
  if (url.host === "graph.instagram.com") {
    m = url.pathname.match(/^\/v[\d.]+\/(.+)$/);
    const p = m ? m[1] : "";
    if (p === "me") return json({ user_id: "178", username: "aoharu_os" });
    if (p === "178/media" && req.method === "POST") {
      if (q.get("media_type") === "CAROUSEL") {
        calls.igParents.push(q);
        return json({ id: `parent${calls.igParents.length}` });
      }
      calls.igChildren.push(q);
      return json({ id: `child${calls.igChildren.length}` });
    }
    if (p === "178/media_publish" && req.method === "POST") {
      const cid = q.get("creation_id") ?? "";
      if (igPublished.has(cid)) return json({ error: { message: "The media has already been published. (test)" } }, 400);
      calls.igPublish.push(cid);
      igPublished.add(cid);
      // 公開はできたが、返事が届かなかった、という場面
      if (knobs.igPublishLost) return json({ error: { message: "An unexpected error has occurred. (test)" } }, 500);
      return json({ id: `ig${calls.igPublish.length}` });
    }
    if (/^parent\d+$/.test(p)) {
      calls.igStatus += 1;
      const code = igPublished.has(p) ? "PUBLISHED" : knobs.igStatus;
      return json({ status_code: code, status: code });
    }
  }
  return json({ error: `unexpected ${req.method} ${req.url}` }, 500);
}
globalThis.fetch = fake as typeof fetch;

async function main() {
  const { TANGEN_ORDER, captionInstagram, captionX, tangenUnit } = await import("../lib/social/tangen");
  const { runTangen, tangenState } = await import("../lib/social/tangen-run");
  const at = (s: string) => {
    simNow = new Date(`${s}+09:00`);
    return simNow;
  };
  const run = (channel: "x" | "instagram", when: string, extra: { dry?: boolean; forceUnit?: string; igWaitMs?: number } = {}) =>
    runTangen(channel, { now: at(when), deadlineAt: Date.now() + 90_000, ...extra });
  const [u1, u2, u3, u4] = TANGEN_ORDER;
  const posted = (ch: string) => db.posts.filter((r) => r.channel === ch && r.status === "posted").map((r) => r.source);

  // 1) 画像がどこにも無い → 出さない（出しはじめる前は、知らせもしない。画像を作っている途中なので）
  let r = await run("x", "2027-01-05T07:03:00");
  ok(r.status === "no_media" && calls.xTweets.length === 0, `画像が無いとき：出さない（${r.status}）`);
  ok(!(db.settings.get("alerts_recent") ?? "").includes("tangen_media"), "出しはじめる前は、画像の知らせを出さない");

  // 2) 時間帯の外
  for (const u of [u1, u3, u4]) media.add(u);
  r = await run("x", "2027-01-05T06:50:00");
  ok(r.status === "not_due", `朝7時より前は出さない（${r.status}）`);
  r = await run("x", "2027-01-05T22:43:00");
  ok(r.status === "not_due", `22:40 をすぎたら出さない（${r.status}）`);

  // 3) 出さない確認（dry）
  r = await run("x", "2027-01-05T07:03:00", { dry: true });
  ok(r.status === "dry_run" && r.unit === u1 && r.preview === captionX(tangenUnit(u1)!) && calls.xTweets.length === 0 && db.posts.length === 0, `dry：出さずに、次の単元と文を返す（${r.status}）`);

  // 4) X：1本め
  r = await run("x", "2027-01-05T07:03:00");
  ok(r.status === "posted" && r.unit === u1 && r.external_id === "tw1", `X の1本め（${r.status} ${r.error ?? ""}）`);
  ok(calls.xUpload.length === 4 && calls.xUpload.every((c) => c.kind === "multipart" && c.category === "tweet_image" && /^OAuth oauth_consumer_key="ck".*oauth_signature="[^"]+".*oauth_token="at"/.test(c.auth)), "X：画像4枚を、OAuth 1.0a のヘッダーつきで multipart でアップロードしていない");
  ok(calls.xTweets[0]?.text === captionX(tangenUnit(u1)!) && JSON.stringify(calls.xTweets[0]?.media?.media_ids) === JSON.stringify(["1880000000000000001", "1880000000000000002", "1880000000000000003", "1880000000000000004"]), "X：文と、4枚の media id を付けて投稿していない");
  ok(db.posts.length === 1 && db.posts[0].source === `tangen:${u1}` && db.posts[0].status === "posted" && db.posts[0].external_id === "tw1", "X：記録（source・状態・id）");
  ok(db.settings.get("tangen_start_x") === "2027-01-05", "X：最初に出した日を覚えていない");

  // 5) 同じ時刻にもう一度 → まだ次の番ではない
  r = await run("x", "2027-01-05T07:23:00");
  ok(r.status === "not_due" && calls.xTweets.length === 1, `20分後はまだ出さない（12本の日は約78分おき）（${r.status}）`);

  // 6) 2本め：u2 は画像が無い → 飛ばして u3
  r = await run("x", "2027-01-05T08:23:00");
  ok(r.status === "posted" && r.unit === u3, `画像の無い単元は飛ばして、次を出す（${r.status} ${r.unit}）`);
  media.add(u2);
  r = await run("x", "2027-01-05T09:43:00");
  ok(r.status === "posted" && r.unit === u2, `あとから画像ができた単元は、順番の上なので先に出す（${r.status} ${r.unit}）`);

  // 7) multipart がだめ（400）なら、JSON でやり直す
  knobs.xUploadFirst = 400;
  const before = calls.xUpload.length;
  r = await run("x", "2027-01-05T11:03:00");
  const part = calls.xUpload.slice(before);
  ok(r.status === "posted" && r.unit === u4 && part.length === 8 && part.filter((c) => c.kind === "json").length === 4, `multipart がだめなとき、JSON でやり直す（${r.status} ${part.map((c) => c.kind).join(",")}）`);
  knobs.xUploadFirst = 200;

  // 8) どの単元も出せない（クレジット切れ）→ 記録・知らせ・待つ（1時間。3回つづいたら3時間）。単元はあきらめない
  const u5 = TANGEN_ORDER[4], u6 = TANGEN_ORDER[5];
  media.add(u5);
  media.add(u6);
  knobs.xTweet = 402;
  r = await run("x", "2027-01-05T12:23:00");
  ok(r.status === "failed" && r.unit === u5 && /402/.test(r.error ?? ""), `クレジット切れ（402）は失敗として返す（${r.status}）`);
  ok(db.posts.at(-1)?.status === "failed" && db.posts.at(-1)?.source === `tangen:${u5}`, "失敗の記録");
  ok((db.settings.get("alerts_recent") ?? "").includes("x_credits"), "クレジット切れの知らせ");
  r = await run("x", "2027-01-05T12:43:00");
  ok(r.status === "backoff", `失敗のあと1時間は、続けて出さない（${r.status}）`);
  r = await run("x", "2027-01-05T13:43:00");
  ok(r.status === "failed" && r.unit === u6, `1時間たったら、失敗した単元は後回しにして、次の単元をためす（${r.status} ${r.unit}）`);
  r = await run("x", "2027-01-05T15:03:00");
  ok(r.status === "failed" && r.unit === u5, `後回しの単元しか無いときは、失敗が古い単元から（${r.status} ${r.unit}）`);
  r = await run("x", "2027-01-05T16:23:00");
  ok(r.status === "backoff", `3回つづけて失敗したら、3時間は出さない（${r.status}）`);
  let st = await tangenState("x", at("2027-01-05T16:30:00"));
  ok(st.gaveUp.length === 0 && st.cooling.includes(u5) && st.cooling.includes(u6) && st.next[0] === u5, `どの単元も出せないあいだは、あきらめない（${JSON.stringify({ g: st.gaveUp, c: st.cooling })}）`);
  knobs.xTweet = 200;
  r = await run("x", "2027-01-05T18:03:00");
  ok(r.status === "posted" && r.unit === u6, `直ったら、出す（${r.status} ${r.unit}）`);
  ok((db.settings.get("alerts_recent") ?? "").includes("x_credits") === false, "出せたら、クレジットの知らせを消す");
  r = await run("x", "2027-01-05T19:23:00");
  ok(r.status === "posted" && r.unit === u5, `止まっていたあいだに失敗した単元も、あきらめずに出す（${r.status} ${r.unit}）`);
  st = await tangenState("x", at("2027-01-05T19:30:00"));
  ok(st.gaveUp.length === 0 && st.cooling.length === 0 && st.postedTotal === 6 && st.postedToday === 6 && st.perDay === 12, `状態：出した数（${JSON.stringify({ g: st.gaveUp, c: st.cooling, t: st.postedTotal, d: st.postedToday, p: st.perDay })}）`);

  // 8b) 出しはじめたあとで、次の単元の画像が切れた → 出さずに知らせる。画像ができて出せたら、知らせを消す
  r = await run("x", "2027-01-05T20:43:00");
  ok(r.status === "no_media" && (db.settings.get("alerts_recent") ?? "").includes("tangen_media"), `画像が切れたとき：出さずに知らせる（${r.status}）`);
  const u7 = TANGEN_ORDER[6];
  media.add(u7);
  r = await run("x", "2027-01-05T20:43:00");
  ok(r.status === "posted" && r.unit === u7 && !(db.settings.get("alerts_recent") ?? "").includes("tangen_media"), `画像ができたら出して、知らせを消す（${r.status} ${r.unit}）`);

  // 9) 出しなおし（forceUnit）：出してある単元は出さない
  r = await run("x", "2027-01-05T20:50:00", { forceUnit: u1 });
  ok(r.status === "already_posted", `出してある単元の出しなおしは、しない（${r.status}）`);

  // 10) 止める設定
  db.settings.set("tangen_paused", "x");
  r = await run("x", "2027-01-05T21:03:00");
  ok(r.status === "paused", `tangen_paused = x で X は止まる（${r.status}）`);

  // 11) Instagram：1本め
  r = await run("instagram", "2027-01-05T21:03:00");
  ok(r.status === "posted" && r.unit === u1 && r.external_id === "ig1", `Instagram の1本め（X を止めていても出る）（${r.status} ${r.error ?? ""}）`);
  ok(calls.igChildren.length === 6 && calls.igChildren.every((c, i) => c.get("is_carousel_item") === "true" && c.get("image_url") === `http://fake.supabase/storage/v1/object/public/shorts/tangen/${u1}/ig-${i + 1}.jpg` && (c.get("alt_text") ?? "").includes(`（${i + 1}/6）`) && !c.has("caption")), "Instagram：画像ごとのコンテナ（is_carousel_item・image_url・alt_text。説明文は付けない）");
  ok(calls.igParents.length === 1 && calls.igParents[0].get("children") === "child1,child2,child3,child4,child5,child6" && calls.igParents[0].get("caption") === captionInstagram(tangenUnit(u1)!), "Instagram：まとめのコンテナ（children・caption）");
  ok(JSON.stringify(calls.igPublish) === JSON.stringify(["parent1"]), "Instagram：まとめのコンテナを公開する");
  ok(db.settings.get("tangen_start_instagram") === "2027-01-05", "Instagram：最初に出した日");
  ok(db.settings.get("tangen_ig_pending") === "", "Instagram：出せたら、待ちの印は残さない");
  db.settings.set("tangen_paused", "");

  // 12) Instagram：取り込みが間に合わない → 待ち → 次の回に同じものを公開（作り直さない）
  knobs.igStatus = "IN_PROGRESS";
  r = await run("instagram", "2027-01-06T07:03:00", { igWaitMs: 0 });
  ok(r.status === "pending" && r.unit === u2 && calls.igParents.length === 2 && calls.igPublish.length === 1, `取り込み待ち（${r.status} ${r.unit}）`);
  r = await run("instagram", "2027-01-06T07:23:00", { igWaitMs: 0 });
  ok(r.status === "pending" && calls.igParents.length === 2, `まだ待ち：コンテナを作り直さない（${r.status}・まとめ ${calls.igParents.length}）`);
  knobs.igStatus = "FINISHED";
  r = await run("instagram", "2027-01-06T07:43:00");
  ok(r.status === "posted" && r.unit === u2 && calls.igPublish.at(-1) === "parent2" && calls.igParents.length === 2, `次の回に、待っていたものを公開する（${r.status} ${r.unit}）`);
  ok(db.settings.get("tangen_ig_pending") === "", "公開したら、待ちの記録を消す");
  ok(JSON.stringify(posted("instagram")) === JSON.stringify([`tangen:${u1}`, `tangen:${u2}`]), `Instagram の記録（${posted("instagram").join(",")}）`);

  // 13) Instagram：取り込みエラー → 失敗の記録（待ちの印は消す）
  knobs.igStatus = "ERROR";
  r = await run("instagram", "2027-01-06T12:03:00");
  ok(r.status === "failed" && r.unit === u3 && /取り込みエラー/.test(r.error ?? ""), `取り込みエラー（${r.status} ${r.error ?? ""}）`);
  ok(db.settings.get("tangen_ig_pending") === "", "取り込みエラーのコンテナは、待ちに残さない");
  knobs.igStatus = "FINISHED";

  // 14) 失敗した単元は6時間あと回し：次の回は、その次の単元を出す。記録に失敗しても、出せたことは返す（3回やり直す）
  knobs.insertFail = 2;
  r = await run("instagram", "2027-01-06T17:03:00");
  ok(r.status === "posted" && r.unit === u4 && posted("instagram").includes(`tangen:${u4}`), `失敗した単元は後回しにして次を出す・記録の書きこみは3回までやり直す（${r.status} ${r.unit}）`);
  // 14b) 6時間たったら、後回しにした単元を出す（順番の表では上なので）
  r = await run("instagram", "2027-01-06T21:03:00");
  ok(r.status === "posted" && r.unit === u3, `6時間たったら、後回しにした単元を出す（${r.status} ${r.unit}）`);

  // 15) 週ごとの本数：最初に出した日から7日で、次の段へ
  let s = await tangenState("x", at("2027-01-11T12:00:00"));
  ok(s.perDay === 12, `X：6日め（${s.perDay}）`);
  s = await tangenState("x", at("2027-01-12T12:00:00"));
  ok(s.perDay === 24, `X：8日め＝2週め（${s.perDay}）`);
  s = await tangenState("instagram", at("2027-01-19T12:00:00"));
  ok(s.perDay === 12, `Instagram：3週め（${s.perDay}）`);

  // 16) 二重投稿の歯止め：同じ文を48時間以内に出していたら、出さない。出したものとして記録して、次へ進む（列を止めない）
  db.posts = db.posts.filter((p) => p.source !== `tangen:${u6}`);
  const cap6 = captionX(tangenUnit(u6)!);
  const { textHash } = await import("../lib/social/store");
  db.posts.push({ channel: "x", text: cap6, text_hash: textHash(cap6), status: "posted", external_id: "other", error: null, source: "run-queue", created_at: new Date().toISOString() });
  let n = calls.xTweets.length;
  r = await run("x", "2027-01-12T07:03:00", { dry: true });
  ok(r.status === "already_posted" && r.unit === u6 && !posted("x").includes(`tangen:${u6}`), `dry のときは、記録しない（${r.status}）`);
  r = await run("x", "2027-01-12T07:03:00");
  ok(r.status === "already_posted" && r.unit === u6 && calls.xTweets.length === n, `同じ文を出したばかりなら、出さない（${r.status}）`);
  ok(db.posts.at(-1)?.source === `tangen:${u6}` && db.posts.at(-1)?.status === "posted" && db.posts.at(-1)?.external_id === "other", "同じ文が出ていた単元は、出したものとして記録する");

  // 17) X：「同じ文がもうある」と断られた（前の回に投稿まで進んで、記録の前に止まったとき）→ 出したものとして記録して、次へ。失敗にしない
  const u8 = TANGEN_ORDER[7];
  media.add(u8);
  knobs.xTweet = 4031;
  const failedBefore = db.posts.filter((p) => p.status === "failed").length;
  r = await run("x", "2027-01-12T08:03:00");
  ok(r.status === "already_posted" && r.unit === u8, `X が「同じ文がもうある」と断ったとき（${r.status} ${r.unit} ${r.error ?? ""}）`);
  ok(db.posts.at(-1)?.source === `tangen:${u8}` && db.posts.at(-1)?.status === "posted" && db.posts.at(-1)?.external_id === null, "X：同じ文がもうあるときは、出したものとして記録する");
  ok(db.posts.filter((p) => p.status === "failed").length === failedBefore && !(db.settings.get("alerts_recent") ?? "").includes("x_auth"), "X：同じ文がもうあるときは、失敗にも知らせにもしない");
  knobs.xTweet = 200;

  // 18) Instagram：公開まで進んで、記録の前に止まった → 次の回は「公開ずみ」と分かり、もう一度は出さずに記録だけする
  db.settings.set("tangen_ig_pending", JSON.stringify({ unit: u5, creationId: "parent90", at: new Date().toISOString() }));
  igPublished.add("parent90");
  n = calls.igPublish.length;
  let parents = calls.igParents.length;
  r = await run("instagram", "2027-01-12T08:03:00");
  ok(r.status === "posted" && r.unit === u5 && calls.igPublish.length === n && calls.igParents.length === parents, `公開ずみのコンテナは、もう一度出さない（${r.status} ${r.unit}・公開 ${calls.igPublish.length - n}）`);
  ok(posted("instagram").includes(`tangen:${u5}`) && db.settings.get("tangen_ig_pending") === "", "公開ずみのコンテナ：記録して、待ちの印を消す");

  // 19) Instagram：公開の返事だけが届かなかった → 状態を見直して、公開されていれば、出せたものとして記録する（失敗にしない）
  knobs.igPublishLost = true;
  n = calls.igPublish.length;
  r = await run("instagram", "2027-01-12T09:03:00");
  ok(r.status === "posted" && r.unit === u6 && calls.igPublish.length === n + 1, `公開の返事が届かなくても、公開されていれば出せたものとする（${r.status} ${r.unit} ${r.error ?? ""}）`);
  ok(posted("instagram").includes(`tangen:${u6}`) && db.posts.at(-1)?.status === "posted" && db.settings.get("tangen_ig_pending") === "", "公開の返事が届かなかったとき：記録して、待ちの印を消す");
  knobs.igPublishLost = false;

  // 19b) Instagram：公開できたが、記録が3回とも書けなかった → 知らせて、待ちの印を残す。次の回は、もう一度は出さずに記録だけする
  const u7ig = TANGEN_ORDER[6];
  knobs.insertFail = 3;
  n = calls.igPublish.length;
  r = await run("instagram", "2027-01-12T11:03:00");
  ok(r.status === "posted" && r.unit === u7ig && calls.igPublish.length === n + 1 && !posted("instagram").includes(`tangen:${u7ig}`), `記録が書けなくても、出せたことは返す（${r.status} ${r.unit}）`);
  ok((db.settings.get("alerts_recent") ?? "").includes("tangen_record") && (db.settings.get("tangen_ig_pending") ?? "").includes(u7ig), "記録が書けなかったとき：知らせて、待ちの印を残す");
  parents = calls.igParents.length;
  r = await run("instagram", "2027-01-12T11:23:00");
  ok(r.status === "posted" && r.unit === u7ig && calls.igPublish.length === n + 1 && calls.igParents.length === parents && posted("instagram").filter((x) => x === `tangen:${u7ig}`).length === 1, `次の回：もう一度は出さずに、記録だけする（${r.status} ${r.unit}・公開 ${calls.igPublish.length - n}）`);
  ok(db.settings.get("tangen_ig_pending") === "", "記録できたら、待ちの印を消す");

  // 19b') 待ちの回でも同じ：記録が書けなかったら、待ちの印を残して、次の回に記録する
  db.settings.set("tangen_ig_pending", JSON.stringify({ unit: u8, creationId: "parent91", at: new Date().toISOString() }));
  igPublished.add("parent91");
  knobs.insertFail = 3;
  r = await run("instagram", "2027-01-12T12:03:00");
  ok(r.status === "posted" && r.unit === u8 && (db.settings.get("tangen_ig_pending") ?? "").includes(u8) && !posted("instagram").includes(`tangen:${u8}`), `待ちの回：記録が書けなかったら、待ちの印を残す（${r.status} ${r.unit}）`);
  r = await run("instagram", "2027-01-12T12:23:00");
  ok(r.status === "posted" && r.unit === u8 && posted("instagram").filter((x) => x === `tangen:${u8}`).length === 1 && db.settings.get("tangen_ig_pending") === "", `待ちの回：次の回に記録して、印を消す（${r.status} ${r.unit}）`);

  // 19c) X：投稿できたが、記録が3回とも書けなかった → 次の回は X が「同じ文がもうある」と断るので、そこで記録する（二重に出ない）
  const xPosted = new Set<string>();
  knobs.xDedupe = xPosted;
  const u13 = TANGEN_ORDER[12];
  media.add(u13);
  for (const k of TANGEN_ORDER.slice(8, 12)) media.delete(k);
  knobs.insertFail = 3;
  n = calls.xTweets.length;
  r = await run("x", "2027-01-12T11:03:00");
  ok(r.status === "posted" && r.unit === u13 && !posted("x").includes(`tangen:${u13}`), `X：記録が書けなくても、出せたことは返す（${r.status} ${r.unit}）`);
  r = await run("x", "2027-01-12T11:43:00");
  ok(r.status === "already_posted" && r.unit === u13 && posted("x").filter((x) => x === `tangen:${u13}`).length === 1 && xPosted.size === 1, `X：次の回は「同じ文がもうある」と断られ、そこで記録する（${r.status} ${r.unit}）`);
  knobs.xDedupe = null;

  // 20) その単元だけ出せない（ほかの単元は出せている）→ 後回しにしながら3日ためして、あきらめる
  const [u9, u10, u11, u12] = TANGEN_ORDER.slice(8, 12);
  for (const u of [u9, u10, u11, u12]) media.add(u);
  knobs.xBadText = captionX(tangenUnit(u9)!);
  const others = [u10, u11, u12];
  for (const [i, day] of ["2027-01-13", "2027-01-14", "2027-01-15"].entries()) {
    r = await run("x", `${day}T07:03:00`);
    ok(r.status === "failed" && r.unit === u9, `${day}：その単元だけ失敗（${r.status} ${r.unit}）`);
    ok((db.settings.get("alerts_recent") ?? "").includes("x_failed"), `${day}：その単元だけ出せないときも、知らせる`);
    st = await tangenState("x", at(`${day}T07:10:00`));
    ok(!st.gaveUp.includes(u9), `${day}：失敗した直後は、まだあきらめない`);
    r = await run("x", `${day}T07:23:00`);
    ok(r.status === "backoff", `${day}：失敗のあと1時間は出さない（${r.status}）`);
    r = await run("x", `${day}T08:03:00`);
    ok(r.status === "posted" && r.unit === others[i], `${day}：失敗した単元は後回しにして、次の単元を出す（${r.status} ${r.unit}）`);
  }
  st = await tangenState("x", at("2027-01-15T08:10:00"));
  ok(st.gaveUp.length === 1 && st.gaveUp[0] === u9 && !st.next.includes(u9), `その単元だけ出せない日が3日あったら、あきらめて次へ（${JSON.stringify(st.gaveUp)}）`);
  knobs.xBadText = null;
}

main()
  .catch((e) => errors.push("点検の途中で止まった：" + (e instanceof Error ? e.stack ?? e.message : String(e))))
  .finally(() => {
    if (errors.length) {
      console.error(`✗ ${errors.length} 件`);
      for (const e of errors) console.error("  - " + e);
      process.exit(1);
    }
    console.log(`✓ 「1投稿＝1単元」を出す処理の通しの点検：問題なし（X の投稿 ${calls.xTweets.length}・画像のアップロード ${calls.xUpload.length}・Instagram の公開 ${calls.igPublish.length}）`);
  });

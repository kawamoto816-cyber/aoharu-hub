// 「1投稿＝1単元」を Threads・Facebook ページ・Bluesky に出す処理の、通しの点検（2027-01-02）。外には何も送らない。
//   npx tsx scripts/check-sns-tangen-more.ts
// にせものの相手（Supabase・Threads の API・Facebook の API・Bluesky の API）を fetch の差しかえで用意して、次を確かめる：
//   ・全単元の文：字数の上限（Threads 480・Bluesky 300）・リンクが1つ・値段を書かない・「無料」には「一部の機能は有料」・使わない言葉
//   ・Threads：画像ごとのコンテナ（IMAGE・is_carousel_item・alt_text）→ まとめ（CAROUSEL・children・text・topic_tag）→ 取り込みを待って公開。
//     間に合わなければ「待ち」にして、次の回に同じものを公開する。alt_text が断られたら、付けずにやり直す。記録は social_posts
//   ・Facebook ページ：写真を公開せずに上げて（published=false・alt_text_custom）、attached_media を付けて投稿。記録は app_settings
//     投稿の返事が届かなかったときは、次の回にページの新しい投稿を読んで、出ていれば記録だけする（二重に出さない）
//   ・Bluesky：ログイン → 画像4枚 → 投稿（リンクとタグの場所をバイトの位置で知らせる）。記録は app_settings
//   ・鍵が無い SNS は飛ばす／止める設定／週ごとの本数／失敗のあと1時間は出さない
process.env.SUPABASE_URL = "http://fake.supabase";
process.env.SUPABASE_SERVICE_ROLE_KEY = "fake-role";
process.env.THREADS_ACCESS_TOKEN = "th-token";
process.env.FACEBOOK_PAGE_ID = "9001";
process.env.FACEBOOK_PAGE_TOKEN = "fb-token";
process.env.BLUESKY_HANDLE = "aoharu.test";
process.env.BLUESKY_APP_PASSWORD = "app-pass";
delete process.env.BLUESKY_SERVICE;
delete process.env.RESEND_API_KEY;
delete process.env.TANGEN_PAUSED;
for (const k of ["TANGEN_THREADS_PER_DAY", "TANGEN_FB_PER_DAY", "TANGEN_BSKY_PER_DAY"]) delete process.env[k];

// ほかの点検スクリプトと名前がぶつからないように、モジュールにする
export {};

const errors: string[] = [];
const ok = (cond: boolean, msg: string) => {
  if (!cond) errors.push(msg);
};

interface PostRow {
  channel: string;
  text: string;
  status: string;
  external_id: string | null;
  source: string | null;
  created_at: string;
}
const db = { posts: [] as PostRow[], settings: new Map<string, string>() };
let simNow = new Date("2027-01-05T00:00:00+09:00");
const media = new Set<string>();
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

const calls = {
  thItems: [] as URLSearchParams[],
  thParents: [] as URLSearchParams[],
  thPublish: [] as string[],
  fbPhotos: [] as URLSearchParams[],
  fbFeed: [] as URLSearchParams[],
  bsSessions: [] as { identifier?: string; password?: string }[],
  bsBlobs: [] as { type: string; auth: string; size: number }[],
  bsRecords: [] as { repo: string; collection: string; record: Record<string, unknown> }[],
};
const knobs = { thStatus: "FINISHED", thAltReject: false, fbFeedLost: false, fbFeedReadFail: false, bsAuth: 200 };
const thPublished = new Set<string>();
const fbFeed: { id: string; message: string }[] = [];
const bsFeed: { uri: string; value: { text: string } }[] = [];

async function fake(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const req = new Request(input as RequestInfo, init);
  const url = new URL(req.url);
  const q = url.searchParams;
  const m = url.pathname.match(/^\/storage\/v1\/object\/public\/shorts\/tangen\/([^/]+)\/(.+)$/);
  if (url.host === "fake.supabase" && m) {
    if (!media.has(m[1])) return json({ error: "not_found" }, 400);
    if (m[2] === "manifest.json") return json(manifestOf(m[1]));
    return new Response(JPEG, { status: 200, headers: { "Content-Type": "image/jpeg" } });
  }
  if (url.host === "fake.supabase" && url.pathname === "/rest/v1/social_posts") {
    if (req.method === "POST") {
      const body = (await req.json()) as Partial<PostRow> | Partial<PostRow>[];
      for (const r of Array.isArray(body) ? body : [body]) {
        // 本番の表は、channel に x・threads・instagram だけを受けつける（docs/social-posts.sql）
        if (!["x", "threads", "instagram"].includes(String(r.channel))) return json({ code: "23514", message: "violates check constraint social_posts_channel_check" }, 400);
        db.posts.push({ channel: "", text: "", status: "", external_id: null, source: null, ...r, created_at: simNow.toISOString() });
      }
      return new Response(null, { status: 201 });
    }
    let rows = [...db.posts];
    for (const [k, v] of q) {
      if (["select", "order", "offset", "limit"].includes(k)) continue;
      if (v.startsWith("eq.")) rows = rows.filter((r) => String((r as unknown as Record<string, unknown>)[k]) === v.slice(3));
      else if (v.startsWith("like.")) rows = rows.filter((r) => String((r as unknown as Record<string, unknown>)[k] ?? "").startsWith(v.slice(5).replace(/%$/, "")));
      else if (v.startsWith("gte.")) rows = rows.filter((r) => String((r as unknown as Record<string, unknown>)[k]) >= v.slice(4));
    }
    rows.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
    return json(rows.slice(0, 1000));
  }
  if (url.host === "fake.supabase" && url.pathname === "/rest/v1/app_settings") {
    if (req.method === "POST") {
      const body = (await req.json()) as { key: string; value: string } | { key: string; value: string }[];
      for (const r of Array.isArray(body) ? body : [body]) db.settings.set(r.key, r.value);
      return new Response(null, { status: 201 });
    }
    const key = (q.get("key") ?? "").replace(/^eq\./, "");
    const has = db.settings.has(key);
    if ((req.headers.get("accept") ?? "").includes("vnd.pgrst.object")) return has ? json({ value: db.settings.get(key) }) : json({ code: "PGRST116", message: "no rows" }, 406);
    return json(has ? [{ value: db.settings.get(key) }] : []);
  }
  // Threads
  if (url.host === "graph.threads.net") {
    const p = url.pathname.replace(/^\/v[\d.]+\//, "");
    if (q.get("access_token") !== "th-token") return json({ error: { message: "Invalid OAuth access token (test)" } }, 401);
    if (p === "me/threads" && req.method === "POST") {
      if (q.get("media_type") === "CAROUSEL") {
        calls.thParents.push(q);
        return json({ id: `thp${calls.thParents.length}` });
      }
      calls.thItems.push(q);
      if (knobs.thAltReject && q.has("alt_text")) return json({ error: { message: "Invalid parameter: alt_text (test)" } }, 400);
      return json({ id: `thc${calls.thItems.length}` });
    }
    if (p === "me/threads_publish" && req.method === "POST") {
      const cid = q.get("creation_id") ?? "";
      if (thPublished.has(cid)) return json({ error: { message: "already published (test)" } }, 400);
      thPublished.add(cid);
      calls.thPublish.push(cid);
      return json({ id: `th${calls.thPublish.length}` });
    }
    if (/^thp\d+$/.test(p) && req.method === "GET") return json({ id: p, status: thPublished.has(p) ? "PUBLISHED" : knobs.thStatus });
  }
  // Facebook
  if (url.host === "graph.facebook.com") {
    const p = url.pathname.replace(/^\/v[\d.]+\//, "");
    if (q.get("access_token") !== "fb-token") return json({ error: { message: "Invalid OAuth access token (test)", code: 190 } }, 401);
    if (p === "9001/photos" && req.method === "POST") {
      calls.fbPhotos.push(q);
      return json({ id: `ph${calls.fbPhotos.length}` });
    }
    if (p === "9001/feed" && req.method === "POST") {
      calls.fbFeed.push(q);
      const id = `9001_${calls.fbFeed.length}`;
      fbFeed.unshift({ id, message: q.get("message") ?? "" });
      // 投稿はできたが、返事が届かなかった、という場面
      if (knobs.fbFeedLost) return json({ error: { message: "An unexpected error has occurred. (test)", code: 2 } }, 500);
      return json({ id });
    }
    if (p === "9001/feed" && req.method === "GET") {
      if (knobs.fbFeedReadFail) return json({ error: { message: "Service temporarily unavailable (test)", code: 2 } }, 503);
      return json({ data: fbFeed.slice(0, Number(q.get("limit") ?? 5)) });
    }
  }
  // Bluesky
  if (url.host === "bsky.social") {
    const nsid = url.pathname.replace(/^\/xrpc\//, "");
    if (nsid === "com.atproto.server.createSession") {
      const body = (await req.json()) as { identifier?: string; password?: string };
      calls.bsSessions.push(body);
      if (knobs.bsAuth !== 200) return json({ error: "AuthenticationRequired", message: "Invalid identifier or password" }, knobs.bsAuth);
      return json({ accessJwt: "jwt-1", refreshJwt: "r-1", did: "did:plc:test", handle: "aoharu.test" });
    }
    const auth = req.headers.get("authorization") ?? "";
    if (auth !== "Bearer jwt-1") return json({ error: "AuthenticationRequired", message: "no token" }, 401);
    if (nsid === "com.atproto.repo.uploadBlob") {
      const buf = await req.arrayBuffer();
      calls.bsBlobs.push({ type: req.headers.get("content-type") ?? "", auth, size: buf.byteLength });
      return json({ blob: { $type: "blob", ref: { $link: `cid${calls.bsBlobs.length}` }, mimeType: "image/jpeg", size: buf.byteLength } });
    }
    if (nsid === "com.atproto.repo.createRecord") {
      const body = (await req.json()) as { repo: string; collection: string; record: Record<string, unknown> };
      calls.bsRecords.push(body);
      const uri = `at://did:plc:test/app.bsky.feed.post/r${calls.bsRecords.length}`;
      bsFeed.unshift({ uri, value: { text: String(body.record.text ?? "") } });
      return json({ uri, cid: "c" });
    }
    if (nsid === "com.atproto.repo.listRecords") return json({ records: bsFeed.slice(0, Number(q.get("limit") ?? 10)) });
  }
  return json({ error: `unexpected ${req.method} ${req.url}` }, 500);
}
globalThis.fetch = fake as typeof fetch;

const BANNED = ["No.1", "ナンバーワン", "合格率", "成績が上が", "成績アップ", "最短", "最速", "日本一", "塾レベル", "塾と同じ", "個別指導", "ラーニングパスポート", "出席認定", "出席になる"];
/** 文から、単元の中身（アプリの文）を取りのぞいた残り＝こちらが足した文 */
function added(u: { name: string; title: string; points: string[] | null; q: string }, s: string): string {
  const parts = [u.name, u.title, ...(u.points ?? []), u.q].filter(Boolean).sort((a, b) => b.length - a.length);
  for (const p of parts) s = s.split(p).join("");
  return s;
}

async function main() {
  const T = await import("../lib/social/tangen");
  const { TANGEN_ORDER, tangenUnit, captionThreads, captionFacebook, blueskyPost, graphemes, threadsTopic, tangenUrl, THREADS_MAX, BLUESKY_MAX, TANGEN_RAMP, perDayFor, TANGEN_CHANNELS, TANGEN_MEDIA, TANGEN_PER_DAY_ENV } = T;
  const { bskyFacets } = await import("../lib/social/bluesky");
  const { runTangen, tangenState } = await import("../lib/social/tangen-run");
  const enc = new TextEncoder();
  const dec = new TextDecoder();
  const cut = (text: string, a: number, b: number) => dec.decode(enc.encode(text).slice(a, b));

  // ---- 0) 全単元の文 ----
  let topicless = 0;
  for (const id of TANGEN_ORDER) {
    const u = tangenUnit(id);
    if (!u) {
      ok(false, `${id}：授業のデータに無い`);
      continue;
    }
    const th = captionThreads(u);
    const fb = captionFacebook(u);
    const bs = blueskyPost(u);
    ok([...th].length <= THREADS_MAX, `${id}：Threads の文が長い（${[...th].length}字）`);
    ok(graphemes(bs.text) <= BLUESKY_MAX, `${id}：Bluesky の文が長い（${graphemes(bs.text)}字）`);
    ok(fb.length <= 5000, `${id}：Facebook の文が長い`);
    for (const [name, s, from] of [["Threads", th, "threads"], ["Facebook", fb, "facebook"], ["Bluesky", bs.text, "bluesky"]] as const) {
      const links = s.match(/https?:\/\/\S+/g) ?? [];
      ok(links.length === 1 && links[0] === tangenUrl(id, from), `${id}：${name} のリンクが、単元のページ1つになっていない（${links.join(" ")}）`);
      ok(s.startsWith(`【`) && s.split("\n")[0].includes(u.name), `${id}：${name} の頭の行が、【学年教科】単元名になっていない`);
      // 決まりの点検は、こちらが足した文にだけかける（単元の中身＝アプリの文は、そのまま使う）
      const mine = added(u, s);
      ok(!/\d[\d,]*円/.test(mine), `${id}：${name} の、こちらが足した文に値段らしい数字がある`);
      ok(!(mine.includes("無料") || mine.includes("0円")) || mine.includes("一部の機能は有料"), `${id}：${name} の文に「無料」だけがある（「一部の機能は有料」を添える）`);
      for (const w of BANNED) ok(!mine.includes(w), `${id}：${name} の文に、使わない言葉「${w}」がある`);
      ok(!/[@＠][A-Za-z0-9_]/.test(mine), `${id}：${name} の文に、あて先（@）に見える文字がある`);
    }
    // Threads：本文にハッシュタグを書かない（話題のふだは1つだけ。topic_tag で渡す）
    ok(!/(^|\s)[#＃]\S/.test(th), `${id}：Threads の本文にハッシュタグがある`);
    const topic = threadsTopic(u);
    if (!topic) topicless += 1;
    ok(!/[.&]/.test(topic) && [...topic].length <= 50, `${id}：Threads の話題のふだが決まりに合わない（${topic}）`);
    // Bluesky：リンクとタグの場所が、文の中のその文字に当たっている
    const facets = bskyFacets(bs.text, bs.link, bs.tags);
    ok(facets.length === 1 + bs.tags.length, `${id}：Bluesky の facet の数がちがう（${facets.length}）`);
    for (const f of facets) {
      const piece = cut(bs.text, f.index.byteStart, f.index.byteEnd);
      const feat = f.features[0];
      if (feat.$type === "app.bsky.richtext.facet#link") ok(piece === bs.link && feat.uri === bs.link, `${id}：Bluesky のリンクの場所がずれている（${piece}）`);
      else ok(piece === `#${feat.tag}`, `${id}：Bluesky のタグの場所がずれている（${piece}／${feat.tag}）`);
    }
  }
  ok(topicless === 0, `Threads の話題のふだが作れない単元がある（${topicless}）`);
  // facet：重なるもの・文に無いものは入れない／「#中3」が「#中3英語」の頭に当たらない
  const f1 = bskyFacets("あ https://a.example/x い\n#中3英語 #中3", "https://a.example/x", ["中3", "中3英語", "無い"]);
  ok(f1.length === 3 && cut("あ https://a.example/x い\n#中3英語 #中3", f1[2].index.byteStart, f1[2].index.byteEnd) === "#中3", `facet：短いタグが、長いタグの頭に当たっている（${JSON.stringify(f1.map((f) => f.index))}）`);
  ok(bskyFacets("リンクなし", "https://a.example/x", []).length === 0, "facet：文に無いリンクは、入れない");

  // ---- 本数と、使う画像 ----
  ok(JSON.stringify(TANGEN_RAMP.threads) === "[8,16,24]" && JSON.stringify(TANGEN_RAMP.facebook) === "[4,6,8]" && JSON.stringify(TANGEN_RAMP.bluesky) === "[8,16,24]", "1日の本数の表（Threads 8→16→24・Facebook 4→6→8・Bluesky 8→16→24）がちがう");
  ok(perDayFor("threads", "2027-01-01", "2027-01-08") === 16 && perDayFor("threads", "2027-01-01", "2027-02-01") === 24 && perDayFor("threads", null, "2027-01-08", "999") === 24 && perDayFor("facebook", null, "2027-01-08", "0") === 0, "週ごとの本数・上限・0 で止まる、がちがう");
  ok(TANGEN_CHANNELS.length === 5 && TANGEN_MEDIA.bluesky === "x" && TANGEN_MEDIA.threads === "ig" && TANGEN_MEDIA.facebook === "ig" && TANGEN_PER_DAY_ENV.bluesky === "TANGEN_BSKY_PER_DAY", "SNS の一覧・使う画像・環境変数の名前がちがう");

  const at = (s: string) => {
    simNow = new Date(`${s}+09:00`);
    return simNow;
  };
  type Ch = "threads" | "facebook" | "bluesky";
  const run = (channel: Ch, when: string, extra: { dry?: boolean; forceUnit?: string; igWaitMs?: number } = {}) => runTangen(channel, { now: at(when), deadlineAt: Date.now() + 90_000, ...extra });
  const [u1, u2, u3, u4] = TANGEN_ORDER;
  for (const u of [u1, u2, u3, u4]) media.add(u);
  const logOf = (key: string) => JSON.parse(db.settings.get(key) || '{"posted":{},"failed":[]}') as { posted: Record<string, { at: string; id: string | null }>; failed: { unit: string }[] };

  // ---- 1) Threads：1本め ----
  let r = await run("threads", "2027-01-05T06:50:00");
  ok(r.status === "not_due", `Threads：朝7時より前は出さない（${r.status}）`);
  r = await run("threads", "2027-01-05T07:03:00", { dry: true });
  ok(r.status === "dry_run" && r.unit === u1 && r.preview === captionThreads(tangenUnit(u1)!) && calls.thItems.length === 0, `Threads dry：出さずに文を返す（${r.status}）`);
  r = await run("threads", "2027-01-05T07:03:00");
  ok(r.status === "posted" && r.unit === u1 && r.external_id === "th1", `Threads：1本めが出る（${r.status} ${r.unit} ${r.external_id}）`);
  ok(calls.thItems.length === 6 && calls.thItems.every((x, i) => x.get("media_type") === "IMAGE" && x.get("is_carousel_item") === "true" && x.get("image_url") === `http://fake.supabase/storage/v1/object/public/shorts/tangen/${u1}/ig-${i + 1}.jpg` && (x.get("alt_text") ?? "").endsWith(`（${i + 1}/6）`)), "Threads：画像ごとのコンテナ（IMAGE・is_carousel_item・image_url・alt_text）が6つ");
  ok(calls.thParents.length === 1 && calls.thParents[0].get("children") === "thc1,thc2,thc3,thc4,thc5,thc6" && calls.thParents[0].get("text") === captionThreads(tangenUnit(u1)!) && calls.thParents[0].get("topic_tag") === threadsTopic(tangenUnit(u1)!), "Threads：まとめのコンテナ（CAROUSEL・children・text・topic_tag）");
  ok(calls.thPublish.length === 1 && calls.thPublish[0] === "thp1", "Threads：公開は1回・まとめのコンテナで");
  ok(db.posts.length === 1 && db.posts[0].channel === "threads" && db.posts[0].source === `tangen:${u1}` && db.posts[0].status === "posted", "Threads：記録は social_posts（channel=threads）");
  ok(db.settings.get("tangen_start_threads") === "2027-01-05" && !db.settings.get("tangen_threads_pending"), "Threads：最初に出した日が残り、待ちの印は消える");
  r = await run("threads", "2027-01-05T07:23:00");
  ok(r.status === "not_due", `Threads：同じ時間帯に2本めは出さない（${r.status}）`);

  // ---- 2) Threads：取り込みが間に合わない → 待ち → 次の回に、同じものを公開 ----
  knobs.thStatus = "IN_PROGRESS";
  r = await run("threads", "2027-01-05T09:03:00", { igWaitMs: 30 });
  ok(r.status === "pending" && r.unit === u2 && calls.thParents.length === 2 && calls.thPublish.length === 1, `Threads：取り込みが間に合わないときは、待ちにする（${r.status}）`);
  ok(JSON.parse(db.settings.get("tangen_threads_pending") || "{}").creationId === "thp2", "Threads：待ちの印に、まとめのコンテナが残る");
  knobs.thStatus = "FINISHED";
  r = await run("threads", "2027-01-05T09:23:00");
  ok(r.status === "posted" && r.unit === u2 && calls.thParents.length === 2 && calls.thPublish[1] === "thp2", `Threads：次の回に、作り直さずに同じものを公開する（${r.status} 親${calls.thParents.length}）`);
  ok(!db.settings.get("tangen_threads_pending"), "Threads：公開できたら、待ちの印を消す");

  // ---- 3) Threads：alt_text が断られたら、付けずにやり直す ----
  knobs.thAltReject = true;
  const before = calls.thItems.length;
  r = await run("threads", "2027-01-05T11:03:00");
  ok(r.status === "posted" && r.unit === u3, `Threads：alt_text が断られても出す（${r.status}）`);
  const newItems = calls.thItems.slice(before);
  ok(newItems.length === 12 && newItems.filter((x) => !x.has("alt_text")).length === 6, `Threads：断られた画像は、alt_text なしでやり直す（${newItems.length}回）`);
  knobs.thAltReject = false;

  // ---- 4) Facebook ページ：1本め ----
  r = await run("facebook", "2027-01-05T07:03:00");
  ok(r.status === "posted" && r.unit === u1 && r.external_id === "9001_1", `Facebook：1本めが出る（${r.status} ${r.external_id}）`);
  ok(calls.fbPhotos.length === 6 && calls.fbPhotos.every((x, i) => x.get("published") === "false" && x.get("url") === `http://fake.supabase/storage/v1/object/public/shorts/tangen/${u1}/ig-${i + 1}.jpg` && (x.get("alt_text_custom") ?? "").endsWith(`（${i + 1}/6）`)), "Facebook：写真は、公開せずに6枚上げる（published=false・url・alt_text_custom）");
  ok(calls.fbFeed.length === 1 && calls.fbFeed[0].get("message") === captionFacebook(tangenUnit(u1)!) && [0, 1, 2, 3, 4, 5].every((i) => calls.fbFeed[0].get(`attached_media[${i}]`) === JSON.stringify({ media_fbid: `ph${i + 1}` })), "Facebook：attached_media を6つ付けて、1つの投稿にする");
  ok(logOf("tangen_log_facebook").posted[u1]?.id === "9001_1" && !db.posts.some((p) => p.channel === "facebook"), "Facebook：記録は app_settings（social_posts には入れない）");
  ok(db.settings.get("tangen_start_facebook") === "2027-01-05" && !db.settings.get("tangen_fb_sending"), "Facebook：最初に出した日が残り、とちゅうの印は消える");
  let st = await tangenState("facebook", at("2027-01-05T07:10:00"));
  ok(st.postedToday === 1 && st.postedTotal === 1 && st.next[0] === u2, `Facebook：出した数が、app_settings の記録から数えられる（${st.postedToday}・${st.next[0]}）`);

  // ---- 5) Facebook：投稿の返事が届かなかった → 次の回に、ページの投稿を読んで、記録だけする（二重に出さない）----
  knobs.fbFeedLost = true;
  r = await run("facebook", "2027-01-05T11:03:00");
  ok(r.status === "failed" && r.unit === u2 && calls.fbFeed.length === 2, `Facebook：返事が届かないと、失敗として記録する（${r.status}）`);
  ok(JSON.parse(db.settings.get("tangen_fb_sending") || "{}").unit === u2, "Facebook：とちゅうの印が残る");
  knobs.fbFeedLost = false;
  knobs.fbFeedReadFail = true;
  r = await run("facebook", "2027-01-05T11:23:00");
  ok(r.status === "pending" && calls.fbFeed.length === 2, `Facebook：ページの投稿を読めないあいだは、出さずに待つ（${r.status}）`);
  knobs.fbFeedReadFail = false;
  r = await run("facebook", "2027-01-05T11:43:00");
  ok(r.status === "already_posted" && r.unit === u2 && r.external_id === "9001_2" && calls.fbFeed.length === 2, `Facebook：出ていたら、もう一度は出さずに記録だけする（${r.status} ${r.external_id} 投稿${calls.fbFeed.length}回）`);
  ok(logOf("tangen_log_facebook").posted[u2]?.id === "9001_2" && !db.settings.get("tangen_fb_sending"), "Facebook：記録して、とちゅうの印を消す");

  // ---- 6) Bluesky：1本め ----
  r = await run("bluesky", "2027-01-05T07:03:00");
  ok(r.status === "posted" && r.unit === u1 && r.external_id === "at://did:plc:test/app.bsky.feed.post/r1", `Bluesky：1本めが出る（${r.status} ${r.external_id}）`);
  ok(calls.bsSessions.length === 1 && calls.bsSessions[0].identifier === "aoharu.test" && calls.bsSessions[0].password === "app-pass", "Bluesky：ハンドルとアプリパスワードでログインする");
  ok(calls.bsBlobs.length === 4 && calls.bsBlobs.every((b) => b.type === "image/jpeg" && b.auth === "Bearer jwt-1" && b.size === JPEG.length), "Bluesky：画像4枚を、image/jpeg で上げる");
  const rec = calls.bsRecords[0];
  const bp = blueskyPost(tangenUnit(u1)!);
  const emb = rec?.record.embed as { $type: string; images: { alt: string; image: { ref: { $link: string } }; aspectRatio: { width: number; height: number } }[] } | undefined;
  ok(rec?.repo === "did:plc:test" && rec.collection === "app.bsky.feed.post" && rec.record.$type === "app.bsky.feed.post" && rec.record.text === bp.text && JSON.stringify(rec.record.langs) === '["ja"]' && typeof rec.record.createdAt === "string", "Bluesky：投稿の形（repo・collection・text・langs・createdAt）");
  ok(emb?.$type === "app.bsky.embed.images" && emb.images.length === 4 && emb.images.every((x, i) => x.image.ref.$link === `cid${i + 1}` && x.alt.endsWith(`（${i + 1}/4）`) && x.aspectRatio.width === 1080 && x.aspectRatio.height === 1350), "Bluesky：画像4枚（alt・たてよこの比つき）");
  const fs = (rec?.record.facets ?? []) as { index: { byteStart: number; byteEnd: number }; features: { $type: string; uri?: string; tag?: string }[] }[];
  ok(fs.length === 1 + bp.tags.length && fs.some((f) => f.features[0].uri === bp.link && cut(bp.text, f.index.byteStart, f.index.byteEnd) === bp.link), "Bluesky：リンクとタグの場所を知らせる（facets）");
  ok(logOf("tangen_log_bluesky").posted[u1]?.id === r.external_id && !db.posts.some((p) => p.channel === "bluesky") && !db.settings.get("tangen_bsky_sending"), "Bluesky：記録は app_settings。とちゅうの印は消える");

  // ---- 7) Bluesky：ログインできない → 失敗として記録・知らせる・1時間は出さない ----
  knobs.bsAuth = 401;
  r = await run("bluesky", "2027-01-05T09:03:00");
  ok(r.status === "failed" && r.unit === u2 && calls.bsRecords.length === 1, `Bluesky：ログインできないと、失敗（${r.status}）`);
  ok((db.settings.get("alerts_recent") ?? "").includes("bluesky_auth"), "Bluesky：認証の失敗を知らせる");
  // 読めないあいだは、待つ（とちゅうの印が残っているので、まず相手の投稿を読もうとする）
  r = await run("bluesky", "2027-01-05T09:23:00");
  ok(r.status === "pending" && calls.bsRecords.length === 1, `Bluesky：相手を読めないあいだは、出さずに待つ（${r.status}）`);
  knobs.bsAuth = 200;
  r = await run("bluesky", "2027-01-05T09:43:00");
  ok(r.status === "backoff" && !db.settings.get("tangen_bsky_sending"), `Bluesky：出ていなかったと分かったら印を消す。失敗のあと1時間は出さない（${r.status}）`);
  r = await run("bluesky", "2027-01-05T10:23:00");
  ok(r.status === "posted" && r.unit === u3, `Bluesky：失敗した単元は後回しにして、次の単元を出す（${r.status} ${r.unit}）`);
  st = await tangenState("bluesky", at("2027-01-05T10:30:00"));
  ok(st.postedTotal === 2 && st.cooling.includes(u2), `Bluesky：失敗した単元は、6時間あと回し（${JSON.stringify(st.cooling)}）`);

  // ---- 8) 止める設定・鍵が無い・週ごとの本数 ----
  db.settings.set("tangen_paused", "threads, facebook");
  r = await run("threads", "2027-01-05T13:03:00");
  ok(r.status === "paused", `止める設定（threads）：出さない（${r.status}）`);
  r = await run("facebook", "2027-01-05T15:03:00");
  ok(r.status === "paused", `止める設定（facebook）：出さない（${r.status}）`);
  st = await tangenState("bluesky", at("2027-01-05T13:03:00"));
  ok(!st.paused, "止める設定に書いていない SNS は、止まらない");
  db.settings.set("tangen_paused", "");
  delete process.env.BLUESKY_APP_PASSWORD;
  r = await run("bluesky", "2027-01-05T13:03:00");
  ok(r.status === "not_configured", `鍵が無い SNS は、飛ばす（${r.status}）`);
  process.env.BLUESKY_APP_PASSWORD = "app-pass";
  st = await tangenState("threads", at("2027-01-12T07:03:00"));
  ok(st.perDay === 16, `Threads：2週めは16本（${st.perDay}）`);
  st = await tangenState("facebook", at("2027-01-20T07:03:00"));
  ok(st.perDay === 8, `Facebook：3週めからは8本（${st.perDay}）`);
  process.env.TANGEN_THREADS_PER_DAY = "0";
  r = await run("threads", "2027-01-12T07:03:00");
  ok(r.status === "not_due", `TANGEN_THREADS_PER_DAY=0 で止まる（${r.status}）`);
  delete process.env.TANGEN_THREADS_PER_DAY;
}

main()
  .catch((e) => errors.push("点検の途中で止まった：" + (e instanceof Error ? e.stack ?? e.message : String(e))))
  .finally(() => {
    if (errors.length) {
      console.error(`✗ ${errors.length} 件`);
      for (const e of errors.slice(0, 40)) console.error("  - " + e);
      process.exit(1);
    }
    console.log(`✓ Threads・Facebook ページ・Bluesky の通しの点検：問題なし（Threads の公開 ${calls.thPublish.length}・Facebook の投稿 ${calls.fbFeed.length}・Bluesky の投稿 ${calls.bsRecords.length}）`);
  });

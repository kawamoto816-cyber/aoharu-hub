// Bluesky への投稿（AT Protocol の公式 API。2027-01-02 じゅんさん：「無料のものは、どんどん自動投稿してください」）。
//   必要な環境変数: BLUESKY_HANDLE（例 aoharu-os.bsky.social）, BLUESKY_APP_PASSWORD（設定 → アプリパスワードで作ったもの。ログインのパスワードは使わない）
//   （任意）BLUESKY_SERVICE（既定 https://bsky.social）
// 手順（公式の案内のとおり。2027-01-02 に docs.bsky.app で確かめた）：
//   ① com.atproto.server.createSession（ハンドルとアプリパスワード）→ accessJwt と did
//   ② 画像ごとに com.atproto.repo.uploadBlob（中身をそのまま送る。1枚 1,000,000 バイトまで・1投稿に4枚まで）
//   ③ com.atproto.repo.createRecord（collection: app.bsky.feed.post。text・createdAt・langs・embed・facets）
// リンクとタグは、文の中の場所（UTF-8 のバイトの位置）を facets で知らせると、押せるようになる。
// 自動の投稿（ボット）は、パスワードで入る形でよいと公式の案内にある。料金は書かれていない。

const SERVICE = () => (process.env.BLUESKY_SERVICE ?? "https://bsky.social").replace(/\/+$/, "");
/** 1枚の上限（公式の案内には 1,000,000 バイトと 2MB の2つの書き方がある。小さいほうに合わせる） */
export const BLUESKY_IMAGE_MAX = 1_000_000;
export const BLUESKY_IMAGES_MAX = 4;

export function isBlueskyConfigured(): boolean {
  return Boolean(process.env.BLUESKY_HANDLE && process.env.BLUESKY_APP_PASSWORD);
}

async function xrpc(method: "GET" | "POST", nsid: string, opts: { token?: string; json?: unknown; body?: ArrayBuffer; contentType?: string; query?: Record<string, string> } = {}): Promise<Record<string, unknown>> {
  const url = new URL(`${SERVICE()}/xrpc/${nsid}`);
  for (const [k, v] of Object.entries(opts.query ?? {})) url.searchParams.set(k, v);
  const headers: Record<string, string> = {};
  if (opts.token) headers.Authorization = `Bearer ${opts.token}`;
  let body: BodyInit | undefined;
  if (opts.json !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(opts.json);
  } else if (opts.body) {
    headers["Content-Type"] = opts.contentType ?? "application/octet-stream";
    body = opts.body;
  }
  const res = await fetch(url, { method, headers, body });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) throw new Error(`Bluesky API ${res.status}: ${String(json.error ?? "")} ${String(json.message ?? JSON.stringify(json).slice(0, 200))}`.trim());
  return json;
}

interface Session {
  accessJwt: string;
  did: string;
}

async function createSession(): Promise<Session> {
  const identifier = process.env.BLUESKY_HANDLE;
  const password = process.env.BLUESKY_APP_PASSWORD;
  if (!identifier || !password) throw new Error("Bluesky の連携が設定されていません (BLUESKY_HANDLE / BLUESKY_APP_PASSWORD)");
  const s = await xrpc("POST", "com.atproto.server.createSession", { json: { identifier, password } });
  const accessJwt = String(s.accessJwt ?? "");
  const did = String(s.did ?? "");
  if (!accessJwt || !did) throw new Error("Bluesky: ログインの返事に accessJwt・did がありません");
  return { accessJwt, did };
}

const enc = new TextEncoder();
const bytes = (s: string) => enc.encode(s).length;

export interface BskyFacet {
  index: { byteStart: number; byteEnd: number };
  features: ({ $type: "app.bsky.richtext.facet#link"; uri: string } | { $type: "app.bsky.richtext.facet#tag"; tag: string })[];
}

/**
 * リンクとタグの場所（純粋な関数）。場所は、UTF-8 にしたときのバイトの位置（はじめは含み、おわりは含まない）。
 * リンクは、文の中に同じ文字で入っている最初の1つ。タグは「#タグ」の形で入っているもの（最後に出てくるほう）。
 * 文の中に無いものは、入れない。場所が重なるものも、入れない。
 */
export function bskyFacets(text: string, link: string | null, tags: readonly string[]): BskyFacet[] {
  const out: BskyFacet[] = [];
  const used: [number, number][] = [];
  const add = (at: number, piece: string, feature: BskyFacet["features"][number]) => {
    if (at < 0) return;
    const byteStart = bytes(text.slice(0, at));
    const byteEnd = byteStart + bytes(piece);
    if (used.some(([a, b]) => byteStart < b && a < byteEnd)) return;
    used.push([byteStart, byteEnd]);
    out.push({ index: { byteStart, byteEnd }, features: [feature] });
  };
  if (link) add(text.indexOf(link), link, { $type: "app.bsky.richtext.facet#link", uri: link });
  for (const t of tags) {
    const piece = `#${t}`;
    let at = text.lastIndexOf(piece);
    // 「#中3」が「#中3英語」の頭に当たらないよう、タグのすぐ後ろが、空白か文のおわりのものだけ
    while (at >= 0 && at + piece.length < text.length && !/\s/.test(text[at + piece.length])) at = text.lastIndexOf(piece, at - 1);
    add(at, piece, { $type: "app.bsky.richtext.facet#tag", tag: t });
  }
  return out.sort((a, b) => a.index.byteStart - b.index.byteStart);
}

export interface BskyImage {
  bytes: ArrayBuffer;
  alt: string;
  width: number;
  height: number;
}

/** 画像つきの投稿を1本出す。戻り値の id は、投稿の at:// の URI */
export async function postToBluesky(post: { text: string; images: BskyImage[]; link?: string | null; tags?: readonly string[] }): Promise<{ id: string }> {
  if (post.images.length > BLUESKY_IMAGES_MAX) throw new Error(`Bluesky: 画像は${BLUESKY_IMAGES_MAX}枚までです`);
  for (const [i, img] of post.images.entries()) if (img.bytes.byteLength > BLUESKY_IMAGE_MAX) throw new Error(`Bluesky: ${i + 1}枚めの画像が大きすぎます (${img.bytes.byteLength} bytes)`);
  const s = await createSession();
  const images: { alt: string; image: unknown; aspectRatio: { width: number; height: number } }[] = [];
  for (const [i, img] of post.images.entries()) {
    const up = await xrpc("POST", "com.atproto.repo.uploadBlob", { token: s.accessJwt, body: img.bytes, contentType: "image/jpeg" });
    if (!up.blob) throw new Error(`Bluesky: ${i + 1}枚めの画像を受けつけてもらえませんでした`);
    images.push({ alt: img.alt.slice(0, 1000), image: up.blob, aspectRatio: { width: img.width, height: img.height } });
  }
  const facets = bskyFacets(post.text, post.link ?? null, post.tags ?? []);
  const record: Record<string, unknown> = {
    $type: "app.bsky.feed.post",
    text: post.text,
    createdAt: new Date().toISOString(),
    langs: ["ja"],
    ...(facets.length ? { facets } : {}),
    ...(images.length ? { embed: { $type: "app.bsky.embed.images", images } } : {}),
  };
  const r = await xrpc("POST", "com.atproto.repo.createRecord", { token: s.accessJwt, json: { repo: s.did, collection: "app.bsky.feed.post", record } });
  const uri = String(r.uri ?? "");
  if (!uri) throw new Error("Bluesky: 投稿の URI を受け取れませんでした");
  return { id: uri };
}

/** 自分の新しい投稿（出したかどうかを確かめるため。新しい順） */
export async function recentBlueskyPosts(limit = 10): Promise<{ id: string; text: string }[]> {
  const s = await createSession();
  const r = await xrpc("GET", "com.atproto.repo.listRecords", { token: s.accessJwt, query: { repo: s.did, collection: "app.bsky.feed.post", limit: String(limit) } });
  const records = Array.isArray(r.records) ? (r.records as { uri?: unknown; value?: { text?: unknown } }[]) : [];
  return records.map((x) => ({ id: String(x.uri ?? ""), text: String(x.value?.text ?? "") }));
}

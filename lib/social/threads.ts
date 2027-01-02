import { getSetting, setSetting } from "./store";

// Threads への投稿 (Threads API)。テキスト投稿はコンテナ作成 → 公開の2段階。
// トークンは長期トークン (60日)。app_settings に保存した最新値を優先し、なければ環境変数 THREADS_ACCESS_TOKEN を使う。
// refreshThreadsToken() で更新し、更新後の値は app_settings に保存する (Vercel の環境変数は書き換えられないため)。
//   必要な環境変数: THREADS_APP_ID, THREADS_APP_SECRET, THREADS_ACCESS_TOKEN

const GRAPH = "https://graph.threads.net/v1.0";
const SETTING_KEY = "threads_access_token";

export function isThreadsConfigured(): boolean {
  return Boolean(process.env.THREADS_ACCESS_TOKEN);
}

async function getToken(): Promise<string> {
  const stored = await getSetting(SETTING_KEY).catch(() => null);
  const token = stored ?? process.env.THREADS_ACCESS_TOKEN;
  if (!token) throw new Error("Threads のアクセストークンが設定されていません (THREADS_ACCESS_TOKEN)");
  return token;
}

async function graphPost(path: string, params: Record<string, string>): Promise<Record<string, unknown>> {
  const url = new URL(`${GRAPH}${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, { method: "POST" });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const err = json.error as { message?: string } | undefined;
    throw new Error(`Threads API ${res.status}: ${err?.message ?? JSON.stringify(json).slice(0, 300)}`);
  }
  return json;
}

export async function postToThreads(text: string): Promise<{ id: string }> {
  const token = await getToken();
  const container = await graphPost("/me/threads", { media_type: "TEXT", text, access_token: token });
  const creationId = String(container.id ?? "");
  if (!creationId) throw new Error("Threads: コンテナIDが取得できませんでした");
  // コンテナ作成直後に publish すると "The requested resource does not exist" (400) が返ることがある
  // (Threads 側の処理待ち)。数秒おいて最大4回まで publish を試す (自己修復)。
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, 4000 * attempt));
    try {
      const published = await graphPost("/me/threads_publish", { creation_id: creationId, access_token: token });
      const id = String(published.id ?? "");
      if (!id) throw new Error("Threads: 公開IDが取得できませんでした");
      return { id };
    } catch (e) {
      lastError = e;
      const msg = e instanceof Error ? e.message : String(e);
      // 認証エラー等は待っても直らないので即座に投げる
      if (/Threads API 4(01|03)/.test(msg)) throw e;
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

// ---- 画像つきの投稿（カルーセル）。「1投稿＝1単元」で使う（2027-01-02）----
// 手順（公式の案内のとおり。2027-01-02 に developers.facebook.com/docs/threads/posts で確かめた）：
//   ① 画像ごとのコンテナ（media_type=IMAGE・is_carousel_item=true・image_url）
//   ② まとめのコンテナ（media_type=CAROUSEL・children＝①の id をコンマでつなぐ・text）。画像は2〜20枚
//   ③ 公開（threads_publish に creation_id）。公開の前に、取り込みが終わるのを待つ（平均30秒が目安と書かれている）
// 画像は JPEG か PNG・8MB まで・横 320〜1440。カルーセルは、1日の上限（24時間に250本）で1本と数える。
// alt_text（1000字まで）と topic_tag（1〜50字。1つの投稿に1つだけ）は、受けつけられなかったら、付けずにやり直す。

async function graphGet(path: string, params: Record<string, string>): Promise<Record<string, unknown>> {
  const url = new URL(`${GRAPH}${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url);
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const err = json.error as { message?: string } | undefined;
    throw new Error(`Threads API ${res.status}: ${err?.message ?? JSON.stringify(json).slice(0, 300)}`);
  }
  return json;
}

const isAuthError = (e: unknown) => /Threads API 4(01|03)/.test(e instanceof Error ? e.message : String(e));

/** 任意の引数（alt_text・topic_tag）つきで作り、断られたら、その引数を外してもう一度だけためす（認証のエラーは、やり直さない） */
async function createContainer(token: string, required: Record<string, string>, optional: Record<string, string>): Promise<string> {
  const send = async (params: Record<string, string>) => String((await graphPost("/me/threads", { ...params, access_token: token })).id ?? "");
  if (!Object.keys(optional).length) return send(required);
  try {
    return await send({ ...required, ...optional });
  } catch (e) {
    if (isAuthError(e)) throw e;
    return send(required);
  }
}

export async function createThreadsCarousel(post: { imageUrls: string[]; text: string; altTexts?: string[]; topicTag?: string }): Promise<string> {
  if (post.imageUrls.length < 2 || post.imageUrls.length > 20) throw new Error("Threads: カルーセルの画像は2〜20枚にしてください");
  const token = await getToken();
  const children: string[] = [];
  for (const [i, imageUrl] of post.imageUrls.entries()) {
    const alt = post.altTexts?.[i]?.slice(0, 1000);
    const id = await createContainer(token, { media_type: "IMAGE", image_url: imageUrl, is_carousel_item: "true" }, alt ? { alt_text: alt } : {});
    if (!id) throw new Error(`Threads: ${i + 1}枚めのコンテナIDが取得できませんでした`);
    children.push(id);
  }
  const creationId = await createContainer(token, { media_type: "CAROUSEL", children: children.join(","), text: post.text }, post.topicTag ? { topic_tag: post.topicTag } : {});
  if (!creationId) throw new Error("Threads: カルーセルのコンテナIDが取得できませんでした");
  return creationId;
}

/** コンテナの取り込みの状態（FINISHED・IN_PROGRESS・PUBLISHED・ERROR・EXPIRED） */
export async function threadsContainerStatus(creationId: string): Promise<{ code: string; detail: string }> {
  const token = await getToken();
  const st = await graphGet(`/${creationId}`, { fields: "status,error_message", access_token: token });
  return { code: String(st.status ?? ""), detail: String(st.error_message ?? "") };
}

export async function publishThreadsContainer(creationId: string): Promise<{ id: string }> {
  const token = await getToken();
  const published = await graphPost("/me/threads_publish", { creation_id: creationId, access_token: token });
  const id = String(published.id ?? "");
  if (!id) throw new Error("Threads: 公開IDが取得できませんでした");
  return { id };
}

// 長期トークンの更新 (発行から24時間以上経過していれば可能。有効期限が60日延びる)。
export async function refreshThreadsToken(): Promise<{ expiresInDays: number }> {
  const token = await getToken();
  const url = new URL("https://graph.threads.net/refresh_access_token");
  url.searchParams.set("grant_type", "th_refresh_token");
  url.searchParams.set("access_token", token);
  const res = await fetch(url);
  const json = (await res.json().catch(() => ({}))) as { access_token?: string; expires_in?: number; error?: { message?: string } };
  if (!res.ok || !json.access_token) {
    throw new Error(`Threads refresh ${res.status}: ${json.error?.message ?? JSON.stringify(json).slice(0, 300)}`);
  }
  await setSetting(SETTING_KEY, json.access_token);
  await setSetting("threads_token_refreshed_at", new Date().toISOString());
  return { expiresInDays: Math.round((json.expires_in ?? 0) / 86400) };
}

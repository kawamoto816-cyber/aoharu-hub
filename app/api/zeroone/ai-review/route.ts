import { recordAiCost } from "@/lib/ai-budget";
import { cardOf, costYen, inputTokens, parseReply, pickModel, requestBody, reserveYen, type Usage } from "@/lib/zeroone/ai-review";

// ゼロワンOS：AIの見立て。
//   POST /api/zeroone/ai-review   { token, cardId } → { ok, progress }
// - 画面からは、ログインのしるしとカードの id だけを受け取る。答えの本文は、サーバがデータベースから取る。
// - Claude に送るのは、カードの問いと、答えの本文だけ。名前・ID・チームは送らない。本文はログに出さない。
// - 利用料は、全期間の合計で上限（docs/zeroone-os.sql の zo__ai_cap。2,000円）まで。
//   呼ぶ前に、最大でかかる額を取り置く（zo_svc_ai_begin）。取り置けなければ呼ばない。データベースに届かないときも呼ばない。
// - 環境変数：ANTHROPIC_API_KEY（アオハルOSと共通）。ZO_AI_MODEL（なくてよい。既定は claude-haiku-5-5）。
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const HEADERS = { "Content-Type": "application/json", "Cache-Control": "no-store" };
const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: HEADERS });
const fail = (status: number, code: string) => reply(status, { code });

class RpcError extends Error {}

async function rpc(fn: string, args: Record<string, unknown>): Promise<Record<string, unknown>> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new RpcError("ZO_AINET");
  const res = await fetch(url.replace(/\/+$/, "") + "/rest/v1/rpc/" + fn, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key, Authorization: "Bearer " + key },
    body: JSON.stringify(args),
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });
  const text = await res.text();
  if (!res.ok) throw new RpcError(text.match(/ZO_[A-Z]+/)?.[0] ?? "ZO_AINET");
  return JSON.parse(text);
}

export async function POST(req: Request) {
  const text = await req.text();
  if (text.length > 2_000) return fail(413, "ZO_INPUT");
  let body: { token?: unknown; cardId?: unknown };
  try {
    body = JSON.parse(text);
  } catch {
    return fail(400, "ZO_INPUT");
  }
  const card = cardOf(body?.cardId);
  if (!card || typeof body.token !== "string" || !body.token) return fail(400, "ZO_INPUT");
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const model = pickModel(process.env.ZO_AI_MODEL);
  if (!apiKey || !model) return fail(503, "ZO_AIOFF");

  let id: string;
  let answer: string;
  try {
    const b = await rpc("zo_svc_ai_begin", { p_token: body.token, p_card_id: body.cardId, p_model: model, p_reserve: reserveYen(model, card) });
    id = String(b.id);
    answer = String(b.answer ?? "");
  } catch (e) {
    const code = e instanceof RpcError ? e.message : "ZO_AINET";
    return fail(code === "ZO_AICAP" || code === "ZO_AIUSER" || code === "ZO_AIBUSY" ? 429 : code === "ZO_AINET" ? 502 : 400, code);
  }

  // ここから先の失敗は、必ず取り置きを片づける。yen が null のときは、額が分からないので、取り置いた最大の額のまま数える
  const giveUp = async (yen: number | null, why: string, i = 0, o = 0) => {
    console.warn("[zeroone] ai-review failed:", why); // 本文は出さない
    await rpc("zo_svc_ai_finish", { p_id: id, p_yen: yen, p_in: i, p_out: o, p_result: null }).catch(() => {});
    return fail(502, "ZO_AINET");
  };

  let res: Response;
  let json: { usage?: Usage } & Record<string, unknown>;
  try {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": apiKey, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify(requestBody(model, card, answer)),
      signal: AbortSignal.timeout(40_000),
    });
    if (!res.ok) return giveUp(0, "api " + res.status); // 断られた回は、料金がかからない
    json = await res.json();
  } catch (e) {
    return giveUp(null, e instanceof Error ? e.name : "fetch");
  }
  if (!json.usage) return giveUp(null, "no usage");
  const i = inputTokens(json.usage);
  const o = json.usage.output_tokens ?? 0;
  const yen = costYen(model, i, o);
  await recordAiCost({ app: "zeroone", action: "ai_review", model, usage: json.usage, userId: null }); // 会社全体の月のAI予算にも載せる
  const result = parseReply(json, card);
  if (!result) return giveUp(yen, "reply " + String(json.stop_reason), i, o);
  try {
    return reply(200, await rpc("zo_svc_ai_finish", { p_id: id, p_yen: yen, p_in: i, p_out: o, p_result: result }));
  } catch {
    return fail(502, "ZO_AINET");
  }
}

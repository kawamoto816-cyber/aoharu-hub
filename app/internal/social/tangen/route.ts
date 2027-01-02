import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { jstParts, TANGEN_CHANNELS, type TangenChannel } from "@/lib/social/tangen";
import { missingMedia, runTangen, tangenState, type TangenResult } from "@/lib/social/tangen-run";

// 「1投稿＝1単元」を、公式 API で出す（2027-01-01 じゅんさんの OK）。
//   出す先：Instagram・Threads・Facebook ページ・Bluesky（あとの3つは 2027-01-02 に足した。じゅんさん：「無料のものは、どんどん自動投稿してください」）。
//   X は、2027-01-02 から出さない（下の X_ON）。鍵が入っていない SNS は、何もせずに飛ばす（Bluesky は、アカウントと鍵を入れると動きだす）。
//   GET /internal/social/tangen                  いま出すべき単元があれば、SNS ごとに1本ずつ出す（Vercel Cron が20分おきに呼ぶ）
//   GET /internal/social/tangen?dry=1            出さずに、次に出る単元と文を見る
//   GET /internal/social/tangen?status=1         状態だけ（出した数・きょうの本数・次の単元・画像がまだ無い単元）
//   GET /internal/social/tangen?channel=threads  その SNS だけ（instagram / threads / facebook / bluesky / x）
//   GET /internal/social/tangen?unit=<単元id>&channel=x   その単元を、いま出す（出しなおし用。出してある単元は出さない）
// 何度呼んでも、同じ単元は同じ SNS に1回しか出ない。本数と時間帯は lib/social/tangen.ts（7:00〜22:40・週ごとに上げる）。
// 止めるとき：app_settings の tangen_paused に SNS の名前（"threads" など。空白かコンマで区切って、いくつでも）か "all" を入れる（または環境変数 TANGEN_PAUSED=1）。
// Vercel Cron からは Authorization: Bearer CRON_SECRET。手で呼ぶときは x-admin-token。
export const dynamic = "force-dynamic";
export const maxDuration = 120;

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

// X には出さない（2027-01-02 じゅんさん：「投稿するだけで有料なら、やらなくてよい」）。
//   X の公式 API は使った分だけ払う形で、1投稿 0.015ドル・リンクつきは 0.20ドル。無料で投稿できる枠は書かれていない
//   （docs.x.com/x-api/getting-started/pricing。2027-01-02 に確かめた）。
//   X に出す処理（lib/social/tangen-run.ts）は残してある。もう一度出すときは、Vercel の環境変数 TANGEN_X=on。
const X_ON = process.env.TANGEN_X === "on";
const CHANNELS: TangenChannel[] = TANGEN_CHANNELS.filter((c) => c !== "x" || X_ON);

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const startedAt = Date.now();
  // 関数の上限（120秒）より手前で終える。Instagram・Threads の取り込みが間に合わない分は、次の回に公開する
  const deadlineAt = startedAt + 95_000;
  const p = new URL(req.url).searchParams;
  const only = p.get("channel");
  const channels = CHANNELS.filter((c) => !only || c === only);
  const now = new Date();
  const { date, minutes } = jstParts(now);
  const jst = `${date} ${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

  try {
    if (p.get("status") === "1") {
      const states = await Promise.all(channels.map((c) => tangenState(c, now)));
      const ahead = [...new Set(states.flatMap((s) => s.next.slice(0, 40)))];
      const missing = await missingMedia(ahead);
      return NextResponse.json(
        {
          ok: true,
          jst,
          channels: states.map((s) => ({
            channel: s.channel,
            configured: s.configured,
            paused: s.paused,
            start: s.start,
            perDay: s.perDay,
            postedToday: s.postedToday,
            postedTotal: s.postedTotal,
            total: s.total,
            due: s.due,
            backoff: s.backoff,
            gaveUp: s.gaveUp,
            cooling: s.cooling,
            next: s.next.slice(0, 8),
          })),
          media: { checked: ahead.length, missing: missing.length, firstMissing: missing.slice(0, 10) },
        },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    const dry = p.get("dry") === "1";
    const forceUnit = p.get("unit");
    // SNS ごとに、同時に進める（Instagram・Threads は取り込み待ちがあるので、順番に進めると、後ろの SNS の時間が足りなくなる）。
    // 記録と印は SNS ごとに別なので、同時に進めても重ならない
    const results: TangenResult[] = await Promise.all(
      channels.map(async (c): Promise<TangenResult> => {
        try {
          return await runTangen(c, { dry, deadlineAt, now, forceUnit });
        } catch (e) {
          return { channel: c, status: "failed", error: e instanceof Error ? e.message : String(e) };
        }
      }),
    );
    const failed = results.filter((r) => r.status === "failed").length;
    return NextResponse.json(
      {
        ok: failed === 0,
        jst,
        dry,
        posted: results.filter((r) => r.status === "posted").length,
        failed,
        results: results.map(({ state, ...r }) => ({
          ...r,
          state: state ? { ...state, next: state.next.slice(0, 5) } : undefined,
        })),
        tookMs: Date.now() - startedAt,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (e) {
    return NextResponse.json({ ok: false, jst, error: e instanceof Error ? e.message : String(e) }, { status: 500 });
  }
}

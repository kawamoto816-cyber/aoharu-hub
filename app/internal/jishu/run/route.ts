import { NextResponse } from "next/server";
import { claimIfVercelCron } from "@/lib/cron-lock";
import { KOU_ON } from "@/lib/juku/kou";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { runPlusNews } from "@/lib/plus/parent-mail-store";
import { runPlusWatch } from "@/lib/plus/watch-store";
import { runPlusWeekly } from "@/lib/plus/weekly-run";
import { runMimamori } from "@/lib/station/mimamori-store";
import { sweepKou } from "@/lib/team-pass/kou-store";

// アオハル自習室「見守りコース」の定時の処理（2026-12-28）。中身は lib/station/mimamori-store.ts の runMimamori。
//   GET /internal/jishu/run  + Authorization: Bearer CRON_SECRET（Vercel Cron。5分ごと・日本時間の6時〜23時。vercel.json）
//   GET /internal/jishu/run?token=...（管理トークン）… 手で1回動かす（同じメールは二度送らないので、何度呼んでもよい）
// すること：契約が生きている人について、きょうの予定を見て、入室の記録・未着のお知らせ・当日の報告を出す。月曜の朝は、週の報告。
// 2026-12-31：アオハル プラスルームの「週のまとめ」（月曜の朝7時〜）と「見守りの設定」（未着のお知らせ・当日の報告）も、ここから送る。
// 契約している人がいないあいだは、一覧を1回読むだけで終わる。
// 2027-01-02：教室版の「下書きを先生に見せる」（lib/juku/kou.ts）で預かった下書きのうち、90日すぎたものを消す（朝6時台の回だけ。全体のスイッチが入っているときだけ）。
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const noStore = { headers: { "Cache-Control": "no-store" } };
  // Vercel Cron は、まれに同じ実行を2回届ける。同じ5分の枠では、1回だけ動かす
  if (!(await claimIfVercelCron(req, "jishu-run", 5))) return NextResponse.json({ ok: true, skipped: "同じ枠で、もう動いています" }, noStore);
  try {
    const started = Date.now();
    const r = await runMimamori(started, 20_000);
    if (r.errors.length) console.error("[mimamori] run", r.errors.join(" / "));
    // アオハル プラスルームの「見守りの設定」（未着のお知らせ・当日の報告。lib/plus/watch-store.ts）。時間に合わせて届けるものなので、週のまとめより先に動かす
    const watch = await runPlusWatch(Date.now(), Math.max(5_000, 40_000 - (Date.now() - started))).catch((e) => ({ error: e instanceof Error ? e.message : String(e) }));
    if ("error" in watch || watch.errors.length) console.error("[plus] watch", "error" in watch ? watch.error : watch.errors.join(" / "));
    // アオハル プラスルームの「週のまとめ」（月曜の朝7時〜。それ以外の時間は、何もせずに帰る。lib/plus/weekly-run.ts）
    // ここまでに時間を使いすぎた回は、週のまとめを次の5分に回す（週のまとめは、月曜の夜10時まで送れる。途中で時間切れになるより、回したほうが安全）
    const plus =
      Date.now() - started > 30_000
        ? { deferred: true as const, errors: [] as string[] }
        : await runPlusWeekly().catch((e) => ({ error: e instanceof Error ? e.message : String(e) }));
    if ("error" in plus || plus.errors.length) console.error("[plus] weekly", "error" in plus ? plus.error : plus.errors.join(" / "));
    // プラスルームからのお知らせ（お試しの終わりのご案内。日本時間の朝10時〜夕方6時に、1日1回。lib/plus/parent-mail.ts）。時間を使いすぎた回は、次の5分に回す
    const news = Date.now() - started > 40_000 ? { deferred: true as const, errors: [] as string[] } : await runPlusNews().catch((e) => ({ error: e instanceof Error ? e.message : String(e) }));
    if ("error" in news || news.errors.length) console.error("[plus] news", "error" in news ? news.error : news.errors.join(" / "));
    // 教室版：90日すぎた下書きを消す（1回の消去だけ。日本時間の朝6時台に回す。読むときにも期限で落としているので、ここが1日おくれても、画面には出ない）
    if (KOU_ON && new Date(Date.now() + 9 * 3_600_000).getUTCHours() === 6) await sweepKou(Date.now()).catch((e) => console.error("[juku] kou sweep", e instanceof Error ? e.message : e));
    return NextResponse.json({ ok: r.errors.length === 0, ...r, plusWatch: watch, plusWeekly: plus, plusNews: news }, noStore);
  } catch (e) {
    console.error("[mimamori] run", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : String(e) }, { status: 500, ...noStore });
  }
}

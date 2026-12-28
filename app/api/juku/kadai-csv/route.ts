import { getTeamPassByAnyKey } from "@/lib/team-pass/access";
import { getClassBook } from "@/lib/team-pass/classes";
import { listKadai, viewKadai } from "@/lib/team-pass/kadai-store";
import { kadaiTestCsv } from "@/lib/team-pass/report";

// GET /api/juku/kadai-csv?k=<鍵>&t=<課題のID>：確認テスト（画面で解く）の点の一覧を CSV で保存する（2026-12-28）。
// 鍵を知っている人だけ。中身は、課題のページの表と同じ（名前・点・回数・日付）。
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const pass = await getTeamPassByAnyKey(q.get("k")).catch(() => null);
  if (!pass) return new Response("not found", { status: 404 });
  const task = (await listKadai(pass.code)).find((t) => t.id === q.get("t"));
  const view = task ? (await viewKadai(pass, [task]))[0] : undefined;
  if (!view?.test) return new Response("not found", { status: 404 });
  const book = await getClassBook(pass.code);
  const className = book.list.length ? (no: number) => book.list.find((c) => c.id === book.of[pass.users[no - 1]])?.name ?? "" : undefined;
  const date = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  return new Response(kadaiTestCsv(view, className), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="kakunin-test-${date}.csv"; filename*=UTF-8''${encodeURIComponent(`確認テスト_${date}.csv`)}`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

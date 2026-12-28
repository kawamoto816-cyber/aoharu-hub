import { loadDashboard, periodOf } from "@/lib/team-pass/dashboard";
import { dashboardCsv } from "@/lib/team-pass/report";
import { getTeamPassByAnyKey } from "@/lib/team-pass/access";
import { getClassBook } from "@/lib/team-pass/classes";
import { seatsActive } from "@/lib/team-pass/store";

// GET /api/juku/dashboard-csv?k=<鍵>&p=<期間>&c=<クラスのID>：先生用ダッシュボードの表を CSV で保存する（c があれば、そのクラスだけ。none＝クラスなし）。
// 鍵を知っている人だけ。中身は画面の表と同じ（名前と回数だけ）。
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const k = q.get("k");
  const pass = k ? await getTeamPassByAnyKey(k).catch(() => null) : null;
  if (!pass) return new Response("not found", { status: 404 });
  const period = periodOf(q.get("p") ?? undefined);
  const now = Date.now();
  const { rows: all, missing } = await loadDashboard(pass, now, period);
  const book = await getClassBook(pass.code);
  const c = q.get("c") ?? "";
  const cls = c === "none" || book.list.some((x) => x.id === c) ? c : "";
  const classOf = (no: number) => book.of[pass.users[no - 1]] ?? "";
  const rows = cls ? all.filter((r) => (cls === "none" ? !classOf(r.no) : classOf(r.no) === cls)) : all;
  // 一部だけ読めなかった表を、正しい数字として保存させない
  if (missing.length)
    return new Response(
      "いま読みこめない項目があります。時間をおいて、もう一度お試しください。",
      {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      },
    );
  const date = new Date(now + 9 * 3600000).toISOString().slice(0, 10);
  const name = `学習の記録_${period.label}_${date}.csv`;
  // クラスを作っている教室では、クラスの列を足す
  const className = book.list.length ? (no: number) => book.list.find((x) => x.id === classOf(no))?.name ?? "" : undefined;
  return new Response(dashboardCsv(rows, period.label, seatsActive(pass), className), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="gakushu-${date}.csv"; filename*=UTF-8''${encodeURIComponent(name)}`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

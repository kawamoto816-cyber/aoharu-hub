import { buildIcs, calOk } from "@/lib/course/tokiCal";

// /learn/fuyu/calendar?d=2026-12-26&t=1900&n=13：冬期講習の「カレンダーに入れる」のファイル（.ics）。
// iPhone は、ページから作ったファイルだとカレンダーに入れにくいので、住所のあるファイルにしている。何も保存しない。
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const d = q.get("d") ?? "";
  const t = q.get("t") ?? "";
  const n = Number(q.get("n"));
  if (!calOk(d, t, n)) return new Response("not found", { status: 404, headers: { "X-Robots-Tag": "noindex" } });
  return new Response(buildIcs(d, t, n), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="aoharu-toki-koshu.ics"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

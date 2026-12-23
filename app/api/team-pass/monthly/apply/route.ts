import { NextResponse } from "next/server";
import {
  ApplyError,
  createMonthlyApply,
  isMonthlyOpen,
} from "@/lib/team-pass/monthly";

// POST /api/team-pass/monthly/apply { org, students, startDate, k?, drop?, agree } → { url }
// 塾向けの月払いの申し込み。Stripe の画面のURLを返す。払うのは塾・教室なので、ログインは要らない。
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!isMonthlyOpen())
    return NextResponse.json({ error: "closed" }, { status: 503 });
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  if (b.agree !== true)
    return NextResponse.json(
      { error: "input", message: "内容を確かめて、チェックを入れてください。" },
      { status: 400 },
    );
  try {
    const url = await createMonthlyApply(
      {
        org: typeof b.org === "string" ? b.org : "",
        students: Number(b.students),
        startDate: typeof b.startDate === "string" ? b.startDate : "",
        managerKey: typeof b.k === "string" && b.k ? b.k : undefined,
        drop: Array.isArray(b.drop)
          ? b.drop.filter((x): x is number => Number.isInteger(x))
          : [],
      },
      new URL(req.url).origin,
    );
    return NextResponse.json({ url });
  } catch (e) {
    if (e instanceof ApplyError)
      return NextResponse.json(
        { error: "input", message: e.message },
        { status: 400 },
      );
    console.error("[juku-monthly/apply]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}

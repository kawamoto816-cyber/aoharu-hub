import { NextResponse } from "next/server";
import { HIMEKURI_GRADES, himekuriQuestions } from "@/lib/himekuri";

// 日めくりの「1日1問」のデータ（学年ごと）。/learn/himekuri/q/<学年>。ページを軽くするため、学年をえらんだときに読む。
// 中身は単元データの確認の問いだけ。検索には出さない（X-Robots-Tag: noindex、robots.txt でも止める）。
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return HIMEKURI_GRADES.map((g) => ({ grade: g.key }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ grade: string }> }) {
  const { grade } = await params;
  const g = HIMEKURI_GRADES.find((x) => x.key === grade);
  if (!g) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ grade: g.key, items: himekuriQuestions(g) }, { headers: { "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=3600" } });
}

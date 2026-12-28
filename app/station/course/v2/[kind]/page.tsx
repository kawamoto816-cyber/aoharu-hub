import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoursePageView } from "@/components/station/CoursePageView";
import { COURSES, type CourseKind } from "@/lib/station/course-kinds";

// /station/course/v2/<kind>：直前コースの新しい最初の画面（あと何日・無料の1歩・有料の線）の確認用（2026-12-28）。
// じゅんさんが本番で目で見て OK を出したら、lib/toc/flags.ts の TOC_LIVE.courseTop を true にして、もとの4ページを切りかえる。
// それまでは検索に出さない（noindex・サイトマップなし・ほかのページからリンクなし）。計画と模試の結果は、もとのページと同じものを読む（同じブラウザの記録）。

const KINDS = Object.keys(COURSES) as CourseKind[];

// 「あと○日」をサーバーでも描くので、1時間ごとに作り直す
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return KINDS.map((kind) => ({ kind }));
}

export async function generateMetadata({ params }: { params: Promise<{ kind: string }> }): Promise<Metadata> {
  const def = COURSES[(await params).kind as CourseKind];
  return {
    title: `${def?.name ?? "直前コース"}（新しい最初の画面の確認用）｜アオハルラーン`,
    robots: { index: false, follow: false },
    ...(def ? { alternates: { canonical: `https://app.bluespring.co.jp${def.href}` } } : {}),
  };
}

export default async function Page({ params }: { params: Promise<{ kind: string }> }) {
  const kind = (await params).kind as CourseKind;
  if (!KINDS.includes(kind)) notFound();
  return <CoursePageView kind={kind} top />;
}

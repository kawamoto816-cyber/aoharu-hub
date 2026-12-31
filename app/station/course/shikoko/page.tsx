import type { Metadata } from "next";
import { coursePaidNote } from "@/lib/station/course-kinds";
import { CoursePageView } from "@/components/station/CoursePageView";
import { TOC_LIVE } from "@/lib/toc/flags";

// /station/course/shikoko：私立高校入試 直前コース（2026-11-23 代表の判断で販売。4,980円・1回払い）。
// 無料：診断（私立入試型の模試）→ 作戦表 → 最初の1週間。有料：2週目からの伴走（components/station/CoursePaid.tsx）。
// 駅（/station）の中はまだ試作で noindex だが、このページは販売中なので検索に出す（サイトマップにも入れる）。

const URL = "https://app.bluespring.co.jp/station/course/shikoko";
const TITLE = "私立高校入試 直前コース｜教科ごとに模試で診断して、入試の日までの計画を作る｜アオハルラーン";
const DESC = "私立入試型の模試（国語・数学・英語を中心に、受ける教科をえらべます）で診断し、目標まであと何点・どの大問・どの単元かを作戦表に。入試の日までの週数に合わせた計画を作ります。診断・作戦表・最初の1週間は無料、" + coursePaidNote(TOC_LIVE.plusRoom, "。お申し込みは保護者の方から");

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL },
  robots: { index: true, follow: true },
};

// 「試験日まで今日から○日」をサーバーでも描くので、1時間ごとに作り直す。
export const revalidate = 3600;

// 中身は components/station/CoursePageView.tsx（4つのコースで同じ形）。新しい最初の画面への切りかえは lib/toc/flags.ts。
export default function Page() {
  return <CoursePageView kind="shikoko" top={TOC_LIVE.courseTop} />;
}

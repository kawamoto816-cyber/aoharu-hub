import type { Metadata } from "next";
import { coursePaidNote } from "@/lib/station/course-kinds";
import { CoursePageView } from "@/components/station/CoursePageView";
import { TOC_LIVE } from "@/lib/toc/flags";

// /station/course/kyotsu：共通テスト 直前コース（2026-11-23 代表の判断で販売。4,980円・1回払い）。
// 無料：診断（共通テスト模試）→ 作戦表 → 最初の1週間。有料：2週目からの伴走（components/station/CoursePaid.tsx）。
// 駅（/station）の中はまだ試作で noindex だが、このページは販売中なので検索に出す（サイトマップにも入れる）。

const URL = "https://app.bluespring.co.jp/station/course/kyotsu";
const TITLE = "共通テスト 直前コース｜模試で診断して、試験日までの計画を毎週作り直す｜アオハルラーン";
const DESC = "共通テスト型の模試で科目ごとに診断し、目標まであと何点・どの大問・どの単元かを作戦表に。試験日までの週数に合わせた計画を作ります。診断・作戦表・最初の1週間は無料、" + coursePaidNote(TOC_LIVE.plusRoom);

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
  return <CoursePageView kind="kyotsu" top={TOC_LIVE.courseTop} />;
}

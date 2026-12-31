import type { Metadata } from "next";
import { coursePaidNote } from "@/lib/station/course-kinds";
import { CoursePageView } from "@/components/station/CoursePageView";
import { TOC_LIVE } from "@/lib/toc/flags";

// /station/course：大学入試 直前コース（国公立2次・私大）。もとは試作の「国公立2次・直前5週間コース」。
// 2026-11-23 代表の判断で販売（4,980円・1回払い。1回の支払いで、大学別模試のある全大学を切りかえて使える）。
// 無料：志望校と科目 → 診断（大学別模試）→ 作戦表 → 最初の1週間。有料：2週目からの伴走（components/station/CoursePaid.tsx）。
// 大学と科目は、大学別模試（lib/exam/univ）の型から作る。型が増えると、えらべる大学も自動で増える（components/station/CoursePageView.tsx）。
// 駅（/station）の中はまだ noindex だが、このページは販売中なので検索に出す（サイトマップにも入れる）。

const URL = "https://app.bluespring.co.jp/station/course";
const TITLE = "大学入試 直前コース（国公立2次・私大）｜大学別模試で診断して、試験日までの計画を毎週作り直す｜アオハルラーン";
const DESC =
  "志望大学の出題形式に寄せた大学別模試（国公立・早慶上智・MARCH・関関同立）で科目ごとに診断し、目標まであと何点・どの大問・どの単元かを作戦表に。試験日までの計画を作ります。診断・作戦表・最初の1週間は無料、" + coursePaidNote(TOC_LIVE.plusRoom, "・全大学で使えます");

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL },
  robots: { index: true, follow: true },
};

// 「前期日程まで今日から○日」をサーバーでも描くので、1時間ごとに作り直す（作り直さないと、ビルドした日の日数のまま配られる）。
// ブラウザで動き出したあとは、その端末の今日の日付で数え直す（components/station/Course.tsx）。
export const revalidate = 3600;

// 中身は components/station/CoursePageView.tsx（4つのコースで同じ形）。新しい最初の画面への切りかえは lib/toc/flags.ts。
export default function Page() {
  return <CoursePageView kind="daigaku" top={TOC_LIVE.courseTop} />;
}

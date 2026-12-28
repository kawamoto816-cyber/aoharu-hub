import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { MoshiPlay } from "@/components/moshi/MoshiPlay";
import { getCurrentUserId } from "@/lib/aoharu-entitlements";
import { getClassBook } from "@/lib/team-pass/classes";
import { clsOf, dueLabel, isTestRule } from "@/lib/team-pass/kadai";
import { listKadai, targetsOf } from "@/lib/team-pass/kadai-store";
import { buildKadaiTest } from "@/lib/team-pass/kadai-test";
import { teamPassOf } from "@/lib/team-pass/test-scores";

// /juku/test?t=<課題のID>：先生からの確認テストを、画面で解く（2026-12-28）。
// 招待コードを入れている生徒さんが、自分のアカウントでログインして開く。解き終わると、点が自動で先生に届く（/api/juku/test）。
// 問題は、課題ごとに決まっている（lib/team-pass/kadai-test.ts）。料金の話・ほかの生徒とのくらべは出さない。

export const metadata: Metadata = { title: "確認テスト｜アオハルOS", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const HOME = "/juku/home";
const btn = "mt-4 flex min-h-[56px] items-center justify-center rounded-[14px] border-[1.5px] border-[#15172B] bg-[#1533B8] text-[17px] font-black text-white no-underline";

export default async function JukuTestPage({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  const crumbs = [{ href: HOME, label: "生徒のページ" }, { label: "確認テスト" }];
  const none = (title: string, text: string) => (
    <LearnShell narrow crumbs={crumbs} homeHref={HOME}>
      <h1 className="m-0 text-[22px] font-black leading-snug">{title}</h1>
      <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-[#3A3D55]">{text}</p>
      <Link href={HOME} className={btn}>
        生徒のページへ →
      </Link>
    </LearnShell>
  );
  const userId = await getCurrentUserId().catch(() => null);
  if (!userId) return none("ログインしてから開いてください", "確認テストは、招待コードを入れたアカウントでログインして解きます。生徒のページから、もう一度開いてください。");
  const pass = await teamPassOf(userId).catch(() => null);
  const task = pass && typeof t === "string" ? (await listKadai(pass.code).catch(() => [])).find((x) => x.id === t) : undefined;
  if (!pass || !task || !isTestRule(task.rule)) return none("この確認テストは、見つかりませんでした", "先生が課題を消したか、期限が終わっています。生徒のページで、いまの課題を確かめてください。");
  const book = clsOf(task.to) !== null ? await getClassBook(pass.code).catch(() => ({ list: [], of: {} })) : { list: [], of: {} };
  const test = targetsOf(pass, task, book).includes(userId) ? buildKadaiTest(task) : null;
  if (!test) return none("この確認テストは、見つかりませんでした", "生徒のページで、いまの課題を確かめてください。");
  const kids = test.exam.units.every((u) => test.units[u]?.kids);
  return (
    <LearnShell narrow crumbs={crumbs} homeHref={HOME}>
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">{pass.org ? `${pass.org} ／ ` : ""}先生からの確認テスト</p>
      <h1 className="m-0 mt-1 text-[22px] font-black leading-snug">{test.exam.title}</h1>
      <p className="m-0 mb-4 mt-1 text-[13px] font-bold leading-relaxed text-[#3A3D55]">
        {test.count}問・{test.exam.total}点満点・{dueLabel(task.due)}まで。解き終わると、点が先生に届きます。何回解いてもよく、はじめの回の点と、いちばん高い点が残ります。
      </p>
      <MoshiPlay key={test.exam.id} exam={test.exam} daimon={test.daimon} units={test.units} kids={kids} homeHref={HOME} kadaiTest={task.id} />
    </LearnShell>
  );
}

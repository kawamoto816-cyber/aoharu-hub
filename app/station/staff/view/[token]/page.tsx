import type { Metadata } from "next";
import Link from "next/link";
import {
  PassportDays,
  PassportTotals,
} from "@/components/station/PassportView";
import { JISHU } from "@/lib/station/brand";
import { resolveStationShare } from "@/lib/station/share-store";
import { loadPassport, periodOf } from "@/lib/station/passport";
import { TOC_LIVE } from "@/lib/toc/flags";

// /station/staff/view/[token]：見守る大人（保護者・先生）が、ログインなしで見る学習の記録。URL のトークンだけが鍵（station_shares。受験書類の「保護者と共有」とは別の鍵）。
// 出すのはニックネーム・学年・数字・単元名だけ。本人が書いた文（今日やること・ふり返り）は出さない。
export const metadata: Metadata = {
  // 新しい名前（アオハル オンライン自習室）に切りかえたあとは、そちらの名前で出す（このページに、確認用の道は無い）
  title: TOC_LIVE.jishushitsu ? `学習の記録｜${JISHU.name} 職員室` : "学習の記録｜アオハルステーション 職員室",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};
export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const userId = await resolveStationShare(token);
  if (!userId) {
    return (
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-20 text-center text-[#15172B]">
        <p className="m-0 text-[15px] font-black">このリンクは開けません</p>
        <p className="m-0 mt-2 text-[13px] leading-relaxed text-[#4A4D63]">
          リンクがまちがっているか、本人がリンクを作り直して無効になっています。お手数ですが、本人に新しいリンクをもらってください。
        </p>
      </main>
    );
  }
  const { from, to } = periodOf(undefined, undefined);
  const p = await loadPassport(userId, from, to);
  return (
    <main className="w-full flex-1 bg-[#F7F6F1] text-[#15172B]">
      <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6">
        <p className="m-0 text-[13px] font-black text-[#1533B8]">
          {TOC_LIVE.jishushitsu ? `${JISHU.name}　職員室` : "アオハルステーション　職員室"}
        </p>
        <h1 className="m-0 mt-1 text-[26px] font-black leading-snug">
          {p.member?.nick ? `${p.member.nick} さんの学習の記録` : "学習の記録"}
        </h1>
        <p className="m-0 mt-1 text-[14px] leading-relaxed text-[#4A4D63]">
          この28日間の記録です{p.member?.grade ? `（${p.member.grade}）` : ""}
          。本人が共有したリンクから見ています。数字は、教材とアプリが自動で記録したものです。
        </p>
        {!p.ready ? (
          <p className="m-0 mt-4 rounded-[16px] border-[1.5px] border-[#15172B] bg-white p-4 text-[14px]">
            いま、記録を読みこめません。少し時間をおいて、もう一度開いてください。
          </p>
        ) : (
          <>
            <div className="mt-4">
              <PassportTotals p={p} />
            </div>
            <h2 className="m-0 mt-8 text-[20px] font-black">日ごとの記録</h2>
            <div className="mt-3">
              <PassportDays p={p} showText={false} />
            </div>
          </>
        )}
        <p className="m-0 mt-8 text-[13px] leading-relaxed text-[#4A4D63]">
          数字の見かたと、学校に出せる記録の作り方は
          <Link
            href="/station/staff"
            className="mx-1 font-black text-[#1533B8]"
          >
            職員室のページ
          </Link>
          にまとめています。
        </p>
      </div>
    </main>
  );
}

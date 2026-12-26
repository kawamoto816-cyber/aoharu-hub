import type { Metadata } from "next";
import Link from "next/link";
import { JukuRyokinAn } from "@/components/admin/JukuRyokinAn";
import { isAdminUser } from "@/lib/metrics/admin-auth";

// /admin/juku-ryokin：塾向けの料金を「総合型選抜」と「教科」に分ける案と試算（@bluespring.co.jp でログインした人だけ）。
// 2026-12-26：お試しをした塾が「いまは総合型選抜だけ」だったことから。決めるための資料で、本番の料金・利用権は変えない。
// 中身は components/admin/JukuRyokinAn.tsx、数字は lib/team-pass/pricing-an.ts。

export const metadata: Metadata = { title: "塾向けの料金を分ける案｜アオハルOS", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminJukuRyokinPage() {
  const admin = await isAdminUser();
  if (!admin.ok) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-xl font-bold text-slate-900">塾向けの料金を分ける案</h1>
        <p className="mt-3 text-sm text-slate-500">社内アカウント（@bluespring.co.jp）でログインすると表示されます。</p>
        <Link href="/" className="mt-6 inline-block text-sm font-bold text-indigo-600 underline underline-offset-2">
          トップへ戻る
        </Link>
      </main>
    );
  }
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 text-slate-900 sm:px-6">
      <p className="text-xs font-bold text-slate-500">
        <Link href="/admin" className="underline underline-offset-2">
          管理画面
        </Link>
        {" / "}
        <Link href="/admin/team-pass" className="underline underline-offset-2">
          お試し用の招待コード
        </Link>
        {" / "}料金を分ける案
      </p>
      <JukuRyokinAn />
    </main>
  );
}

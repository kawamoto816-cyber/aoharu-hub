import type { Metadata } from "next";
import Link from "next/link";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { loadGuideArticles } from "@/lib/guide";
import { buildWeeklyText, jstDate } from "@/lib/line-weekly/message";

// /admin/line-weekly：LINE公式から友だち全員へ送る「週のお知らせ」の本文を、送る前に見る（@bluespring.co.jp だけ）。
// 送るのは毎週の定時だけ（/internal/line-weekly、LINE_WEEKLY_SEND=on のとき）。この画面から送るボタンはない。

export const metadata: Metadata = {
  title: "LINE 週のお知らせ｜アオハルOS 社内",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLineWeeklyPage() {
  const admin = await isAdminUser();
  if (!admin.ok) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-xl font-bold text-slate-900">LINE 週のお知らせ</h1>
        <p className="mt-3 text-sm text-slate-500">社内アカウント（@bluespring.co.jp）でログインすると表示されます。</p>
        <Link href="/" className="mt-6 inline-block text-sm font-bold text-indigo-600 underline underline-offset-2">
          トップへ戻る
        </Link>
      </main>
    );
  }
  const today = jstDate();
  const text = buildWeeklyText(await loadGuideArticles(), today);
  const sendOn = process.env.LINE_WEEKLY_SEND === "on";
  const hasToken = Boolean(process.env.LINE_CHANNEL_ACCESS_TOKEN);
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">アオハルOS ／ 社内</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">LINE 週のお知らせ</h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        LINE公式アカウントの友だち全員に、同じ文を送ります。お子さんの学習の記録は使わず、LINE の ID も保存しません。送るのは毎週の定時だけで、この画面からは送りません。
      </p>
      <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl border border-slate-200 p-4">
          <dt className="text-slate-500">定時の送信（LINE_WEEKLY_SEND）</dt>
          <dd className="mt-1 font-bold text-slate-900">{sendOn ? "オン" : "オフ（送らない）"}</dd>
        </div>
        <div className="rounded-xl border border-slate-200 p-4">
          <dt className="text-slate-500">チャネルアクセストークン</dt>
          <dd className="mt-1 font-bold text-slate-900">{hasToken ? "設定ずみ" : "未設定"}</dd>
        </div>
      </dl>
      <h2 className="mt-8 text-sm font-bold text-slate-700">{today} に送るとしたら、この本文です</h2>
      <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-[13px] leading-6 text-slate-800">{text}</pre>
      <p className="mt-2 text-xs text-slate-400">{text.length} 文字</p>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PLUS } from "@/lib/plus/config";
import { PLUS_TERMS, PLUS_TERMS_DATE } from "@/lib/plus/legal";
import { TOC_LIVE } from "@/lib/toc/flags";

// /plus/terms：アオハル プラスルームの利用規約（個人情報の取扱いをふくむ）。文は lib/plus/legal.ts。
// 公開の前（TOC_LIVE.plusRoom が false）は、「案」と書いて出す（管理者が、ためしの申し込みの前に読めるように、だれでも開ける）。検索には出さない。
export const metadata: Metadata = {
  title: `${PLUS.full} 利用規約`,
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-800">
      <p className="text-xs font-bold tracking-wide text-indigo-600">{PLUS.full}</p>
      <h1 className="mt-2 text-2xl font-bold leading-snug text-slate-900">{PLUS.full} 利用規約</h1>
      {!TOC_LIVE.plusRoom && (
        <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-bold leading-relaxed text-amber-900">公開の前の案です。公開の日に、この規約が効力をもちます。</p>
      )}
      <div className="mt-8 space-y-8 text-sm leading-relaxed">
        {PLUS_TERMS.map((a) => (
          <section key={a.title}>
            <h2 className="text-base font-bold text-slate-900">{a.title}</h2>
            <div className="mt-2 space-y-2">
              {a.body ? <p>{a.body}</p> : null}
              {a.items ? (
                <ol className="list-decimal space-y-1 pl-5">
                  {a.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ol>
              ) : null}
            </div>
          </section>
        ))}
        <p className="text-xs text-slate-500">{PLUS_TERMS_DATE} 制定</p>
      </div>
      <nav className="mt-14 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-6 text-xs">
        <Link href={PLUS.parentPath} className="text-indigo-600 underline underline-offset-2">
          {PLUS.full}のご案内（保護者の方へ）
        </Link>
        <Link href="/legal/terms" className="text-indigo-600 underline underline-offset-2">
          アオハルOS 利用規約
        </Link>
        <Link href="/legal/privacy" className="text-indigo-600 underline underline-offset-2">
          プライバシーポリシー
        </Link>
        <Link href="/legal/tokushoho" className="text-indigo-600 underline underline-offset-2">
          特定商取引法に基づく表記
        </Link>
      </nav>
      <p className="mt-4 text-xs text-slate-500">運営：株式会社ブルースプリング</p>
    </main>
  );
}

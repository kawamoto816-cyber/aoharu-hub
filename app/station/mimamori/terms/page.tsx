import type { Metadata } from "next";
import Link from "next/link";
import { JISHU } from "@/lib/station/brand";
import { MIMAMORI } from "@/lib/station/mimamori";
import { MIMAMORI_TERMS, MIMAMORI_TERMS_DATE } from "@/lib/station/mimamori-legal";

// /station/mimamori/terms：アオハル オンライン自習室「見守りコース」の利用規約（個人情報の取扱いをふくむ）。文は lib/station/mimamori-legal.ts。
// 受付を始める前（MIMAMORI.open が false）は、「案」と書いて出す。検索には出さない。
export const metadata: Metadata = {
  title: `${JISHU.paid} 利用規約｜${JISHU.name}`,
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-800">
      <p className="text-xs font-bold tracking-wide text-indigo-600">{JISHU.name}</p>
      <h1 className="mt-2 text-2xl font-bold leading-snug text-slate-900">{JISHU.paid} 利用規約</h1>
      {!MIMAMORI.open && (
        <p className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-bold leading-relaxed text-amber-900">
          お申し込みの受付は、準備中です。この規約は、受付を始める前の案です。
        </p>
      )}
      <div className="mt-8 space-y-8 text-sm leading-relaxed">
        {MIMAMORI_TERMS.map((a) => (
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
        <p className="text-xs text-slate-500">{MIMAMORI_TERMS_DATE} 制定</p>
      </div>
      <nav className="mt-14 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-6 text-xs">
        <Link href={JISHU.mimamori} className="text-indigo-600 underline underline-offset-2">
          {JISHU.paid}のご案内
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

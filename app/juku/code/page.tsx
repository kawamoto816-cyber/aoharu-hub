import type { Metadata } from "next";
import { RedeemForm } from "@/components/billing/RedeemForm";

// &g=<クラスのID> が付いていれば、コードを入れた人を、そのクラスに入れる（クラスごとの招待URL。2026-12-28）。
// /juku/code?c=JUKU-XXXX-XXXX：塾・教室・学校から受け取った招待コードを、生徒・指導者が自分のアカウントで入れるページ。
// 2026-12-27：学校でも使うので（/donyu）、「塾・教室」を「塾・教室・学校」にした。
export const metadata: Metadata = { title: "招待コードを入れる｜アオハルOS", robots: { index: false, follow: false } };

export default async function JukuCodePage({ searchParams }: { searchParams: Promise<{ c?: string; g?: string }> }) {
  const { c, g } = await searchParams;
  return (
    <main className="mx-auto max-w-md flex-1 px-5 py-16 text-[#15172B]">
      <p className="m-0 text-xs font-black tracking-wider text-[#1533B8]">アオハルOS ／ 塾・教室・学校からの招待コード</p>
      <h1 className="mt-2 text-2xl font-black leading-snug">招待コードを入れる</h1>
      <p className="mt-3 text-sm leading-relaxed text-[#3A3D55]">
        塾・教室・学校から受け取ったコードを入れると、コードの期限まで、そこで決めた使い方ができます（教科の学習、志望理由書・小論文の添削、面接練習など）。学習のようすが、先生に届くようになります。支払いは要りません。
      </p>
      <RedeemForm initialCode={c ?? ""} classId={typeof g === "string" && /^[a-f0-9]{8}$/.test(g) ? g : undefined} />
    </main>
  );
}

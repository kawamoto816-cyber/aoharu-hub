import type { Metadata } from "next";
import Link from "next/link";
import { LearnShell } from "@/components/learn/LearnShell";
import { ContactForm } from "@/components/learn/ContactForm";

// /learn/contact: アオハルラーンのお問い合わせ。?p=school などで目的を先に選んでおける。?from= は来たページ。
const URL = "https://app.bluespring.co.jp/learn/contact";
const TITLE = "お問い合わせ｜アオハルラーン｜アオハルOS";
const DESC =
  "アオハルラーンへのお問い合わせ。保護者の方、学校の先生、塾・教室・フリースクールの方、取材のご相談はこちらから。目的を選んで、メールアドレスを入れるだけです。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL },
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ p?: string; from?: string }>;
}) {
  const sp = await searchParams;
  const from =
    typeof sp.from === "string" && sp.from.startsWith("/")
      ? sp.from.slice(0, 200)
      : "";
  return (
    <LearnShell
      narrow
      crumbs={[
        { href: "/", label: "アオハルOS" },
        { href: "/learn", label: "まなぶ" },
        { label: "お問い合わせ" },
      ]}
    >
      <h1 className="m-0 text-[28px] font-black leading-[1.35]">
        お問い合わせ
      </h1>
      <p className="m-0 mt-3 text-[14px] leading-[1.9]">
        目的を選んで、メールアドレスを入れるだけです。送ると、目的に合った案内がすぐメールで届きます。
      </p>
      <p className="m-0 mt-2 text-[12.5px] leading-[1.8] text-[#5A5D73]">
        生徒のみなさんは、おうちの人か先生から連絡してもらってください。使うだけなら、登録もお問い合わせもいりません（
        <Link href="/learn" className="font-bold text-[#1533B8]">
          アオハルラーンを開く
        </Link>
        ）。
      </p>
      <div className="mt-6">
        <ContactForm
          initialPurpose={typeof sp.p === "string" ? sp.p : ""}
          from={from}
        />
      </div>
      <p className="m-0 mt-6 text-[12px] leading-[1.8] text-[#5A5D73]">
        いただいたメールアドレスは、このお問い合わせへのご連絡にだけ使います。
        <Link href="/legal/privacy" className="text-[#1533B8]">
          プライバシーポリシー
        </Link>
        ／メール：pr@bluespring.co.jp
      </p>
    </LearnShell>
  );
}
